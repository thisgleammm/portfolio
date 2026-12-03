import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { getItunesCover, getNowPlaying } from '@/lib/listenbrainz';

const getCachedCover = unstable_cache(getItunesCover, ['itunes-cover'], { revalidate: 86400 });

const getCachedMusic = unstable_cache(
  async () => {
    const now = await getNowPlaying();
    if (!now) return { isPlaying: false };
    const { track_metadata: t } = now.listen;
    const caa = t.mbid_mapping;

    return {
      album: t.release_name,
      albumImageUrl: caa?.caa_id && caa.caa_release_mbid
        ? `https://coverartarchive.org/release/${caa.caa_release_mbid}/${caa.caa_id}-250.jpg`
        : (await getCachedCover(t.artist_name, t.track_name).catch(() => null)) ?? undefined,
      artist: t.artist_name,
      isPlaying: now.isPlaying,
      songUrl: t.additional_info?.origin_url,
      title: t.track_name,
    };
  },
  ['now-playing'],
  { revalidate: 30 }
);

export async function GET() {
  const data = await getCachedMusic();
  return NextResponse.json(data);
}
