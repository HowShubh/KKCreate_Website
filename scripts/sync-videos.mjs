// Snapshots every long-form video on both YouTube channels into
// src/lib/videoLibrary.json. Run with `npm run sync:videos`.
//
// YouTube's public RSS feed only carries the latest 15 uploads, so the full
// back catalogue has to be saved once. src/lib/videoLibrary.ts lays the live
// feed over this file, which means new uploads appear without a re-run. Do
// re-run it now and then: it fills in durations for newer videos, drops
// deleted ones, and must happen before 15 new videos pile up on a channel.
//
// No API key needed: it reads the same data youtube.com loads in a browser.

import { writeFile } from "node:fs/promises";

// "UULF" + the channel id without its "UC" = that channel's long-form uploads,
// newest first, with Shorts and live streams already left out.
const PLAYLISTS = {
  kkcreate: "UULFkw1tYo7k8t-Y99bOXuZwhg",
  learn: "UULFeudZuDYinOWlWk69fTZCTg",
};

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9",
};

/** Every value stored under `key`, at any depth, in document order. */
function findAll(node, key, out = []) {
  if (Array.isArray(node)) node.forEach((n) => findAll(n, key, out));
  else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === key) out.push(v);
      else findAll(v, key, out);
    }
  }
  return out;
}

function parseVideos(data) {
  const classic = findAll(data, "playlistVideoRenderer").map((v) => ({
    id: v.videoId,
    title: v.title?.runs?.map((r) => r.text).join("") ?? "",
    duration: v.lengthText?.simpleText,
  }));
  const lockups = findAll(data, "lockupViewModel")
    .filter((v) => v.contentType === "LOCKUP_CONTENT_TYPE_VIDEO")
    .map((v) => ({
      id: v.contentId,
      title: v.metadata?.lockupMetadataViewModel?.title?.content ?? "",
      duration: findAll(v.contentImage, "thumbnailBadgeViewModel")
        .map((b) => b.text)
        .find((t) => /^[\d:]+$/.test(t ?? "")),
    }));
  return [...classic, ...lockups].filter((v) => v.id && v.title);
}

async function fetchPlaylist(playlistId) {
  const res = await fetch(
    `https://www.youtube.com/playlist?list=${playlistId}&hl=en`,
    { headers: HEADERS },
  );
  const html = await res.text();
  const initial = html.match(/var ytInitialData = (\{.*?\});<\/script>/s)?.[1];
  const version = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1];
  if (!initial || !version) throw new Error(`Unreadable playlist ${playlistId}`);

  const videos = new Map();
  const seenTokens = new Set();
  let data = JSON.parse(initial);
  for (;;) {
    for (const v of parseVideos(data)) if (!videos.has(v.id)) videos.set(v.id, v);
    const token = findAll(data, "continuationCommand")
      .map((c) => c.token)
      .find((t) => t && !seenTokens.has(t));
    if (!token) break;
    seenTokens.add(token);
    const next = await fetch("https://www.youtube.com/youtubei/v1/browse", {
      method: "POST",
      headers: { ...HEADERS, "Content-Type": "application/json" },
      body: JSON.stringify({
        context: { client: { clientName: "WEB", clientVersion: version, hl: "en" } },
        continuation: token,
      }),
    });
    if (!next.ok) throw new Error(`YouTube ${next.status} on ${playlistId}`);
    data = await next.json();
  }
  // Never overwrite a good snapshot with an empty one.
  if (!videos.size) throw new Error(`No videos found in ${playlistId}`);
  return [...videos.values()];
}

const library = {};
for (const [channel, playlistId] of Object.entries(PLAYLISTS)) {
  library[channel] = await fetchPlaylist(playlistId);
  console.log(`${channel}: ${library[channel].length} videos`);
}
await writeFile(
  new URL("../src/lib/videoLibrary.json", import.meta.url),
  `${JSON.stringify(library, null, 2)}\n`,
);
