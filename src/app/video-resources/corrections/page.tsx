import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CorrectionsList } from "@/components/CorrectionsList";
import {
  CORRECTIONS,
  CORRECTIONS_EMAIL,
  correctionStats,
} from "@/lib/corrections";

export const metadata: Metadata = {
  title: "Corrections",
  description:
    "Every error we have found in our videos, what was wrong, and what we did about it.",
};

// A public corrections log, modelled on the one Dhruv Rathee keeps: the
// video, what we got wrong, the source that shows it, and what we did.
// Entries live in @/lib/corrections — see the note at the top of that file
// about what from the internal review doc deliberately does not come here.
export default function CorrectionsPage() {
  const stats = correctionStats(CORRECTIONS);

  return (
    <section>
      {/* The tab above already names this section on screen. */}
      <h2 className="sr-only">Corrections</h2>
      <Reveal as="dl" className="grid grid-cols-2 gap-3 sm:gap-4">
        <Stat value={stats.errors} label="errors listed" />
        <Stat value={stats.videos} label="videos affected" />
      </Reveal>

      <div className="mt-10">
        <CorrectionsList corrections={CORRECTIONS} />
      </div>

      <Reveal as="aside" className="mt-12 rounded-2xl border border-saffron/30 bg-saffron/5 p-6 md:p-7">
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
      </Reveal>
    </section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card px-5 py-4">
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
