import { AI_COURSE_ID } from "@/lib/catalogArt";
import type { CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";
import { CourseOrbit, ORBIT_FIELD } from "./CourseOrbit";
import { Artwork, FALLBACK_FIELD, linkProps, registerHref } from "./shared";

const SIZES = "(max-width: 768px) 100vw, 640px";

/** Full-width banner for a course: facts and links beside the artwork. The AI
    course gets its own artwork: the instructors ringed by AI logos. */
export function CourseBanner({ item }: { item: CatalogItem }) {
  const look = item.id === AI_COURSE_ID
    ? { field: ORBIT_FIELD, button: "bg-paper text-ink hover:bg-white", base: "max-md:bg-[#380a1d]", art: <CourseOrbit /> }
    : { field: FALLBACK_FIELD, button: "bg-saffron text-ink hover:bg-marigold", base: "", art: <Artwork item={item} sizes={SIZES} /> };
  const hasDetails = item.knowMoreUrl !== "#" && item.knowMoreUrl !== item.enrollUrl;
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
  return (
    <article className={`thumb-lift thumb-lift-wide relative isolate grid overflow-hidden rounded-2xl md:min-h-[23rem] md:grid-cols-[9fr_11fr] lg:min-h-[24rem] lg:grid-cols-[1fr_30rem] xl:pr-16 text-paper`} style={{ backgroundColor: look.field }}>
      <div className={`relative z-10 flex flex-col items-start justify-center p-6 md:p-8 md:pr-2 lg:pl-12 ${look.base}`}>
        <h3 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-balance md:text-[2.25rem] xl:text-5xl">{item.title}</h3>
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
