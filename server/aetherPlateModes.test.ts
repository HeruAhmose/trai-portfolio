import { describe, expect, it } from "vitest";
import {
  displacement,
  nodalFractions,
  normalizedFrequency,
  plateContours,
  PLATE_GEOMETRIES,
  PLATE_MODES,
} from "@shared/plateModes";

describe("ideal simply supported plate", () => {
  it("orders the square modes and normalizes to its fundamental", () => {
    expect(
      PLATE_MODES.map(mode => normalizedFrequency(mode, PLATE_GEOMETRIES[0]))
    ).toEqual([1, 2.5, 4]);
  });

  it("lowers the modeled frequency when the width increases at fixed height", () => {
    expect(
      normalizedFrequency(PLATE_MODES[1], PLATE_GEOMETRIES[1])
    ).toBeCloseTo(25 / 18, 10);
    for (const mode of PLATE_MODES) {
      expect(normalizedFrequency(mode, PLATE_GEOMETRIES[1])).toBeLessThan(
        normalizedFrequency(mode, PLATE_GEOMETRIES[0])
      );
    }
  });

  it("keeps the supported edges and interior nodal lines stationary", () => {
    for (const mode of PLATE_MODES) {
      expect(displacement(mode, 0, 0.43)).toBe(0);
      expect(displacement(mode, 1, 0.43)).toBeCloseTo(0, 10);
      expect(displacement(mode, 0.37, 0)).toBe(0);
      expect(displacement(mode, 0.37, 1)).toBeCloseTo(0, 10);
      for (const plane of nodalFractions(mode.m))
        expect(displacement(mode, plane, 0.33)).toBeCloseTo(0, 10);
      for (const plane of nodalFractions(mode.n))
        expect(displacement(mode, 0.44, plane)).toBeCloseTo(0, 10);
    }
  });

  it("represents the opposite phases on either side of the node", () => {
    const mode = PLATE_MODES[1];
    expect(displacement(mode, 0.25, 0.5)).toBe(1);
    expect(displacement(mode, 0.75, 0.5)).toBe(-1);
    const contours = plateContours(mode);
    expect(contours).toHaveLength(20);
    expect(contours.some(({ level }) => level === 0)).toBe(true);
    expect(contours.some(({ level }) => level === 20)).toBe(true);
    for (const { path } of contours) {
      expect(path).toMatch(/^M[\d. L]+z$/);
      expect(path).not.toContain("NaN");
    }
  });
});
