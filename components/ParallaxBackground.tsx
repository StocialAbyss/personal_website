"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────────
   Three concentric border circles travel as a group across the page.
   x / y = centre of the group as % of viewport width / height.
   The group glides between section-specific positions on scroll.
   ───────────────────────────────────────────────────────────────────── */

// Per-section centre position of the circle group — rotates around all four corners
const scenes: { x: number; y: number }[] = [
  { x: 92, y:  8 }, // Hero          — top-right
  { x:  8, y: 92 }, // About         — bottom-left
  { x: 92, y: 92 }, // Projects      — bottom-right
  { x:  8, y:  8 }, // Photography   — top-left
  { x: 92, y:  8 }, // Contact       — top-right (full loop)
];

const SECTION_IDS = ["home", "about", "projects", "photography", "contact"];

// The three rings: size (diameter px) and border style
const rings = [
  { size: 280, color: "rgba(191,162,140,0.35)", width: 1   },
  { size: 480, color: "rgba(169,139,118,0.22)", width: 1   },
  { size: 680, color: "rgba(169,139,118,0.13)", width: 1   },
];

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function easeInOut(t: number) { return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; }

export default function ParallaxBackground() {
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    // Cache section offsets
    let sectionTops: number[] = [];
    const cacheSections = () => {
      sectionTops = SECTION_IDS.map(id => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };
    cacheSections();
    window.addEventListener("resize", cacheSections);

    // Smoothed position
    let cx = scenes[0].x;
    let cy = scenes[0].y;
    let rafId: number;

    const animate = () => {
      const scrollY = window.scrollY;
      const viewH   = window.innerHeight;

      // Determine target scene
      let sceneA = 0, sceneB = 0, t = 0;

      for (let i = 0; i < sectionTops.length - 1; i++) {
        const boundary = sectionTops[i + 1];
        const start    = boundary - viewH * 0.5;
        const end      = boundary + viewH * 0.5;

        if (scrollY < start) {
          sceneA = sceneB = i; t = 0; break;
        } else if (scrollY <= end) {
          sceneA = i; sceneB = i + 1;
          t = easeInOut((scrollY - start) / (end - start)); break;
        } else {
          sceneA = sceneB = i + 1; t = 0;
        }
      }

      sceneA = Math.min(sceneA, scenes.length - 1);
      sceneB = Math.min(sceneB, scenes.length - 1);

      const targetX = lerp(scenes[sceneA].x, scenes[sceneB].x, t);
      const targetY = lerp(scenes[sceneA].y, scenes[sceneB].y, t);

      // Smooth chase — 0.03 = floaty lag
      cx = lerp(cx, targetX, 0.03);
      cy = lerp(cy, targetY, 0.03);

      group.style.left = `${cx}%`;
      group.style.top  = `${cy}%`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", cacheSections);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden
    >
      {/* Circle group — centred on cx,cy via translate(-50%,-50%) */}
      <div
        ref={groupRef}
        style={{
          position:  "absolute",
          left:      `${scenes[0].x}%`,
          top:       `${scenes[0].y}%`,
          transform: "translate(-50%, -50%)",
          willChange: "left, top",
        }}
      >
        {rings.map((ring, i) => (
          <div
            key={i}
            style={{
              position:     "absolute",
              left:         "50%",
              top:          "50%",
              transform:    "translate(-50%, -50%)",
              width:        ring.size,
              height:       ring.size,
              borderRadius: "50%",
              border:       `${ring.width}px solid ${ring.color}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
