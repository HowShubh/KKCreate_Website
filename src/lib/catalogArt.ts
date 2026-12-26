// Thumbnail artwork for the catalog: the people cut out of each product's
// photo, on a flat colour. The uploaded photos have clashing black, white and
// mint backdrops, so they never sit together as a set; these do.
//
// Keyed by Sanity document id. An item with no entry here falls back to its
// uploaded Sanity image, shown in full at its original shape.

export type CatalogArt = {
  src: string;
  width: number;
  height: number;
  field: string; // backdrop colour
  ink: "dark" | "light"; // text colour that reads on the backdrop
};

/** The course has its own banner artwork (components/catalog/CourseBanner). */
export const AI_COURSE_ID = "course-ai-for-content-creation";

export const CATALOG_ART: Record<string, CatalogArt> = {
  // Storytelling for Creators
  "c9d9daef-40e6-469b-af9b-c40742aa38e6": {
    src: "/catalog/storytelling.webp", width: 411, height: 502, field: "#f4b9a7", ink: "dark",
  },
  // Content Creation for Beginners
  "0c2751b2-7c08-4e8d-8142-b15ae8595d21": {
    src: "/catalog/content-creation.webp", width: 751, height: 672, field: "#1e2a52", ink: "light",
  },
  // Editing 101
  "7f57fb4a-5cd7-4315-b25e-163f86b41ed0": {
    src: "/catalog/editing.webp", width: 664, height: 621, field: "#f2a900", ink: "dark",
  },
  // AI for Content Creation
  "catalog.ai-content-creation": {
    src: "/catalog/ai-toolstack.webp", width: 578, height: 552, field: "#b9cdea", ink: "dark",
  },
  // Learn to Earn from Content
  "catalog.youtube-zero-to-100k": {
    src: "/catalog/earn.webp", width: 650, height: 591, field: "#1f6b4a", ink: "light",
  },
  // YouTube 101
  "catalog.ai-editing-workshop": {
    src: "/catalog/youtube.webp", width: 446, height: 650, field: "#c2281d", ink: "light",
  },
};
