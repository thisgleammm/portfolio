import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Robot } from "@/components/track";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-svh flex-col justify-center gap-14 pb-16 pt-28 lg:gap-20">
        {/* The line breaks off, and picks up again past the gap. */}
        <div aria-hidden="true" className="relative h-[calc(var(--tape)*4)]">
          <div className="absolute left-0 top-1/2 h-[var(--tape)] w-[54%] -translate-y-1/2 bg-foreground" />
          <div className="absolute right-0 top-1/2 h-[var(--tape)] w-[14%] -translate-y-1/2 bg-foreground" />
          <Robot className="absolute left-[54%] top-1/2 w-[calc(var(--tape)*2.4+10px)] -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-14">
          <h1 className="max-w-[14ch] text-[clamp(2.75rem,6.6vw,5.75rem)]">This page is off the line</h1>
          <p className="mt-5 max-w-[46ch] text-xl">It may have moved, been deleted, or never existed.</p>
          <Link href="/" className={buttonVariants({ size: "cta", className: "mt-8" })}>
            Back to home
          </Link>
        </div>
      </main>
    </>
  );
}
