"use client";

import { useState, type ReactNode } from "react";

type Kind = "workshops" | "courses";
const LABEL: Record<Kind, string> = { workshops: "Workshops", courses: "Courses" };

// The Workshops / Courses switch. Nothing is hidden: the chosen section moves
// to the top and the other one follows it.
export function CatalogSections({ workshops, courses }: Record<Kind, ReactNode>) {
  const [first, setFirst] = useState<Kind>("workshops");
  const content = { workshops, courses };
  const order: Kind[] = first === "workshops" ? ["workshops", "courses"] : ["courses", "workshops"];

  return (
    <>
      <div className="mt-6 flex justify-center md:mt-8">
        <div role="group" aria-label="Show first" className="relative grid grid-cols-2 rounded-full border border-hairline bg-card p-1">
          <span
            aria-hidden
            className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-saffron transition-transform duration-300 ease-out motion-reduce:transition-none ${
              first === "courses" ? "translate-x-full" : ""
            }`}
          />
          {(["workshops", "courses"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={first === k}
              onClick={() => setFirst(k)}
              className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron md:px-8 md:text-base ${
                first === k ? "text-ink" : "text-content-soft hover:text-content"
              }`}
            >
              {LABEL[k]}
            </button>
          ))}
        </div>
      </div>
      {order.map((k, i) => (
        <section key={k} aria-labelledby={`catalog-${k}`} className={i === 0 ? "mt-8 md:mt-10" : "mt-14 md:mt-20"}>
          <h2 id={`catalog-${k}`} className="mb-5 font-display text-2xl font-bold tracking-tight text-content md:text-3xl">
            {LABEL[k]}
          </h2>
          <div>{content[k]}</div>
        </section>
      ))}
    </>
  );
}
