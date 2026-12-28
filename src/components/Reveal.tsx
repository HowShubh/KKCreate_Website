"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

// Brings its content in the first time it scrolls into view: blurred and low
// at first, sharpening as it rises. `pop` grows it into place instead, for
// small cards. Use `delay` (ms) on siblings to stagger a row or grid.
//
// Content that is on screen at page load uses the .enter-group CSS class
// instead (globals.css), which has the same look but needs no JavaScript.
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  pop = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  pop?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Any part in view counts, so a block taller than the screen still shows.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-shown={shown || undefined}
      className={`reveal ${pop ? "reveal-pop" : ""} ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}
