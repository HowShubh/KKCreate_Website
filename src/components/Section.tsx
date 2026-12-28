import { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-8 md:py-12 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  intro,
  align = "left",
}: {
  kicker?: string;
  /** Left out, the kicker stands as the section's heading. */
  title?: ReactNode;
  intro?: string;
  align?: "left" | "center";
}) {
  const Kicker = title ? "p" : "h2";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {kicker && (
        <Kicker
          className={`text-xs font-semibold uppercase tracking-widest text-saffron ${title ? "mb-3" : ""}`}
        >
          {kicker}
        </Kicker>
      )}
      {title && (
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-content text-balance md:text-4xl">
          {title}
        </h2>
      )}
      {intro && <p className="mt-4 text-lg leading-relaxed text-content-soft">{intro}</p>}
    </Reveal>
  );
}
