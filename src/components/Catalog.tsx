import Link from "next/link";
import { type CatalogItem } from "@/lib/content";
import { CourseBanner } from "@/components/catalog/CourseBanner";
import { WorkshopPoster } from "@/components/catalog/WorkshopPoster";
import { splitCourses } from "@/components/catalog/shared";
import { Reveal } from "@/components/Reveal";

// Preview used on the Home and Learn pages: the first few posters, and the
// course banner where asked for. The full set lives on /catalog.
export function Catalog({
  items,
  limit,
  viewAllHref,
  showCourses,
}: {
  items: CatalogItem[];
  limit?: number;
  viewAllHref?: string;
  showCourses?: boolean;
}) {
  const { courses, rest } = splitCourses(items);

  return (
    <div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {rest.slice(0, limit).map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 90}>
            <WorkshopPoster item={item} />
          </Reveal>
        ))}
      </div>

      {showCourses && courses.length > 0 && (
        <div className="mt-10 grid gap-5">
          {courses.map((c) => (
            <Reveal key={c.id}>
              <CourseBanner item={c} />
            </Reveal>
          ))}
        </div>
      )}

      {viewAllHref && (
        <div className="mt-10 text-center">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1.5 font-semibold text-saffron-dark transition-colors hover:text-saffron"
          >
            View all <span aria-hidden>→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
