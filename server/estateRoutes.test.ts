import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { estatePathForTab, estateTabForPath, estateRoutes } from "../client/src/lib/estateRoutes";

describe("public estate navigation identity", () => {
  it("round-trips every content route, with or without a trailing slash", () => {
    for (const [tab, path] of Object.entries(estateRoutes)) {
      if (tab === "sovereign") continue;
      expect(estatePathForTab(tab)).toBe(path);
      expect(estateTabForPath(path)).toBe(tab);
      expect(estateTabForPath(path === "/" ? "/" : path + "/")).toBe(tab);
    }
  });
  it("does not falsely identify missing pages as Home", () => {
    expect(estateTabForPath("/404")).toBe("");
    expect(estateTabForPath("/unknown")).toBe("");
    expect(estatePathForTab("__proto__")).toBe("/");
  });
  it("exposes every content route through the shared desktop/mobile menu", () => {
    const nav = readFileSync(new URL("../client/src/components/PremiumNavigation.tsx", import.meta.url), "utf8");
    const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
    const menuIds = [...nav.matchAll(/\{ id: "([^"]+)", label:/g)].map(m => m[1]);
    const routePaths = [...app.matchAll(/<Route path="([^"]+)"/g)].map(m => m[1]).filter(p => p !== "/404");
    expect(menuIds).toHaveLength(20);
    expect(new Set(menuIds).size).toBe(20);
    expect(menuIds.map(estatePathForTab).sort()).toEqual(routePaths.sort());
  });
});
