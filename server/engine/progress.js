import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DEFAULT_OPTIONS } from "../config/options.js";

const dataRoot = process.env.VIMTASY_HOME || path.join(os.homedir(), ".vimtasy");
const progressFile = path.join(dataRoot, "progress.json");

export function freshProgress(overrides = {}) {
  return {
    schemaVersion: 2,
    levels: {},
    achievements: {},
    stats: {
      totalKeystrokes: 0,
      totalTime: 0,
      totalAttempts: 0,
      totalSessions: 0,
      dailyStreak: 0,
      commandFrequency: {}
    },
    options: { ...DEFAULT_OPTIONS, ...overrides },
    tutorialsSeen: [],
    replaysSeen: [],
    communityLevels: [],
    weakness: {},
    lastLevelId: "1.1"
  };
}

export async function loadProgress(optionOverrides = {}) {
  await mkdir(dataRoot, { recursive: true });
  try {
    const parsed = JSON.parse(await readFile(progressFile, "utf8"));
    return {
      ...freshProgress(optionOverrides),
      ...parsed,
      stats: { ...freshProgress().stats, ...parsed.stats },
      options: { ...DEFAULT_OPTIONS, ...parsed.options, ...optionOverrides }
    };
  } catch (error) {
    if (error.code !== "ENOENT" && !(error instanceof SyntaxError)) throw error;
    if (error instanceof SyntaxError) {
      await rename(progressFile, `${progressFile}.corrupt-${Date.now()}`).catch(() => {});
    }
    const progress = freshProgress(optionOverrides);
    await saveProgress(progress);
    return progress;
  }
}

export async function saveProgress(progress) {
  await mkdir(dataRoot, { recursive: true });
  await writeFile(progressFile, `${JSON.stringify(progress, null, 2)}\n`, "utf8");
}

export function recordAttempt(progress, level, result, keylog = "") {
  const now = new Date().toISOString();
  const previous = progress.levels[level.id] || { stars: 0, attempts: 0 };
  progress.levels[level.id] = {
    ...previous,
    stars: Math.max(previous.stars || 0, result.stars),
    attempts: (previous.attempts || 0) + 1,
    bestKeystrokes: result.isCorrect
      ? Math.min(previous.bestKeystrokes ?? Number.POSITIVE_INFINITY, result.keystrokes)
      : previous.bestKeystrokes,
    bestTime: result.isCorrect
      ? Math.min(previous.bestTime ?? Number.POSITIVE_INFINITY, result.time)
      : previous.bestTime,
    par: level.par,
    firstCompletedAt: result.isCorrect ? previous.firstCompletedAt || now : previous.firstCompletedAt,
    lastPlayedAt: now
  };
  progress.stats.totalKeystrokes += result.keystrokes;
  progress.stats.totalTime += result.time;
  progress.stats.totalAttempts += 1;
  for (const key of keylog) {
    if (/^[a-z.:]$/i.test(key)) {
      progress.stats.commandFrequency[key] = (progress.stats.commandFrequency[key] || 0) + 1;
    }
  }
  const weakness = progress.weakness[level.primaryConcept] || { attempts: 0, failures: 0, lowGrades: 0 };
  weakness.attempts += 1;
  if (!result.isCorrect) weakness.failures += 1;
  if (["C", "D"].includes(result.grade)) weakness.lowGrades += 1;
  weakness.lastPracticedAt = now;
  progress.weakness[level.primaryConcept] = weakness;
  progress.lastLevelId = level.id;
}

export function dataDirectory() {
  return dataRoot;
}
