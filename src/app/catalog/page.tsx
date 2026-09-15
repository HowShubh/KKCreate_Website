import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { getCatalogItems } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse every KK Create course, workshop, ebook and tool. Filter by topic and type to find what fits where you are right now.",
};

export default async function CatalogPage() {
  const items = await getCatalogItems();
  return (
    <section className="py-10 md:py-16">
      <div className="container-page">
        {/* Header — copied from the Learn hero (Learn is being folded into
            Home and Catalog), minus its filmstrip and buttons. */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-saffron md:text-xs">
            Create · Learn · Scale · Repeat
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.04] tracking-tight text-content text-balance md:text-7xl">
            The classroom{" "}
            <span className="font-serif font-normal italic text-saffron">
              for Creators.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-content/70">
            Podcasts, videos, workshops, courses, ebooks and tools, built from
            years of experience in scaling multiple channels.
          </p>
        </div>

        <CatalogBrowser items={items} />
      </div>
    </section>
  );
}
