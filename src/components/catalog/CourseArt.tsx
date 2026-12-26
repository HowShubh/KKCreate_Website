import Image from "next/image";

// Banner artwork for the "AI for Content Creation" course: its workflow, from
// idea to final edit, as seven linked steps around the instructor.
// Drawn on a 640 x 480 stage.

const BLUE = "#0f456d";
const COLORS = ["#a8e22b", "#ffffff", "#f2a900"];

// 24 x 24 line icons, in curriculum order.
const STEPS: { x: number; y: number; icon: string }[] = [
  { x: 58, y: 345, icon: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" }, // ideate
  { x: 50, y: 205, icon: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.3 15.3L20 20" }, // research
  { x: 132, y: 84, icon: "M4 20l1-4.5L16.5 4 20 7.500 8.500 19zM14 6.500L17.500 10" }, // script
  { x: 320, y: 46, icon: "M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9.500h.01" }, // images
  { x: 508, y: 84, icon: "M4 5h16v14H4zM10 9.200v5.600l4.800-2.800z" }, // video
  { x: 590, y: 205, icon: "M4 10v4M8 6.500v11M12 4v16M16 8v8M20 10v4" }, // audio
  { x: 582, y: 345, icon: "M6 9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM6 20a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 8l12 9M8 16L20 7" }, // edit
];

export const COURSE_FIELD = BLUE;

export function CourseArt({ priority }: { priority?: boolean }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 640 480" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path
          d="M58 345C50 300 46 250 50 205C56 150 88 108 132 84C190 56 255 46 320 46C385 46 450 56 508 84C552 108 584 150 590 205C594 250 590 300 582 345"
          fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round"
        />
        {STEPS.map((s, i) => (
          <g key={s.icon} transform={`translate(${s.x} ${s.y}) rotate(${[-6, 5, -5, 0, 5, -5, 6][i]})`}>
            <rect x="-38" y="-38" width="76" height="76" rx="18" fill={COLORS[i % 3]} />
            <path d={s.icon} transform="translate(-24 -24) scale(2)" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      <Image
        src="/catalog/ai-course.webp" alt="" width={601} height={582} priority={priority}
        sizes="(max-width: 768px) 80vw, 520px"
        className="absolute bottom-0 left-1/2 h-[80%] w-auto max-w-none origin-bottom -translate-x-1/2 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>
  );
}
