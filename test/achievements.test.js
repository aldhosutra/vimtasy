import test from "node:test";
import assert from "node:assert/strict";
import { checkAchievements } from "../server/achievements/index.js";
import { freshProgress } from "../server/engine/progress.js";
import { levels } from "../server/levels/index.js";

test("achievement checking unlocks and deduplicates first completion", () => {
  const progress = freshProgress();
  progress.levels["1.1"] = { stars: 1, bestKeystrokes: 2, par: 2 };
  const first = checkAchievements(progress, levels);
  assert.ok(first.some((item) => item.id === "first-clear"));
  assert.ok(first.some((item) => item.id === "first-par"));
  assert.equal(checkAchievements(progress, levels).length, 0);
});
