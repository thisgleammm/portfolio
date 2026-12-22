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
    if (prev && ((prev.x === last.x && last.x === p.x) || (prev.y === last.y && last.y === p.y))) points.pop();
    points.push(p);
  }
  return points;
}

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
    const clockwise = (b.x - a.x) * (c.y - b.y) > (b.y - a.y) * (c.x - b.x);
    d += ` L ${inX} ${inY} A ${r} ${r} 0 0 ${clockwise ? 1 : 0} ${outX} ${outY}`;
  }
  const end = points[points.length - 1];
  return `${d} L ${end.x} ${end.y}`;
}

/**
 * Draws the line through every turn inside `board`.
 * The page inlines this function's source (and the two above) to draw before React loads, so none of them may use
 * anything but their own arguments.
 */
export function drawLine(board: HTMLElement, runIn: number, route = routeTurns, round = roundedPath) {
  const origin = board.getBoundingClientRect();
  const locate = (el: Element): Point => {
    const box = el.getBoundingClientRect();
    return { x: box.left - origin.left, y: box.top - origin.top };
  };
  const lines = board.querySelectorAll<SVGPathElement>("[data-track-line]");
  const tape = parseFloat(getComputedStyle(lines[0]).strokeWidth);

  const word = board.querySelector<SVGPathElement>("[data-track-word]");
  const offset = locate(word?.ownerSVGElement ?? board);
  const scale = word ? word.ownerSVGElement!.getBoundingClientRect().width / 1440 : 1;
  const end = word?.getPointAtLength(word.getTotalLength());
  const start = end
    ? { x: offset.x + end.x * scale, y: offset.y + end.y * scale }
    : locate(board.querySelector("[data-track-start]")!);

  const points = route(start, [...board.querySelectorAll("[data-track-turn]")].map(locate));
  if (!word) points.unshift({ x: -runIn, y: start.y });
  const d = round(points, tape * 2);
  lines.forEach((line) => line.setAttribute("d", d));

  const inverted = board.querySelector("[data-track-invert]");
  if (inverted) {
    const clip = board.querySelector("[data-track-clip]")!;
    clip.setAttribute("y", String(locate(inverted).y));
    clip.setAttribute("height", String(inverted.getBoundingClientRect().height));
  }
  return { d, tape, offset, scale };
}

/** Corners of a path as short straight pieces. Reads absolute M, L, H, V, C and circular A commands. */
export function flatten(d: string): Point[] {
  const points: Point[] = [];
  for (const [, command, args] of d.matchAll(/([A-Z])([^A-Z]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    const a = points[points.length - 1];
    if (command === "H") points.push({ x: n[0], y: a.y });
    else if (command === "V") points.push({ x: a.x, y: n[0] });
    else if (command === "C") {
      for (let i = 1; i <= 40; i++) {
        const t = i / 40;
        const u = 1 - t;
        const mix = (p0: number, p1: number, p2: number, p3: number) =>
          u ** 3 * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t ** 3 * p3;
        points.push({ x: mix(a.x, n[0], n[2], n[4]), y: mix(a.y, n[1], n[3], n[5]) });
      }
    } else if (command === "A") {
      const [r, , , large, sweep, x, y] = n;
      const chord = Math.hypot(x - a.x, y - a.y);
      const lift = (Math.sqrt(Math.max(0, r * r - (chord * chord) / 4)) / chord) * (large === sweep ? -1 : 1);
      const cx = (a.x + x) / 2 - (y - a.y) * lift;
      const cy = (a.y + y) / 2 + (x - a.x) * lift;
      const from = Math.atan2(a.y - cy, a.x - cx);
      let swing = Math.atan2(y - cy, x - cx) - from;
      if (sweep && swing < 0) swing += 2 * Math.PI;
      if (!sweep && swing > 0) swing -= 2 * Math.PI;
      const pieces = Math.ceil(Math.abs(swing) / 0.08);
      for (let i = 1; i <= pieces; i++) {
        const angle = from + (swing * i) / pieces;
        points.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });
      }
    } else points.push({ x: n[0], y: n[1] });
  }
  return points;
}

/** Points `step` apart along straight pieces, the first one `from` in. */
export function walk(pieces: Point[], step: number, from: number): Point[] {
  const points: Point[] = [];
  let next = from;
  let passed = 0;
  for (let i = 1; i < pieces.length; i++) {
    const [a, b] = [pieces[i - 1], pieces[i]];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    for (; next < passed + length; next += step) {
      const t = (next - passed) / length;
      points.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
    passed += length;
  }
  return points;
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
