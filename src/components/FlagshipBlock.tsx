import Image from "next/image";
import { getFlagship } from "@/lib/catalog";
import { withUtm } from "@/lib/utm";
import { Icon, iconFor, tintClass } from "@/components/catalogVisuals";

// The flagship course as a big catalog card: same tint, icon tile, tag and
// pill as the small cards below it, plus a photo and two pointers. Kept lean
// on purpose — price and the know-more link live on the enrolment page.
// Renders edge to edge in its parent; callers wrap it in a container.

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
      className={`${tintClass(item)} relative isolate overflow-hidden rounded-2xl bg-(--tint) text-content shadow-sm`}
    >
      {/* Blob — same corner shape as the small cards */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-28 -z-10 h-80 w-80 rounded-full bg-(--tint-2) opacity-80"
      />

      <div className="grid items-stretch md:grid-cols-2">
        <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-(--tint-2) text-(--accent)">
              <Icon name={iconFor(item)} />
            </span>
            <span className="rounded-full bg-(--tint-2) px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-(--accent)">
              Flagship course
            </span>
          </div>

          <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
            {item.title}
          </h3>

          <ul className="mt-5 space-y-2.5">
            {item.pointers.slice(0, 2).map(splitMark).map(({ icon, text }) => (
              <li key={text} className="flex gap-3 text-content-soft">
                {icon ? (
                  <span aria-hidden className="w-5 shrink-0 text-center leading-relaxed">
                    {icon}
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
                  />
                )}
                <span className="leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <a
              href={withUtm(item.enrollUrl, { campaign: "flagship" })}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-(--accent) shadow-sm transition-colors hover:bg-(--accent) hover:text-paper dark:bg-paper/10 dark:hover:bg-(--accent)"
            >
              Enroll Now
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Photo — first on phones, beside the copy from md up; inset so it
            sits inside the tint like a photo card. */}
        <div className="relative order-first m-3 min-h-56 overflow-hidden rounded-xl md:order-none md:m-4 md:min-h-full">
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
