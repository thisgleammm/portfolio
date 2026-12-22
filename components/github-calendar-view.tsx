"use client";

import * as React from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsViewProps {
  displayWeeks: ContributionDay[][];
}

// --- Hoisted Logic (Rule: js-cache-function-results & rendering-hoist-jsx) ---

const formatContributionDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.toLocaleDateString("en-US", { month: "long" });

  // Add ordinal suffix (st, nd, rd, th)
  const suffix = (day: number) => {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
      case 1:  return "st";
      case 2:  return "nd";
      case 3:  return "rd";
      default: return "th";
    }
  };

  return `${month} ${day}${suffix(day)}.`;
};

const getLevelClass = (level: number) => {
    switch (level) {
        case 1:  return "fill-primary/30";
        case 2:  return "fill-primary/50";
        case 3:  return "fill-primary/75";
        case 4:  return "fill-primary";
        default: return "fill-muted";
    }
};

// --- Skeleton Component (Rule: async-suspense-boundaries) ---

export function GitHubContributionSkeleton() {
    return (
        <div role="status" className="pl-5 pr-16 lg:pl-14 lg:pr-[12.8%]">
            <span className="sr-only">Loading GitHub contributions…</span>
            <div className="h-10 w-2/3 bg-muted" />
            <div className="mt-6 aspect-[27/15] w-full md:aspect-[53/7] bg-muted" />
        </div>
    );
}

// Memoized week column: skips re-render when the shared tooltip state changes.
const WeekColumn = React.memo(function WeekColumn({ week, offset }: { week: ContributionDay[]; offset: number }) {
  return (
    <g transform={`translate(${offset}, 0)`}>
      {week.map((day, dayIdx) => (
        <rect
          key={`${day.date}-${dayIdx}`}
          x={0}
          y={dayIdx * 16}
          width={12}
          height={12}
          data-date={day.date}
          data-count={day.count}
          className={getLevelClass(day.level)}
        >
          <title>{`${day.count === 0 ? "No" : day.count} contributions on ${formatContributionDate(day.date)}`}</title>
        </rect>
      ))}
    </g>
  );
});

export const GitHubContributionView = React.memo(function GitHubContributionView({ displayWeeks }: ContributionsViewProps) {
  const [tip, setTip] = React.useState<{ x: number; y: number; text: string } | null>(null);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  // Single delegated listener instead of ~370 per-cell tooltip instances.
  const onMove = (e: React.MouseEvent) => {
    const t = e.target as SVGRectElement;
    if (t.tagName !== "rect" || !t.dataset.date) {
      setTip((prev) => (prev ? null : prev));
      return;
    }
    const wrap = wrapRef.current;
    if (!wrap) return;
    const box = wrap.getBoundingClientRect();
    const count = Number(t.dataset.count);
    setTip({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: e.clientY - box.top,
      text: `${count === 0 ? "No" : count} contributions on ${formatContributionDate(t.dataset.date)}`,
    });
  };

  // Phones stack the two halves of the year, so every square stays readable without scrolling sideways.
  const half = Math.ceil(displayWeeks.length / 2);

  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={() => setTip(null)} className="relative">
      <div className="space-y-3 md:flex md:space-y-0">
        {[displayWeeks.slice(0, half), displayWeeks.slice(half)].map((weeks, idx) => (
          <svg
            key={idx}
            viewBox={`0 0 ${weeks.length * 16} ${7 * 16}`}
            className="block h-auto w-full"
            style={{ flex: `${weeks.length} 0 0`, maxWidth: `${(weeks.length / half) * 100}%` }}
          >
            {weeks.map((week, weekIdx) => (
              <WeekColumn key={weekIdx} week={week} offset={weekIdx * 16} />
            ))}
          </svg>
        ))}
      </div>
      {tip && (
        <div
          className="absolute z-10 w-max max-w-full bg-foreground text-background px-3 py-1.5 pointer-events-none"
          // Shifting by the same share as its position keeps it inside the calendar at both ends.
          style={{ left: `${tip.x}%`, top: tip.y - 10, transform: `translate(-${tip.x}%, -100%)` }}
        >
          <p className="text-sm font-semibold">{tip.text}</p>
        </div>
      )}
    </div>
  );
});
