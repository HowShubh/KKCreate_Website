import type { Metadata } from "next";
import { CorrectionsList } from "@/components/CorrectionsList";
import {
  CORRECTIONS,
  CORRECTIONS_EMAIL,
  CORRECTIONS_SINCE,
  correctionStats,
} from "@/lib/corrections";

export const metadata: Metadata = {
  title: "Corrections",
  description:
    "Every error we have found in our videos, what was wrong, and what we did about it.",
  // Unlisted for now: the page is built but not linked from anywhere, so it
  // should not turn up in search either. Delete this block to launch it.
  robots: { index: false, follow: false },
};

// A public corrections log, modelled on the one Dhruv Rathee keeps: the
// video, what we got wrong, the source that shows it, and what we did.
// Entries live in @/lib/corrections — see the note at the top of that file
// about what from the internal review doc deliberately does not come here.
export default function CorrectionsPage() {
  const stats = correctionStats(CORRECTIONS);

  return (
    <section>
      <div className="container-page py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <header>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-saffron">
              Corrections
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-content text-balance md:text-5xl">
              Everything we got{" "}
              <span className="font-serif font-normal italic text-saffron">
                wrong.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-content-soft md:text-lg">
              We research with real care, and we still make mistakes. Every
              error we find, whether in a video, a reel, or the text on
              screen, is listed here openly and permanently, along with what
              we did about it.
            </p>
          </header>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <Stat value={stats.errors} label="errors listed" />
            <Stat value={stats.videos} label="videos affected" />
            <Stat value={CORRECTIONS_SINCE} label="reviewed from" />
          </dl>

          <div className="mt-6 rounded-2xl border border-hairline bg-card p-5 md:p-6">
            <p className="text-[15px] leading-relaxed text-content-soft">
              This log covers everything published after January{" "}
              {CORRECTIONS_SINCE}. An entry stays up once it is here, including
              the ones where we decided to leave the video as it is. So far,{" "}
              <strong className="font-semibold text-content">
                {stats.actioned} of {stats.errors}
              </strong>{" "}
              have been corrected or taken down. Where the record is
              genuinely contested rather than simply wrong, we say so.
            </p>
          </div>

          <div className="mt-10">
            <CorrectionsList corrections={CORRECTIONS} />
          </div>

          <aside className="mt-12 rounded-2xl border border-saffron/30 bg-saffron/5 p-6 md:p-7">
            <h2 className="font-display text-xl font-semibold text-content">
              Spotted an error?
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-content-soft">
              Send us the video, the exact timestamp and a source we can check,
              at{" "}
              <a
                href={`mailto:${CORRECTIONS_EMAIL}`}
                className="font-medium text-saffron underline underline-offset-4 hover:text-saffron-dark"
              >
                {CORRECTIONS_EMAIL}
              </a>
              . Every report gets read, and the ones that hold up end up on this
              page.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card px-5 py-4">
      {/* Years are counts of nothing — no thousands separator on them. */}
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-display text-3xl font-bold tracking-tight text-content">
          {value}
        </span>
        <span className="mt-1 block text-[13px] text-content-soft">
          {label}
        </span>
      </dd>
    </div>
  );
}
