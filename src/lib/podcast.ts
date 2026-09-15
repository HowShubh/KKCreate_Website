import { cache } from "react";

// Latest podcast episodes for the Home "The Podcast" row, pulled live from
// the Learn By KK Create channel with the YouTube Data API v3. The channel
// mixes shorts and hour-long conversations; an "episode" is any upload at
// least MIN_MINUTES long, so no playlist has to be curated by hand.
//
// Needs YOUTUBE_API_KEY (the same key src/lib/filmedPlaces.ts uses). Without
// it — or if YouTube is down — this returns [] and the caller falls back to
// the editor-picked podcast videos in Sanity's Learn formats.
//
// Cost: three requests per refresh (channel → uploads → video details),
// cached for an hour, so a few dozen quota units a day.

export type PodcastEpisode = {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  /** "1h 34m" / "48m"; empty when unknown (Sanity fallback). */
  duration: string;
  /** ISO date; empty when unknown. */
  publishedAt: string;
};

const CHANNEL_HANDLE = "learnbykk.create";
const MIN_MINUTES = 20;
const UPLOADS_TO_SCAN = 50; // one page — comfortably holds the last ~10 episodes
const CACHE = { next: { revalidate: 3600 } };

const API = "https://www.googleapis.com/youtube/v3";

async function yt<T>(path: string, params: Record<string, string>, key: string) {
  const qs = new URLSearchParams({ ...params, key });
  const res = await fetch(`${API}/${path}?${qs}`, CACHE);
  if (!res.ok) throw new Error(`YouTube ${path} ${res.status}`);
  return (await res.json()) as T;
}

/** ISO 8601 duration ("PT1H34M40S") → seconds. */
function seconds(iso: string): number {
  const m = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.round((totalSeconds % 3600) / 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}

type ChannelRes = {
  items?: { contentDetails?: { relatedPlaylists?: { uploads?: string } } }[];
};
type PlaylistRes = { items?: { contentDetails?: { videoId?: string } }[] };
type VideosRes = {
  items?: {
    id: string;
    snippet?: {
      title?: string;
      publishedAt?: string;
      thumbnails?: Record<string, { url?: string }>;
    };
    contentDetails?: { duration?: string };
  }[];
};

export const getPodcastEpisodes = cache(
  async (limit = 6): Promise<PodcastEpisode[]> => {
    const key = process.env.YOUTUBE_API_KEY;
    if (!key) return [];
    try {
      const channel = await yt<ChannelRes>(
        "channels",
        { part: "contentDetails", forHandle: CHANNEL_HANDLE },
        key,
      );
      const uploads =
        channel.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
      if (!uploads) return [];

      const playlist = await yt<PlaylistRes>(
        "playlistItems",
        { part: "contentDetails", playlistId: uploads, maxResults: String(UPLOADS_TO_SCAN) },
        key,
      );
      const ids = (playlist.items ?? [])
        .map((i) => i.contentDetails?.videoId)
        .filter((id): id is string => Boolean(id));
      if (!ids.length) return [];

      const videos = await yt<VideosRes>(
        "videos",
        { part: "snippet,contentDetails", id: ids.join(",") },
        key,
      );

      return (videos.items ?? [])
        .map((v) => ({ v, secs: seconds(v.contentDetails?.duration ?? "") }))
        .filter(({ secs }) => secs >= MIN_MINUTES * 60)
        .sort(
          (a, b) =>
            Date.parse(b.v.snippet?.publishedAt ?? "") -
            Date.parse(a.v.snippet?.publishedAt ?? ""),
        )
        .slice(0, limit)
        .map(({ v, secs }) => ({
          id: v.id,
          title: v.snippet?.title ?? "",
          url: `https://www.youtube.com/watch?v=${v.id}`,
          // maxres is a true 16:9 frame but not always generated; hqdefault
          // always exists (letterboxed 4:3, cropped by object-cover).
          thumbnail:
            v.snippet?.thumbnails?.maxres?.url ??
            `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
          duration: formatDuration(secs),
          publishedAt: v.snippet?.publishedAt ?? "",
        }));
    } catch (err) {
      console.error("[podcast] YouTube fetch failed — using Sanity fallback:", err);
      return [];
    }
  },
);
