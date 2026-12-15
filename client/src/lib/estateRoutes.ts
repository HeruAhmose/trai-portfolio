// Single navigation identity contract for all public content routes.
export const estateRoutes: Readonly<Record<string, string>> = {
  hero: "/",
  sovereign: "/",
  materials: "/materials",
  energy: "/energy",
  manufacturing: "/manufacturing",
  quantum: "/quantum",
  applications: "/applications",
  patents: "/patent-claims",
  community: "/community",
  research: "/research",
  timeline: "/timeline",
  "case-studies": "/case-studies",
  "true-melange": "/true-melange",
  "queen-califia": "/queen-califia",
  founder: "/founder",
  "peoples-foundation": "/peoples-foundation",
  contact: "/contact",
  "mela-nation": "/mela-nation",
  melanina: "/melanina",
  "nu-ta-meri": "/nu-ta-meri",
  "trai-coin": "/trai-coin",
};

export function estatePathForTab(tabId: string): string {
  return Object.prototype.hasOwnProperty.call(estateRoutes, tabId)
    ? estateRoutes[tabId]
    : "/";
}

export function estateTabForPath(path: string): string {
  const normalized = path.replace(/\/+$/, "") || "/";
  return Object.entries(estateRoutes).find(([, route]) => route === normalized)?.[0] ?? "";
}
