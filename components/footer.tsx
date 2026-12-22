"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "@/components/smooth-scroll";
import { buttonVariants } from "@/components/ui/button";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/links";

const SOCIALS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
];

/** The finish zone. Must sit inside a Track, after the last Turn. */
export function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0, easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)) });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const link = "font-semibold underline-offset-[6px] hover:underline focus-visible:outline-primary-foreground";

  return (
    <footer
      data-track-invert
      className="relative mt-24 flex min-h-[640px] flex-col justify-between px-5 pb-8 pt-24 text-primary-foreground before:absolute before:inset-y-0 before:left-1/2 before:-z-20 before:w-screen before:-translate-x-1/2 before:bg-primary lg:min-h-[690px] lg:px-14"
    >
      {/* Finish box: a checkered line, then the bay where the robot parks. */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-[300px] -z-10 h-[calc(var(--tape)*6)] w-[62px] bg-primary-foreground dark:bg-background lg:top-[260px] lg:w-[14.6%]"
      >
        <div className="h-7 bg-primary-foreground bg-[conic-gradient(oklch(0.22_0.008_106.5)_25%,transparent_0_50%,oklch(0.22_0.008_106.5)_0_75%,transparent_0)] bg-[length:28px_28px] max-lg:h-4 max-lg:bg-[length:16px_16px]" />
        <i data-track-turn className="absolute left-1/2 top-[62%]" />
      </div>

      <div className="pr-14 lg:pr-[20%]">
        <h2 className="text-[clamp(3.25rem,8.4vw,6rem)] tracking-[-0.04em]">Let’s talk.</h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "onPrimary", size: "cta" })}
          >
            Open LinkedIn
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="text-lg font-semibold underline decoration-2 underline-offset-[6px] focus-visible:outline-primary-foreground"
          >
            {EMAIL}
          </a>
        </div>
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className={link}>
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span>© {new Date().getFullYear()} Muhammad Gleam Mulyawan</span>
          <button type="button" onClick={scrollToTop} className={`inline-flex items-center gap-2 ${link}`}>
            <ArrowUp aria-hidden="true" className="size-5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
