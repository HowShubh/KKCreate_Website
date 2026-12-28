import Image from "next/image";

// Course artwork on /catalog: Varun and Kavya with AI logos circling them.
// Sized in cqw: the art column is 100cqw wide and about 79cqw tall.

export const ORBIT_FIELD = "#4b1028";

// Makers of the tools named in the course curriculum (Veo is Google DeepMind's,
// Seedance is ByteDance's). Files are in public/catalog/ai-logos.
const LOGOS = [
  ["openai", "OpenAI"],
  ["gemini", "Gemini"],
  ["notebooklm", "NotebookLM"],
  ["perplexity", "Perplexity"],
  ["runway", "Runway"],
  ["kling", "Kling"],
  ["deepmind", "Google DeepMind"],
  ["bytedance", "ByteDance"],
] as const;

// Where a logo starts on the ring, as a percentage of the ring's box.
const at = (i: number) => {
  const a = ((i * 360) / LOGOS.length + 20) * (Math.PI / 180);
  return { left: `${(50 + 50 * Math.cos(a)).toFixed(2)}%`, top: `${(50 - 50 * Math.sin(a)).toFixed(2)}%` };
};

export function CourseOrbit() {
  return (
    <>
      <svg viewBox="0 0 100 79" className="absolute inset-x-0 bottom-0 w-full overflow-visible" fill="none" aria-hidden>
        <circle cx="50" cy="51" r="32" fill="#f0486b" />
        {[[43.5, 0.6], [62, 0.28], [82, 0.16], [104, 0.09]].map(([r, opacity]) => (
          <circle key={r} cx="50" cy="51" r={r} stroke="#ffd9c9" strokeOpacity={opacity} strokeWidth="0.35" />
        ))}
      </svg>
      <div className="orbit absolute bottom-[-15.5cqw] left-[6.5cqw] h-[87cqw] w-[87cqw]">
        {LOGOS.map(([id, name], i) => (
          <span
            key={id}
            className="orbit-back absolute flex h-[12cqw] w-[12cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_1cqw_2.4cqw_rgba(0,0,0,0.28)]"
            style={at(i)}
          >
            {/* Tiny SVGs, which next/image does not optimise. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/catalog/ai-logos/${id}.svg`} alt={name} className="h-[57%] w-[57%]" />
          </span>
        ))}
      </div>
      <Image
        src="/catalog/instructors.webp"
        alt=""
        width={886}
        height={898}
        sizes="(max-width: 768px) 70vw, 420px"
        className="absolute bottom-0 left-1/2 h-[65cqw] w-auto max-w-none -translate-x-1/2"
      />
    </>
  );
}
