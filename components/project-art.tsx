import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

const INK = "fill-foreground";
const RED = "fill-primary";
const FIELD = "fill-background";
const LIGHT = "fill-primary-foreground";

const ART = {
  "oil-seal": (
    <g transform="translate(300 200) scale(0.88)">
      <circle r="176" className={INK} />
      <circle r="148" className={FIELD} />
      <circle r="120" className={INK} />
      <circle r="102" className={RED} />
      <circle r="54" className={FIELD} />
      <g fill="none" strokeWidth="10" className="stroke-foreground">
        <path d="M-226-128v-52h52M174-180h52v52M226 128v52h-52M-174 180h-52v-52" />
      </g>
    </g>
  ),
  poketenashi: (
    <>
      <path d="M0 312h600v88H0z" className={INK} opacity=".14" />
      <path d="M40 330h84l-26 50H8zM190 330h84l-12 50h-92zM340 330h84l8 50h-92zM490 330h84l28 50h-92z" className={FIELD} />
      <g transform="translate(300 46)">
        <path d="M-40 84l-34 74 18 9 28-52zM40 84l36 72-18 10-30-52z" className={INK} />
        <path d="M-48 180h42l-28 132h-34zM4 180h44l22 132H36z" className={INK} />
        <circle cy="38" r="33" className={INK} />
        <path d="M-39 34a39 39 0 0 1 78 0z" className={RED} />
        <rect x="-46" y="31" width="92" height="9" rx="4" className={RED} />
        <path d="M-36 80h72l12 104h-96z" className={RED} />
        <path d="M-39.7 112h79.4l2.1 18h-83.6z" className={LIGHT} />
      </g>
      <path d="M190 74V26h48M362 26h48v48M410 326v48h-48M238 374h-48v-48" fill="none" strokeWidth="10" className="stroke-foreground" />
    </>
  ),
  leakage: (
    <>
      <path d="M-20 136h330a56 56 0 0 1 56 56v230" fill="none" strokeWidth="88" className="stroke-foreground" />
      <rect x="156" y="78" width="32" height="116" rx="6" className={RED} />
      <rect x="308" y="280" width="116" height="32" rx="6" className={RED} />
      <path d="M480 222c23 33 34 50 34 67a34 34 0 0 1-68 0c0-17 11-34 34-67z" className={RED} />
      <path d="M278 238v-36h36M518 202h36v36M554 306v36h-36" fill="none" strokeWidth="10" className="stroke-foreground" />
    </>
  ),
  warehouse: (
    <>
      <path d="M60 40h18v360H60zM291 40h18v360h-18zM522 40h18v360h-18zM40 146h520v16H40zM40 266h520v16H40zM40 384h520v16H40z" className={INK} />
      <path d="M92 76h84v70H92zM322 60h86v86h-86zM420 92h84v54h-84zM92 182h84v84H92zM188 204h84v62h-84zM420 176h84v90h-84zM322 312h86v72h-86z" className={RED} />
      <path d="M188 92h84v54h-84zM322 196h86v70h-86zM92 304h180v80H92zM420 300h84v84h-84z" className={FIELD} />
      <path d="M126 76h16v26h-16zM357 60h16v30h-16zM454 92h16v20h-16zM126 182h16v30h-16zM222 204h16v22h-16zM454 176h16v32h-16zM357 312h16v26h-16z" className={LIGHT} />
    </>
  ),
  invoice: (
    <>
      <path d="M190 34h220v332l-27.5-20-27.5 20-27.5-20-27.5 20-27.5-20-27.5 20-27.5-20-27.5 20z" className={FIELD} />
      <path d="M218 66h96v18h-96zM218 112h164v8H218zM218 142h164v8H218zM218 172h110v8H218z" className={INK} />
      <path d="M218 270h84v14h-84zM330 262h52v30h-52z" className={RED} />
      <path d="M-10 150C100 330 220 210 300 216S500 330 610 150" fill="none" strokeWidth="5" className="stroke-foreground" />
      {[[34, 206, 17], [82, 243, 20], [136, 253, 23], [194, 240, 26], [252, 222, 30], [318, 218, 34], [388, 236, 30], [450, 250, 26], [506, 243, 22], [554, 212, 19]].map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} strokeWidth="5" className="fill-primary-foreground stroke-[oklch(0.22_0.008_106.5)]" />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.22} className={RED} />
        </g>
      ))}
    </>
  ),
  beezleboy: (
    <>
      <path d="M356 52h172a20 20 0 0 1 20 20v84a20 20 0 0 1-20 20h-92l-46 40v-40h-34a20 20 0 0 1-20-20V72a20 20 0 0 1 20-20z" className={RED} />
      <path d="M368 84h148v12H368zM368 112h148v12H368zM368 140h88v12h-88z" className={LIGHT} />
      <ellipse cx="196" cy="142" rx="44" ry="78" transform="rotate(-24 196 142)" className={FIELD} />
      <ellipse cx="262" cy="138" rx="44" ry="78" transform="rotate(18 262 138)" className={FIELD} />
      <clipPath id="bee-body"><ellipse cx="226" cy="268" rx="132" ry="84" /></clipPath>
      <g clipPath="url(#bee-body)">
        <path d="M94 184h264v168H94z" className={INK} />
        <path d="M138 184h34v168h-34zM208 184h34v168h-34z" className={RED} />
      </g>
      <circle cx="318" cy="252" r="13" className={FIELD} />
      <path d="M96 268l-46-16v32z" className={INK} />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export type ArtName = keyof typeof ART;

interface ProjectVisualProps {
  project: Project;
  className?: string;
  sizes: string;
  eager?: boolean;
}

/** The project's screenshot, or a drawing labelled as one. */
export function ProjectVisual({ project, className, sizes, eager }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-muted", className)}>
        <Image
          src={project.image.src}
          alt={`Screenshot of ${project.title}`}
          width={project.image.width}
          height={project.image.height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="size-full object-cover object-top"
        />
      </div>
    );
  }
  if (!project.art) return null;
  return (
    <div className={cn("flex flex-col overflow-hidden bg-muted", className)}>
      <span className="px-4 py-2 text-sm text-muted-foreground">Illustration</span>
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="block min-h-0 w-full flex-1" aria-hidden="true">
        {ART[project.art]}
      </svg>
    </div>
  );
}
