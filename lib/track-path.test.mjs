// Run: node --test lib/track-path.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { drawLine, flatten, lastAtOrBelow, roundedPath, routeTurns, walk } from "./track-path.ts";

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

test("arcs bend to the side the path asks for", () => {
  const middle = (d) => { const p = flatten(d); return p[p.length >> 1]; };
  // Quarter circles of radius 10 from (10, 0) to (0, 10), one around the origin and one around (10, 10).
  assert.ok(Math.hypot(middle("M 10 0 A 10 10 0 0 1 0 10").x, middle("M 10 0 A 10 10 0 0 1 0 10").y) > 9.99);
  assert.ok(Math.hypot(middle("M 10 0 A 10 10 0 0 0 0 10").x, middle("M 10 0 A 10 10 0 0 0 0 10").y) < 4.5);
  // The long way round the origin passes the far side.
  assert.ok(middle("M 10 0 A 10 10 0 1 0 0 10").x < -6);
});

test("walks at an even pace across corners", () => {
  const points = walk(flatten("M 0 0 H 10 V 10"), 4, 2);
  assert.deepEqual(points, [{ x: 2, y: 0 }, { x: 6, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 4 }, { x: 10, y: 8 }]);
});

test("the inlined functions use nothing but their arguments", () => {
  const box = (left, top) => ({ getBoundingClientRect: () => ({ left, top, width: 100, height: 9 }), setAttribute(k, v) { this[k] = v; } });
  const line = box(0, 0);
  const found = { "[data-track-start]": box(100, 50), "[data-track-clip]": box(0, 0), "[data-track-invert]": box(0, 300) };
  const all = { "[data-track-line]": [line], "[data-track-turn]": [box(20, 200)] };
  const board = { ...box(0, 0), querySelector: (q) => found[q] ?? null, querySelectorAll: (q) => all[q] };
  const run = new Function("board", "getComputedStyle", `return (${drawLine})(board, 500, ${routeTurns}, ${roundedPath})`);
  const { d } = run(board, () => ({ strokeWidth: "10px" }));
  assert.equal(line.d, d);
  assert.equal(d, "M -500 50 L 80 50 A 20 20 0 0 1 100 70 L 100 180 A 20 20 0 0 1 80 200 L 20 200");
  assert.equal(found["[data-track-clip]"].y, "300");
});

test("finds the furthest reachable sample", () => {
  assert.equal(lastAtOrBelow([0, 0, 5, 5, 9], 5), 3);
  assert.equal(lastAtOrBelow([3, 4], 1), 0);
  assert.equal(lastAtOrBelow([0, 1, 2], 99), 2);
});
