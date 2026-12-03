import { describe, expect, it } from "vitest";
import { fanOf, tiltOf } from "./tilt";

describe("tiltOf", () => {
  it("gives the same id the same tilt, within the range", () => {
    for (const id of ["lemon", "garlic", "chicken-thigh", "pan-sauce", "a"]) {
      expect(tiltOf(id)).toBe(tiltOf(id));
      expect(Math.abs(tiltOf(id))).toBeLessThanOrEqual(4);
      expect(Math.abs(tiltOf(id, 3))).toBeLessThanOrEqual(3);
    }
  });

  it("tilts different ids differently", () => {
    const tilts = new Set(["lemon", "garlic", "basil", "tomato", "ginger", "lamb"].map((id) => tiltOf(id)));
    expect(tilts.size).toBeGreaterThan(1);
  });
});

describe("fanOf", () => {
  it("fans a hand evenly about its middle", () => {
    const fan = fanOf(3);
    expect([0, 1, 2].map(fan)).toEqual([-7, 0, 7]);
    expect(fanOf(1)(0)).toBe(0);
  });
});
