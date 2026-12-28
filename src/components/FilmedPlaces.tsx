"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IndiaMap, PlaceCard } from "@/components/IndiaMap";
import { Reveal } from "@/components/Reveal";
import type { FilmedPlace } from "@/lib/content";

const SLIDE_MS = 5000;
/** How far a finger has to travel to count as a swipe. */
const SWIPE_PX = 40;

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The home page's map section. Phones and tablets get the heading and the
 * dotted map. From `lg` up there's also a slider of places beside the map: the
 * place on show has its pin lit, and the ones either side peek in, faded.
 * Hovering or clicking another pin previews it on the map and holds the slider
 * where it is; clicking the slider closes that preview.
 */
export function FilmedPlaces({
  places,
  heading,
}: {
  places: FilmedPlace[];
  heading: ReactNode;
}) {
  // Shuffled after mount, since the server can't agree on a random order.
  const [slides, setSlides] = useState(places);
  useEffect(() => setSlides(shuffle(places)), [places]);

  // Counts on without limit in either direction, so the slider loops: the
  // place shown is this position wrapped to the length of the list.
  const [position, setPosition] = useState(0);
  const at = (pos: number) =>
    slides[((pos % slides.length) + slides.length) % slides.length];

  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const slider = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);
  const [onScreen, setOnScreen] = useState(false);
  const [resting, setResting] = useState(false);
  // Moving the slider by hand hands over control: it stops advancing itself.
  const [manual, setManual] = useState(false);

  // Never on screen below `lg`, where the slider isn't displayed.
  useEffect(() => {
    const el = slider.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) =>
      setOnScreen(e.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const previewing = Boolean(pinnedId ?? hoverId);
  const playing = onScreen && !resting && !manual && !previewing;
  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setPosition((p) => p + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, position]);

  const step = (by: number) => {
    setManual(true);
    setPosition((p) => p + by);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:gap-14">
      <div className="flex min-w-0 flex-col">
        {heading}

        <Reveal className="my-auto hidden w-full max-w-[27rem] pt-8 lg:ml-auto lg:block xl:mr-10">
          <div
            ref={slider}
            role="group"
            aria-roledescription="carousel"
            aria-label="Places we've been to"
            className="relative h-[17.25rem]"
            onMouseEnter={() => setResting(true)}
            onMouseLeave={() => setResting(false)}
            onFocus={() => setResting(true)}
            onBlur={() => setResting(false)}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const moved = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(moved) > SWIPE_PX) step(moved > 0 ? -1 : 1);
            }}
            onClick={() => {
              setPinnedId(null);
              setHoverId(null);
            }}
          >
            {/* The mask fades each side preview out toward its outer edge. */}
            <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_calc(50%-8.75rem),#000_calc(50%+8.75rem),transparent)]">
              {/* The one past each neighbour is there too, ready to slide in. */}
              {[-2, -1, 0, 1, 2].map((offset) => (
                <div
                  key={position + offset}
                  inert={offset !== 0}
                  className={`absolute inset-y-0 left-1/2 w-64 overflow-hidden rounded-xl border border-hairline bg-card transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
                    offset === 0 ? "" : "opacity-40"
                  }`}
                  style={{
                    // One card plus a 0.75rem gap per place.
                    transform: `translateX(calc(-50% + ${offset * 16.75}rem))`,
                  }}
                >
                  <PlaceCard place={at(position + offset)} clamp />
                </div>
              ))}
            </div>
            <StepButton label="Previous place" side="left" onClick={() => step(-1)} />
            <StepButton label="Next place" side="right" onClick={() => step(1)} />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <IndiaMap
          places={places}
          featuredId={at(position)?.id}
          pinnedId={pinnedId}
          setPinnedId={setPinnedId}
          hoverId={hoverId}
          setHoverId={setHoverId}
        />
      </Reveal>
    </div>
  );
}

/** Covers the whole faded preview on its side, so all of it can be clicked. */
function StepButton({
  label,
  side,
  onClick,
}: {
  label: string;
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute inset-y-0 grid w-[calc(50%-8.75rem)] place-items-center rounded-xl text-content transition-colors hover:text-saffron ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-7 w-7 ${side === "left" ? "rotate-180" : ""}`}
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
  );
}
