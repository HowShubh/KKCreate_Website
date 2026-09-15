import {
  type CatalogColor,
  type CatalogIcon,
  type CatalogItem,
  type CatalogTopic,
} from "@/lib/content";

// The visual identity a catalog item carries in place of a photo — its tint
// and its icon — shared by the small catalog card and the flagship card so
// the two read as one family. Both are editor-set in Sanity; when empty the
// item falls back to its topic (for the tint) or its title (for the icon).

type Visual = Pick<CatalogItem, "title" | "topic" | "icon" | "cardColor">;

// Tints live in globals.css as .tint-<colour>, with light + dark values.
const TOPIC_COLOR: Record<CatalogTopic, CatalogColor> = {
  AI: "indigo",
  YouTube: "saffron",
  Instagram: "pink",
  Money: "green",
  Writing: "amber",
};

export function tintClass(item: Visual): string {
  return `tint-${item.cardColor ?? TOPIC_COLOR[item.topic] ?? "amber"}`;
}

const TOPIC_ICON: Record<CatalogTopic, CatalogIcon> = {
  AI: "sparkles",
  YouTube: "play",
  Instagram: "camera",
  Money: "coins",
  Writing: "pen",
};

// Fallback when no icon is set in Sanity. Title keywords beat the topic:
// "Editing 101" is filed under YouTube but should show scissors, not a play
// button.
export function iconFor(item: Visual): CatalogIcon {
  if (item.icon) return item.icon;
  const t = item.title.toLowerCase();
  if (/\bedit/.test(t)) return "scissors";
  if (/\bai\b/.test(t)) return "sparkles";
  if (/money|monetis|monetiz|income|brand deal/.test(t)) return "coins";
  if (/\bwrit|script/.test(t)) return "pen";
  if (/youtube|long-form/.test(t)) return "play";
  if (/content|creat|reel|instagram|shoot/.test(t)) return "camera";
  return TOPIC_ICON[item.topic] ?? "camera";
}

/* Icons — 24px stroke glyphs, currentColor. */
export function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: CatalogIcon;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (name) {
    case "camera":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="12" height="10" rx="2" />
          <path d="m15 10 5-2.5v9L15 14" />
        </svg>
      );
    case "scissors":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="6.5" r="2.5" />
          <circle cx="6.5" cy="17.5" r="2.5" />
          <path d="M20 4 8.3 15.7M8.3 8.3 20 20" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...common}>
          <path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5l-1.9-5.7-5.6-1.9L10.1 9 12 3.5Z" />
          <path d="M19 15.5v3M17.5 17h3M5 3.5v3M3.5 5h3" />
        </svg>
      );
    case "play":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <path d="m10.2 9 4.8 3-4.8 3V9Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "coins":
      return (
        <svg {...common}>
          <ellipse cx="9" cy="7" rx="6" ry="2.6" />
          <path d="M3 7v5c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6V7" />
          <path d="M3 12v5c0 1.4 2.7 2.6 6 2.6 1.1 0 2.1-.1 3-.4" />
          <path d="M15 11.2c3.3 0 6 1.2 6 2.6V19c0 1.4-2.7 2.6-6 2.6" />
        </svg>
      );
    case "pen":
      return (
        <svg {...common}>
          <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
          <path d="m13.5 6.5 3 3" />
        </svg>
      );
  }
}
