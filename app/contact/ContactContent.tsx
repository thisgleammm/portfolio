import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Track, TrackStart } from "@/components/track";
import { buttonVariants } from "@/components/ui/button";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/links";

const CHANNELS = [
  {
    name: "LinkedIn",
    href: LINKEDIN_URL,
    handle: "thisgleam",
    detail: "Let’s connect professionally and discuss industry trends.",
  },
  {
    name: "Email",
    href: `mailto:${EMAIL}`,
    handle: EMAIL,
    detail: "Professional inquiries, technical questions, or project briefs.",
  },
  {
    name: "Instagram",
    href: INSTAGRAM_URL,
    handle: "@thisgleam",
    detail: "Daily builds, behind the scenes, and life outside the editor.",
  },
  { name: "GitHub", href: GITHUB_URL, handle: "thisgleammm", detail: "Source code for my public projects." },
];

export default function ContactContent() {
  return (
    <>
      <Navbar />
      <Track>
        <main>
          <TrackStart />
          <div className="pl-5 pr-16 pt-8 lg:grid lg:grid-cols-[43%_1fr] lg:gap-x-[7%] lg:pl-14 lg:pr-[12.8%]">
            <div>
              <h1 className="text-[clamp(3rem,6.6vw,5.75rem)]">Get in touch</h1>
              <p className="mt-6 max-w-[40ch] text-xl">
                Currently open to freelance projects, collaborations, and interesting coffee chats about the future of
                engineering.
              </p>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "cta", className: "mt-8" })}
              >
                Open LinkedIn
              </a>
            </div>

            <dl className="mt-16 border-b-2 border-foreground lg:mt-4">
              {CHANNELS.map((channel) => (
                <div key={channel.name} className="border-t-2 border-foreground py-5 sm:grid sm:grid-cols-[120px_1fr]">
                  <dt className="font-semibold">{channel.name}</dt>
                  <dd className="mt-1 sm:mt-0">
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="text-xl font-bold tracking-tight underline decoration-2 underline-offset-[6px] hover:text-link-hover"
                    >
                      {channel.handle}
                    </a>
                    <p className="mt-2 text-muted-foreground">{channel.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </main>
        <Footer />
      </Track>
    </>
  );
}
