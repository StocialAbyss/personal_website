// One drawn arrow for every link and button, in place of text glyphs.
// The `.arrow` class nudges it on link hover (globals.css).
const paths = {
  right: "M3 8h10M9 4l4 4-4 4",
  left: "M13 8H3M7 4L3 8l4 4",
  down: "M8 3v10M4 9l4 4 4-4",
  "up-right": "M4.5 11.5l7-7M5.5 4.5h6v6",
} as const;

export default function Arrow({ dir = "right", className = "" }: { dir?: keyof typeof paths; className?: string }) {
  return (
    <svg
      aria-hidden
      width="0.85em"
      height="0.85em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`arrow inline-block shrink-0 align-[-0.08em] ${className}`}
    >
      <path d={paths[dir]} />
    </svg>
  );
}
