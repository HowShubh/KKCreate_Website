import { defineField, defineType } from "sanity";

// Mirrors the `CatalogItem` shape in src/lib/content.ts. The `type`/`topic`
// option lists are duplicated here (not imported) so the Studio bundle stays
// independent of the app's module aliases. Keep them in sync with
// CATALOG_TYPES / CATALOG_TOPICS if you add a value.
export const catalogItem = defineType({
  name: "catalogItem",
  title: "Catalog item",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "type",
      type: "string",
      options: {
        list: ["Course", "Workshop", "Ebook", "Tools"],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "topic",
      type: "string",
      options: {
        list: ["AI", "YouTube", "Instagram", "Money", "Writing"],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "icon",
      type: "string",
      description:
        "The glyph on the catalog card, in place of a photo. Leave empty and the site picks one from the title.",
      options: {
        list: [
          { title: "Camera — content creation", value: "camera" },
          { title: "Scissors — editing", value: "scissors" },
          { title: "Sparkles — AI", value: "sparkles" },
          { title: "Play button — YouTube", value: "play" },
          { title: "Coins — money", value: "coins" },
          { title: "Pen — writing", value: "pen" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "cardColor",
      title: "Card colour",
      type: "string",
      description:
        "The card's tint on the catalog. Leave empty and it follows the topic (AI → indigo, YouTube → saffron, Instagram → pink, Money → green, Writing → amber).",
      options: {
        list: [
          { title: "Indigo", value: "indigo" },
          { title: "Saffron", value: "saffron" },
          { title: "Pink", value: "pink" },
          { title: "Green", value: "green" },
          { title: "Amber", value: "amber" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "priceAmount",
      title: "Price (₹)",
      type: "number",
      description: "Whole rupees, e.g. 4999 — shown as ₹4,999.",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "duration",
      type: "string",
      description: 'e.g. "1 hr 3 min", "2 days · live", "48 pages"',
    }),
    defineField({
      name: "rating",
      type: "number",
      validation: (r) => r.min(0).max(5).precision(1),
    }),
    defineField({
      name: "enrolled",
      type: "string",
      description: 'e.g. "9k+"',
    }),
    defineField({
      name: "image",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
      description:
        "Optional. Catalog cards don't show it (they use the icon instead); it's used by the flagship block on Home and Learn.",
    }),
    defineField({
      name: "newlyLaunched",
      title: 'Show "Newly launched" ribbon',
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "flagship",
      title: "Flagship course",
      type: "boolean",
      initialValue: false,
      description: "Mark exactly one item as the flagship (Home & Learn hero).",
    }),
    defineField({
      name: "flagshipPointers",
      title: "Flagship — bullet points",
      type: "array",
      of: [{ type: "string" }],
      description: "The first two are shown in the flagship block.",
      hidden: ({ parent }) => !parent?.flagship,
    }),
    defineField({ name: "enrollUrl", title: "Enroll URL", type: "url" }),
    defineField({ name: "knowMoreUrl", title: "Know-more URL", type: "url" }),
    // Display order isn't a field here — it's a drag-to-reorder list in the
    // "Catalog order" document, so it's set in one place instead of per item.
  ],
  preview: {
    select: { title: "title", type: "type", media: "image", price: "priceAmount" },
    prepare({ title, type, media, price }) {
      return {
        title,
        subtitle: [type, price ? `₹${price}` : null].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
