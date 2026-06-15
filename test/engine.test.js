import test from "node:test";
import assert from "node:assert/strict";
import { validateResult } from "../server/engine/validator.js";
import { countKeystrokes, scoreAttempt } from "../server/engine/scorer.js";
import { replaySequence } from "../server/replay/replay-engine.js";

test("validator normalizes line endings and trailing whitespace", () => {
  const level = { expected: "fire\nwater\n", trailingWhitespaceSignificant: false };
  assert.equal(validateResult(level, "fire  \r\nwater\r\n").isCorrect, true);
});

test("validator reports the first changed lines", () => {
  const level = { expected: "fire\nwater\n" };
  const result = validateResult(level, "fire\nearth\n");
  assert.equal(result.isCorrect, false);
  assert.deepEqual(result.diff[0], { line: 2, expected: "water", actual: "earth" });
});

test("scorer applies documented grades and stars", () => {
  assert.deepEqual(scoreAttempt({ isCorrect: true, keystrokes: 9, par: 9 }), { grade: "S", stars: 3 });
  assert.deepEqual(scoreAttempt({ isCorrect: true, keystrokes: 18, par: 9 }), { grade: "B", stars: 2 });
  assert.deepEqual(scoreAttempt({ isCorrect: false, keystrokes: 1, par: 9 }), { grade: "D", stars: 0 });
});

test("keystroke counter treats a terminal control sequence as one key", () => {
  assert.equal(countKeystrokes("dw\u001b[A:wq\r"), 7);
});

test("replay emits ordered timed events", () => {
  assert.deepEqual(replaySequence("dw", 50), [
    { key: "d", at: 0, label: "d" },
    { key: "w", at: 50, label: "w" }
  ]);
});
