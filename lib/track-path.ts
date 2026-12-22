export type Point = { x: number; y: number };

/** Each turn is where the line lands: it runs vertically to the turn's height, then across to it. */
export function routeTurns(start: Point, turns: Point[]): Point[] {
  const raw = [start];
  for (const turn of turns) {
    raw.push({ x: raw[raw.length - 1].x, y: turn.y }, turn);
  }

  const points: Point[] = [];
  for (const p of raw) {
    const last = points[points.length - 1];
    if (last && Math.hypot(p.x - last.x, p.y - last.y) < 1) continue;
    const prev = points[points.length - 2];
    // A corner between two points on the same straight run would bulge when rounded.
    if (prev && cross(prev, last, p) === 0) points.pop();
    points.push(p);
  }
  return points;
}

const cross = (a: Point, b: Point, c: Point) =>
  (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);

export function roundedPath(points: Point[], radius: number): string {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
    const before = Math.hypot(b.x - a.x, b.y - a.y);
    const after = Math.hypot(c.x - b.x, c.y - b.y);
    const r = Math.min(radius, before / 2, after / 2);
    const inX = b.x - ((b.x - a.x) / before) * r;
    const inY = b.y - ((b.y - a.y) / before) * r;
    const outX = b.x + ((c.x - b.x) / after) * r;
    const outY = b.y + ((c.y - b.y) / after) * r;
    d += ` L ${inX} ${inY} A ${r} ${r} 0 0 ${cross(a, b, c) > 0 ? 1 : 0} ${outX} ${outY}`;
  }
  const end = points[points.length - 1];
  return `${d} L ${end.x} ${end.y}`;
}

/** Last index whose value is at or below `limit`; `values` never decreases. */
export function lastAtOrBelow(values: number[], limit: number): number {
  let low = 0;
  let high = values.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (values[mid] <= limit) low = mid;
    else high = mid - 1;
  }
  return low;
}
