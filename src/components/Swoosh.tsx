/** Hand-drawn underline. Sits under its nearest `relative` parent, and draws
    itself in when the Reveal around it shows. */
export function Swoosh({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`swoosh pointer-events-none absolute left-0 top-full w-full text-saffron ${className}`}
    >
      <path pathLength={1} d="M4 14C120 5 320 2 475 8C370 9 250 13 170 21" />
    </svg>
  );
}
