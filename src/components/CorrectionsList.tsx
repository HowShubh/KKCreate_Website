"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcon";
import {
  CORRECTION_TYPES,
  groupCorrections,
  type Correction,
  type CorrectionStatus,
  type CorrectionType,
} from "@/lib/corrections";

type Filter = "All" | CorrectionType;

const FILTERS: Filter[] = ["All", ...CORRECTION_TYPES];

// The dot carries the colour so the label itself can stay full-contrast
// content colour in both themes.
const STATUS_DOT: Record<CorrectionStatus, string> = {
  Corrected: "bg-emerald-500",
  Removed: "bg-saffron",
  "Under review": "bg-marigold",
  "No change": "bg-content/30",
};

export function CorrectionsList({ corrections }: { corrections: Correction[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const groups = useMemo(() => {
    const list =
      filter === "All"
        ? corrections
        : corrections.filter((c) => c.type === filter);
    return groupCorrections(list);
  }, [corrections, filter]);

  const shown = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      {/* Chips scroll sideways on a phone rather than wrapping to three rows. */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {FILTERS.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-saffron bg-saffron text-paper"
                  : "border-hairline bg-card text-content-soft hover:border-content/25 hover:text-content"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-5 text-sm text-content-soft"
      >
        {shown} {shown === 1 ? "entry" : "entries"}
        {filter !== "All" && (
          <>
            {" "}
            under {filter.toLowerCase()} ·{" "}
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="font-medium text-saffron underline underline-offset-4 hover:text-saffron-dark"
            >
              show all
            </button>
          </>
        )}
      </p>

      <ul className="mt-6 border-t border-hairline">
        {groups.map((group) => (
          <Reveal
            as="li"
            key={group.key}
            className="grid gap-x-10 gap-y-5 border-b border-hairline py-8 md:grid-cols-[minmax(0,16rem)_1fr] lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-x-16 md:py-10"
          >
            {/* Left rail: which video this is. Sticks while its own
                corrections scroll past on a tall group. */}
            <div className="md:sticky md:top-24 md:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-saffron">
                {group.format} ·{" "}
                {group.channel === "Learn" ? "Learn by KK Create" : group.channel}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-content">
                {group.url ? (
                  <a
                    href={group.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-saffron"
                  >
                    {group.title}
                  </a>
                ) : (
                  group.title
                )}
              </h3>
              {group.url && <WatchLink url={group.url} title={group.title} />}
            </div>

            <div className="divide-y divide-hairline">
              {group.items.map((item) => (
                <Entry key={item.id} item={item} />
              ))}
            </div>
          </Reveal>
        ))}
      </ul>

      {groups.length === 0 && (
        <p className="mt-6 rounded-2xl border border-dashed border-content/20 px-6 py-12 text-center text-content-soft">
          Nothing logged under that heading yet.
        </p>
      )}
    </div>
  );
}

/** Says where the video lives, so it reads as a link to the video itself. */
function WatchLink({ url, title }: { url: string; title: string }) {
  const instagram = url.includes("instagram.com");
  const platform = instagram ? "Instagram" : "YouTube";
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch on ${platform}: ${title}`}
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-content/25 bg-card px-4 py-2 text-sm font-semibold text-content transition-colors hover:border-saffron hover:text-saffron"
    >
      <SocialIcon
        name={instagram ? "instagram" : "youtube"}
        className={`h-[18px] w-[18px] ${instagram ? "" : "text-[#ff0033]"}`}
      />
      Watch on {platform}
      <ArrowIcon />
    </a>
  );
}

function Entry({ item }: { item: Correction }) {
  return (
    <article className="py-5 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-4">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-content">
          <span
            aria-hidden
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[item.status]}`}
          />
          {item.status}
        </p>
        <span className="shrink-0 rounded-md border border-hairline px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-content-soft">
          {item.type}
        </span>
      </div>

      <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-content">
        {item.what}
      </p>

      {item.sources && item.sources.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {item.sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1.5 text-[13px] leading-relaxed text-content-soft underline decoration-content/25 underline-offset-4 transition-colors hover:text-saffron hover:decoration-saffron"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-content-soft">
        <span className="font-semibold text-content">What we did. </span>
        {item.action}
      </p>
    </article>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}
