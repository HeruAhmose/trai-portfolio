# Service request boundary review

The initial review below describes the historical baseline. The stricter policy at the end supersedes its support for arbitrary operator-selected HTTPS destinations.

Reviewed against `b510185d480a119876b31be5c8aef2eb0474e508`, with the redirect and Maps endpoint repairs in this change.

## Findings and trust boundary

Code scanning alerts 2 and 3 trace `process.env.BUILT_IN_FORGE_API_URL` through the origin validator to the LLM and Maps clients. After the redirect repair, these same flows are represented by replacement fingerprints 14 and 13 at `98483e5109d47e2c4770ea8dda038738feb1c2fe`; their source traces were rechecked. Alerts 4, 5 and 6 trace `process.env.OAUTH_SERVER_URL` through the same kind of validator to the OAuth code, access-token and JWT requests. All five source paths were inspected in the scanning UI and source code.

These environment values are deployment configuration supplied by the operator. HTTP callers cannot set them. Incoming prompts, addresses, OAuth codes, state and tokens are request payloads or encoded query values; they never select the service origin. The OAuth paths and LLM completion path are constants. HTTPS, origin-only syntax and absence of embedded credentials remain required. Arbitrary operator-selected HTTPS services remain supported; naming a function “trusted” is not itself a security control.

The flagged environment-to-origin flows are false positives for remote SSRF under this boundary. They must be reopened if deployment configuration becomes user-controlled, a remote configuration endpoint is introduced, or request data is used to select an origin. The static GitHub Pages deployment does not run these server modules, but that is not a reason to leave the retained integrations unsafe.

## Concrete repairs

- Credentialed Fetch requests reject redirects. The OAuth Axios client follows zero redirects. A service response can no longer forward a code, token, payload or Maps query to a different destination.
- Maps operations must use the documented `/maps/api/` or `/v1/` path forms. Traversal, encoded path segments, embedded queries, fragments and backslashes are rejected before a request is sent.

No CodeQL rules, threat models or workflow checks are disabled, excluded or downgraded.

## Evidence

`server/_core/serviceBoundaries.test.ts` runs real HTTP clients against two ephemeral loopback servers. Each of the five integrations succeeds at its configured endpoint, then rejects a real HTTP 307 with zero requests reaching the redirect destination. The transport fixture permits HTTP loopback only in its mocked origin resolver; separate tests execute the actual production validators and confirm they reject insecure or non-origin configuration.

The 24 tests include six Maps path-escape cases and eight production-origin validation cases. Replacing the three repaired request modules with their original versions makes 11 tests fail: all five redirect cases and all six path-escape cases. Restoring the fixes makes all 24 pass. Untrusted URL-shaped payloads remain payloads throughout the successful service requests.

## Proposed stricter service-origin policy

The public deployment remains static, and no approved Forge or OAuth origin was identified in the tracked configuration, repository Actions configuration, or matching hosting project. The server-side integrations are optional. This change defaults both independently reviewed origin lists to empty; the server cannot authorize a destination merely because a deployment variable contains a syntactically valid HTTPS URL.

An operator who needs the optional integrations must first document provider ownership, required service operations, and the exact canonical HTTPS origin (scheme, DNS hostname, and any non-default port). Add that literal to the appropriate source-controlled list in `server/_core/trustedOrigins.ts` via reviewed code change. Never add credential values, wildcards, URL paths, raw IP addresses, or a shared list that implicitly grants access to the other integration. Deployment environment variables can select only an origin already in the corresponding list. The selector returns the approved literal, not the raw configuration value. Missing or unapproved configuration fails closed. An empty OAuth configuration also rejects token exchange, access-token, and JWT requests before any network request.

This new policy is additional defense in depth, not a determination that the five existing CodeQL alerts are resolved. Keep #4, #5, #6, #13, and #14 open pending successful full CI, a fresh scan of the changed default branch, and review of each resulting trace. Do not disable or downgrade any scanner or bypass a security gate. Before activating an actual provider, verify the provider's DNS and network egress restrictions as well as its authorization and data handling, and exercise the service integration against an authorized test endpoint. See the OWASP SSRF Prevention Cheat Sheet (https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html).
