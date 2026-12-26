import type { CatalogItem } from "@/lib/content";
import { CATALOG_ART } from "@/lib/catalogArt";
import { Meta } from "./shared";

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
