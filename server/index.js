import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { WebSocketServer } from "ws";
import { chapters, getChapter, getLevel, levels, publicLevel } from "./levels/index.js";
import { dataDirectory, loadProgress, recordAttempt, saveProgress } from "./engine/progress.js";
import { SessionManager } from "./engine/runner.js";
import { achievementView, checkAchievements } from "./achievements/index.js";
import { replaySequence } from "./replay/replay-engine.js";
import { buildAnalytics } from "./profile/analytics.js";
import { buildReview } from "./srs/spaced-repetition.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

function unlockedChapters(progress) {
  if (progress.options.unlockAll) return chapters.map((chapter) => chapter.number);
  const unlocked = [1];
  for (let number = 2; number <= chapters.length; number += 1) {
    if (number === 13) {
      const priorComplete = levels.filter((level) => level.chapter < 13).every((level) => progress.levels[level.id]?.stars > 0);
      if (priorComplete) unlocked.push(number);
      continue;
    }
    const previous = getChapter(number - 1);
    const completed = previous.filter((level) => progress.levels[level.id]?.stars > 0).length;
    if (completed / previous.length >= 0.5 || progress.diagnosticChapter >= number) unlocked.push(number);
  }
  return unlocked;
}

function decorateProgress(progress) {
  return {
    ...progress,
    unlockedChapters: unlockedChapters(progress),
    totalStars: Object.values(progress.levels).reduce((sum, value) => sum + (value.stars || 0), 0)
  };
}

function todayLevel() {
  const day = Math.floor(Date.now() / 86400000);
  const pool = levels.filter((level) => level.chapter <= 13 && !level.boss);
  return pool[day % pool.length];
}

export async function startServer(requestedPort = 3000, cliOptions = {}) {
  let progress = await loadProgress(cliOptions);
  progress.stats.totalSessions += 1;
  await saveProgress(progress);

  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.use("/vendor/xterm", express.static(path.join(root, "node_modules/@xterm/xterm")));
  app.use("/vendor/xterm-fit", express.static(path.join(root, "node_modules/@xterm/addon-fit")));

  const sessions = new SessionManager({
    root: dataDirectory(),
    options: progress.options,
    onResult: async (level, result, keylog) => {
      recordAttempt(progress, level, result, keylog);
      const newAchievements = checkAchievements(progress, levels);
      await saveProgress(progress);
      return { ...result, newAchievements };
    }
  });

  app.get("/api/health", (_request, response) => response.json({ ok: true, levels: levels.length }));
  app.get("/api/chapters", (_request, response) => response.json(chapters));
  app.get("/api/levels", (_request, response) => response.json(levels.map((level) => publicLevel(level))));
  app.get("/api/level/:id", (request, response) => {
    const level = getLevel(request.params.id);
    if (!level) return response.status(404).json({ error: "Level not found" });
    response.json(publicLevel(level, true));
  });
  app.get("/api/progress", (_request, response) => response.json(decorateProgress(progress)));
  app.get("/api/achievements", (_request, response) => response.json(achievementView(progress)));
  app.get("/api/options", (_request, response) => response.json(progress.options));
  app.post("/api/options", async (request, response) => {
    progress.options = { ...progress.options, ...request.body };
    sessions.options = progress.options;
    await saveProgress(progress);
    response.json(progress.options);
  });
  app.post("/api/tutorial/:id/seen", async (request, response) => {
    if (!progress.tutorialsSeen.includes(request.params.id)) progress.tutorialsSeen.push(request.params.id);
    await saveProgress(progress);
    response.json({ ok: true });
  });
  app.get("/api/level/:id/replay", async (request, response) => {
    const level = getLevel(request.params.id);
    if (!level) return response.status(404).json({ error: "Level not found" });
    if (!progress.replaysSeen.includes(level.id)) progress.replaysSeen.push(level.id);
    await saveProgress(progress);
    response.json({ levelId: level.id, solution: level.parSolution, sequence: replaySequence(level.parSolution) });
  });
  app.post("/api/session/start", async (request, response) => {
    const level = getLevel(request.body.levelId);
    if (!level) return response.status(404).json({ error: "Level not found" });
    if (!unlockedChapters(progress).includes(level.chapter)) return response.status(403).json({ error: "Chapter is locked" });
    if (level.boss && !progress.options.unlockAll) {
      const regularLevels = getChapter(level.chapter).filter((candidate) => !candidate.boss);
      if (!regularLevels.every((candidate) => progress.levels[candidate.id]?.stars > 0)) {
        return response.status(403).json({ error: "Complete every regular level in this chapter to unlock the boss." });
      }
    }
    const session = await sessions.create(level);
    response.json({ sessionId: session.id });
  });
  app.post("/api/sandbox/start", async (_request, response) => {
    const sandboxLevel = {
      ...getLevel("1.3"),
      id: "sandbox",
      title: "Sandbox",
      initial: "The quick brown fox jumps over the lazy dog.\nPack my box with five dozen liquor jugs.\n\n// Experiment freely. Quit with :q! when done.\n",
      expected: "",
      requiresNvim: progress.options.useNvim
    };
    const session = await sessions.create(sandboxLevel, "sandbox");
    response.json({ sessionId: session.id });
  });
  app.get("/api/daily", (_request, response) => {
    const level = todayLevel();
    const date = new Date().toISOString().slice(0, 10);
    response.json({ date, level: publicLevel(level, true), localBest: progress.daily?.[date] ?? null });
  });
  app.get("/api/srs/review", (_request, response) => response.json(buildReview(progress, levels)));
  app.get("/api/analytics/fingerprint", (_request, response) => response.json(buildAnalytics(progress, levels)));
  app.get("/api/community/levels", (_request, response) => response.json(progress.communityLevels));
  app.post("/api/community/levels", async (request, response) => {
    const candidate = request.body;
    const required = ["title", "task", "initial", "expected", "hint"];
    if (required.some((key) => !String(candidate[key] || "").trim())) {
      return response.status(400).json({ error: "Title, task, before, after, and hint are required." });
    }
    const item = {
      ...candidate,
      id: `community-${Date.now()}`,
      author: progress.options.displayName || "Anonymous",
      plays: 0,
      votes: 0,
      createdAt: new Date().toISOString()
    };
    progress.communityLevels.unshift(item);
    await saveProgress(progress);
    response.status(201).json(item);
  });
  app.post("/api/diagnostic/submit", async (request, response) => {
    const score = Math.max(0, Math.min(5, Number(request.body.score) || 0));
    const recommendedChapter = [1, 2, 3, 4, 7, 10][score];
    progress.diagnosticChapter = recommendedChapter;
    await saveProgress(progress);
    response.json({ recommendedChapter });
  });

  app.use(express.static(path.join(root, "client")));
  app.use((_request, response) => response.sendFile(path.join(root, "client/index.html")));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: "/pty" });
  wss.on("connection", async (socket, request) => {
    const url = new URL(request.url, "http://localhost");
    const session = sessions.get(url.searchParams.get("session"));
    if (!session) {
      socket.send(JSON.stringify({ type: "error", message: "Session not found" }));
      socket.close();
      return;
    }
    try {
      await sessions.attach(session, socket);
    } catch (error) {
      socket.send(JSON.stringify({ type: "error", message: error.message }));
      socket.close();
      return;
    }
    socket.on("message", (raw) => {
      let message;
      try {
        message = JSON.parse(raw.toString());
      } catch {
        return;
      }
      if (message.type === "input") sessions.input(session, message.data);
      if (message.type === "resize") sessions.resize(session, message.cols, message.rows);
    });
    socket.on("close", () => session.clients.delete(socket));
  });

  const port = await listenWithFallback(server, requestedPort);
  return { app, server, port };
}

async function listenWithFallback(server, requestedPort) {
  for (let port = requestedPort; port <= requestedPort + 10; port += 1) {
    try {
      await new Promise((resolve, reject) => {
        const onError = (error) => {
          server.off("listening", onListening);
          reject(error);
        };
        const onListening = () => {
          server.off("error", onError);
          resolve();
        };
        server.once("error", onError);
        server.once("listening", onListening);
        server.listen(port, "127.0.0.1");
      });
      return port;
    } catch (error) {
      if (error.code !== "EADDRINUSE") throw error;
    }
  }
  throw new Error(`No available port between ${requestedPort} and ${requestedPort + 10}`);
}
