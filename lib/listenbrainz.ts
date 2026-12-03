const LISTENBRAINZ_USERNAME = process.env.LISTENBRAINZ_USERNAME;
const API = 'https://api.listenbrainz.org/1/user';

export type Listen = {
  track_metadata: {
    artist_name: string;
    track_name: string;
    release_name?: string;
    additional_info?: { origin_url?: string };
    mbid_mapping?: { caa_id?: number; caa_release_mbid?: string };
  };
};

async function getListens(path: string): Promise<Listen[]> {
  const res = await fetch(`${API}/${encodeURIComponent(LISTENBRAINZ_USERNAME!)}/${path}`, { cache: 'no-store' });
  if (!res.ok) return [];
  const data = await res.json();
  return data.payload?.listens ?? [];
}

// Public API, no key needed. Returns the live track if any, else the last listen.
export const getNowPlaying = async () => {
  if (!LISTENBRAINZ_USERNAME) return null;
  const [playing, recent] = await Promise.all([getListens('playing-now'), getListens('listens?count=1')]);
  if (playing[0]) return { listen: playing[0], isPlaying: true };
  if (recent[0]) return { listen: recent[0], isPlaying: false };
  return null;
};

// playing-now listens carry no MusicBrainz mapping, so fall back to iTunes search (public, no key).
// country=ID: the US store misses many Indonesian tracks.
export async function getItunesCover(artist: string, title: string): Promise<string | null> {
  const term = encodeURIComponent(`${artist} ${title}`);
  const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=song&limit=1&country=ID`);
  if (!res.ok) return null;
  const data = await res.json();
  const art: string | undefined = data.results?.[0]?.artworkUrl100;
  return art ? art.replace('100x100bb', '250x250bb') : null;
}
