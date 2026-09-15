import { defineField, defineType } from "sanity";

// One logo in the home "Brands we've worked with" marquee. Upload the brand's
// real logo (SVG or PNG on a transparent background, full colour). If the
// logo is only a symbol — Meta's loop, Microsoft's squares — leave "Show name"
// on and the site sets the brand name beside it; if the logo already spells
// the name — a Lenovo or Mahindra wordmark — turn it off. Mapped in
// src/lib/brands.ts.
export const brand = defineType({
  name: "brand",
  title: "Brand",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      type: "image",
      description:
        "SVG or PNG, transparent background, full colour. Shown about 40px tall.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logoDark",
      title: "Logo for dark backgrounds",
      type: "image",
      description:
        "Optional. If the brand publishes a white/light version of its logo, upload it here and dark mode uses it.",
    }),
    defineField({
      name: "mono",
      title: "Plain dark-ink logo",
      type: "boolean",
      initialValue: false,
      description:
        "Turn on when the logo is a single dark colour (black, navy). Dark mode then shows it white so it stays visible. Colour logos are left as they are.",
    }),
    defineField({
      name: "showName",
      title: "Show name next to logo",
      type: "boolean",
      initialValue: true,
      description:
        "Keep on when the logo is just a symbol. Turn off when the logo is the name itself (a wordmark).",
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Optional. Lower numbers come first; unnumbered brands follow, A–Z.",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "order",
      by: [
        { field: "order", direction: "asc" },
        { field: "name", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "name", media: "logo", showName: "showName" },
    prepare({ title, media, showName }) {
      return {
        title,
        media,
        subtitle: showName === false ? "Logo only" : "Logo + name",
      };
    },
  },
});
