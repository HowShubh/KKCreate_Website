import type { Metadata } from "next";
import { VideoChannelSection } from "@/components/VideoChannelSection";
import { getVideoChannels } from "@/lib/videoLibrary";

export const metadata: Metadata = {
  title: "Video Resources",
  description:
    "Every long-form video from KK Create and Learn by KK Create, with a public log of our corrections.",
};

export default async function VideoLibraryPage() {
  const channels = await getVideoChannels();
  return (
    <div className="space-y-16 md:space-y-20">
      {channels.map((channel) => (
        <VideoChannelSection key={channel.id} channel={channel} />
      ))}
    </div>
  );
}
