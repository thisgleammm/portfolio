import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

const INK = "fill-foreground";
const RED = "fill-primary";
const FIELD = "fill-background";
const LIGHT = "fill-primary-foreground";

interface DetectionProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  /** Puts the label beside the box instead of on top. */
  side?: boolean;
  /** Ink instead of crimson, for a part that passes. */
  ok?: boolean;
}

/** A detector's bounding box. */
function Detection({ x, y, width, height, label, side, ok }: DetectionProps) {
  const tagX = side ? x + width : x - 3;
  const tagY = side ? y - 3 : y - 32;
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill="none" strokeWidth="6" className={ok ? "stroke-foreground" : "stroke-primary"} />
      <rect x={tagX} y={tagY} width={label.length * 12 + 26} height="32" className={ok ? INK : RED} />
      <text x={tagX + 9} y={tagY + 23} fontSize="22" fontWeight="700" className={ok ? FIELD : LIGHT}>
        {label}
      </text>
    </>
  );
}

/** An oil seal at an angle, 200 units wide. Its front shows the spring; reversed, it shows a flat face. */
function OilSeal({ x, y, reversed }: { x: number; y: number; reversed?: boolean }) {
  const ring = (size: number, className: string) => <ellipse rx={100 * size} ry={74 * size} className={className} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(32) scale(0.68)`}>
      <path d="M91 31l-18 29A100 74 0 0 1-109-2l18-29A100 74 0 0 1 91 31z" className={INK} />
      {ring(0.92, FIELD)}
      {ring(0.86, INK)}
      {!reversed && (
        <ellipse rx="71" ry="52.5" fill="none" strokeWidth="10" strokeDasharray="5 4" className="stroke-background" />
      )}
      {ring(0.6, FIELD)}
      {ring(0.54, INK)}
      {ring(0.44, FIELD)}
    </g>
  );
}

const ART = {
  // A tilted camera over two parts on a line. The seal on the second part is reversed.
  "oil-seal": (
    <>
      <path d="M487 78L30 130v202h422z" className={FIELD} opacity=".6" />
      <path d="M0 332h600v68H0z" className={INK} opacity=".14" />
      <path d="M30 332h540v16H30z" className={INK} />
      {[80, 190, 300, 410, 520].map((x) => (
        <g key={x}>
          <circle cx={x} cy="366" r="13" className={INK} />
          <circle cx={x} cy="366" r="5" className={FIELD} />
        </g>
      ))}
      <path
        d="M94 268h92v22h34v42H60v-42h34zM299 268h92v22h34v42H265v-42h34z"
        strokeWidth="6"
        className="fill-background stroke-foreground"
      />
      <OilSeal x={150} y={208} />
      <OilSeal x={355} y={208} reversed />
      <path d="M512-20h14v70h-14z" className={INK} />
      <g transform="translate(515 62) rotate(-30)">
        <path d="M-14-22h58v44h-58zM-32-13h20v26h-20z" className={INK} />
        <circle cx="30" cy="-8" r="5" className={RED} />
      </g>
      <Detection x={55} y={141} width={170} height={138} label="OK" ok />
      <Detection x={260} y={141} width={170} height={138} label="NG" />
    </>
  ),
  // A worker outside the marked walkway, looking at a phone.
  poketenashi: (
    <>
      <path d="M0 236h600v164H0z" className={INK} opacity=".14" />
      <path d="M176 236h78L222 400H46z" className={FIELD} />
      <path d="M176 236h10L64 400H46zM244 236h10L222 400h-18z" className={INK} />
      <path d="M196 262h34l-3 14h-41zM176 298h46l-4 20h-56zM150 346h62l-6 28h-76z" className={INK} opacity=".3" />
      <g transform="translate(-38)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" className="stroke-foreground">
          <path d="M398 152l-34 38-10 34" strokeWidth="17" />
          <path d="M392 222l-12 62-42 48" strokeWidth="27" />
          <path d="M336 336l15 15" strokeWidth="17" />
          <path d="M400 222l32 58 6 62" strokeWidth="27" />
          <path d="M438 350h24" strokeWidth="17" />
          <path d="M404 152l-7 58" strokeWidth="54" />
        </g>
        <g transform="translate(414 98) rotate(16)">
          <circle r="25" className={INK} />
          <path d="M-30-5a30 30 0 0 1 60 0h12v9h-72z" className={RED} />
        </g>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M404 156l14 44 38-26" strokeWidth="27" className="stroke-muted" />
          <path d="M404 156l14 44 38-26" strokeWidth="17" className="stroke-foreground" />
        </g>
        <rect x="-8" y="-17" width="16" height="34" rx="3" transform="translate(465 157) rotate(18)" strokeWidth="4" className="fill-background stroke-foreground" />
        <Detection x={316} y={56} width={172} height={312} label="Off walkway" />
        <Detection x={444} y={130} width={42} height={54} label="Phone" side />
      </g>
    </>
  ),
  // A front fork under water in a pressurised tank. Air escapes at the seal between its two tubes.
  leakage: (
    <g transform="translate(42 28) scale(0.86)">
      <path d="M62 118q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 36 0V372H62z" className={INK} opacity=".14" />
      <path d="M62 118q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 36 0" fill="none" strokeWidth="5" className="stroke-foreground" />
      <path d="M50 72h500v312H50zM62 84v288h476V84z" fillRule="evenodd" className={INK} />
      <path d="M474 60h12v14h-12z" className={INK} />
      <circle cx="480" cy="42" r="21" strokeWidth="6" className="fill-background stroke-foreground" />
      <path d="M480 42l9-10" strokeWidth="5" strokeLinecap="round" className="stroke-primary" />
      <g transform="translate(300 274) rotate(-18) scale(0.92)">
        <path d="M10-14h180v28H10z" strokeWidth="5" className="fill-background stroke-foreground" />
        <path d="M26-6h150v5H26z" className={INK} opacity=".3" />
        <path d="M186-19h20v38h-20z" className={INK} />
        <path d="M-150 20h26v24h-26zM-84 20h26v24h-26z" className={INK} />
        <path d="M-196-26H0v52h-196z" className={INK} />
        <path d="M-160-14h146v6h-146z" className={FIELD} opacity=".5" />
        <path d="M-6-32h22v64H-6z" className={INK} />
        <circle cx="-204" r="32" className={INK} />
        <circle cx="-204" r="14" className={FIELD} />
      </g>
      <g strokeWidth="4" className="fill-primary-foreground stroke-[oklch(0.22_0.008_106.5)]">
        {[[302, 242, 6], [314, 228, 8], [294, 220, 9], [310, 204, 11], [286, 194, 8], [328, 188, 9], [300, 174, 13], [324, 160, 8], [280, 160, 10], [306, 144, 9]].map(([cx, cy, r]) => (
          <circle key={cy + cx * 1000} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <Detection x={258} y={128} width={92} height={122} label="Leak" side />
    </g>
  ),
  // A tray of 5 x 8 rods from above, each holding a ring. One rod is bare and one ring is the wrong size.
  "cushion-unit": (
    <>
      <rect x="50" y="81" width="406" height="256" strokeWidth="10" className="fill-background stroke-foreground" />
      {Array.from({ length: 40 }, (_, slot) => {
        const ring = slot === 2 ? 0 : slot === 31 ? 12 : 19;
        return (
          <g key={slot} transform={`translate(${78 + (slot % 8) * 50} ${109 + Math.floor(slot / 8) * 50})`}>
            <circle r={ring} className={INK} />
            <circle r={ring * 0.6} className={FIELD} />
            <circle r="5" className={INK} />
          </g>
        );
      })}
      <Detection x={154} y={85} width={48} height={48} label="Missing" />
      <Detection x={404} y={235} width={48} height={48} label="Wrong" side />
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
