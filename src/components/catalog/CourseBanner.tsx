import { Kalam } from "next/font/google";
import Image from "next/image";
import type { CSSProperties } from "react";
import { AI_COURSE_ID } from "@/lib/catalogArt";
import type { CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";
import { Artwork, FALLBACK_FIELD, linkProps, registerHref } from "./shared";

const hand = Kalam({ subsets: ["latin"], weight: "700", display: "swap" });

const SIZES = "(max-width: 768px) 100vw, 640px";

// Grid paper behind the AI course's sticker and notes.
const PAPER: CSSProperties = {
  backgroundColor: "#ffe9b8",
  backgroundImage: "linear-gradient(rgba(53,89,214,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(53,89,214,0.13) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
};

// The course's steps: label, colour, then left, top (cqw) and tilt (degrees).
const NOTES: [string, string, number, number, number][] = [
  ["Ideas", "#fff9e8", 5, 6, -7],
  ["Script", "#a8e6b0", 1, 26, 4],
  ["Images", "#ffb3a0", 1.5, 46, -4],
  ["Video", "#a9d3f5", 78, 6, 6],
  ["Audio", "#d9c2f0", 82, 26, -5],
  ["Edit", "#fff9e8", 81.5, 46, 5],
];

/** Varun and Kavya as a sticker, between sticky notes. Sized in cqw: the
    container is 100cqw wide and about 79cqw tall. */
function AiCourseArt() {
  return (
    <>
      {NOTES.map(([label, color, x, y, r]) => (
        <span
          key={label}
          className={`${hand.className} absolute flex h-[15cqw] w-[17cqw] items-center justify-center text-[4.6cqw] text-ink shadow-[0_0.8cqw_1.6cqw_rgba(20,17,15,0.2)]`}
          style={{ left: `${x}cqw`, top: `${y}cqw`, rotate: `${r}deg`, backgroundColor: color }}
        >
          {label}
        </span>
      ))}
      <Image src="/catalog/ai-course-duo.webp" alt="" width={982} height={976} sizes={SIZES} className="absolute max-w-none bottom-0 left-1/2 h-[65cqw] w-auto -translate-x-1/2 [filter:drop-shadow(0_0.8cqw_1cqw_rgba(20,17,15,0.3))]" />
    </>
  );
}

/** Full-width banner for a course: facts and links beside the artwork. */
export function CourseBanner({ item }: { item: CatalogItem }) {
  const custom = item.id === AI_COURSE_ID;
  const hasDetails = item.knowMoreUrl !== "#" && item.knowMoreUrl !== item.enrollUrl;
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
  return (
    <article className={`thumb-lift thumb-lift-wide relative isolate grid overflow-hidden rounded-2xl md:min-h-[30rem] md:grid-cols-2 ${custom ? "text-ink" : "text-paper"}`} style={custom ? PAPER : { backgroundColor: FALLBACK_FIELD }}>
      <div className="relative z-10 flex flex-col items-start justify-center p-6 md:p-10 lg:p-12">
        <h3 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-balance lg:text-6xl">{item.title}</h3>
        {item.description && <p className="mt-4 max-w-md leading-relaxed md:text-lg">{item.description.split("\n")[0]}</p>}
        {item.duration && <p className="mt-4 font-semibold">{item.duration}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
          <a href={registerHref(item)} {...linkProps} className={`rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-marigold ${focus}`}>
            Register now
          </a>
          {hasDetails && (
            <a href={withUtm(item.knowMoreUrl, { campaign: "catalog" })} {...linkProps} className={`py-2 text-sm font-semibold underline underline-offset-4 ${focus}`}>
              See the curriculum
            </a>
          )}
        </div>
      </div>
      <div className="@container relative aspect-[100/79] md:aspect-auto">{custom ? <AiCourseArt /> : <Artwork item={item} sizes={SIZES} />}</div>
    </article>
  );
}
