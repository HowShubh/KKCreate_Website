import { Kalam } from "next/font/google";
import Image from "next/image";
import type { CSSProperties } from "react";
import { AI_COURSE_ID } from "@/lib/catalogArt";
import type { CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";
import { CourseOrbit, ORBIT_FIELD } from "./CourseOrbit";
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

/** Full-width banner for a course: facts and links beside the artwork. The AI
    course has two looks: sticky notes (Learn) and, with `orbit`, AI logos. */
export function CourseBanner({ item, orbit }: { item: CatalogItem; orbit?: boolean }) {
  const custom = item.id === AI_COURSE_ID;
  const look = !custom
    ? { style: { backgroundColor: FALLBACK_FIELD }, text: "text-paper", button: "bg-saffron text-ink hover:bg-marigold", base: "", art: <Artwork item={item} sizes={SIZES} /> }
    : orbit
      ? { style: { backgroundColor: ORBIT_FIELD }, text: "text-paper", button: "bg-paper text-ink hover:bg-white", base: "max-md:bg-[#380a1d]", art: <CourseOrbit /> }
      : { style: PAPER, text: "text-ink", button: "bg-saffron text-ink hover:bg-marigold", base: "max-md:bg-[#fff6e0]", art: <AiCourseArt /> };
  const hasDetails = item.knowMoreUrl !== "#" && item.knowMoreUrl !== item.enrollUrl;
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
  return (
    <article className={`thumb-lift thumb-lift-wide relative isolate grid overflow-hidden rounded-2xl ${orbit ? "md:min-h-[23rem] md:grid-cols-[9fr_11fr] lg:min-h-[24rem] lg:grid-cols-[1fr_30rem] xl:pr-16" : "md:min-h-[30rem] md:grid-cols-2"} ${look.text}`} style={look.style}>
      <div className={`relative z-10 flex flex-col items-start justify-center p-6 ${orbit ? "md:p-8 md:pr-2 lg:pl-12" : "md:p-10 lg:p-12"} ${look.base}`}>
        <h3 className={`font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-balance ${orbit ? "md:text-[2.25rem] xl:text-5xl" : "lg:text-6xl"}`}>{item.title}</h3>
        {item.description && <p className="mt-4 max-w-md leading-relaxed md:text-lg">{item.description.split("\n")[0]}</p>}
        {item.duration && <p className="mt-4 font-semibold">{item.duration}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
          <a href={registerHref(item)} {...linkProps} className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${look.button} ${focus}`}>
            Register now
          </a>
          {hasDetails && (
            <a href={withUtm(item.knowMoreUrl, { campaign: "catalog" })} {...linkProps} className={`py-2 text-sm font-semibold underline underline-offset-4 ${focus}`}>
              See the curriculum
            </a>
          )}
        </div>
      </div>
      {/* On phones the artwork comes first, and the copy sits on its own base. */}
      <div className="@container relative aspect-[100/79] max-md:order-first max-md:overflow-hidden md:aspect-auto">{look.art}</div>
    </article>
  );
}
