import Image from "next/image";
import { getFlagship } from "@/lib/catalog";
import { withUtm } from "@/lib/utm";
import { tintClass } from "@/components/catalogVisuals";

// Featured course panel: the catalog border and type hierarchy, paired with
// a large photograph. The shared component appears on Home, Learn and Catalog.

// Pointers are often written with a leading emoji in Sanity; when one is
// there it becomes the bullet instead of doubling up with the accent dot.
const LEADING_MARK =
  /^(?:(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)|[-•*])\s*/u;

function splitMark(line: string): { icon: string; text: string } {
  const m = line.trim().match(LEADING_MARK);
  return m
    ? { icon: m[1] ?? "", text: line.trim().slice(m[0].length) }
    : { icon: "", text: line.trim() };
}

export async function FlagshipBlock() {
  const item = await getFlagship();
  return (
    <div
      className={`${tintClass(item)} overflow-hidden border border-content/15 bg-card text-content`}
    >
      <div className="grid items-stretch md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-saffron sm:text-xs">
              <span aria-hidden className="h-2 w-2 rounded-full bg-saffron" />
              Flagship course
            </span>
          </div>

          <h3 className="mt-5 max-w-lg font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-[42px]">
            {item.title}
          </h3>

          <ul className="mt-6 space-y-3 border-t border-content/10 pt-5">
            {item.pointers.slice(0, 2).map(splitMark).map(({ icon, text }) => (
              <li key={text} className="flex gap-3 text-sm text-content-soft md:text-[15px]">
                {icon ? (
                  <span aria-hidden className="w-5 shrink-0 text-center leading-snug">
                    {icon}
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
                  />
                )}
                <span className="leading-snug">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href={withUtm(item.enrollUrl, { campaign: "flagship" })}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 w-full items-center justify-between gap-8 bg-action px-5 py-3 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron sm:w-auto"
            >
              Enroll Now
              <span
                aria-hidden
                className="text-xl leading-none transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Full-bleed photo, separated from the copy by a single rule. */}
        <div className="relative order-first aspect-[16/10] overflow-hidden border-b border-content/15 bg-canvas-2 md:order-none md:aspect-auto md:min-h-[360px] md:border-b-0 md:border-l">
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
