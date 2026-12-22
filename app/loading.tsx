import { Robot } from "@/components/track";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-svh flex-col items-center justify-center gap-10">
      {/* The ring turns with the robot fixed to its top edge. Reduced motion is handled in globals.css. */}
      <div
        aria-hidden="true"
        className="relative size-[calc(var(--tape)*10)] animate-spin rounded-full border-[length:var(--tape)] border-foreground [animation-duration:3s]"
      >
        <Robot className="absolute left-1/2 top-[calc(var(--tape)/-2)] w-[calc(var(--tape)*2.4+10px)] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="text-lg font-semibold">Loading…</p>
    </div>
  );
}
