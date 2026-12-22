import Link from "next/link";
import { MusicWidget } from "@/components/music-widget";
import { RACE_RESULTS } from "@/lib/career";

export function AboutSection() {
  return (
    <section id="about" className="pl-5 pr-16 lg:grid lg:grid-cols-[43%_1fr] lg:gap-x-[14%] lg:pl-14 lg:pr-14">
      <div>
        <h2 className="text-[clamp(2.5rem,4.2vw,3.75rem)]">Why the line?</h2>
        <div className="mt-6 max-w-[58ch] space-y-4 text-lg">
          <p>
            I raced line-follower robots with the Digital Innovation Center at Politeknik STMI Jakarta. The robot has one
            job: read the line and stay on it.
          </p>
          <p>
            Now I build computer vision systems as an intern at PT. Kayaba Indonesia, alongside backend and web work. I’m
            based in Indonesia and pursuing my degree.
          </p>
        </div>
        <Link
          href="/about"
          className="mt-6 inline-block text-lg font-semibold underline decoration-2 underline-offset-[6px] hover:text-link-hover"
        >
          More about me
        </Link>
      </div>

      <div className="mt-12 lg:mt-3">
        <dl className="space-y-6">
          {RACE_RESULTS.map((race) => (
            <div key={race.event} className="grid grid-cols-1 items-baseline gap-x-6 first:text-primary sm:grid-cols-[130px_1fr]">
              <dt className="text-2xl font-extrabold tracking-tight">{race.result}</dt>
              <dd className="text-lg text-foreground">
                {race.event}, {race.host}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <MusicWidget />
        </div>
      </div>
    </section>
  );
}
