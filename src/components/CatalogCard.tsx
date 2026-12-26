import Image from "next/image";
import { type CatalogItem, type CatalogType } from "@/lib/content";
import { withUtm } from "@/lib/utm";

// Gradient wash per product type — gives each card a distinct, on-brand tint.
const HERO_GRADIENT: Record<CatalogType, string> = {
  Course: "from-indigo-deep via-[#26305c] to-[#3a4a7a]",
  Workshop: "from-[#4a4021] via-[#6b5a24] to-[#a9852b]",
  Ebook: "from-[#2e2a1c] via-[#4a4021] to-[#6b5d1f]",
  Tools: "from-saffron-dark via-[#a9502a] to-clay",
};

// Diagonal hatching drawn over the gradient for a subtle textured backdrop.
const STRIPES: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 13px)",
};

export function CatalogCard({ item }: { item: CatalogItem }) {
  const gradient = item.flagship
    ? "from-indigo-deep via-[#232a4d] to-[#2c2540]"
    : HERO_GRADIENT[item.type];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Hero — uploaded thumbnail if set, else the textured gradient placeholder */}
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
        {item.thumbnail ? (
          <>
            <Image
              src={item.thumbnail}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 45vw, 25vw"
              className="object-cover"
            />
            {/* Scrim so the tag + title stay legible over any photo */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
              aria-hidden
            />
          </>
        ) : (
          <>
            <div
              className={`absolute inset-0 bg-gradient-to-br ${gradient}`}
              aria-hidden
            />
            <div className="absolute inset-0" style={STRIPES} aria-hidden />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
              aria-hidden
            />
            {/* KK badge + play cue, biased upward so it never collides with a
                two-line title on short cards */}
            <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-2.5 pt-[14%] md:gap-3 md:pt-[18%]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur-sm md:h-20 md:w-20">
                <span className="font-display text-xl font-extrabold tracking-tight text-white/45 md:text-2xl">
                  KK
                </span>
              </span>
              <PlayIcon />
            </div>
          </>
        )}

        {/* Two separate tags so a flagship item still shows what it is: the
            flagship marker sits left, the product type always sits right.
            A flex row rather than two absolute corners — on a narrow two-up
            grid the cards get slim enough for the pair to collide. */}
        <div className="absolute inset-x-3 top-3 z-10 flex items-start gap-1.5">
          {item.flagship && (
            <span className="shrink-0 rounded-md bg-saffron px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-paper shadow-sm md:px-2.5 md:text-[10px] md:tracking-wider">
              Flagship
            </span>
          )}
          <span className="ml-auto shrink-0 rounded-md bg-ink/80 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-paper shadow-sm md:px-2.5 md:text-[10px] md:tracking-wider">
            {item.type}
          </span>
        </div>

        {/* Title (faint echo only on the gradient placeholder). Duration is
            deliberately not shown — it stays editable in Sanity. */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center p-4 text-center">
          <span className="relative inline-block">
            {!item.thumbnail && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-2 font-display text-sm font-extrabold uppercase leading-tight tracking-tight text-white/15 md:text-base"
              >
                {item.title}
              </span>
            )}
            <h3 className="relative font-display text-sm font-extrabold uppercase leading-tight tracking-tight text-white drop-shadow-sm md:text-base">
              {item.title}
            </h3>
          </span>
        </div>
      </div>

      {/* Newly-launched ribbon, or the rating + learners band */}
      {item.newlyLaunched ? (
        <div className="flex items-center justify-center gap-1.5 bg-saffron px-4 py-2 text-xs font-bold uppercase tracking-wide text-paper">
          <SparkIcon />
          Newly Launched
        </div>
      ) : !item.rating ? (
        <div className="bg-indigo-deep px-4 py-2 text-center text-xs font-medium text-paper">
          {item.duration || item.type}
        </div>
      ) : (
        <div className="flex items-center justify-center gap-3 bg-indigo-deep px-4 py-2 text-xs font-medium text-paper">
          <span className="inline-flex items-center gap-1.5">
            <StarIcon />
            {item.rating.toFixed(1)} rating
          </span>
          <span className="h-3 w-px bg-paper/30" />
          <span>{item.enrolled} learners</span>
        </div>
      )}

      {/* CTA. Price is deliberately not shown — it stays editable in Sanity and
          is quoted on the enrolment page instead. */}
      <div className="px-4 py-3">
        <a
          href={withUtm(item.enrollUrl, { campaign: "catalog" })}
          target="_blank"
          rel="noopener noreferrer"
          className="block whitespace-nowrap rounded-full bg-saffron px-4 py-2 text-center text-sm font-semibold text-paper transition-colors hover:bg-saffron-dark"
        >
          Register Now
        </a>
      </div>
    </article>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white/70" aria-hidden>
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-marigold" aria-hidden>
      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.9l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden>
      <path d="M12 2l1.8 5.9L20 9.7l-5.2 2.1L12 18l-2.8-6.2L4 9.7l6.2-1.8L12 2z" />
    </svg>
  );
}
