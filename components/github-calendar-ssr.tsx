import * as React from "react";
import { getGitHubContributions } from "@/lib/github";
import { GitHubContributionView } from "./github-calendar-view";

interface Props {
  username: string;
}

export async function GitHubContributionSSR({ username }: Props) {
  const data = await getGitHubContributions(username);

  if (!data) return null;

  // 53 columns of 7 days
  const days = data.contributions.slice(-371);
  const weeks: (typeof days)[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  const total = Object.values(data.total).reduce((a, b) => a + b, 0);

  return (
    <section aria-labelledby="github-heading" className="pl-5 pr-16 lg:pl-14 lg:pr-[12.8%]">
      <h2 id="github-heading" className="mb-6 text-[clamp(1.75rem,2.7vw,2.4rem)]">
        {total.toLocaleString("en-US")} GitHub contributions in the last year
      </h2>
      <GitHubContributionView displayWeeks={weeks} />
    </section>
  );
}
