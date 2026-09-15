import Image from "next/image";
import { SITE } from "@/lib/content";
import type { PodcastEpisode } from "@/lib/podcast";

// Home "The Podcast" section: copy on the left, a horizontally scrolling row
// of the latest episodes on the right. Same kicker / heading / link styles as
// every other Home section, on the plain canvas, so it belongs to the page in
// both themes.
export function PodcastRow({
  episodes,
  watchUrl,
}: {
  episodes: PodcastEpisode[];
  watchUrl: string;
}) {
  return (
    <section className="text-content">
      <div className="container-page grid items-center gap-10 py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 md:py-20">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-saffron">
            Learn by {SITE.brand}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
            Long conversations{" "}
            <span className="font-serif font-normal italic text-saffron">
              with creators.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-content-soft">
            How they make their content, and what you can learn from it.
          </p>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-saffron transition-colors hover:text-saffron-dark"
          >
            Watch on YouTube <span aria-hidden>→</span>
          </a>
        </div>

        {episodes.length > 0 && (
          /* Bleeds to the screen edge on phones (negative margin undoes the
             page gutter) so the row reads as scrollable; scroll-padding keeps
             the snap point on the gutter, not the screen edge. */
          <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 scroll-pl-5 md:mx-0 md:gap-5 md:px-0 md:scroll-pl-0">
            {episodes.map((ep) => (
              <li
                key={ep.id}
                className="w-[260px] shrink-0 snap-start md:w-[300px]"
              >
                <a
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="filmstrip-frame relative aspect-video overflow-hidden rounded-md">
                    {ep.thumbnail && (
                      <Image
                        src={ep.thumbnail}
                        alt=""
                        fill
                        sizes="300px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                    {ep.duration && (
                      <span className="absolute bottom-2 right-2 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] font-semibold text-paper">
                        {ep.duration}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 line-clamp-2 font-display text-base font-semibold leading-snug text-content transition-colors group-hover:text-saffron md:text-lg">
                    {ep.title}
                  </h3>
                  {ep.publishedAt && (
                    <p className="mt-1 text-sm text-content-soft">
                      {formatDate(ep.publishedAt)}
                    </p>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatDate(iso: string): string {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? "" : dateFormat.format(t);
}
