import Image from "next/image";
import type { PodcastEpisode } from "@/lib/podcast";

// The podcast block of the Home "Learn by KK Create" section: the latest
// episodes as one line of small cards — a side-scrolling row on phones and
// tablets (bleeding to the screen edge), a 4-up grid from lg where all four
// fit — with a "Watch on YouTube" link centred underneath the way the catalog
// has its "View all". The two blocks are meant to mirror each other.
export function PodcastRow({
  episodes,
  watchUrl,
}: {
  episodes: PodcastEpisode[];
  watchUrl: string;
}) {
  return (
    <div className="text-content">
      {episodes.length > 0 && (
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 scroll-pl-5 sm:gap-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {episodes.map((ep) => (
            <li
              key={ep.id}
              className="w-[240px] shrink-0 snap-start sm:w-[280px] lg:w-auto"
            >
              <a
                href={ep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="filmstrip-frame relative aspect-video overflow-hidden rounded-none">
                  {ep.thumbnail && (
                    <Image
                      src={ep.thumbnail}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 280px, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  {ep.duration && (
                    <span className="absolute bottom-2 right-2 rounded-none bg-ink/80 px-1.5 py-0.5 text-[11px] font-semibold text-paper">
                      {ep.duration}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-content transition-colors group-hover:text-saffron sm:text-base md:text-lg">
                  {ep.title}
                </h3>
                {ep.publishedAt && (
                  <p className="mt-1 text-[13px] text-content-soft sm:text-sm">
                    {formatDate(ep.publishedAt)}
                  </p>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 text-center">
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-saffron-dark transition-colors hover:text-saffron"
        >
          Watch on YouTube <span aria-hidden>→</span>
        </a>
      </div>
    </div>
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
