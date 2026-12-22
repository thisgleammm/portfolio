// Run: node --test lib/track-path.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { lastAtOrBelow, roundedPath, routeTurns } from "./track-path.ts";

test("runs down, then across, for each turn", () => {
  const points = routeTurns({ x: 100, y: 0 }, [{ x: 20, y: 50 }, { x: 100, y: 90 }]);
  assert.deepEqual(points, [
    { x: 100, y: 0 },
    { x: 100, y: 50 },
    { x: 20, y: 50 },
    { x: 20, y: 90 },
    { x: 100, y: 90 },
  ]);
});

test("a turn in the same column adds no corner", () => {
  const points = routeTurns({ x: 10, y: 0 }, [{ x: 10, y: 50 }, { x: 10, y: 90 }]);
  assert.deepEqual(points, [{ x: 10, y: 0 }, { x: 10, y: 90 }]);
  assert.equal(roundedPath(points, 20), "M 10 0 L 10 90");
});

test("corners shrink to fit short runs and bend the right way", () => {
  const d = roundedPath([{ x: 0, y: 0 }, { x: 0, y: 100 }, { x: 10, y: 100 }], 60);
  assert.equal(d, "M 0 0 L 0 95 A 5 5 0 0 0 5 100 L 10 100");
});

test("finds the furthest reachable sample", () => {
  assert.equal(lastAtOrBelow([0, 0, 5, 5, 9], 5), 3);
  assert.equal(lastAtOrBelow([3, 4], 1), 0);
  assert.equal(lastAtOrBelow([0, 1, 2], 99), 2);
});
