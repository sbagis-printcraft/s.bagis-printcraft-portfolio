import { describe, expect, it } from "vitest";
import { seasonPhase } from "./seasonal";

// new Date(y, monthIndex, d, h, m) is local time, matching how the site reads the date.
const at = (y: number, m: number, d: number, h = 12, min = 0) => new Date(y, m - 1, d, h, min);

describe("seasonal phase (local date)", () => {
  it("shows nothing before 2 December 2026", () => {
    expect(seasonPhase(at(2026, 12, 1, 23, 59))).toBeNull();
    expect(seasonPhase(at(2026, 11, 20))).toBeNull();
  });

  it("snow from 2 to 31 December 2026", () => {
    expect(seasonPhase(at(2026, 12, 2, 0, 0))).toBe("winter");
    expect(seasonPhase(at(2026, 12, 25))).toBe("winter");
    expect(seasonPhase(at(2026, 12, 31, 23, 59))).toBe("winter");
  });

  it("New Year sparkles on 1 and 2 January 2027", () => {
    expect(seasonPhase(at(2027, 1, 1, 0, 0))).toBe("new-year");
    expect(seasonPhase(at(2027, 1, 2, 23, 59))).toBe("new-year");
  });

  it("normal site from 3 January 2027 onward", () => {
    expect(seasonPhase(at(2027, 1, 3, 0, 0))).toBeNull();
    expect(seasonPhase(at(2027, 6, 1))).toBeNull();
    expect(seasonPhase(at(2027, 12, 15))).toBeNull();
  });
});
