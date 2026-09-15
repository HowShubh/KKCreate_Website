import heroStyles from "./hero-experiment.module.css";
import { Section, SectionHeading } from "@/components/Section";
import { VibeGrid } from "@/components/VibeGrid";
import { Catalog } from "@/components/Catalog";
import { FlagshipBlock } from "@/components/FlagshipBlock";
import { PodcastRow } from "@/components/PodcastRow";
import { getPodcastEpisodes } from "@/lib/podcast";
import { getLearnFormats } from "@/lib/learnFormats";
import { WhatWeDo } from "@/components/WhatWeDo";
import { HeroVideo } from "@/components/HeroVideo";
import { BrandMarquee } from "@/components/BrandMarquee";
import { SocialIcon } from "@/components/SocialIcon";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { GROWTH, VIBE } from "@/lib/content";
import { IndiaMap } from "@/components/IndiaMap";
import { getCatalogItems } from "@/lib/catalog";
import { getSiteSettings } from "@/lib/settings";
import { getFilmedPlaces } from "@/lib/filmedPlaces";
import { getBrands } from "@/lib/brands";

// Set to false to restore the previous teal hero exactly.
const USE_CHARCOAL_HERO = true;

export default async function HomePage() {
  const catalogItems = await getCatalogItems();
  const settings = await getSiteSettings();
  const filmedPlaces = await getFilmedPlaces();
  const [liveEpisodes, formats, brands] = await Promise.all([
    getPodcastEpisodes(4),
    getLearnFormats(),
    getBrands(),
  ]);
  // Live from YouTube when the API key is set; otherwise the editor-picked
  // podcast videos from Sanity (no durations, so those lines stay blank).
  const episodes = liveEpisodes.length
    ? liveEpisodes
    : formats.podcast.videos.slice(0, 4).map((v, i) => ({
        id: `${v.url}-${i}`,
        title: v.title,
        url: v.url,
        thumbnail: v.thumbnail,
        duration: "",
        publishedAt: "",
      }));
  return (
    <>
      {/* Hero — video anchored to the right, solid panel on the left */}
      <section className={`relative isolate overflow-hidden border-b border-hairline bg-ink ${USE_CHARCOAL_HERO ? heroStyles.charcoal : ""}`}>
        <HeroVideo
          poster="/hero-poster.jpg"
          srcMp4="/hero.mp4"
          alt="On location with the KK Create team"
          grayscale
          objectPosition="center 22%"
          /* Mobile: pinned to the top ~52%. Desktop: confined to the right ~60%, full height. */
          className="absolute left-0 right-0 top-0 -z-10 h-[52%] md:bottom-0 md:left-auto md:h-auto md:w-[60%]"
          overlays={
            <>
              {/* Light wash so the footage never blows out */}
              <div className="pointer-events-none absolute inset-0 bg-ink/20" />
              {/* Desktop: feather the video's left edge into the solid panel */}
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink from-0% via-ink/55 via-30% to-transparent to-65% md:block" />
              {/* Mobile: blend the video's bottom edge into the dark panel the text sits on */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent md:hidden" />
              {/* Desktop: gentle floor + ceiling fade to seat the section edges */}
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-ink/60 via-transparent to-ink/25 md:block" />
            </>
          }
        />
        <div className="container-page flex min-h-[86vh] flex-col justify-end pb-8 pt-8 md:justify-center md:py-14">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl font-bold leading-[1.03] tracking-tight text-paper md:text-7xl">
              Making a video
              <br />
              on{" "}
              <span className="font-serif font-normal italic">
                every district
              </span>
              <br />
              of India
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85">
              Capturing the beauty, the breakdowns, and the unfiltered
              reality of modern India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {settings.platforms.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={p.name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 text-paper/90 backdrop-blur-sm transition-colors hover:border-saffron hover:text-saffron"
                >
                  <SocialIcon name={p.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <Section>
        <SectionHeading
          kicker="What We Do"
          title="How we tell India's stories"
        />
        <Reveal className="mt-10">
          <WhatWeDo />
        </Reveal>
      </Section>

      {/* Our stats — the two all-time numbers side by side at every width,
          then the brands that have already bought that reach. */}
      <section id="stats" className="bg-canvas-2 py-10 text-content md:py-14">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Our stats
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 md:gap-0">
            {GROWTH.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 120}
                className={
                  i > 0
                    ? "border-l border-content/10 pl-6 md:pl-16"
                    : "pr-4 md:pr-16"
                }
              >
                <p className="text-xs font-medium uppercase tracking-wide text-content/55 sm:text-sm">
                  {s.label}
                </p>
                {/* "6 / billion+" on two lines on a phone; from sm up the unit
                    joins the number on one line, sized so "11.5 million" still
                    fits beside "6 billion+". */}
                <div className="mt-2 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-content sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                  <CountUp value={s.value} />{" "}
                  <span className="block sm:inline">
                    {s.unit}
                    {s.plus && <span className="text-saffron">{s.plus}</span>}
                  </span>
                </div>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-content/60 sm:mt-4 sm:text-lg">
                  {s.caption.prefix}
                  <span className="font-serif italic text-content/75">
                    {s.caption.emphasis}
                  </span>
                  {s.caption.suffix}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <p className="container-page text-xs font-semibold uppercase tracking-widest text-content/50">
            Brands we've worked with
          </p>
          <div className="mt-4">
            <BrandMarquee brands={brands} surface="canvas-2" />
          </div>
        </div>
      </section>

      {/* Where we've filmed: dotted India map with video pins */}
      <Section>
        <SectionHeading
          kicker="Where we've filmed"
          title={
            <>
              One country.{" "}
              <span className="font-serif font-normal italic">
                Thousands of stories.
              </span>
            </>
          }
          intro="Tap a dot to see what we shot there."
        />
        {/* Desktop: pull the map up beside the left-aligned heading and park
            it in the empty right half, but not so far that it crowds the
            section above. It should start below the heading, not level with
            the section's top edge. Mobile keeps the stacked layout. */}
        <Reveal className="mt-10 lg:-mt-24 lg:ml-auto lg:w-full lg:max-w-xl lg:pr-4">
          <IndiaMap places={filmedPlaces} />
        </Reveal>
      </Section>

      {/* Learn by KK Create — the learning vertical in one section: the
          podcast, then the flagship course and the workshops (Sanity order;
          the flagship is left out of the grid since it's right above it). */}
      <Section id="learn">
        <SectionHeading
          kicker="Learn by KK Create"
          title={
            <>
              The classroom{" "}
              <span className="font-serif font-normal italic text-saffron">
                for Creators.
              </span>
            </>
          }
        />

        {/* Two mirrored sub-blocks: a label, a grid, a centred link. */}
        <div className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-content/50">
            Creators Podcast
          </p>
          <div className="mt-5">
            <PodcastRow episodes={episodes} watchUrl={formats.podcast.linkUrl} />
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-content/50">
            Courses &amp; workshops
          </p>
          <div className="mt-5">
            <FlagshipBlock />
          </div>
          <div className="mt-5">
            <Catalog
              items={catalogItems.filter((item) => !item.flagship)}
              limit={4}
              columns={4}
              viewAllHref="/catalog"
            />
          </div>
        </div>
      </Section>

      {/* Vibe */}
      <Section>
        <SectionHeading
          kicker="Vibe at KK Create"
          title="The people behind the camera"
          intro="Founders, editors, researchers and a lot of chai. This is what a week with us looks like."
        />
        <Reveal className="mt-10">
          <VibeGrid photos={VIBE} />
        </Reveal>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <SectionHeading
          kicker="Contact Us"
          title="Let's make something"
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <ContactCard
              title="For Brands"
              text="Sponsorships, branded films and integrated campaigns."
              cta="Pitch a collaboration"
              href={`mailto:${settings.contacts.brands}`}
            />
          </Reveal>
          <Reveal delay={90}>
            <ContactCard
              title="For Creators"
              text="Want to collaborate, guest on the podcast or join a shoot?"
              cta="Reach the team"
              href={`mailto:${settings.contacts.creators}`}
            />
          </Reveal>
          <Reveal delay={180}>
            <ContactCard
              title="Careers"
              text="Editors, researchers, producers. We're always hiring curious people."
              cta="See open roles"
              href="/careers"
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

// One call to action per card, and that's it — the address lives in the
// mailto, so there's nothing to copy. Careers goes to /careers, the page that
// lists whatever is open right now.
function ContactCard({
  title,
  text,
  cta,
  href,
}: {
  title: string;
  text: string;
  cta: string;
  href: string;
}) {
  // h-full keeps the three cards squared up when their blurbs wrap differently.
  return (
    <div className="flex h-full flex-col rounded-none border border-hairline bg-card p-7 shadow-sm">
      <h3 className="font-display text-xl font-semibold text-content">{title}</h3>
      <p className="mt-2 flex-1 text-content-soft">{text}</p>
      <a
        href={href}
        className="mt-5 inline-flex items-center gap-1.5 font-semibold text-saffron transition-colors hover:text-saffron-dark"
      >
        {cta} <span aria-hidden>→</span>
      </a>
    </div>
  );
}
