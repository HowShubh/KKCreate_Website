"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "Video library", href: "/video-resources" },
  { label: "Corrections", href: "/video-resources/corrections" },
];

/** Switches between the two halves of /video-resources. Each is its own URL. */
export function ResourceTabs() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Video resources"
      className="inline-flex max-w-full gap-1 rounded-2xl border border-hairline bg-card p-1.5"
    >
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            scroll={false}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors sm:px-7 sm:py-3 sm:text-base ${
              active
                ? "bg-saffron text-paper shadow-lg shadow-saffron/30"
                : "text-content-soft hover:text-content"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
