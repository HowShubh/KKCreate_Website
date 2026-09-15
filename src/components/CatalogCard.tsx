import { type CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";
import { Icon, iconFor, tintClass } from "@/components/catalogVisuals";

// A soft, tinted card, the same shape every time: an icon that says what the
// workshop is about, the type tag, the title, a meta row, and a single
// "Register Now" pill. No thumbnail — every workshop is fronted by the same
// two presenters, so a photo told you nothing the icon doesn't — and no
// description: the enrolment page does that job.
//
// The meta row is rating + learners. A newly launched workshop has neither
// yet, so it gets a "be the first" block in that slot instead (plus a "NEW"
// sticker in the corner from `sm` up, where there's room beside the tag).
//
// Tint and icon come from catalogVisuals (editor-set in Sanity, with topic /
// title fallbacks). Phones show two cards per row, so everything is a step
// smaller below `sm`.

export function CatalogCard({ item }: { item: CatalogItem }) {
  return (
    <article
      className={`${tintClass(item)} group relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-(--tint) p-4 text-content shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5`}
    >
      {/* Blob — the soft shape in the top-right corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 -z-10 h-52 w-52 rounded-full bg-(--tint-2) opacity-80"
      />

      {/* "NEW" sticker, riding the blob. The dot pulses (still, under
          reduced-motion). Hidden on phones, where a two-up card has no room
          for it beside the tag — the "be the first" block carries the news. */}
      {item.newlyLaunched && (
        <span className="absolute right-4 top-4 hidden rotate-6 items-center gap-1.5 rounded-md bg-saffron px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-paper shadow-md sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper opacity-80 motion-reduce:animate-none" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-paper" />
          </span>
          New
        </span>
      )}

      {/* Icon tile + type */}
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-(--tint-2) text-(--accent) sm:h-12 sm:w-12 sm:rounded-xl">
          <Icon name={iconFor(item)} />
        </span>
        <span className="rounded-full bg-(--tint-2) px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-(--accent) sm:px-2.5 sm:py-1 sm:text-[10px]">
          {item.type}
        </span>
      </div>

      <h3 className="mt-3 font-display text-[15px] font-bold leading-snug tracking-tight text-balance sm:mt-4 sm:text-xl">
        {item.title}
      </h3>

      {/* Footer pinned to the bottom so pills line up across a row. The meta
          slot has one fixed height whether it holds the one-line stats or the
          two-line "be the first" block, so every card's pill and meta sit at
          the same place. Price and duration are deliberately not shown — both
          stay editable in Sanity and are quoted on the enrolment page. */}
      <div className="mt-auto pt-4 sm:pt-5">
        {item.newlyLaunched ? (
          <div className="flex min-h-13 items-center gap-2.5 rounded-lg bg-(--tint-2) px-3 py-1.5 sm:rounded-xl sm:px-3.5 sm:py-2">
            <BarsIcon />
            {/* Shorter wording on a phone so the block stays two lines */}
            <span className="min-w-0">
              <span className="block text-xs font-semibold leading-tight text-(--accent) sm:text-sm">
                <span className="sm:hidden">Be the first</span>
                <span className="hidden sm:inline">Be the first to learn</span>
              </span>
              <span className="mt-0.5 block text-[11px] text-content-soft sm:text-[13px]">
                <span className="sm:hidden">Newly launched</span>
                <span className="hidden sm:inline">Newly launched workshop</span>
              </span>
            </span>
          </div>
        ) : (
          /* Two lines on a phone, one line from `sm` up. */
          <p className="flex min-h-13 flex-col justify-center gap-1 text-[13px] text-content-soft sm:flex-row sm:items-center sm:gap-2.5 sm:text-[15px]">
            <span className="inline-flex items-center gap-1.5">
              <StarIcon />
              <span className="font-semibold text-content">
                {item.rating.toFixed(1)}
              </span>
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-content/20 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <PeopleIcon />
              {item.enrolled} learners
            </span>
          </p>
        )}
        <a
          href={withUtm(item.enrollUrl, { campaign: "catalog" })}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-full bg-card px-3 py-2 text-[13px] font-semibold text-(--accent) shadow-sm transition-colors hover:bg-(--accent) hover:text-paper sm:mt-4 sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm dark:bg-paper/10 dark:hover:bg-(--accent)"
        >
          Register Now
          <span
            aria-hidden
            className="hidden transition-transform group-hover:translate-x-0.5 sm:inline"
          >
            →
          </span>
        </a>
      </div>
    </article>
  );
}

function BarsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="hidden h-5 w-5 shrink-0 text-(--accent) sm:block"
      fill="currentColor"
      aria-hidden
    >
      <rect x="3" y="12" width="3" height="9" rx="1" />
      <rect x="8.5" y="7" width="3" height="14" rx="1" />
      <rect x="14" y="10" width="3" height="11" rx="1" />
      <rect x="19.5" y="4" width="1.5" height="17" rx="0.75" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-marigold" aria-hidden>
      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.9l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 text-(--accent)"
      fill="currentColor"
      aria-hidden
    >
      <circle cx="9" cy="8" r="3.2" />
      <circle cx="16.5" cy="9.5" r="2.4" />
      <path d="M3 18.5c0-3 2.7-5 6-5s6 2 6 5V19H3v-.5Z" />
      <path d="M15.5 14.4c.3 0 .7-.1 1-.1 2.5 0 4.5 1.5 4.5 3.7V19h-4.3v-.5c0-1.6-.4-2.9-1.2-4.1Z" />
    </svg>
  );
}
