import { describe, expect, it, beforeEach } from "vitest";
import { clampPos, isDrag, loadPos, parsePos, savePos, HELPER_POS_KEY } from "./helper-position";

describe("helper position", () => {
  beforeEach(() => localStorage.clear());

  it("keeps the widget fully inside the viewport", () => {
    expect(clampPos({ left: -50, bottom: -50 }, 48, 48, 360, 740)).toEqual({ left: 12, bottom: 12 });
    expect(clampPos({ left: 9999, bottom: 9999 }, 48, 48, 360, 740)).toEqual({ left: 300, bottom: 680 });
    expect(clampPos({ left: 100, bottom: 200 }, 48, 48, 360, 740)).toEqual({ left: 100, bottom: 200 });
  });

  it("re-clamps when the viewport shrinks (rotation)", () => {
    expect(clampPos({ left: 700, bottom: 300 }, 336, 500, 360, 740)).toEqual({ left: 12, bottom: 228 });
  });

  it("persists and resets the chosen position", () => {
    savePos({ left: 40, bottom: 90 });
    expect(loadPos()).toEqual({ left: 40, bottom: 90 });
    savePos(null);
    expect(localStorage.getItem(HELPER_POS_KEY)).toBeNull();
  });

  it("ignores corrupt saved data", () => {
    expect(parsePos("{bad")).toBeNull();
    expect(parsePos('{"left":"a","bottom":1}')).toBeNull();
  });

  it("treats a small wobble as a tap, not a drag", () => {
    expect(isDrag(3, 3)).toBe(false);
    expect(isDrag(10, 0)).toBe(true);
  });
});
