import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ProjectVisual } from "@/components/project-art";
import { Track, TrackStart, Turn } from "@/components/track";
import { GITHUB_URL } from "@/lib/links";
import { PROJECTS, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Projects",
  description: "Eleven software projects, from computer vision systems for production floors to web and mobile apps.",
};

const [CUSHION_UNIT, OIL_SEAL, SAFETY, LEAKAGE, WORKSHOP, WAREHOUSE, INVOICE, CATERING, LEARNING, TWEET_BOT, MUSIC_BOT] =
  PROJECTS;

const LINK = "font-semibold underline decoration-2 underline-offset-[6px] hover:text-link-hover";

interface EntryProps {
  project: Project;
  sizes: string;
  /** Aspect ratio and column of the picture. */
  visual: string;
  className?: string;
  text?: string;
  title?: string;
}

function Entry({ project, sizes, visual, className, text, title = "text-[clamp(2rem,3.4vw,3rem)]" }: EntryProps) {
  return (
    <article id={project.slug} className={cn("scroll-mt-24", className)}>
      <ProjectVisual project={project} sizes={sizes} className={visual} />
      <div className={cn("mt-6", text)}>
        <div>
          <h2 className={title}>{project.title}</h2>
          <p className="mt-3 font-semibold">{[project.context, project.year].filter(Boolean).join(", ")}</p>
        </div>
        <div className="mt-4">
          <p className="max-w-[52ch] text-lg">{project.summary}</p>
          <p className="mt-4 text-muted-foreground">{project.tech.join(", ")}</p>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={cn("mt-5 inline-block", LINK)}>
              Source code<span className="sr-only"> of {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <Track>
        <main>
          <TrackStart />
          <div className="pl-5 pr-16 pt-8 lg:pl-14 lg:pr-[12.8%]">
            <h1 className="text-[clamp(3rem,6.6vw,5.75rem)]">Projects</h1>
            <p className="mt-5 max-w-[52ch] text-xl">
              A curated selection of systems and applications I’ve engineered, focusing on performance, impact, and
              technical depth.
            </p>
            <Entry
              project={CUSHION_UNIT}
              sizes="(min-width: 1024px) 52vw, 80vw"
              className="mt-14 lg:mt-20 lg:grid lg:grid-cols-[62%_1fr] lg:gap-x-[4%]"
              visual="aspect-[4/3] lg:aspect-[3/2]"
              text="lg:mt-0 lg:self-end"
            />
          </div>

          <Turn at="left" lg="center" />

          <Entry
            project={OIL_SEAL}
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="pl-16 pr-5 lg:grid lg:grid-cols-[43%_1fr] lg:gap-x-[14%] lg:pl-14 lg:pr-14"
            visual="aspect-[4/3] lg:aspect-[6/5]"
            text="lg:mt-16"
          />

          <Turn at="right" lg="left" />

          <Entry
            project={SAFETY}
            sizes="(min-width: 1024px) 50vw, 80vw"
            className="pl-5 pr-16 lg:grid lg:grid-cols-[1fr_61%] lg:gap-x-[4%] lg:pl-[13.9%] lg:pr-14"
            visual="aspect-[4/3] lg:order-2 lg:aspect-[3/2]"
            text="lg:mt-0"
          />

          <Entry
            project={LEAKAGE}
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="mt-20 pl-5 pr-16 lg:mt-28 lg:grid lg:grid-cols-[52%_1fr] lg:gap-x-[5%] lg:pl-[13.9%] lg:pr-14"
            visual="aspect-[4/3] lg:aspect-[3/2]"
            text="lg:mt-0 lg:self-end"
          />

          <Turn at="left" lg="right" />

          <Entry
            project={WORKSHOP}
            sizes="(min-width: 1024px) 84vw, 80vw"
            className="pl-16 pr-5 lg:pl-14 lg:pr-[12.8%]"
            visual="aspect-video"
            text="lg:mt-9 lg:grid lg:grid-cols-[38%_1fr] lg:gap-x-[4%] lg:[&>div]:mt-0"
          />

          <Turn at="right" lg="center" />

          <div className="grid gap-y-20 pl-5 pr-16 lg:grid-cols-[43%_1fr] lg:gap-x-[14%] lg:pl-14 lg:pr-14">
            {[WAREHOUSE, INVOICE].map((project) => (
              <Entry
                key={project.slug}
                project={project}
                sizes="(min-width: 1024px) 40vw, 80vw"
                visual="aspect-[3/2]"
                title="text-[clamp(1.75rem,2.7vw,2.4rem)]"
              />
            ))}
          </div>

          <Turn at="left" lg="left" />

          <Entry
            project={CATERING}
            sizes="(min-width: 1024px) 36vw, 80vw"
            className="pl-16 pr-5 lg:grid lg:grid-cols-[45%_1fr] lg:gap-x-[5%] lg:pl-[13.9%] lg:pr-14"
            visual="aspect-[31/33]"
            text="lg:mt-0 lg:self-center"
            title="text-[clamp(1.75rem,2.7vw,2.4rem)]"
          />

          <Turn at="right" lg="right" />

          <div className="pl-5 pr-16 lg:pl-14 lg:pr-[12.8%]">
            <Entry
              project={LEARNING}
              sizes="(min-width: 1024px) 46vw, 80vw"
              className="lg:grid lg:grid-cols-[1fr_60%] lg:gap-x-[4%]"
              // Keep the crop above the course cards' labels.
              visual="aspect-[11/5] lg:order-2"
              text="lg:mt-0"
              title="text-[clamp(1.75rem,2.7vw,2.4rem)]"
            />

            <div className="mt-20 grid gap-x-[4%] gap-y-16 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
              {[TWEET_BOT, MUSIC_BOT].map((project) => (
                <Entry
                  key={project.slug}
                  project={project}
                  sizes="(min-width: 1024px) 27vw, (min-width: 640px) 42vw, 80vw"
                  visual="aspect-[4/3]"
                  title="text-2xl"
                />
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("self-start text-xl sm:max-lg:col-span-2", LINK)}
              >
                See all repositories on GitHub
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </Track>
    </>
  );
}
