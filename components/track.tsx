"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { drawLine, flatten, lastAtOrBelow, roundedPath, routeTurns, walk, type Point } from "@/lib/track-path";

// The run-in is drawn this far past the left edge so the line meets it on any screen width.
const RUN_IN = 3000;
const SAMPLE_STEP = 4;

// One stroke that writes "gleam" on a 1440 x 640 board.
const WORD = `M -${RUN_IN} 214 H 262 A 112 112 0 1 1 261.9 214 A 112 112 0 0 1 374 326 V 512 A 96 96 0 0 1 278 608 C 200 608 176 540 250 506 C 380 446 520 380 548 210 C 566 96 556 40 516 40 C 476 40 470 110 470 220 V 350 C 470 410 498 438 540 438 C 590 438 604 330 664 330 H 838 C 838 262 794 214 730 214 C 664 214 616 262 616 326 C 616 392 664 438 730 438 C 800 438 850 420 880 326 A 112 112 0 1 1 1104 326 A 112 112 0 1 1 880 326 A 112 112 0 0 1 1104 326 V 380 C 1104 418 1118 438 1142 438 C 1172 438 1172 400 1172 326 C 1172 252 1194 214 1232 214 C 1270 214 1284 246 1284 306 V 438 V 306 C 1284 246 1306 214 1342 214 C 1380 214 1394 246 1394 306`;
const WORD_START = 70;
const WORD_PIECES = flatten(WORD);

// Draws the line while the page is still loading; the effect in Track takes over once React is ready.
const DRAW_EARLY = `(board => new ResizeObserver((_, observer) => {
  if ("trackReady" in board.dataset) observer.disconnect();
  else if (board.offsetWidth) (${drawLine})(board, ${RUN_IN}, ${routeTurns}, ${roundedPath});
}).observe(board))(document.currentScript.parentElement)`;

/** A racing line follower from above, facing right: two rear wheels, and a crescent of line sensors on a neck. */
export function Robot({ className }: { className?: string }) {
  return (
    <svg viewBox="-52 -52 104 104" className={className} aria-hidden="true">
      <path d="M-40-38h14v76h-14z" className="fill-foreground" />
      <g strokeWidth="3" className="fill-primary-foreground stroke-foreground">
        <rect x="-49.5" y="-50.5" width="33" height="17" rx="5" />
        <rect x="-49.5" y="33.5" width="33" height="17" rx="5" />
      </g>
      {/* Outlined so the board still shows in a crimson zone. */}
      <path
        d="M-46-19h34l16 12h30.6a26 26 0 0 0-20.6-18l5-16a42 42 0 0 1 0 82l-5-16a26 26 0 0 0 20.6-18H4l-16 12h-34z"
        strokeWidth="2.5"
        strokeLinejoin="round"
        className="fill-primary stroke-foreground"
      />
      <rect x="-42" y="-13" width="18" height="26" rx="3" className="fill-foreground" />
      <rect x="-19" y="-8" width="13" height="16" rx="2" className="fill-primary-foreground" />
      <path
        d="M27.7-29.2h.01M39.5-15.8h.01M42.5 0h.01M39.5 15.8h.01M27.7 29.2h.01"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-primary-foreground"
      />
    </svg>
  );
}

export function TrackWord({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 640" className={cn("relative -z-10 overflow-visible", className)} aria-hidden="true">
      <rect x={-RUN_IN} y="140" width={RUN_IN + 118} height="148" className="fill-primary/25" />
      <rect x="118" y="140" width="96" height="148" className="fill-primary/25 lg:hidden" />
      <path
        data-track-word
        d={WORD}
        fill="none"
        strokeLinejoin="round"
        className="stroke-foreground"
        style={{ strokeWidth: "var(--tape)", vectorEffect: "non-scaling-stroke" }}
      />
    </svg>
  );
}

const COLUMN = { left: "left-[31px]", right: "left-[calc(100%-31px)]" };
const COLUMN_LG = { left: "lg:left-[7.6%]", center: "lg:left-1/2", right: "lg:left-[92.7%]" };

interface TurnProps {
  /** Column the line runs down after this point, on phones and tablets. */
  at: keyof typeof COLUMN;
  /** The same, on wide screens. */
  lg: keyof typeof COLUMN_LG;
  className?: string;
}

/** Space between two sections in which the line crosses to another column. */
export function Turn({ at, lg, className }: TurnProps) {
  return (
    <div aria-hidden="true" className={cn("relative h-28 lg:h-40", className)}>
      <i data-track-turn className={cn("absolute top-1/2", COLUMN[at], COLUMN_LG[lg])} />
    </div>
  );
}

/** Start box for pages that do not open with the word. Must come before every Turn. */
export function TrackStart() {
  return (
    <div aria-hidden="true" className="relative h-28 lg:h-52">
      <div className="absolute bottom-0 right-[calc(100%-calc(var(--tape)*4))] -z-20 h-[calc(var(--tape)*5)] w-screen bg-primary/25" />
      <i data-track-start className="absolute bottom-[calc(var(--tape)*2.5)] left-[calc(100%-31px)] lg:left-[92.7%]" />
    </div>
  );
}

type Course = { points: Point[]; wordEnd: number; deepest: number[]; tape: number };

/**
 * Draws one line through every turn inside it and sends the robot along that line as the page scrolls.
 * An element with `data-track-invert` is a crimson zone, in which the line is light.
 */
export function Track({ children }: { children: React.ReactNode }) {
  const boardRef = React.useRef<HTMLDivElement>(null);
  const robotRef = React.useRef<HTMLDivElement>(null);
  const clipId = React.useId();

  React.useEffect(() => {
    const board = boardRef.current!;
    const robot = robotRef.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let course: Course | null = null;
    let position = 0;
    let heading = 0;
    let speed = 0;
    let frame = 0;
    let last = 0;

    const measure = () => {
      const { d, tape, offset, scale } = drawLine(board, RUN_IN);
      const line = flatten(d);
      let points: Point[] = [];
      if (board.querySelector("[data-track-word]")) {
        // On phones the word starts off-screen, so move the start until the whole robot shows.
        const wordStart = Math.max(WORD_START, (robot.offsetWidth / 2 + 4 - offset.x) / scale);
        const pieces = WORD_PIECES.map((p) => ({ x: offset.x + p.x * scale, y: offset.y + p.y * scale }));
        points = walk(pieces, SAMPLE_STEP, (RUN_IN + wordStart) * scale);
      }
      const wordEnd = points.length;
      points = points.concat(walk(line, SAMPLE_STEP, wordEnd ? 0 : RUN_IN + tape * 2));

      // The word doubles back on itself, so only the line after it counts as depth.
      let depth = -Infinity;
      const deepest = points.map((p, i) => (depth = i < wordEnd ? depth : Math.max(depth, p.y)));
      // Content that loads further down must not move a robot that is still on the word.
      if (course) position = position < course.wordEnd ? (position / course.wordEnd) * wordEnd : position + wordEnd - course.wordEnd;
      course = { points, wordEnd, deepest, tape };
      board.dataset.trackReady = "";
      place();
    };

    const place = () => {
      const { points } = course!;
      const at = Math.max(0, Math.min(position, points.length - 1));
      const [a, b] = [points[Math.floor(at)], points[Math.ceil(at)]];
      const x = a.x + (b.x - a.x) * (at % 1);
      const y = a.y + (b.y - a.y) * (at % 1);
      robot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${heading}rad)`;
      robot.style.visibility = "visible";
    };

    const drive = (now: number) => {
      const { points, wordEnd, deepest, tape } = course!;
      // A frame's timestamp can be older than the performance.now() taken in wake().
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;

      // The robot aims for a point just below mid-screen, and for the finish once the page ends.
      const height = window.innerHeight;
      const scrollable = document.documentElement.scrollHeight - height;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 1;
      const top = -board.getBoundingClientRect().top;
      const target = lastAtOrBelow(deepest, top + height * (0.6 + 0.4 * progress));

      // Left behind out of sight, it rejoins at the edge of the screen instead of racing through the page.
      const { y } = points[Math.min(Math.round(position), points.length - 1)];
      const margin = robot.offsetHeight;
      if (y < top - margin) position = Math.max(position, lastAtOrBelow(deepest, top - margin));
      if (y > top + height + margin) position = Math.min(position, lastAtOrBelow(deepest, top + height + margin));

      const gap = target - position;
      const limit = (tape * (position < wordEnd && window.scrollY < 40 ? 18 : 36)) / SAMPLE_STEP;
      // Easing four times as fast as it closes the gap is what stops it from overshooting.
      speed += (Math.max(-limit, Math.min(limit, gap * 2)) - speed) * Math.min(1, dt * 8);
      position += speed * dt;

      const at = Math.max(1, Math.min(points.length - 2, Math.round(position)));
      const [a, b] = [points[at - 1], points[at + 1]];
      const forward = Math.atan2(b.y - a.y, b.x - a.x) + (speed < 0 ? Math.PI : 0);
      const swing = Math.atan2(Math.sin(forward - heading), Math.cos(forward - heading));
      heading += swing * Math.min(1, dt * 14);
      place();

      frame = Math.abs(gap) > 0.5 || Math.abs(swing) > 0.02 ? requestAnimationFrame(drive) : 0;
    };

    const wake = () => {
      if (frame || !course || still.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(drive);
    };

    const observer = new ResizeObserver(() => {
      // Leaving the page removes the board before this effect is cleaned up.
      if (!board.isConnected) return;
      measure();
      wake();
    });
    observer.observe(board);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  const line = {
    fill: "none",
    style: { strokeWidth: "var(--tape)" },
    "data-track-line": "",
    // The path is drawn before React loads, so React finds an attribute it did not write.
    suppressHydrationWarning: true,
  };

  return (
    <div ref={boardRef} className="relative isolate mx-auto w-full max-w-[1440px]">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible">
        <clipPath id={clipId}>
          <rect data-track-clip x={-RUN_IN} width={RUN_IN * 3} suppressHydrationWarning />
        </clipPath>
        <path {...line} className="stroke-foreground" />
        <path {...line} clipPath={`url(#${clipId})`} className="stroke-primary-foreground" />
      </svg>
      {children}
      <div
        ref={robotRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-0 z-10 w-[calc(var(--tape)*2.4+10px)] will-change-transform"
      >
        <Robot className="block w-full" />
      </div>
      <script
        // Only the server's HTML runs it. React warns about a runnable script when it renders one in the browser.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: DRAW_EARLY }}
      />
    </div>
  );
}
