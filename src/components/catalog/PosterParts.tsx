import type { CatalogItem } from "@/lib/content";
import { AI_COURSE_ID, CATALOG_ART } from "@/lib/catalogArt";
import { withUtm } from "@/lib/utm";
import { COURSE_FIELD, CourseArt } from "./CourseArt";
import { Artwork, FALLBACK_FIELD, Meta, linkProps, registerHref } from "./shared";

export const focusRing =
  "outline-offset-4 focus-visible:outline-2 focus-visible:outline-saffron";

export const inkClass = (item: CatalogItem) =>
  CATALOG_ART[item.id]?.ink === "dark" ? "text-ink" : "text-paper";

export function Cta() {
  return (
    <span className="shrink-0 whitespace-nowrap rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-ink transition-colors group-hover:bg-marigold">
      Register now
    </span>
  );
}

export function PosterFooter({ item }: { item: CatalogItem }) {
  return (
    <div className="mt-3 flex flex-1 flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
      <Meta item={item} />
      <Cta />
    </div>
  );
}

/** Full-width banner for a course: facts and links beside the artwork. */
export function CourseBanner({ item }: { item: CatalogItem }) {
  const drawn = item.id === AI_COURSE_ID;
  const hasDetails = item.knowMoreUrl !== "#" && item.knowMoreUrl !== item.enrollUrl;
  return (
    <article
      className="group relative isolate grid overflow-hidden rounded-2xl text-paper md:min-h-[28rem] md:grid-cols-[1fr_1.1fr]"
      style={{ backgroundColor: drawn ? COURSE_FIELD : FALLBACK_FIELD }}
    >
      <div className="flex flex-col items-start justify-center p-6 md:p-10 lg:p-12">
        <h3 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-balance lg:text-6xl">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-4 max-w-md leading-relaxed text-paper/85 md:text-lg">{item.description.split("\n")[0]}</p>
        )}
        {item.duration && <p className="mt-4 font-semibold">{item.duration}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
          <a
            href={registerHref(item)}
            {...linkProps}
            className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-marigold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Register now
          </a>
          {hasDetails && (
            <a
              href={withUtm(item.knowMoreUrl, { campaign: "catalog" })}
              {...linkProps}
              className="py-2 text-sm font-semibold underline decoration-paper/50 underline-offset-4 transition-colors hover:decoration-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              See the curriculum
            </a>
          )}
        </div>
      </div>
      <div className="relative aspect-[4/3] md:aspect-auto">
        {drawn ? (
          <div className="absolute inset-x-4 bottom-0 top-0 md:inset-x-6 md:top-8">
            <CourseArt />
          </div>
        ) : (
          <Artwork item={item} sizes="(max-width: 768px) 100vw, 640px" />
        )}
      </div>
    </article>
  );
}
