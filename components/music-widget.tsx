"use client";

import * as React from "react";
import Image from "next/image";
import { Music } from "lucide-react";

type MusicData = {
  album?: string;
  albumImageUrl?: string;
  artist?: string;
  isPlaying: boolean;
  songUrl?: string;
  title?: string;
};

export function MusicWidget() {
  const [data, setData] = React.useState<MusicData | null>(null);

  React.useEffect(() => {
    const fetchMusic = async () => {
      try {
        const response = await fetch("/api/music");
        if (response.ok) {
          setData(await response.json());
        }
      } catch (error) {
        console.error("Error fetching Music:", error);
      }
    };

    fetchMusic();
    const interval = setInterval(fetchMusic, 30000); // Poll every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const status = !data ? "Checking what’s playing…" : data.isPlaying ? "Now playing" : "Not playing right now";

  return (
    <a
      href="https://open.spotify.com/user/9cwjufmua8kgvf6py6g9igc7m"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-fit max-w-full items-center gap-4"
    >
      <span className="flex size-14 shrink-0 items-center justify-center bg-muted">
        {data?.albumImageUrl ? (
          <Image src={data.albumImageUrl} alt="" width={56} height={56} className="size-full object-cover" />
        ) : (
          <Music aria-hidden="true" className="size-6" />
        )}
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-muted-foreground">
          {status}
          {data?.isPlaying && (
            <span aria-hidden="true" className="flex h-3 items-end gap-0.5">
              <span className="h-2/3 w-[3px] origin-bottom animate-[bounce-slow_1s_infinite] bg-primary" />
              <span className="h-full w-[3px] origin-bottom animate-[bounce-slow_0.8s_infinite] bg-primary" />
              <span className="h-1/2 w-[3px] origin-bottom animate-[bounce-slow_1.2s_infinite] bg-primary" />
            </span>
          )}
        </span>
        <span className="block truncate font-semibold group-hover:text-link-hover">
          {data?.title ? `${data.title}, ${data.artist}` : "My Spotify profile"}
        </span>
      </span>
    </a>
  );
}
