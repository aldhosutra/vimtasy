import test from "node:test";
import assert from "node:assert/strict";
import { normalizeRoute, parseRoute } from "../client/router.js";

test("menu routes retain the hash-slash format expected by the parser", () => {
  assert.equal(normalizeRoute("#/chapters"), "#/chapters");
  assert.equal(normalizeRoute("chapters"), "#/chapters");
  assert.equal(normalizeRoute("/"), "#/");
});

test("route parser handles root and nested routes", () => {
  assert.deepEqual(parseRoute("#/"), []);
  assert.deepEqual(parseRoute("#/chapter/3"), ["chapter", "3"]);
});
