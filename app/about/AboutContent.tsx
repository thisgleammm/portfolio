import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Track, TrackStart, Turn } from "@/components/track";
import { EXPERIENCE, HACKATHON_RESULT, RACE_RESULTS } from "@/lib/career";
import { PROJECTS } from "@/lib/projects";

const SKILLS = [
  { name: "Full-stack development", detail: "End to end, from mobile apps in Flutter to cloud infrastructure." },
  { name: "Systems architecture", detail: "Enterprise systems designed to scale, perform, and stay reliable." },
  { name: "AI and computer vision", detail: "Real-time safety and detection systems with YOLO and TensorFlow." },
];

const H2 = "text-[clamp(2.5rem,4.2vw,3.75rem)]";

export default function AboutContent() {
  return (
    <>
      <Navbar />
      <Track>
        <main>
          <TrackStart />
          <section className="pl-5 pr-16 pt-8 lg:pl-14 lg:pr-[12.8%]">
            <h1 className="max-w-[12ch] text-[clamp(3rem,6.6vw,5.75rem)]">Muhammad Gleam Mulyawan</h1>
            <p className="mt-6 max-w-[40ch] text-xl lg:text-2xl">
              A software engineer connecting digital logic with fast user experiences.
            </p>
            <div className="mt-14 gap-x-[8%] lg:mt-20 lg:grid lg:grid-cols-[50%_1fr]">
              <div className="max-w-[58ch] space-y-4 text-lg">
                <p>
                  I believe technology is at its best when it disappears into the workflow. Whether I’m building a
                  warehouse management system or tuning computer vision models for safety detection, the goal is the
                  same: precision, reliability, and impact.
                </p>
                <p>
                  I came to full-stack development from traditional industrial concepts, so I tend to look at the whole
                  system around the code as well as the code itself.
                </p>
              </div>
              <dl className="mt-12 space-y-6 lg:mt-0">
                {SKILLS.map((skill) => (
                  <div key={skill.name}>
                    <dt className="text-xl font-bold tracking-tight">{skill.name}</dt>
                    <dd className="mt-1 text-lg text-muted-foreground">{skill.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <Turn at="left" lg="left" />

          <section>
            <h2 className={`pl-16 pr-5 lg:pl-[13.9%] ${H2}`}>Experience</h2>
            <ol className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
              {EXPERIENCE.map((job) => (
                // The bar is a marker branching off the line, so it waits until the line is drawn.
                <li
                  key={job.place}
                  className="relative pl-16 pr-5 before:absolute before:left-[31px] before:top-2 before:hidden [[data-track-ready]_&]:before:block before:h-[var(--tape)] before:w-5 before:bg-foreground lg:grid lg:grid-cols-[1fr_270px] lg:gap-x-[5%] lg:pl-[13.9%] lg:pr-14 lg:before:left-[7.6%] lg:before:top-1 lg:before:w-[4.4%]"
                >
                  <div>
                    <h3 className="text-[clamp(1.75rem,2.7vw,2.4rem)]">{job.role}</h3>
                    <p className="mt-2 text-lg font-semibold">{job.place}</p>
                    {job.note && <p className="mt-3 max-w-[52ch] text-lg">{job.note}</p>}
                    {job.projects && (
                      <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
                        {PROJECTS.filter((project) => job.projects.includes(project.slug)).map((project) => (
                          <li key={project.slug}>
                            <Link
                              href={`/projects#${project.slug}`}
                              className="text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:text-link-hover"
                            >
                              {project.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <p className="mt-3 text-lg text-muted-foreground lg:mt-2">{job.dates}</p>
                </li>
              ))}
            </ol>
          </section>

          <Turn at="right" lg="center" />

          <div className="pl-5 pr-16 lg:grid lg:grid-cols-[43%_1fr] lg:gap-x-[14%] lg:pl-14 lg:pr-14">
            <section>
              <h2 className={H2}>Competitions</h2>
              <p className="mt-6 text-lg">Four line-follower robot races and a hackathon.</p>
              <dl className="mt-8 space-y-6">
                {[...RACE_RESULTS, HACKATHON_RESULT].map((entry) => (
                  <div key={entry.event} className="grid grid-cols-1 items-baseline gap-x-6 sm:grid-cols-[160px_1fr]">
                    <dt className="text-2xl font-extrabold tracking-tight">{entry.result}</dt>
                    <dd className="text-lg">
                      {entry.event}, {entry.host}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-20 lg:mt-0">
              <h2 className={H2}>Education</h2>
              <h3 className="mt-6 text-2xl">Politeknik STMI Jakarta</h3>
              <p className="mt-2 text-lg font-semibold">Information System, class of 2023</p>
              <p className="mt-3 max-w-[46ch] text-lg text-muted-foreground">
                Systems thinking, software architecture, Industry 4.0, and lean production.
              </p>
            </section>
          </div>

          <Turn at="right" lg="right" />
        </main>
        <Footer />
      </Track>
    </>
  );
}
