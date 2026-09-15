"use client";

import { useState } from "react";
import type { Brand } from "@/lib/brands";

// Auto-scrolling strip of client logos. Full-colour logos straight on the
// canvas, like a press bar, in both themes. Every logo sits in the same
// bounding box (object-contain) so a wide wordmark and a squat one read at
// the same visual size. In dark mode a colour logo stays as it is; a brand
// with a dark-background variant swaps to it, and a plain dark-ink logo
// (`mono`) is shown white so it doesn't vanish on ink. A brand shows its name
// beside the logo only when the logo is a symbol rather than a wordmark.
export function BrandMarquee({
  brands,
  surface = "canvas",
}: {
  brands: Brand[];
  /** Background the strip sits on, so the edge fades blend into it. */
  surface?: "canvas" | "canvas-2";
}) {
  // Two identical copies so the CSS translateX(-50%) loops seamlessly.
  const loop = [...brands, ...brands];
  const fade = surface === "canvas-2" ? "from-canvas-2" : "from-canvas";

  return (
    // The loop covers one full copy of the track per duration, so the pixel
    // speed scales with the number of brands — this keeps the pace unhurried.
    <div
      className="marquee-root group relative overflow-hidden py-4"
      style={{ "--marquee-duration": "80s" } as React.CSSProperties}
    >
      {/* Edge fades */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r ${fade} to-transparent md:w-32`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l ${fade} to-transparent md:w-32`} />

      <ul className="marquee-track flex w-max items-center gap-12 md:gap-20">
        {loop.map((brand, i) => (
          <li key={`${brand.id}-${i}`} className="shrink-0" aria-hidden={i >= brands.length}>
            <BrandLogo brand={brand} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function BrandLogo({ brand }: { brand: Brand }) {
  const [failed, setFailed] = useState(false);
  const hasLogo = Boolean(brand.logo) && !failed;

  // One box for wordmarks, a square one for a symbol shown beside its name.
  const box = brand.showName
    ? "h-10 w-10 md:h-12 md:w-12"
    : "h-10 w-36 md:h-12 md:w-44";
  // A mono logo is recoloured for the theme: a dark-ink file goes white in
  // dark mode; a white-ink file goes black in light mode. Colour logos and
  // brands with their own dark variant are left untouched.
  const recolour = !brand.mono || brand.logoDark
    ? ""
    : brand.ink === "light"
      ? "brightness-0 dark:brightness-100"
      : "dark:brightness-0 dark:invert";
  const img = `h-full w-full object-contain object-left ${recolour}`;

  return (
    <span className="flex h-14 items-center gap-3 md:h-16">
      {hasLogo && (
        <span className={`relative shrink-0 ${box}`}>
          {/* Plain <img>: logos are small SVGs and next/image won't serve SVG. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.logo}
            alt={brand.showName ? "" : brand.name}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`${img} ${brand.logoDark ? "dark:hidden" : ""}`}
          />
          {brand.logoDark && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={brand.logoDark}
              alt={brand.showName ? "" : brand.name}
              loading="lazy"
              className={`${img} hidden dark:block`}
            />
          )}
        </span>
      )}
      {(brand.showName || !hasLogo) && (
        <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-content md:text-2xl">
          {brand.name}
        </span>
      )}
    </span>
  );
}
