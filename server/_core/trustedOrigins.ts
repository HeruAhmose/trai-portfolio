import { isIP } from "node:net";

// The deployment selects an origin, but cannot expand this policy. Add only
// explicitly approved, canonical HTTPS origins through reviewed source changes.
// No verified provider origin is currently recorded for either integration.
const APPROVED_FORGE_ORIGINS: readonly string[] = Object.freeze([]);
const APPROVED_OAUTH_ORIGINS: readonly string[] = Object.freeze([]);

export function selectApprovedServiceOrigin(
  raw: string,
  label: string,
  approvedOrigins: readonly string[]
): string {
  const value = raw.trim();
  if (!value) throw new Error(`${label} is not configured`);

  // Check raw syntax as well as the parsed URL: URL normalization must not
  // silently erase paths, escapes, userinfo, queries, or fragments.
  if (!/^https:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?\/?$/.test(value)) {
    throw new Error(`${label} must be an HTTPS DNS origin only`);
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${label} must be an absolute URL`);
  }
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    isIP(url.hostname) !== 0 ||
    url.hostname.endsWith(".") ||
    !url.hostname.includes(".") ||
    url.port === "0"
  ) {
    throw new Error(`${label} must be an HTTPS DNS origin only`);
  }

  // Return the reviewed literal, never an unchecked deployment or input value.
  const approved = approvedOrigins.find(origin => origin === url.origin);
  if (approved === undefined) {
    throw new Error(`${label} is not approved by the service-origin policy`);
  }
  return approved;
}

export function resolveTrustedForgeOrigin(raw: string): string {
  return selectApprovedServiceOrigin(
    raw,
    "BUILT_IN_FORGE_API_URL",
    APPROVED_FORGE_ORIGINS
  );
}

export function resolveTrustedOAuthOrigin(raw: string): string {
  return selectApprovedServiceOrigin(
    raw,
    "OAUTH_SERVER_URL",
    APPROVED_OAUTH_ORIGINS
  );
}
