import { describe, expect, it } from "vitest";
import {
  resolveTrustedForgeOrigin,
  resolveTrustedOAuthOrigin,
  selectApprovedServiceOrigin,
} from "./trustedOrigins";

// DNS names under .example are synthetic; no network requests are made here.
const forge = Object.freeze(["https://forge.example"]);
const oauth = Object.freeze(["https://auth.example:8443"]);
const select = (raw: string, allowed: readonly string[] = forge) =>
  selectApprovedServiceOrigin(raw, "TEST_SERVICE", allowed);

describe("exact service-origin policy", () => {
  it("returns the reviewed canonical literal for an exact configured origin", () => {
    expect(select(" https://FORGE.example:443/ ")).toBe(forge[0]);
    expect(select("https://auth.example:8443/", oauth)).toBe(oauth[0]);
  });

  it.each([
    "https://forge.example.attacker.example",
    "https://sub.forge.example",
    "https://forge.example:8443",
    "https://auth.example:8443",
    "https://forge.example.",
    "https://forge.example/ignored/..",
    "https://forge.example/%2e",
    "https://forge.example?query=1",
    "https://forge.example#fragment",
    "https://forge.example@attacker.example",
    "https://forge.example\\@attacker.example",
    "https://forge%2eexample",
    "https://forge.example\t/",
    "http://forge.example",
    "https://127.0.0.1",
    "https://2130706433",
    "https://0x7f000001",
    "https://[::1]",
    "https://169.254.169.254",
    "https://localhost",
    "https://forge.example:0",
  ])("rejects an unapproved or non-origin value: %s", raw => {
    expect(() => select(raw)).toThrow();
  });

  it("does not allow Forge and OAuth to share approval implicitly", () => {
    expect(() => select(forge[0], oauth)).toThrow(/not approved/);
    expect(() => select(oauth[0], forge)).toThrow(/not approved/);
  });

  it("does not authorize any host with an empty list", () => {
    expect(() => select(forge[0], [])).toThrow(/not approved/);
    expect(() => select(oauth[0], [])).toThrow(/not approved/);
  });

  it("rejects all non-approved deployment origins by default", () => {
    for (const raw of [...forge, ...oauth]) {
      expect(() => resolveTrustedForgeOrigin(raw)).toThrow(/not approved/);
      expect(() => resolveTrustedOAuthOrigin(raw)).toThrow(/not approved/);
    }
  });
});
