import { Reveal } from "@/components/Reveal";
import type { CatalogItem } from "@/lib/content";
import { CatalogSections } from "./CatalogSections";
import { CourseBanner } from "./CourseBanner";
import { WorkshopPoster } from "./WorkshopPoster";
import { splitCourses } from "./shared";

/** The /catalog page. */
export function CatalogPosters({ items }: { items: CatalogItem[] }) {
  const { courses, rest } = splitCourses(items);
  const workshops = (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:gap-y-10 lg:grid-cols-3">
      {rest.map((item, i) => (
        <Reveal key={item.id} delay={(i % 3) * 100}>
          <WorkshopPoster item={item} priority={i < 3} />
        </Reveal>
      ))}
    </div>
  );
  return (
    <div className="container-page py-8 md:py-12">
      <div className="enter-group">
        <h1 className="text-center font-display text-3xl font-bold leading-tight tracking-tight text-content text-balance md:text-5xl">
          Pick a class. Make something.
        </h1>
      </div>
      {courses.length > 0 ? (
        <CatalogSections
          workshops={workshops}
          courses={
            <div className="grid gap-5">
              {courses.map((c) => (
                <Reveal key={c.id}>
                  <CourseBanner item={c} />
                </Reveal>
              ))}
            </div>
          }
        />
      ) : (
        <div className="mt-8 md:mt-12">{workshops}</div>
      )}
    </div>
  );
}
