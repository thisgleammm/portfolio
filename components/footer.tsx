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

  const link = "font-semibold underline-offset-[6px] hover:underline";

  return (
    <footer data-track-invert className="relative mt-24">
      <div className="relative px-5 pb-14 pr-14 pt-11 text-primary-foreground before:absolute before:inset-y-0 before:left-1/2 before:-z-20 before:w-screen before:-translate-x-1/2 before:bg-primary lg:grid lg:grid-cols-[42%_1fr] lg:items-center lg:py-16 lg:pl-14 lg:pr-[14%]">
        <h2 className="text-[clamp(3.25rem,6.7vw,6rem)] leading-none tracking-[-0.04em]">Let’s talk.</h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-0">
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

      {/* The finish line spans the page, and the robot parks among the links behind it. */}
      <div className="relative before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-primary-foreground dark:before:bg-background">
        <div
          aria-hidden="true"
          className="relative left-1/2 -z-10 h-4 w-screen -translate-x-1/2 bg-primary-foreground bg-[conic-gradient(oklch(0.22_0.008_106.5)_25%,transparent_0_50%,oklch(0.22_0.008_106.5)_0_75%,transparent_0)] bg-[length:16px_16px] lg:h-7 lg:bg-[length:28px_28px]"
        />
        <div className="relative space-y-3 py-6 pl-5 pr-14 lg:grid lg:min-h-[108px] lg:grid-cols-[42%_1fr] lg:items-center lg:space-y-0 lg:pl-14 lg:pr-[14%]">
          <i aria-hidden="true" data-track-turn className="absolute left-[calc(100%-31px)] top-1/2 lg:left-[92.7%]" />
          <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:gap-x-8">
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
      </div>
    </footer>
  );
}
