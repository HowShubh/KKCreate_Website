import { cache } from "react";
import snapshot from "@/lib/videoLibrary.json";

// The long-form videos on both YouTube channels, for /video-resources.
//
// Two sources, laid over each other: videoLibrary.json holds the full back
// catalogue (saved by `npm run sync:videos`), and YouTube's public RSS feed
// supplies the latest 15 per channel, so a new upload shows up within the hour
// without a deploy. If YouTube is unreachable the snapshot stands on its own.

export type LibraryVideo = {
  id: string;
  title: string;
  /** e.g. "21:06". Missing on uploads newer than the snapshot. */
  duration?: string;
};

export type VideoChannel = {
  id: "kkcreate" | "learn";
  name: string;
  handle: string;
  description: string;
  url: string;
  videos: LibraryVideo[];
};

// feedId is the channel's long-form uploads playlist; it must match the one
// in scripts/sync-videos.mjs.
const CHANNELS: (Omit<VideoChannel, "videos"> & { feedId: string })[] = [
  {
    id: "kkcreate",
    name: "KK Create",
    handle: "@kk.create.original",
    description: "Ground reports and documentaries on the social realities of India.",
    url: "https://www.youtube.com/@kk.create.original",
    feedId: "UULFkw1tYo7k8t-Y99bOXuZwhg",
  },
  {
    id: "learn",
    name: "Learn by KK Create",
    handle: "@learnbykk.create",
    description: "Conversations with creators on how they make, grow and earn from their work.",
    url: "https://www.youtube.com/@learnbykk.create",
    feedId: "UULFeudZuDYinOWlWk69fTZCTg",
  },
];

const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&amp;": "&",
};

async function fetchLatest(feedId: string): Promise<LibraryVideo[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${feedId}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
    );
    if (!res.ok) throw new Error(`YouTube feed ${res.status}`);
    const xml = await res.text();
    return xml.split("<entry>").slice(1).flatMap((entry) => {
      const id = entry.match(/<yt:videoId>([\w-]+)</)?.[1];
      const title = entry.match(/<title>([^<]+)</)?.[1];
      if (!id || !title) return [];
      return {
        id,
        title: title.replace(/&(?:lt|gt|quot|#39|apos|amp);/g, (e) => ENTITIES[e]),
      };
    });
  } catch (err) {
    console.error("[video-library] feed failed, using the snapshot:", err);
    return [];
  }
}

/** Feed first (newest, freshest titles), then the rest of the snapshot. */
function merge(latest: LibraryVideo[], saved: LibraryVideo[]): LibraryVideo[] {
  const savedById = new Map(saved.map((v) => [v.id, v]));
  const latestIds = new Set(latest.map((v) => v.id));
  return [
    ...latest.map((v) => ({ ...savedById.get(v.id), ...v })),
    ...saved.filter((v) => !latestIds.has(v.id)),
  ];
}

export const getVideoChannels = cache(async (): Promise<VideoChannel[]> =>
  Promise.all(
    CHANNELS.map(async ({ feedId, ...channel }) => ({
      ...channel,
      videos: merge(await fetchLatest(feedId), snapshot[channel.id]),
    })),
  ),
);
