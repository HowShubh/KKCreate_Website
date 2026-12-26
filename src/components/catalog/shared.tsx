import Image from "next/image";
import { CATALOG_ART } from "@/lib/catalogArt";
import type { CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";

// Poster colour for an item that has no artwork yet.
export const FALLBACK_FIELD = "#2a2521";

export const registerHref = (item: CatalogItem) =>
  withUtm(item.enrollUrl, { campaign: "catalog" });

export const linkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

// Courses get a full-width poster; everything else fills the grid.
export function splitCourses(items: CatalogItem[]) {
  return {
    courses: items.filter((i) => i.type === "Course"),
    rest: items.filter((i) => i.type !== "Course"),
  };
}

/** Fills its (relative) parent: cut-out on colour, or the whole uploaded photo. */
export function Artwork({
  item,
  sizes,
  cutoutClass = "bottom-0 h-[94%] w-[92%]",
  priority,
}: {
  item: CatalogItem;
  sizes: string;
  cutoutClass?: string;
  priority?: boolean;
}) {
  const art = CATALOG_ART[item.id];
  if (!art) {
    return item.thumbnail ? (
      <Image src={item.thumbnail} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
    ) : null;
  }
  return (
    <div className="absolute inset-0" style={{ backgroundColor: art.field }}>
      <Image
        src={art.src}
        alt=""
        width={art.width}
        height={art.height}
        sizes={sizes}
        priority={priority}
        className={`absolute left-1/2 -translate-x-1/2 origin-bottom object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${cutoutClass}`}
      />
    </div>
  );
}

export function Rating({ value }: { value: number }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-content">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-marigold" aria-hidden>
        <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.9l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
      </svg>
      <span className="sr-only">Rated </span>
      {value.toFixed(1)}
    </span>
  );
}

export function Meta({ item }: { item: CatalogItem }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-content-soft">
      <Rating value={item.rating} />
      {item.enrolled && <span>{item.enrolled} learners</span>}
    </p>
  );
}

export function NewTag({ className = "bg-saffron text-ink" }: { className?: string }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}>New</span>
  );
}
