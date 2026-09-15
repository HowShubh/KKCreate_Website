import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

// Sanity webhook target. Configure webhooks to POST here with
// ?secret=<SANITY_REVALIDATE_SECRET>. On publish the matching cache tag is
// revalidated so the site reflects the change within seconds — no redeploy.
//
//   _type in ["catalogItem",
//             "catalogOrder"]           → catalog       (Home / Learn / Catalog)
//   _type in ["photoEssay", "author"]   → photo-essays  (listing + essay pages)
//   _type == "learnFormats"             → learn-formats (Learn "However you learn")
//   _type == "jobOpening"               → careers       (/careers list)
//   _type == "brand"                    → brands        (Home logo marquee)
//
// The webhook body isn't needed — every tag is revalidated on every call,
// which keeps the Sanity webhook config to a single hook if preferred.
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, message: "Invalid secret" }, { status: 401 });
  }
  const tags = ["catalog", "photo-essays", "learn-formats", "careers", "brands"];
  tags.forEach(revalidateTag);
  return NextResponse.json({ ok: true, revalidated: true, tags });
}
