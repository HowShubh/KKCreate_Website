import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import type { LearnFormats, LearnVideo } from "@/lib/learnFormats";

// "However you learn" section for /learn.
//
// Laptop and up: a collage in a fixed-proportion frame (it scales with the
// window, so the composition holds at any width). Columns run
//   [2 long videos] [reel] [2 long videos] [reel]
// and every card gets its own tilt and offset so it reads as hand-pinned.
//
// Below that: one auto-scrolling strip that loops, reusing the hero
// filmstrip's marquee (pauses on hover/focus, stops for reduced motion).

// The Learn channels, wired here rather than read from Sanity so a CMS edit
// can't point these buttons somewhere else.
const LEARN_YOUTUBE = "https://www.youtube.com/@learnbykk.create";
const LEARN_INSTAGRAM = "https://www.instagram.com/learn.kkcreate/";

type Kind = "long" | "reel";
type Slot = { kind: Kind; collage: string; tilt: string };

// Order = left-to-right reading order on the collage and the strip order on
// phones. `collage` positions are percentages of the frame.
const SLOTS: Slot[] = [
  { kind: "long", collage: "left-[3%] top-0 w-[21%] z-[11]", tilt: "-rotate-[2.5deg]" },
  { kind: "long", collage: "left-[4.5%] top-[48%] w-[21%] z-[12]", tilt: "rotate-[1.5deg]" },
  { kind: "reel", collage: "left-[30%] top-[5%] w-[17.5%] z-[13]", tilt: "rotate-[2.5deg]" },
  { kind: "long", collage: "left-[53%] top-[2%] w-[21%] z-[14]", tilt: "rotate-[1.75deg]" },
  { kind: "long", collage: "left-[51.5%] top-[50%] w-[21%] z-[15]", tilt: "-rotate-[2deg]" },
  { kind: "reel", collage: "left-[79.5%] top-[8%] w-[17.5%] z-[16]", tilt: "-rotate-[2.5deg]" },
];

// Fixed-size grid patches that fade out radially, so the grid shows in a few
// irregular spots rather than across the whole section.
const GRID_PATCHES: { className: string; mask: string }[] = [
  {
    className: "left-[-6%] top-[-8%] h-[62%] w-[50%]",
    mask: "radial-gradient(ellipse at 35% 40%, #000 0%, transparent 70%)",
  },
  {
    className: "right-[-8%] top-[18%] h-[44%] w-[40%]",
    mask: "radial-gradient(ellipse at 60% 50%, #000 0%, transparent 68%)",
  },
  {
    className: "bottom-[-10%] left-[30%] h-[46%] w-[46%]",
    mask: "radial-gradient(ellipse at 50% 55%, #000 0%, transparent 66%)",
  },
];

const GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
  backgroundSize: "64px 64px",
};

export function LearnFormatsSection({
  formats,
  heading,
}: {
  formats: LearnFormats;
  heading: ReactNode;
}) {
  // Long videos come from the podcast list, reels from the reels list. A reel
  // that is also one of the longs is skipped so nothing shows twice.
  const longs = [...formats.podcast.videos];
  const longUrls = new Set(longs.map((v) => v.url));
  const reels = formats.reels.videos.filter((v) => !longUrls.has(v.url));

  // Fill the slots in order; a slot with no video left is dropped.
  const placed = SLOTS.map((slot) => ({
    slot,
    video: slot.kind === "long" ? longs.shift() : reels.shift(),
  })).filter((p): p is { slot: Slot; video: LearnVideo } => Boolean(p.video));

  return (
    <section className="relative isolate overflow-hidden border-b border-hairline bg-canvas text-content">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-content/[0.09]">
        {GRID_PATCHES.map((p) => (
          <div
            key={p.className}
            className={`absolute ${p.className}`}
            style={{ ...GRID_STYLE, maskImage: p.mask, WebkitMaskImage: p.mask }}
          />
        ))}
      </div>

      <div className="container-page py-14 md:py-20">
        {heading}

        {/* Phones and tablets: looping auto-scroll strip. Two identical
            copies; the marquee shifts by one copy so the loop is seamless.
            pr-4 matches gap-4 so both halves are exactly equal. */}
        <Reveal className="lg:hidden">
        <div
          className="marquee-root -mx-5 mt-10 overflow-hidden motion-reduce:overflow-x-auto md:-mx-8"
          style={{ "--marquee-duration": `${placed.length * 6}s` } as CSSProperties}
        >
          <ul className="marquee-track flex w-max items-center gap-4 py-5 pr-4 pl-5 md:pl-8">
            {[...placed, ...placed].map(({ slot, video }, i) => {
              const copy = i >= placed.length;
              return (
                <li key={i} aria-hidden={copy || undefined} className="shrink-0">
                  <VideoCard
                    video={video}
                    kind={slot.kind}
                    className={`${slot.kind === "reel" ? "w-[165px]" : "w-[270px]"} ${slot.tilt}`}
                    tabIndex={copy ? -1 : undefined}
                  />
                </li>
              );
            })}
          </ul>
        </div>
        </Reveal>

        {/* Laptop and up: the collage. */}
        <div className="relative mx-auto mt-14 hidden aspect-[12/5] lg:block">
          {placed.map(({ slot, video }, i) => (
            <Reveal
              key={video.url}
              pop
              delay={i * 110}
              className={`absolute ${slot.collage} hover:z-40`}
            >
              <VideoCard
                video={video}
                kind={slot.kind}
                className={`${slot.tilt} hover:-translate-y-1.5 hover:rotate-0`}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-6">
          <PlatformButton
            href={LEARN_YOUTUBE}
            label="YouTube"
            handle="@learnbykk.create"
            icon={<YouTubeIcon />}
            badge="bg-[#ff0033]"
          />
          <PlatformButton
            href={LEARN_INSTAGRAM}
            label="Instagram"
            handle="@learn.kkcreate"
            icon={<InstagramIcon />}
            badge="bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]"
          />
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  video,
  kind,
  className,
  style,
  tabIndex,
}: {
  video: LearnVideo;
  kind: Kind;
  className: string;
  style?: CSSProperties;
  tabIndex?: number;
}) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noreferrer"
      tabIndex={tabIndex}
      style={style}
      className={`group block rounded-xl border border-hairline bg-card p-2 shadow-lg shadow-ink/20 transition duration-300 hover:border-saffron/50 ${className}`}
    >
      <div
        className={`relative ${kind === "reel" ? "aspect-[9/16]" : "aspect-video"} overflow-hidden rounded-lg bg-canvas-2`}
      >
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes={kind === "reel" ? "215px" : "270px"}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="filmstrip-frame absolute inset-0" />
        )}
      </div>
      <div className="mt-2 flex items-start justify-between gap-2 px-0.5">
        <div className="min-w-0">
          {video.title && (
            <p className="line-clamp-2 text-xs font-semibold leading-snug text-content">
              {video.title}
            </p>
          )}
          {video.views && (
            <p className="mt-0.5 text-[10px] text-content/55">{video.views}</p>
          )}
        </div>
        <span aria-hidden className="text-sm leading-none text-content/40">
          ⋮
        </span>
      </div>
    </a>
  );
}

function PlatformButton({
  href,
  label,
  handle,
  icon,
  badge,
}: {
  href: string;
  label: string;
  handle: string;
  icon: ReactNode;
  badge: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Learn by KK Create on ${label}`}
      className="group inline-flex w-[220px] items-center gap-3 rounded-2xl border border-hairline bg-card/80 py-2 pl-2 pr-4 shadow-lg shadow-ink/10 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-content/30"
    >
      <span
        aria-hidden
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white ${badge}`}
      >
        {icon}
      </span>
      <span className="text-left leading-tight">
        <span className="block text-sm font-semibold text-content">{label}</span>
        <span className="block text-xs text-content/55">{handle}</span>
      </span>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="ml-auto h-4 w-4 shrink-0 text-content/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-content"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    </a>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
