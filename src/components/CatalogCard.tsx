import { type CatalogItem } from "@/lib/content";
import { withUtm } from "@/lib/utm";
import { Icon, iconFor, tintClass } from "@/components/catalogVisuals";

// A structured panel: category header, title, aligned metadata and a full-width
// registration link. CMS tints accent the icon; surfaces follow the site theme.
export function CatalogCard({ item }: { item: CatalogItem }) {
  return (
    <article
      className={`${tintClass(item)} group flex h-full min-w-0 flex-col border border-content/15 bg-card text-content transition-colors duration-200 hover:border-saffron/60 focus-within:border-saffron`}
    >
      <div className="flex items-start justify-between gap-2 px-4 pt-5 sm:px-6 sm:pt-6">
        <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
          <span className="flex h-10 w-10 items-center justify-center bg-(--tint) text-(--accent) sm:h-12 sm:w-12">
            <Icon name={iconFor(item)} className="h-6 w-6" />
          </span>
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-content-soft sm:text-[10px]">
            {item.type}
          </span>
        </div>
        {item.newlyLaunched && (
          <span className="inline-flex shrink-0 items-center gap-1.5 border border-saffron/30 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-saffron sm:text-[10px]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-saffron" />
            New
          </span>
        )}
      </div>

      <h3 className="px-4 pb-6 pt-3 font-display text-base font-semibold leading-snug tracking-tight text-balance sm:px-6 sm:pb-8 sm:text-[22px]">
        {item.title}
      </h3>

      <div className="mt-auto">
        <div className="mx-4 flex min-h-20 items-center border-t border-content/10 py-4 sm:mx-6">
          {item.newlyLaunched ? (
            <div className="flex items-center gap-2.5">
              <BarsIcon />
              <span className="min-w-0">
                <span className="block text-xs font-medium leading-tight text-content sm:text-sm">
                  <span className="sm:hidden">Be the first</span>
                  <span className="hidden sm:inline">Be the first to learn</span>
                </span>
                <span className="mt-1 block text-[11px] text-content-soft sm:text-xs">
                  <span className="sm:hidden">Newly launched</span>
                  <span className="hidden sm:inline">Newly launched workshop</span>
                </span>
              </span>
            </div>
          ) : (
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-content-soft sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5">
                <StarIcon />
                <span className="font-semibold text-content">{item.rating.toFixed(1)}</span>
              </span>
              <span aria-hidden className="hidden h-3 w-px bg-content/20 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <PeopleIcon />
                {item.enrolled} learners
              </span>
            </p>
          )}
        </div>
        <a
          href={withUtm(item.enrollUrl, { campaign: "catalog" })}
          target="_blank"
          rel="noopener noreferrer"
          className="group/register flex min-h-14 items-center justify-between gap-2 border-t border-content/15 bg-canvas/50 px-4 py-3 text-xs font-semibold text-content transition-colors hover:bg-action hover:text-on-action focus-visible:bg-action focus-visible:text-on-action focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-saffron sm:px-6 sm:text-sm"
        >
          Register Now
          <span aria-hidden className="text-xl leading-none transition-transform group-hover/register:translate-x-1 motion-reduce:transform-none">→</span>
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
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-saffron" aria-hidden>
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
