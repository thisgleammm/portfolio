import Link from "next/link";
import { ProjectVisual } from "@/components/project-art";
import { Turn } from "@/components/track";
import { cn } from "@/lib/utils";
import { PROJECTS, type Project } from "@/lib/projects";

// The newest one is already in the hero.
const [, OIL_SEAL, SAFETY, LEAKAGE, WORKSHOP, ...REST] = PROJECTS;

function ProjectText({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("mt-6 lg:mt-0", className)}>
      <h3 className="text-[clamp(1.75rem,2.7vw,2.4rem)]">
        <Link href={`/projects#${project.slug}`} className="hover:text-link-hover">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 font-semibold">
        {project.context}, {project.year}
      </p>
      <p className="mt-4 max-w-[46ch] text-lg">{project.summary}</p>
      <p className="mt-4 text-muted-foreground">{project.tech.join(", ")}</p>
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects">
      <div className="pl-16 pr-5 pt-24 lg:grid lg:grid-cols-[43%_1fr] lg:gap-x-[11.2%] lg:pl-14 lg:pr-14 lg:pt-16">
        <h2 className="text-[clamp(2.5rem,4.2vw,3.75rem)] lg:col-start-1 lg:row-start-1">Recent work</h2>
        <ProjectVisual
          project={OIL_SEAL}
          sizes="(min-width: 1024px) 42vw, 80vw"
          className="mt-8 aspect-[4/3] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:aspect-[5/4]"
        />
        <ProjectText project={OIL_SEAL} className="lg:col-start-1 lg:row-start-2 lg:mt-16" />
      </div>

      <Turn at="right" lg="left" />

      <div className="pl-5 pr-16 lg:grid lg:grid-cols-[1fr_48.5%] lg:gap-x-[4%] lg:pl-[13.9%] lg:pr-14">
        <ProjectVisual
          project={SAFETY}
          sizes="(min-width: 1024px) 42vw, 80vw"
          className="aspect-[4/3] lg:order-2 lg:aspect-[3/2]"
        />
        <ProjectText project={SAFETY} className="lg:pt-10" />
      </div>

      <div className="mt-20 pl-5 pr-16 lg:mt-28 lg:grid lg:grid-cols-[48.5%_1fr] lg:gap-x-[4%] lg:pl-[13.9%] lg:pr-14">
        <ProjectVisual project={LEAKAGE} sizes="(min-width: 1024px) 42vw, 80vw" className="aspect-[4/3] lg:aspect-[8/5]" />
        <ProjectText project={LEAKAGE} className="lg:pt-10" />
      </div>

      <Turn at="left" lg="right" />

      <div className="pl-16 pr-5 lg:pl-14 lg:pr-[12.8%]">
        <div className="lg:grid lg:grid-cols-[62%_1fr] lg:gap-x-[4%]">
          <ProjectVisual project={WORKSHOP} sizes="(min-width: 1024px) 53vw, 80vw" className="aspect-video" />
          <ProjectText project={WORKSHOP} className="lg:pt-4" />
        </div>

        <ul className="mt-16 border-b-2 border-foreground lg:mt-24">
          {REST.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects#${project.slug}`}
                className="group grid gap-x-6 gap-y-1 border-t-2 border-foreground py-5 transition-colors hover:text-link-hover lg:grid-cols-[64px_1.25fr_1fr_1.5fr] lg:items-baseline"
              >
                <span className="tabular-nums text-muted-foreground max-lg:order-2">{project.year}</span>
                <span className="text-xl font-bold tracking-tight">{project.title}</span>
                <span className="text-muted-foreground max-lg:order-3 max-lg:empty:hidden">{project.context}</span>
                <span className="text-muted-foreground max-lg:order-4">{project.tech.join(", ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
