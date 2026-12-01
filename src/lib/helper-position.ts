/** Helper widget position: distance of its bottom-left corner from the viewport's left and bottom edges. */
export interface HelperPos {
  left: number;
  bottom: number;
}

export const HELPER_POS_KEY = "sbagis-helper-pos";
export const EDGE_MARGIN = 12;

/** Keep a widget of size w×h fully inside a vw×vh viewport with a margin on every side. */
export function clampPos(pos: HelperPos, w: number, h: number, vw: number, vh: number, m = EDGE_MARGIN): HelperPos {
  const clamp = (v: number, max: number) => Math.round(Math.min(Math.max(v, m), Math.max(m, max)));
  return { left: clamp(pos.left, vw - w - m), bottom: clamp(pos.bottom, vh - h - m) };
}

export function parsePos(raw: string | null): HelperPos | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<HelperPos>;
    return typeof v.left === "number" && typeof v.bottom === "number" && Number.isFinite(v.left) && Number.isFinite(v.bottom)
      ? { left: v.left, bottom: v.bottom }
      : null;
  } catch {
    return null;
  }
}

export function loadPos(): HelperPos | null {
  try {
    return parsePos(window.localStorage.getItem(HELPER_POS_KEY));
  } catch {
    return null;
  }
}

export function savePos(pos: HelperPos | null): void {
  try {
    if (pos) window.localStorage.setItem(HELPER_POS_KEY, JSON.stringify(pos));
    else window.localStorage.removeItem(HELPER_POS_KEY);
  } catch {
    /* storage unavailable: position just won't persist */
  }
}

/** Movement beyond this many pixels turns a press into a drag instead of a tap. */
export const DRAG_THRESHOLD = 6;
export const isDrag = (dx: number, dy: number) => Math.hypot(dx, dy) > DRAG_THRESHOLD;
