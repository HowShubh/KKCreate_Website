import type { Metadata } from "next";
import { CatalogPosters } from "@/components/catalog/CatalogPosters";
import { getCatalogItems } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Every KK Create workshop and course in one place: storytelling, content creation, editing, AI, YouTube and earning from content.",
};

export default async function CatalogPage() {
  return <CatalogPosters items={await getCatalogItems()} />;
}
