import test from "node:test";
import assert from "node:assert/strict";
import { chapters, levels } from "../server/levels/index.js";

test("curriculum contains 14 chapters and 160 unique levels", () => {
  assert.equal(chapters.length, 14);
  assert.equal(levels.length, 160);
  assert.equal(new Set(levels.map((level) => level.id)).size, 160);
});

test("all levels satisfy the playable schema", () => {
  for (const level of levels) {
    assert.match(level.id, /^\d+\.\d+$/);
    assert.ok(level.title);
    assert.ok(level.task);
    assert.ok(level.initial.endsWith("\n"), level.id);
    assert.ok(level.expected.endsWith("\n"), level.id);
    assert.ok(Number.isInteger(level.par) && level.par > 0, level.id);
    assert.ok(level.parSolution);
    assert.ok(level.hint);
    assert.ok(level.primaryConcept);
  }
});

test("chapter counts match the design summary", () => {
  assert.deepEqual(
    chapters.map((chapter) => chapter.levelCount),
    [7, 14, 12, 12, 12, 12, 9, 10, 10, 9, 11, 12, 10, 20]
  );
});

test("every official level has a distinct task and file transformation", () => {
  assert.equal(new Set(levels.map((level) => level.task)).size, levels.length);
  assert.equal(new Set(levels.map((level) => level.initial)).size, levels.length);
  assert.equal(new Set(levels.map((level) => level.expected)).size, levels.length);
});
