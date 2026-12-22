import * as React from "react";
import { AboutSection } from "@/components/about-section";
import { FeaturedProjects } from "@/components/featured-projects";
import { Footer } from "@/components/footer";
import { GitHubContributionSSR } from "@/components/github-calendar-ssr";
import { GitHubContributionSkeleton } from "@/components/github-calendar-view";
import { HomeHero } from "@/components/home-hero";
import { Navbar } from "@/components/navbar";
import { Track, Turn } from "@/components/track";

export default function Page() {
  return (
    <>
      <Navbar />
      <Track>
        <main>
          <HomeHero />
          <FeaturedProjects />
          <Turn at="right" lg="center" />
          <AboutSection />
          <Turn at="right" lg="right" />
          <React.Suspense fallback={<GitHubContributionSkeleton />}>
            <GitHubContributionSSR username="thisgleammm" />
          </React.Suspense>
        </main>
        <Footer />
      </Track>
    </>
  );
}
