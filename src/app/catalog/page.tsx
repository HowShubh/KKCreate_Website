import type { Metadata } from "next";
import { FlagshipBlock } from "@/components/FlagshipBlock";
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
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-content text-balance md:text-7xl">
            The classroom{" "}
            <span className="font-serif font-normal italic text-saffron">
              for Creators.
            </span>
          </h1>
        </div>

        <div className="mt-10 md:mt-12">
          <FlagshipBlock />
        </div>
        <CatalogBrowser items={items} />
      </div>
    </section>
  );
}
