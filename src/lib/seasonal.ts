/**
 * Seasonal overlay calendar (decorative only). Remove this file, its test,
 * SeasonalOverlay.tsx, its mount in __root.tsx and the "Seasonal overlay"
 * block in styles.css to delete the feature entirely.
 *
 * Phases use the visitor's LOCAL calendar date (not UTC). Dates are inclusive.
 */
export type SeasonPhase = "winter" | "new-year";

interface SeasonWindow {
  phase: SeasonPhase;
  /** [year, month 1-12, day] inclusive */
  from: readonly [number, number, number];
  to: readonly [number, number, number];
}

export const SEASON_WINDOWS: readonly SeasonWindow[] = [
  { phase: "winter", from: [2026, 12, 2], to: [2026, 12, 31] },
  { phase: "new-year", from: [2027, 1, 1], to: [2027, 1, 2] },
];

/** How often an open page re-checks the date so it switches phase at local midnight. */
export const SEASON_CHECK_MS = 60_000;

const dayKey = (y: number, m: number, d: number) => y * 10000 + m * 100 + d;

/** The active phase for a moment in local time, or null when the normal site should show. */
export function seasonPhase(now: Date): SeasonPhase | null {
  const key = dayKey(now.getFullYear(), now.getMonth() + 1, now.getDate());
  for (const w of SEASON_WINDOWS) {
    if (key >= dayKey(...w.from) && key <= dayKey(...w.to)) return w.phase;
  }
  return null;
}
