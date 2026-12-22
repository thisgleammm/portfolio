import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { TrackWord } from "@/components/track";
import { PROJECTS } from "@/lib/projects";
import { LINKEDIN_URL } from "@/lib/links";

const [LATEST] = PROJECTS;

export function HomeHero() {
  return (
    // Capped by height as well, so the action stays in the first view on short laptops.
    <section className="pt-20 lg:w-[min(98.5%,155svh)] lg:pt-0">
      <TrackWord className="-ml-[4%] block w-[101%] lg:ml-0 lg:w-full" />

      <div className="lg:grid lg:grid-cols-[52.8%_1fr]">
        <div className="max-w-[640px] px-5 pr-14 pt-8 sm:pt-12 lg:pl-14 lg:pr-0 lg:pt-1">
          <h1 className="text-[clamp(2rem,3.3vw,3rem)]">I build systems people actually use.</h1>
          <p className="mt-3 text-lg text-muted-foreground lg:text-[clamp(1rem,1.25vw,1.125rem)]">
            Web apps, mobile apps, and camera systems for production floors.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "cta" })}>
              Open LinkedIn
            </a>
            <Link href="/projects" className="font-semibold underline decoration-2 underline-offset-[6px] hover:text-link-hover">
              See all projects
            </Link>
          </div>
        </div>

        <div className="relative mt-24 self-start px-5 lg:-mt-[21%] lg:px-0 lg:pr-[16.7%]">
          <i
            aria-hidden="true"
            data-track-turn
            className="absolute -top-12 left-[31px] lg:-bottom-16 lg:-left-[calc(var(--tape)*2)] lg:top-auto"
          />
          <Link
            href={`/projects#${LATEST.slug}`}
            className="group relative flex min-h-[320px] flex-col overflow-hidden bg-primary p-6 text-primary-foreground focus-visible:outline-foreground lg:min-h-[222px] lg:p-7"
          >
            <h2 className="text-[clamp(1.75rem,2.25vw,2rem)] lg:max-w-[56%]">{LATEST.title}</h2>
            <p className="mt-3 max-w-[34ch] leading-snug lg:max-w-[54%]">{LATEST.summary}</p>
            <svg
              viewBox="-132 -132 264 264"
              aria-hidden="true"
              className="absolute -bottom-20 -right-6 w-[260px] transition-transform duration-500 ease-out group-hover:rotate-90 lg:-right-8 lg:bottom-auto lg:top-1/2 lg:w-[min(264px,45%)] lg:-translate-y-1/2"
            >
              <circle r="132" fill="oklch(0.22 0.008 106.5)" />
              <circle r="110" className="fill-primary-foreground" />
              <circle r="88" fill="oklch(0.22 0.008 106.5)" />
              <circle r="74" className="fill-primary" />
              <circle r="40" className="fill-primary-foreground" />
              <rect x="-7" y="-104" width="14" height="22" className="fill-primary" />
            </svg>
            <span className="mt-auto pt-4 text-sm">Illustration</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
