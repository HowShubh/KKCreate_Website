import Link from "next/link";

// Placeholder for /learn while the page is behind LEARN_LIVE. Mirrors
// PhotoEssaysComingSoon so the two holding pages read as one system.
export function LearnComingSoon() {
  return (
    <section>
      <div className="enter-group container-page flex flex-col items-center py-24 text-center md:py-36">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-saffron">
          Learn
        </p>

        <h1 className="mt-5 max-w-2xl font-display text-5xl font-bold leading-[1.04] tracking-tight text-content text-balance md:text-7xl">
          We&rsquo;re cooking{" "}
          <span className="font-serif font-normal italic text-saffron">
            something.
          </span>
        </h1>

        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-content-soft">
          The classroom for creators is getting a fresh coat of paint. It goes
          live on <strong className="font-semibold text-content">15 December</strong>.
        </p>

        <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          <Link
            href="/catalog"
            className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-saffron-dark"
          >
            Browse courses
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-content underline underline-offset-4 transition-colors hover:text-saffron"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
