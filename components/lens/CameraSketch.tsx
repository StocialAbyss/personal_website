// A line drawing of a Fujifilm X-T30 seen from the front, for the Play hero.
// It sketches itself in on load, then idles: it floats, the top dials turn,
// and every few seconds the shutter fires (button dips, iris closes, a flash
// ring leaves the lens). Decorative only, so hidden from screen readers.
// Animations live in app/globals.css under "Camera sketch".

const CX = 320; // lens centre
const CY = 252;

// Every stroked shape draws itself in, so each gets pathLength=1.
const s = { pathLength: 1 } as const;

function ticks(r1: number, r2: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return `M${(CX + r1 * cos).toFixed(1)} ${(CY + r1 * sin).toFixed(1)}L${(CX + r2 * cos).toFixed(1)} ${(CY + r2 * sin).toFixed(1)}`;
  }).join("");
}

// Knurled edge of a top dial: vertical ridges that slide sideways to read as
// the dial turning. Drawn twice as wide as the dial and clipped.
function Dial({ id, x, y, w, h, speed }: { id: string; x: number; y: number; w: number; h: number; speed: string }) {
  const ridges = Array.from({ length: Math.ceil((w * 2) / 6) }, (_, i) => `M${x + i * 6} ${y + 3}V${y + h - 3}`).join("");
  return (
    <g>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={4} />
      </clipPath>
      <rect {...s} x={x} y={y} width={w} height={h} rx={4} />
      <g clipPath={`url(#${id})`} className="cam-late">
        <path className="cam-dial" style={{ animationDuration: speed }} d={ridges} strokeWidth={1} opacity={0.7} />
      </g>
    </g>
  );
}

export default function CameraSketch({ className = "" }: { className?: string }) {
  // Aperture iris: six blades as a hexagon of lines.
  const iris = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const b = ((i + 1) / 6) * Math.PI * 2 + Math.PI / 6;
    const r = 30;
    return `M${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}L${(CX + r * Math.cos(b) * 0.55).toFixed(1)} ${(CY + r * Math.sin(b) * 0.55).toFixed(1)}`;
  }).join("");

  return (
    <svg
      aria-hidden
      viewBox="0 0 640 400"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`cam ${className}`}
    >
      <g className="cam-float">
        {/* Top plate: viewfinder hump with hot shoe */}
        <path {...s} d="M236 134 L258 74 Q262 66 271 66 H369 Q378 66 382 74 L404 134" />
        <rect {...s} x={284} y={56} width={72} height={10} rx={2} />
        <path {...s} d="M300 92 H340" opacity={0.6} />

        {/* Left: drive dial. Right: shutter speed dial, shutter button with
            on/off lever, exposure compensation dial. */}
        <Dial id="cam-dial-drive" x={104} y={112} w={70} h={20} speed="9s" />
        <Dial id="cam-dial-shutter" x={446} y={106} w={66} h={26} speed="7s" />
        <Dial id="cam-dial-ev" x={528} y={114} w={42} h={18} speed="11s" />
        <g className="cam-button">
          <rect {...s} x={418} y={116} width={20} height={12} rx={5} />
        </g>
        <path {...s} d="M412 130 H446" opacity={0.6} />

        {/* Body */}
        <rect {...s} x={56} y={134} width={528} height={232} rx={24} />
        {/* Grip (left, seen from the front) and leatherette band */}
        <path {...s} d="M56 196 Q104 200 108 250 Q104 304 56 310" />
        <path {...s} d="M108 214 H200 M440 214 H584 M108 336 H200 M440 336 H584" opacity={0.5} />
        {/* AF assist lamp and front command dial */}
        <circle {...s} cx={176} cy={168} r={6} />
        <rect {...s} x={520} y={152} width={40} height={12} rx={6} opacity={0.7} />

        {/* Lens: mount, barrel, focus ring, front ring, glass */}
        <circle {...s} cx={CX} cy={CY} r={122} />
        <circle {...s} cx={CX} cy={CY} r={110} />
        <circle {...s} cx={CX} cy={CY} r={96} />
        <path {...s} d={ticks(96, 106, 72)} strokeWidth={1} opacity={0.55} />
        <circle {...s} cx={CX} cy={CY} r={74} />
        <path {...s} d={ticks(74, 80, 36)} strokeWidth={1} opacity={0.45} />
        <circle {...s} cx={CX} cy={CY} r={58} />
        <circle {...s} cx={CX} cy={CY} r={42} opacity={0.7} />

        {/* Iris closes on each shot */}
        <g className="cam-iris">
          <path {...s} d={iris} opacity={0.75} />
        </g>
        {/* Glint on the front element, and the flash when the shutter fires */}
        <path {...s} d={`M${CX - 38} ${CY - 22} A44 44 0 0 1 ${CX - 12} ${CY - 42}`} strokeWidth={2.5} opacity={0.7} />
        <circle className="cam-flash" cx={CX} cy={CY} r={58} />
      </g>
    </svg>
  );
}
