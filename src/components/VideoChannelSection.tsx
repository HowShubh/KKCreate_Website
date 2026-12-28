"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { VideoChannel } from "@/lib/videoLibrary";

const INITIAL = 9;

/** One YouTube channel: its header, then its videos, newest first. */
export function VideoChannelSection({ channel }: { channel: VideoChannel }) {
  const [expanded, setExpanded] = useState(false);
  const videos = expanded ? channel.videos : channel.videos.slice(0, INITIAL);

  return (
    <section aria-labelledby={`channel-${channel.id}`}>
      <Reveal className="flex flex-col gap-5 border-t border-hairline pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-saffron">
            {channel.handle} · {channel.videos.length} videos
          </p>
          <h2
            id={`channel-${channel.id}`}
            className="mt-2 font-display text-2xl font-bold tracking-tight text-content md:text-3xl"
          >
            {channel.name}
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-content-soft">
            {channel.description}
          </p>
        </div>
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 self-start rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-content transition-colors hover:border-content/25 sm:self-auto"
        >
          Open on YouTube <span aria-hidden>↗</span>
        </a>
      </Reveal>

      <ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <Reveal as="li" key={video.id} delay={(i % 3) * 100}>
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl bg-canvas-2">
                {/* hqdefault is 4:3 with black bars; object-cover crops them. */}
                <Image
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                {video.duration && (
                  <span className="absolute bottom-2 right-2 rounded-md bg-ink/85 px-1.5 py-0.5 text-xs font-medium tabular-nums text-paper">
                    {video.duration}
                  </span>
                )}
              </div>
              <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-content transition-colors group-hover:text-saffron">
                {video.title}
              </h3>
            </a>
          </Reveal>
        ))}
      </ul>

      {channel.videos.length > INITIAL && (
        <div className="mt-10 text-center">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="rounded-full border border-content/25 px-6 py-3 text-sm font-semibold text-content transition-colors hover:border-content/50 hover:bg-content/5"
          >
            {expanded ? "Show fewer" : `Show all ${channel.videos.length} videos`}
          </button>
        </div>
      )}
    </section>
  );
}
