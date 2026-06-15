import { randomUUID } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import * as pty from "node-pty";
import { generateVimrc } from "../config/vimrc.js";
import { validateResult } from "./validator.js";
import { countKeystrokes, scoreAttempt } from "./scorer.js";
import { annotate } from "../annotator/keystroke-annotator.js";

export class SessionManager {
  constructor({ root, options, onResult }) {
    this.root = root;
    this.options = options;
    this.onResult = onResult;
    this.sessions = new Map();
  }

  async create(level, mode = "challenge") {
    const id = randomUUID();
    const directory = path.join(this.root, "tmp", id);
    await mkdir(directory, { recursive: true });
    const challengeFile = path.join(directory, "challenge.txt");
    const vimrcFile = path.join(directory, "vimrc");
    const keylogFile = path.join(directory, "keylog");
    await writeFile(challengeFile, level.initial, "utf8");
    await writeFile(vimrcFile, generateVimrc(mode === "sandbox" ? { allowArrows: true } : this.options, level), "utf8");
    const session = {
      id,
      level,
      mode,
      directory,
      challengeFile,
      vimrcFile,
      keylogFile,
      createdAt: Date.now(),
      process: null,
      inputLog: "",
      clients: new Set()
    };
    this.sessions.set(id, session);
    return session;
  }

  get(id) {
    return this.sessions.get(id);
  }

  async attach(session, socket, dimensions = {}) {
    session.clients.add(socket);
    if (!session.process) await this.spawn(session, dimensions);
  }

  async spawn(session, dimensions) {
    const command = session.level.requiresNvim || this.options.useNvim ? "nvim" : "vim";
    const executable = await findExecutable(command);
    if (!executable) throw new Error(`${command} was not found on PATH. Install it before starting this challenge.`);
    const args = ["-u", session.vimrcFile, "-W", session.keylogFile, session.challengeFile];
    session.process = pty.spawn(executable, args, {
      name: "xterm-256color",
      cols: dimensions.cols || 100,
      rows: dimensions.rows || 30,
      cwd: session.directory,
      env: { ...process.env, TERM: "xterm-256color" }
    });
    session.process.onData((data) => this.broadcast(session, { type: "output", data }));
    session.process.onExit(async ({ exitCode }) => {
      if (session.mode === "sandbox") {
        this.broadcast(session, { type: "sandbox-exit" });
        this.sessions.delete(session.id);
        return;
      }
      const actual = await readFile(session.challengeFile, "utf8").catch(() => "");
      const keylog = await readFile(session.keylogFile, "utf8").catch(() => session.inputLog);
      const validation = validateResult(session.level, actual);
      const keystrokes = countKeystrokes(keylog) || countKeystrokes(session.inputLog);
      const time = Math.max(1, Math.round((Date.now() - session.createdAt) / 1000));
      const score = scoreAttempt({
        isCorrect: validation.isCorrect,
        keystrokes,
        par: session.level.par,
        allowArrows: this.options.allowArrows
      });
      const result = {
        levelId: session.level.id,
        isCorrect: validation.isCorrect,
        diff: validation.diff,
        keystrokes,
        par: session.level.par,
        time,
        exitCode,
        ...score,
        annotations: annotate(keylog, session.level)
      };
      const enriched = await this.onResult(session.level, result, keylog);
      this.broadcast(session, { type: "complete", result: enriched });
      setTimeout(() => this.sessions.delete(session.id), 30000);
    });
  }

  input(session, data) {
    session.inputLog += data;
    session.process?.write(data);
    this.broadcast(session, { type: "keys", count: countKeystrokes(session.inputLog) });
  }

  resize(session, cols, rows) {
    if (cols > 1 && rows > 1) session.process?.resize(cols, rows);
  }

  broadcast(session, message) {
    const payload = JSON.stringify(message);
    for (const client of session.clients) {
      if (client.readyState === 1) client.send(payload);
    }
  }
}

async function findExecutable(command) {
  const candidates = String(process.env.PATH || "")
    .split(path.delimiter)
    .filter(Boolean)
    .map((directory) => path.join(directory, command));
  for (const candidate of candidates) {
    try {
      await access(candidate, constants.X_OK);
      return candidate;
    } catch {}
  }
  return null;
}
