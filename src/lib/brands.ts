import { cache } from "react";
import { BRAND_WORK } from "@/lib/content";
import { sanityClient } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";

// Logos for the home "Brands we've worked with" marquee. Reads `brand`
// documents from Sanity; until any exist, falls back to the static list in
// content.ts (SVGs in /public/brands).

export type Brand = {
  id: string;
  name: string;
  /** Logo URL; "" renders the name alone. */
  logo: string;
  /** Optional variant for dark backgrounds; used in dark mode when set. */
  logoDark: string;
  /** False when the logo is a wordmark that already spells the name. */
  showName: boolean;
  /** True for a plain single-colour logo, recoloured to suit the theme. */
  mono: boolean;
  /** Which colour the mono file is drawn in ("light" = a white logo). */
  ink: "dark" | "light";
};

type BrandDoc = {
  _id: string;
  name?: string;
  showName?: boolean;
  mono?: boolean;
  logo?: Parameters<typeof urlForImage>[0];
  logoDark?: Parameters<typeof urlForImage>[0];
};

const QUERY = `*[_type == "brand"] | order(coalesce(order, 9999) asc, name asc){
  _id, name, showName, mono, logo, logoDark
}`;

const CACHE = { next: { tags: ["brands"], revalidate: 300 } };

const FALLBACK: Brand[] = BRAND_WORK.map((b) => ({
  id: b.brand,
  name: b.brand,
  logo: b.logo,
  logoDark: b.logoDark ?? "",
  showName: b.showName !== false,
  mono: Boolean(b.mono),
  ink: b.ink ?? "dark",
}));

export const getBrands = cache(async (): Promise<Brand[]> => {
  if (!sanityClient) return FALLBACK;
  try {
    const docs = await sanityClient.fetch<BrandDoc[]>(QUERY, {}, CACHE);
    const brands = (docs ?? [])
      .filter((d): d is BrandDoc & { name: string } => Boolean(d?.name))
      .map((d) => ({
        id: d._id,
        name: d.name,
        // No resize: SVGs pass through untouched and PNGs keep their size.
        logo: d.logo ? urlForImage(d.logo).url() : "",
        logoDark: d.logoDark ? urlForImage(d.logoDark).url() : "",
        showName: d.showName !== false,
        mono: Boolean(d.mono),
        ink: "dark" as const,
      }));
    return brands.length ? brands : FALLBACK;
  } catch (err) {
    console.error("[brands] Sanity fetch failed — using static fallback:", err);
    return FALLBACK;
  }
});
