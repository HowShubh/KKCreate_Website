import { ResourceTabs } from "@/components/ResourceTabs";

// Shared by the video library and the corrections log: same header, with the
// tabs switching what sits under it.
export default function VideoResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-page py-14 md:py-20">
      <header className="enter-group">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-saffron">
          Video Resources
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-content text-balance md:text-5xl">
          All our videos,{" "}
          <span className="font-serif font-normal italic text-saffron">
            in one place.
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-content-soft md:text-lg">
          Browse every long-form video from KK Create and Learn by KK Create.
          When we get something wrong, we list it under Corrections, along with
          what we did about it.
        </p>
      </header>
      <div className="mt-8">
        <ResourceTabs />
      </div>
      <div className="mt-10 md:mt-12">{children}</div>
    </div>
  );
}
