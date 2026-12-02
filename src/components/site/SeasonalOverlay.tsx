import { useEffect, useState, type CSSProperties } from "react";
import { SEASON_CHECK_MS, seasonPhase, type SeasonPhase } from "@/lib/seasonal";

/**
 * SEASONAL OVERLAY — decorative, temporary, safe to delete (see src/lib/seasonal.ts).
 * Fixed, aria-hidden, pointer-events:none layer painted behind page content
 * (html[data-season] lifts section content above it in styles.css). Transform /
 * opacity animation only, no blur, low particle count, static for reduced motion.
 */

interface Particle {
  x: number; // left, % of viewport width
  y: number; // resting top for stars / reduced motion, % of viewport height
  size: number; // px
  dur: number; // s
  delay: number; // s (negative = already mid-way on load)
  sway: number; // px of side drift while falling
  o: number; // peak opacity
  kind: "flake" | "star";
}

/** Desktop shows all; phones hide everything past MOBILE_COUNT. */
const MOBILE_COUNT = 9;

const WINTER: Particle[] = [
  { x: 4, y: 12, size: 12, dur: 19, delay: -2, sway: 24, o: 0.75, kind: "flake" },
  { x: 13, y: 40, size: 8, dur: 24, delay: -11, sway: -18, o: 0.6, kind: "flake" },
  { x: 22, y: 22, size: 6, dur: 7, delay: -1, sway: 0, o: 0.9, kind: "star" },
  { x: 31, y: 68, size: 10, dur: 21, delay: -6, sway: 20, o: 0.65, kind: "flake" },
  { x: 47, y: 30, size: 7, dur: 26, delay: -17, sway: -22, o: 0.55, kind: "flake" },
  { x: 62, y: 55, size: 11, dur: 20, delay: -9, sway: 18, o: 0.7, kind: "flake" },
  { x: 78, y: 18, size: 7, dur: 9, delay: -4, sway: 0, o: 0.85, kind: "star" },
  { x: 88, y: 46, size: 9, dur: 23, delay: -14, sway: -20, o: 0.6, kind: "flake" },
  { x: 95, y: 74, size: 12, dur: 18, delay: -3, sway: 16, o: 0.7, kind: "flake" },
  // desktop only
  { x: 8, y: 84, size: 6, dur: 11, delay: -7, sway: 0, o: 0.8, kind: "star" },
  { x: 38, y: 8, size: 9, dur: 25, delay: -20, sway: 22, o: 0.55, kind: "flake" },
  { x: 55, y: 80, size: 13, dur: 22, delay: -12, sway: -16, o: 0.6, kind: "flake" },
  { x: 70, y: 36, size: 8, dur: 27, delay: -5, sway: 20, o: 0.5, kind: "flake" },
  { x: 83, y: 88, size: 5, dur: 8, delay: -2, sway: 0, o: 0.85, kind: "star" },
  { x: 92, y: 10, size: 10, dur: 24, delay: -18, sway: -24, o: 0.6, kind: "flake" },
  { x: 18, y: 58, size: 11, dur: 20, delay: -15, sway: 18, o: 0.6, kind: "flake" },
];

const NEW_YEAR: Particle[] = [
  { x: 5, y: 16, size: 9, dur: 6, delay: -1, sway: 0, o: 0.9, kind: "star" },
  { x: 16, y: 62, size: 6, dur: 8, delay: -5, sway: 0, o: 0.8, kind: "star" },
  { x: 27, y: 30, size: 7, dur: 7, delay: -3, sway: 0, o: 0.85, kind: "star" },
  { x: 44, y: 78, size: 5, dur: 9, delay: -6, sway: 0, o: 0.75, kind: "star" },
  { x: 58, y: 20, size: 8, dur: 6.5, delay: -2, sway: 0, o: 0.85, kind: "star" },
  { x: 71, y: 50, size: 6, dur: 8.5, delay: -4, sway: 0, o: 0.8, kind: "star" },
  { x: 84, y: 26, size: 9, dur: 7.5, delay: -7, sway: 0, o: 0.9, kind: "star" },
  { x: 93, y: 70, size: 6, dur: 6, delay: -2.5, sway: 0, o: 0.8, kind: "star" },
  { x: 36, y: 50, size: 5, dur: 10, delay: -8, sway: 0, o: 0.7, kind: "star" },
  // desktop only
  { x: 10, y: 88, size: 7, dur: 7, delay: -3.5, sway: 0, o: 0.8, kind: "star" },
  { x: 50, y: 6, size: 6, dur: 9, delay: -1.5, sway: 0, o: 0.75, kind: "star" },
  { x: 65, y: 86, size: 8, dur: 8, delay: -6.5, sway: 0, o: 0.85, kind: "star" },
  { x: 77, y: 8, size: 5, dur: 6.5, delay: -4.5, sway: 0, o: 0.75, kind: "star" },
  { x: 97, y: 44, size: 7, dur: 7.5, delay: -5.5, sway: 0, o: 0.8, kind: "star" },
];

function Flake({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" />
    </svg>
  );
}

function Star({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12C11.4 17.8 6.2 12.6 0 12 6.2 11.4 11.4 6.2 12 0z" />
    </svg>
  );
}

export function SeasonalOverlay() {
  // Starts null so server and first client render match; the date is read after mount.
  const [phase, setPhase] = useState<SeasonPhase | null>(null);

  useEffect(() => {
    const check = () => setPhase(seasonPhase(new Date()));
    check();
    const id = window.setInterval(check, SEASON_CHECK_MS);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (phase) root.dataset["season"] = phase;
    else delete root.dataset["season"];
    return () => {
      delete root.dataset["season"];
    };
  }, [phase]);

  if (!phase) return null;
  const particles = phase === "winter" ? WINTER : NEW_YEAR;

  return (
    <div aria-hidden className="season-layer" data-season-layer={phase}>
      {particles.map((p, i) => (
        <span
          key={`${phase}-${i}`}
          className={`season-p season-${p.kind}${i >= MOBILE_COUNT ? " season-desktop" : ""}`}
          style={
            {
              left: `${p.x}%`,
              "--y": `${p.y}vh`,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
              "--sway": `${p.sway}px`,
              "--o": p.o,
            } as CSSProperties
          }
        >
          {p.kind === "flake" ? <Flake size={p.size} /> : <Star size={p.size} />}
        </span>
      ))}
    </div>
  );
}
