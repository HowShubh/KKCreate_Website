import type { ReactNode } from "react";
import { CATALOG_ART } from "@/lib/catalogArt";
import type { CatalogItem } from "@/lib/content";
import { CatalogSections } from "./CatalogSections";
import { CourseBanner, PosterFooter, focusRing, inkClass } from "./PosterParts";
import { Artwork, FALLBACK_FIELD, NewTag, linkProps, registerHref, splitCourses } from "./shared";

// The /catalog page. Each poster has a drawing of its subject behind the people
// and its title on a solid base. Drawings use a 100 x 85 box and are keyed by
// Sanity document id; an item without one still gets its photo and title.
const DRAWINGS: Record<string, { color: string; art: ReactNode }> = {
  // Storytelling: a sunrise
  "c9d9daef-40e6-469b-af9b-c40742aa38e6": {
    color: "#e8622c",
    art: (
      <>
        <circle cx="50" cy="62" r="30" fill="currentColor" />
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d="M50 25V-22" stroke="currentColor" strokeWidth="4" transform={`rotate(${(i - 7) * 15} 50 62)`} />
        ))}
      </>
    ),
  },
  // Content creation: a phone recording
  "0c2751b2-7c08-4e8d-8142-b15ae8595d21": {
    color: "#6f8df0",
    art: (
      <g transform="rotate(8 50 50)">
        <rect x="18" y="7" width="64" height="112" rx="9" fill="currentColor" />
        <rect x="40" y="11" width="20" height="4" rx="2" fill="#1e2a52" />
        <circle cx="74" cy="13" r="2.4" fill="#e8622c" />
      </g>
    ),
  },
  // Editing: a timeline with its playhead
  "7f57fb4a-5cd7-4315-b25e-163f86b41ed0": {
    color: "#fff0c2",
    art: (
      <>
        {[[-6, 8, 40], [37, 8, 26], [66, 8, 44], [-6, 27, 22], [19, 27, 48], [70, 27, 40], [-6, 46, 34], [31, 46, 30], [64, 46, 46], [-6, 65, 50], [47, 65, 60]].map(([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height="16" rx="2.5" fill="currentColor" />
        ))}
        <path d="M46 0h8v5l-4 4-4-4z M49.2 5h1.6v90h-1.6z" fill="#c2281d" />
      </>
    ),
  },
  // AI: a field of dots growing towards the centre
  "catalog.ai-content-creation": {
    color: "#3f62d8",
    art: Array.from({ length: 11 * 10 }, (_, i) => {
      const x = (i % 11) * 10;
      const y = Math.floor(i / 11) * 10 - 2;
      const r = Math.max(0.7, 4.9 - Math.hypot(x - 50, y - 42) / 13);
      return <circle key={i} cx={x} cy={y} r={r.toFixed(2)} fill="currentColor" />;
    }),
  },
  // Earning: rupee coins
  "catalog.youtube-zero-to-100k": {
    color: "#f2a900",
    art: [[50, 40, 33], [6, 14, 13], [95, 12, 11], [2, 58, 9], [98, 50, 10]].map(([x, y, r]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r={r} fill="currentColor" />
        <circle cx={x} cy={y} r={r * 0.84} fill="none" stroke="#1f6b4a" strokeWidth={r * 0.045} />
        {r < 20 && (
          <text x={x} y={y + r * 0.38} fontSize={r * 1.1} fontWeight="800" textAnchor="middle" fill="#1f6b4a">₹</text>
        )}
      </g>
    )),
  },
  // YouTube: a play button
  "catalog.ai-editing-workshop": {
    color: "#f4b9a7",
    art: <path d="M24 10L88 46 24 82z" fill="currentColor" stroke="currentColor" strokeWidth="12" strokeLinejoin="round" />,
  },
};

export function CatalogPosters({ items }: { items: CatalogItem[] }) {
  const { courses, rest } = splitCourses(items);
  const workshops = (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:gap-y-10 lg:grid-cols-3">
      {rest.map((item, i) => {
        const d = DRAWINGS[item.id];
        return (
          <a key={item.id} href={registerHref(item)} {...linkProps} className={`group flex flex-col rounded-2xl ${focusRing}`}>
            <div
              className="@container flex aspect-[4/5] flex-col overflow-hidden rounded-2xl"
              style={{ backgroundColor: CATALOG_ART[item.id]?.field ?? FALLBACK_FIELD }}
            >
              <div className="relative isolate min-h-0 flex-1 overflow-hidden">
                <Artwork
                  item={item}
                  sizes="(max-width: 1024px) 50vw, 400px"
                  cutoutClass="bottom-0 z-10 h-[90%] w-[94%]"
                  priority={i < 3}
                />
                {d && (
                  <svg viewBox="0 0 100 85" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ color: d.color }} aria-hidden>
                    {d.art}
                  </svg>
                )}
                {item.newlyLaunched && <span className="absolute left-3 top-3 z-20"><NewTag className="bg-ink text-paper" /></span>}
              </div>
              <h3
                className={`relative z-10 flex h-[35cqw] items-center px-[6cqw] font-display text-[9cqw] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance ${inkClass(item)}`}
                style={{ backgroundColor: CATALOG_ART[item.id]?.field ?? FALLBACK_FIELD }}
              >
                {item.title}
              </h3>
            </div>
            <PosterFooter item={item} />
          </a>
        );
      })}
    </div>
  );
  return (
    <div className="container-page py-8 md:py-12">
      <h1 className="text-center font-display text-3xl font-bold leading-tight tracking-tight text-content text-balance md:text-5xl">
        Pick a class. Make something.
      </h1>
      {courses.length > 0 ? (
        <CatalogSections
          workshops={workshops}
          courses={
            <div className="grid gap-5">
              {courses.map((c) => <CourseBanner key={c.id} item={c} />)}
            </div>
          }
        />
      ) : (
        <div className="mt-8 md:mt-12">{workshops}</div>
      )}
    </div>
  );
}
