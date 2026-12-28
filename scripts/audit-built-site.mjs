import { createMainDocumentReadiness } from "./main-document-readiness.mjs";
import { createAuditTargetPool } from "./audit-target-pool.mjs";
import { writeFileSync } from "node:fs";

const sleep = milliseconds =>
  new Promise(resolve => setTimeout(resolve, milliseconds));

// The workflow owns these endpoints. Keeping the CDP target and report path
// unconditional prevents the audit harness from becoming an SSRF or
// arbitrary-file-write surface.
const cdpEndpoint = "http://127.0.0.1:9222";
const reportPath = "/tmp/trai-browser-audit.json";
const allowedBaseUrls = Object.freeze([
  "http://127.0.0.1:4173/trai-portfolio/",
  "https://heruahmose.github.io/trai-portfolio/",
]);

let baseUrl;

function allowedBaseUrl(value) {
  try {
    const href = new URL(value).href;
    return allowedBaseUrls.includes(href) ? href : null;
  } catch {
    return null;
  }
}

const canonicalRoutes = [
  {
    path: "case-studies",
    required: ["Validation Plans", "Evidence Before Claims"],
  },
  {
    path: "materials",
    required: [
      "TAMERIAN MATERIALS",
      "Bio-derived multifunctional composites for self-powered sensing",
    ],
  },
  {
    path: "community",
    required: ["TECHBRIDGE COLLECTIVE", "Designed · not operating"],
  },
  {
    path: "research",
    required: ["RESEARCH LAB", "2026 preprint, not peer reviewed"],
  },
  {
    path: "timeline",
    required: ["Documented Record & Next Gates", "status record"],
  },
  {
    path: "patent-claims",
    required: [
      "Provisional Application Claims Explorer",
      "25 application claims",
    ],
  },
  {
    path: "energy",
    required: ["Energy-Harvesting Research Directions", "not measured data"],
  },
  {
    path: "manufacturing",
    photoStudy: { name: "milling", path: "studio/studies.html#tamerian" },
    required: ["Proposed Manufacturing Sequence", "not a production record"],
    sectionIntro: true,
  },
  {
    path: "quantum",
    required: ["Quantum-Sensing Hypothesis", "not measured"],
  },
  {
    path: "applications",
    photoStudy: { name: "systems", path: "studio/studies.html" },
    required: ["Proposed Application Directions", "not a deployment record"],
    sectionIntro: true,
  },
  {
    path: "true-melange",
    required: ["True Mélange Φ", "Blue-Gold Daily"],
  },
  {
    path: "queen-califia",
    required: ["Queen Califia", "human authorization"],
  },
  {
    path: "mela-nation",
    required: ["Mela", "No current operations are represented"],
  },
  {
    path: "melanina",
    required: ["MeLaNiNa", "remains in development"],
  },
  {
    path: "nu-ta-meri",
    photoStudy: { name: "charlotte", path: "studio/studies.html#nutameri" },
    required: [
      "Nu Ta Meri",
      "without treating unbuilt systems as deployed fact",
    ],
  },
  {
    path: "trai-coin",
    required: ["TRAI", "Not issued"],
  },
  {
    path: "founder",
    required: ["Jonathan Peoples", "U.S. Navy"],
  },
  {
    path: "peoples-foundation",
    required: [
      "The Peoples",
      "EIN obtained",
      "tax-exempt status pending counsel confirmation",
    ],
  },
  {
    path: "contact",
    required: ["something sovereign", "not a securities offering"],
  },
];

const viewports = [
  { name: "desktop", width: 1440, height: 1000, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

const report = {
  baseUrl: null,
  startedAt: new Date().toISOString(),
  checks: [],
  failures: [],
  runtimeIssues: [],
};

let socket;
let pageSession = null;
let targetPool;
let sequence = 0;
let activeCheck = "startup";
const pending = new Map();
const readiness = createMainDocumentReadiness();
const requestUrls = new Map();

function recordFailure(check, message, detail) {
  const failure = { check, message };
  if (detail !== undefined) failure.detail = detail;
  report.failures.push(failure);
}

function sameOrigin(url) {
  try {
    return new URL(url).origin === baseUrl.origin;
  } catch {
    return false;
  }
}

function connectSocket(webSocketDebuggerUrl) {
  socket = new WebSocket(webSocketDebuggerUrl);
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const waiter = pending.get(message.id);
      if (!waiter) return;
      pending.delete(message.id);
      clearTimeout(waiter.timer);
      if (message.error) {
        waiter.reject(new Error(JSON.stringify(message.error)));
      } else {
        waiter.resolve(message.result);
      }
      return;
    }
    if (message.method === "Target.detachedFromTarget" &&
        message.params?.sessionId === pageSession) {
      for (const [id, waiter] of pending) {
        if (waiter.sessionId === pageSession) {
          pending.delete(id);
          clearTimeout(waiter.timer);
          waiter.reject(new Error("Active audit tab detached during " + waiter.method));
        }
      }
      return;
    }
    if (!pageSession || message.sessionId !== pageSession) return;
    readiness.observe(message);

    const { method, params = {} } = message;
    if (method === "Network.requestWillBeSent") {
      requestUrls.set(pageSession + ":" + params.requestId, params.request?.url || "");
      return;
    }
    if (method === "Network.responseReceived") {
      const status = Number(params.response?.status || 0);
      const url = params.response?.url || "";
      if (status >= 400 && sameOrigin(url)) {
        report.runtimeIssues.push({
          check: activeCheck,
          type: "http",
          status,
          url,
        });
      }
      return;
    }
    if (method === "Network.loadingFailed") {
      const url = requestUrls.get(pageSession + ":" + params.requestId) || "";
      const reason = params.errorText || "unknown";
      if (
        sameOrigin(url) &&
        !params.canceled &&
        !/ERR_ABORTED|blocked by client/i.test(reason)
      ) {
        report.runtimeIssues.push({
          check: activeCheck,
          type: "network",
          reason,
          url,
        });
      }
      return;
    }
    if (method === "Runtime.exceptionThrown") {
      report.runtimeIssues.push({
        check: activeCheck,
        type: "exception",
        detail:
          params.exceptionDetails?.exception?.description ||
          params.exceptionDetails?.text ||
          "Runtime exception",
      });
      return;
    }
    if (method === "Runtime.consoleAPICalled" && params.type === "error") {
      report.runtimeIssues.push({
        check: activeCheck,
        type: "console.error",
        detail: (params.args || [])
          .map(argument => argument.value ?? argument.description ?? "")
          .join(" ")
          .slice(0, 1000),
      });
    }
  });
  socket.addEventListener("close", () => {
    for (const [id, waiter] of pending) {
      pending.delete(id);
      clearTimeout(waiter.timer);
      waiter.reject(new Error("Browser socket closed during " + waiter.method));
    }
  });
  return new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
}

function send(method, params = {}, sessionId = pageSession) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`CDP command timed out: ${method} id=${id} session=${sessionId || "browser"}${method === "Runtime.evaluate" ? " expression=" + String(params.expression || "").slice(0, 240) : ""}`));
    }, 15000);
    pending.set(id, { resolve, reject, timer, method, sessionId });
    try {
      socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    } catch (error) {
      pending.delete(id);
      clearTimeout(timer);
      reject(error);
    }
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result?.exceptionDetails) {
    throw new Error(
      result.exceptionDetails.exception?.description ||
        result.exceptionDetails.text ||
        "Evaluation failed"
    );
  }
  return result?.result?.value;
}

async function waitFor(description, expression, timeout = 12000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await evaluate(expression)) return;
    await sleep(125);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

async function waitForNavigation(result, url) {
  if (result?.errorText) throw new Error(`Navigation failed: ${result.errorText}`);
  if (!result?.frameId) throw new Error("Navigation did not identify the main frame");
  await readiness.waitFor({
    send,
    frameId: result.frameId,
    href: url,
    acceptLoader: loader => !result.loaderId || loader === result.loaderId,
    requireLoaded: Boolean(result.loaderId),
    allowStateProof: true,
  });
}

async function navigate(path) {
  const url = new URL(path ? `${path}/` : "", baseUrl).href;
  const result = await send("Page.navigate", { url });
  await waitForNavigation(result, url);
  await waitFor(
    `React route ${path || "/"}`,
    `document.readyState === "complete" &&
      (document.getElementById("root")?.childElementCount || 0) > 0 &&
      (document.body?.innerText || "").length > 40`
  );
  await waitFor("owned audit tab visible", `document.visibilityState === "visible"`, 5000);
  await sleep(350);
  return url;
}

async function setViewport(viewport) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
    mobile: viewport.mobile,
  });
  await send(
    "Emulation.setTouchEmulationEnabled",
    viewport.mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false }
  );
}

async function visibleButton(label) {
  return evaluate(`(() => {
    const button = [...document.querySelectorAll("button")].find(candidate =>
      candidate.textContent?.trim() === ${JSON.stringify(label)} &&
      candidate.getClientRects().length > 0
    );
    return Boolean(button);
  })()`);
}

async function clickButton(label) {
  const clicked = await evaluate(`(() => {
    const button = [...document.querySelectorAll("button")].find(candidate =>
      candidate.textContent?.trim() === ${JSON.stringify(label)} &&
      candidate.getClientRects().length > 0
    );
    if (!button) return false;
    button.click();
    return true;
  })()`);
  if (!clicked) throw new Error(`Visible button not found: ${label}`);
}

async function visibleDialog(label) {
  return evaluate(`Boolean(
    document.querySelector('[role="dialog"][aria-label=${JSON.stringify(label)}]')
      ?.getClientRects().length
  )`);
}

async function evaluateSync(expression) {
  const result = await send("Runtime.evaluate", {
    expression, awaitPromise: false, returnByValue: true,
  });
  if (result?.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description ||
      result.exceptionDetails.text || "Synchronous evaluation failed");
  }
  return result?.result?.value;
}

async function sweepPage() {
  // Browser-owned timers can be throttled or starved during animation.
  // Drive the same scroll positions from the audit process, keeping every
  // overflow measurement and dwell, while bounding each protocol command.
  const dimensions = JSON.parse(await evaluateSync(`JSON.stringify({
    height: Math.min(Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0), 24000),
    step: Math.max(360, Math.floor(window.innerHeight * 0.78))
  })`));
  if (!Number.isFinite(dimensions.height) || !Number.isFinite(dimensions.step) || dimensions.step < 360)
    throw new Error("Invalid scroll sweep dimensions");
  let maxOverflow = 0;
  for (let y = 0; y <= dimensions.height; y += dimensions.step) {
    await evaluateSync(`window.scrollTo(0, ${y}); true`);
    await sleep(35);
    const overflow = await evaluateSync(`Math.max(
      document.documentElement.scrollWidth - window.innerWidth,
      (document.body?.scrollWidth || 0) - window.innerWidth
    )`);
    if (!Number.isFinite(overflow)) throw new Error("Invalid overflow during sweep");
    maxOverflow = Math.max(maxOverflow, overflow);
  }
  await evaluateSync("window.scrollTo(0, 0); true");
  await sleep(80);
  return maxOverflow;
}

async function snapshot() {
  const raw = await evaluate(`JSON.stringify({
    url: location.href,
    title: document.title,
    text: (document.body?.innerText || "").slice(0, 50000),
    rootChildren: document.getElementById("root")?.childElementCount || 0,
    h1: [...document.querySelectorAll("h1")].map(node => node.innerText.trim()).filter(Boolean),
    dialogs: [...document.querySelectorAll('[role="dialog"]')]
      .filter(node => node.getClientRects().length > 0)
      .map(node => node.getAttribute("aria-label") || "unlabelled"),
    overflow: Math.max(
      0,
      document.documentElement.scrollWidth - window.innerWidth,
      (document.body?.scrollWidth || 0) - window.innerWidth
    ),
    brokenImages: [...document.images]
      .filter(image => image.complete && image.naturalWidth === 0)
      .map(image => ({ src: image.currentSrc || image.src, alt: image.alt })),
    unbasedInternalLinks: [...document.querySelectorAll('a[href]')]
      .map(anchor => ({ raw: anchor.getAttribute("href"), resolved: anchor.href }))
      .filter(link => {
        if (!link.raw || !link.raw.startsWith("/")) return false;
        const resolved = new URL(link.resolved);
        return resolved.origin === location.origin &&
          !resolved.pathname.startsWith(${JSON.stringify(baseUrl.pathname)});
      }),
    errorOverlay: Boolean(document.querySelector("vite-error-overlay, #webpack-dev-server-client-overlay")),
    applicationError: /Application error|Something went wrong|Unexpected Application Error/i.test(document.body?.innerText || ""),
    activeElement: document.activeElement?.getAttribute("aria-label") ||
      document.activeElement?.textContent?.trim().slice(0, 120) ||
      document.activeElement?.tagName || "none"
  })`);
  return JSON.parse(raw);
}

function validateSnapshot(check, page, required, sweptOverflow = 0) {
  if (page.rootChildren <= 0) recordFailure(check, "React root is empty");
  if (page.text.length < 120)
    recordFailure(check, "Primary content is unexpectedly sparse", page.text);
  for (const phrase of required) {
    if (!page.text.toLowerCase().includes(phrase.toLowerCase())) {
      recordFailure(check, `Required primary content missing: ${phrase}`, {
        h1: page.h1,
      });
    }
  }
  const overflow = Math.max(page.overflow, sweptOverflow);
  if (overflow > 2)
    recordFailure(check, `Horizontal overflow: ${overflow}px`, page.h1);
  if (page.brokenImages.length)
    recordFailure(check, "Broken image content", page.brokenImages);
  if (page.unbasedInternalLinks.length)
    recordFailure(
      check,
      "Internal link escapes the configured Pages base",
      page.unbasedInternalLinks
    );
  if (page.errorOverlay || page.applicationError)
    recordFailure(check, "Application error surface is visible", {
      errorOverlay: page.errorOverlay,
      applicationError: page.applicationError,
    });
}

async function handleSectionIntro(route, check) {
  const introLabel = `(() => {
    const dialog = [...document.querySelectorAll('[role="dialog"]')].find(node =>
      node.getClientRects().length > 0 &&
      / introduction$/i.test(node.getAttribute("aria-label") || "")
    );
    return dialog?.getAttribute("aria-label") || null;
  })()`;
  // The navigation shell can paint before the lazy route mounts its dialog.
  if (route.sectionIntro) {
    await waitFor(`section introduction on /${route.path}`, introLabel);
  }
  const dialogLabel = await evaluate(introLabel);

  if (!route.sectionIntro) {
    if (dialogLabel)
      recordFailure(
        check,
        "Unexpected intro blocked a direct route",
        dialogLabel
      );
    return;
  }
  if (!dialogLabel) {
    recordFailure(check, "Expected user-paced section intro is missing");
    return;
  }
  if (!(await visibleButton("Skip intro"))) {
    recordFailure(check, "Section intro has no visible Skip intro control");
    return;
  }
  const initialText = await evaluate(
    `document.querySelector('[role="dialog"]')?.innerText || ""`
  );
  if (!/User-paced/i.test(initialText))
    recordFailure(check, "Section intro does not identify user-paced behavior");

  await sleep(1500);
  if (!(await visibleDialog(dialogLabel))) {
    recordFailure(check, "Section intro dismissed without user input");
    return;
  }
  await clickButton("Skip intro");
  await waitFor(
    "section intro to close",
    `!document.querySelector('[role="dialog"][aria-label=${JSON.stringify(dialogLabel)}]')`
  );
}

async function auditCinematicAtlas(viewport, checkPortal) {
  const check = viewport + ":/ cinematic atlas";
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  await waitFor("decoded Sovereignty Atlas", "Boolean([...document.images].find(img => img.src.endsWith('/media/cinematic/sovereign-atlas.svg') && img.complete && img.naturalWidth > 0))");
  const state = JSON.parse(await evaluate("JSON.stringify((" + (() => {
    const image = [...document.images].find(img => img.src.endsWith("/media/cinematic/sovereign-atlas.svg"));
    const group = document.querySelector('[role="group"][aria-label="Explore the seven organs"]');
    const buttons = [...(group?.querySelectorAll("button") || [])];
    const r = image.getBoundingClientRect();
    return {
      width: image.naturalWidth, height: image.naturalHeight,
      source: new URL(image.src).pathname,
      fitted: r.width > 0 && r.height > 0 && r.width <= innerWidth + 2,
      labels: buttons.map(button => button.getAttribute("aria-label")),
      operable: buttons.every(button => !button.disabled && button.getClientRects().length > 0),
      provenance: image.closest("figure")?.innerText.includes("Concept illustration"),
      motion: image.closest("section")?.dataset.cinematicMotion
    };
  }).toString() + ")())"));
  if (
    state.width !== 3840 || state.height !== 2160 ||
    state.source !== new URL("media/cinematic/sovereign-atlas.svg", baseUrl).pathname ||
    !state.fitted || !state.operable || !state.provenance ||
    state.labels.length !== 7 || new Set(state.labels).size !== 7 ||
    state.labels.some(label => !label || !label.startsWith("Explore "))
  ) recordFailure(check, "Cinematic atlas image, provenance or organ-control contract failed", state);

  if (checkPortal) {
    const selector = '[role="group"][aria-label="Explore the seven organs"] button';
    const dialog = '[role="dialog"][aria-label="Tamerian Materials — Skeleton"]';
    await send("Page.bringToFront");
    // Let the previous intro exit and its focus-restoration effects settle.
    await sleep(700);
    await evaluate("document.querySelector(" + JSON.stringify(selector) + ").focus()");
    await waitFor("atlas button focus", "document.activeElement === document.querySelector(" + JSON.stringify(selector) + ")");
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32, text: " ", unmodifiedText: " " });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
    try {
      await waitFor("keyboard-opened organ portal", "Boolean(document.querySelector(" + JSON.stringify(dialog) + "))");
      await waitFor("keyboard-opened portal focus", "Boolean(document.querySelector(" + JSON.stringify(dialog) + ")?.contains(document.activeElement))");
    } catch (error) {
      const diagnostics = await evaluate("JSON.stringify({active: document.activeElement?.getAttribute('aria-label'), tag: document.activeElement?.tagName, dialogs: [...document.querySelectorAll('[role=dialog]')].map(node => node.getAttribute('aria-label'))})");
      console.error("CINEMATIC_ATLAS_KEYBOARD_DIAGNOSTICS", diagnostics);
      throw error;
    }
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await waitFor("portal dismissed by keyboard", "!document.querySelector(" + JSON.stringify(dialog) + ")");
    if (!(await evaluate("document.activeElement === document.querySelector(" + JSON.stringify(selector) + ")"))) {
      recordFailure(check, "Organ portal did not restore keyboard focus");
    }
    await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await waitFor("reduced hero motion", "document.querySelector('[data-cinematic-motion]')?.dataset.cinematicMotion === 'reduced'");
    await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
    await waitFor("standard hero motion restored", "document.querySelector('[data-cinematic-motion]')?.dataset.cinematicMotion === 'standard'");
  }
  report.checks.push({
    check,
    status: report.failures.some(f => f.check === check) ? "failed" : "passed",
    ...state,
    runtimeIssues: report.runtimeIssues.length - issueStart,
  });
  console.log("CINEMATIC_ATLAS_" + viewport.toUpperCase() + "=" + (report.failures.some(f => f.check === check) ? "FAIL" : "PASS"));
}

async function captureCinematicAtlasMaster() {
  if (baseUrl.origin !== "http://127.0.0.1:4173") return;
  const check = "4K artwork raster capture";
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  const assetUrl = new URL("media/cinematic/sovereign-atlas.svg", baseUrl).href;
  const url = new URL("media/cinematic/atlas-view.html", baseUrl).href;
  const response = await fetch(assetUrl);
  if (!response.ok || !response.headers.get("content-type")?.includes("image/svg+xml")) {
    throw new Error("Atlas asset response is not a local SVG");
  }
  await send("Emulation.setDeviceMetricsOverride", { width: 3840, height: 2160, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  const navigation = await send("Page.navigate", { url });
  await waitForNavigation(navigation, url);
  await waitFor("standalone atlas render", "document.readyState === 'complete' && innerWidth === 3840 && innerHeight === 2160 && document.images.length === 1 && document.images[0].complete && document.images[0].naturalWidth === 3840 && document.images[0].naturalHeight === 2160 && document.images[0].getBoundingClientRect().width === 3840 && document.images[0].getBoundingClientRect().height === 2160");
  if (!(await evaluate("document.images[0].src === " + JSON.stringify(assetUrl)))) {
    throw new Error("Atlas capture loaded the wrong image");
  }
  const capture = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  const png = Buffer.from(capture.data, "base64");
  if (png.length < 10000 || png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" || png.readUInt32BE(16) !== 3840 || png.readUInt32BE(20) !== 2160) {
    throw new Error("Expected a nonempty 3840x2160 PNG capture");
  }
  await sleep(500);
  if (report.runtimeIssues.length !== issueStart) {
    throw new Error("Unexpected artwork capture runtime errors: " + JSON.stringify(report.runtimeIssues.slice(issueStart)));
  }
  writeFileSync("/tmp/trai-atlas-4k.png", png);
  report.checks.push({ check, status: "passed", width: 3840, height: 2160, bytes: png.length });
  console.log("CINEMATIC_ATLAS_RASTER_4K=PASS");
  await setViewport(viewports[0]);
}

async function auditRootDesktop() {
  const check = "desktop:/ intro progression";
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  await setViewport(viewports[0]);
  await navigate("");

  const introLabel = "TRAI ceremonial introduction";
  if (!(await visibleDialog(introLabel)))
    recordFailure(check, "User-paced ceremonial intro did not appear");
  if (!(await visibleButton("Skip intro")))
    recordFailure(check, "Ceremonial intro has no visible Skip intro control");

  const firstStep = await evaluate(
    `document.querySelector('[role="dialog"]')?.innerText || ""`
  );
  await sleep(3000);
  const heldStep = await evaluate(
    `document.querySelector('[role="dialog"]')?.innerText || ""`
  );
  if (!heldStep || heldStep !== firstStep)
    recordFailure(
      check,
      "Ceremonial intro advanced or changed without user input"
    );

  for (const expected of ["Continue", "Continue", "Enter TRAI"]) {
    await clickButton(expected);
    await sleep(420);
  }
  await waitFor(
    "ceremonial intro to close",
    `!document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]')`
  );
  await auditCinematicAtlas("desktop", true);
  activeCheck = check;

  const sweptOverflow = await sweepPage();
  const page = await snapshot();
  validateSnapshot(
    check,
    page,
    ["living architecture", "Mandate of Mistrust"],
    sweptOverflow
  );
  report.checks.push({
    check,
    status: report.failures.some(failure => failure.check === check)
      ? "failed"
      : "passed",
    h1: page.h1,
    runtimeIssues: report.runtimeIssues.length - issueStart,
  });
}

async function auditRootMobileAndHk() {
  const check = "mobile:/ skip and H.K.";
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  await setViewport(viewports[1]);
  await navigate("");
  const introLabel = "TRAI ceremonial introduction";
  if (!(await visibleDialog(introLabel)))
    recordFailure(check, "Mobile ceremonial intro did not appear");
  if (!(await visibleButton("Skip intro")))
    recordFailure(check, "Mobile Skip intro control is missing");
  await sleep(1500);
  if (!(await visibleDialog(introLabel)))
    recordFailure(check, "Mobile intro dismissed without user input");
  await clickButton("Skip intro");
  await waitFor(
    "mobile ceremonial intro to close",
    `!document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]')`
  );
  await auditCinematicAtlas("mobile", false);
  activeCheck = check;

  const opened = await evaluate(`(() => {
    const launcher = document.querySelector('button[aria-label="Open H.K. Assistant"]');
    if (!launcher || !launcher.getClientRects().length) return false;
    window.__traiHkFocusOnMount = null;
    const observer = new MutationObserver(() => {
      const dialog = document.querySelector('[role="dialog"][aria-label="H.K. portfolio assistant"]');
      if (!dialog) return;
      window.__traiHkFocusOnMount = dialog.contains(document.activeElement);
      observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    launcher.click();
    return true;
  })()`);
  if (!opened) {
    recordFailure(check, "Named H.K. launcher is missing or not visible");
  } else {
    await waitFor(
      "H.K. dialog",
      `Boolean(document.querySelector('[role="dialog"][aria-label="H.K. portfolio assistant"]')?.getClientRects().length)`
    );
    await sleep(120);
    const hk = JSON.parse(
      await evaluate(`JSON.stringify((() => {
        const dialog = document.querySelector('[role="dialog"][aria-label="H.K. portfolio assistant"]');
        const rect = dialog.getBoundingClientRect();
        return {
          text: dialog.innerText,
          rect: { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom },
          focusInside: dialog.contains(document.activeElement),
          focusOnMount: window.__traiHkFocusOnMount
        };
      })())`)
    );
    if (!/Verified public context · no external model/i.test(hk.text))
      recordFailure(check, "H.K. does not expose its bounded public runtime");
    if (!hk.focusInside)
      recordFailure(check, "Focus did not enter the H.K. modal");
    if (hk.focusOnMount !== true)
      recordFailure(check, "H.K. modal mounted before acquiring keyboard focus");

    // Exercise both ends of the modal with real keyboard events. The initial
    // input is the last enabled control until a message has been entered.
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    const forwardFocus = await evaluate(`document.activeElement?.getAttribute("aria-label")`);
    if (forwardFocus !== "Clear H.K. conversation")
      recordFailure(check, "Tab escaped the H.K. modal instead of wrapping forward");
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
    const backwardFocus = await evaluate(`document.activeElement?.getAttribute("aria-label")`);
    if (backwardFocus !== "Message H.K.")
      recordFailure(check, "Shift+Tab escaped the H.K. modal instead of wrapping backward");
    if (
      hk.rect.left < -1 ||
      hk.rect.right > viewports[1].width + 1 ||
      hk.rect.top < -1 ||
      hk.rect.bottom > viewports[1].height + 1
    ) {
      recordFailure(check, "H.K. modal exceeds the mobile viewport", hk.rect);
    }

    await clickButton("Tell me about TechBridge");
    const sent = await evaluate(`(() => {
      const button = document.querySelector('button[aria-label="Send message to H.K."]');
      if (!button || button.disabled) return false;
      button.click();
      return true;
    })()`);
    if (!sent) {
      recordFailure(check, "H.K. quick prompt could not be submitted");
    } else {
      await waitFor(
        "bounded H.K. response",
        `/bounded static guide/i.test(document.querySelector('[role="dialog"][aria-label="H.K. portfolio assistant"]')?.innerText || "")`
      );
    }

    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await waitFor(
      "H.K. dialog to close with Escape",
      `!document.querySelector('[role="dialog"][aria-label="H.K. portfolio assistant"]')`
    );
    await sleep(80);
    const focusReturned = await evaluate(
      `document.activeElement?.getAttribute("aria-label") === "Open H.K. Assistant"`
    );
    if (!focusReturned)
      recordFailure(check, "Focus did not return to the H.K. launcher");
  }

  const sweptOverflow = await sweepPage();
  const page = await snapshot();
  validateSnapshot(
    check,
    page,
    ["living architecture", "Mandate of Mistrust"],
    sweptOverflow
  );
  report.checks.push({
    check,
    status: report.failures.some(failure => failure.check === check)
      ? "failed"
      : "passed",
    h1: page.h1,
    runtimeIssues: report.runtimeIssues.length - issueStart,
  });
}

async function auditRoute(route, viewport) {
  const check = `${viewport.name}:/${route.path}`;
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  await setViewport(viewport);
  await navigate(route.path);
  await handleSectionIntro(route, check);
  const rootIntroVisible = await visibleDialog("TRAI ceremonial introduction");
  if (rootIntroVisible)
    recordFailure(check, "Root ceremonial intro blocked a direct route");
  const sweptOverflow = await sweepPage();
  const page = await snapshot();
  validateSnapshot(check, page, route.required, sweptOverflow);
  if (route.photoStudy) {
    const selector = 'img[data-photo=' + JSON.stringify(route.photoStudy.name) + ']';
    const actualStudyHref = await evaluate(`(() => {
      const photos = [...document.querySelectorAll(${JSON.stringify(selector)})];
      const links = photos.flatMap(img => [...(img.closest("figure")?.querySelectorAll("a") || [])])
        .filter(link => link.textContent.trim() === "Design studies");
      return links.length === 1 ? links[0].href : null;
    })()`);
    const expectedStudyHref = new URL(route.photoStudy.path, baseUrl).href;
    if (actualStudyHref !== expectedStudyHref)
      recordFailure(check, "Photo design-study destination is incorrect", { actualStudyHref, expectedStudyHref });
  }
  const routeIssues = report.runtimeIssues.slice(issueStart);
  if (routeIssues.length)
    recordFailure(check, "Runtime or same-origin network errors", routeIssues);
  report.checks.push({
    check,
    status: report.failures.some(failure => failure.check === check)
      ? "failed"
      : "passed",
    h1: page.h1,
    overflow: Math.max(page.overflow, sweptOverflow),
    images: await evaluate("document.images.length"),
    runtimeIssues: routeIssues.length,
  });
}

async function auditStudioResponsiveArtwork(viewport) {
  const check = `${viewport.name}:Studio responsive native artwork`;
  activeCheck = check;
  const issueStart = report.runtimeIssues.length;
  await setViewport(viewport);
  await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const studioUrl = new URL("studio/index.html#ridge", baseUrl).href;
  const navigation = await send("Page.navigate", { url: studioUrl });
  await waitForNavigation(navigation, studioUrl);
  await waitFor("native policy preview", `(() => {
    const image = document.querySelector("#still");
    return image?.dataset.id === "ridge" && image.complete &&
      image.naturalWidth === 960 && image.src.endsWith("/ridge-960.webp");
  })()`);
  const scene = JSON.parse(await evaluate(`JSON.stringify((() => {
    const image = document.querySelector("#still");
    const link = document.querySelector("#download");
    return {
      fit: getComputedStyle(image).objectFit,
      fullSizeLink: new URL(link.href).pathname.endsWith("/studio/ridge-uhd.webp"),
      opensNewTab: link.target === "_blank",
      noOverflow: document.documentElement.scrollWidth === document.documentElement.clientWidth,
    };
  })())`));
  if (scene.fit !== "contain" || !scene.fullSizeLink || !scene.opensNewTab || !scene.noOverflow)
    recordFailure(check, "Policy preview or native master access is incorrect", scene);
  if (!viewport.mobile) {
    await evaluate('document.querySelector("#fit").click()');
    await waitFor("full-frame artwork resolution upgrade", `(() => {
      const image = document.querySelector("#still");
      return image.complete && image.naturalWidth === 1672 && document.querySelector("#view").classList.contains("clean");
    })()`);
    await evaluate('document.querySelector("#fit").click()');
  }
  await evaluate('location.hash = "motion"');
  await waitFor("next scene right-sized preview", `(() => {
    const image = document.querySelector("#still");
    return image?.dataset.id === "motion" && image.complete && image.naturalWidth === 960;
  })()`);
  await evaluate('location.hash = "aether"');
  await waitFor("native Aether optical field preview", `(() => {
    const image = document.querySelector("#still"), link = document.querySelector("#download");
    return image?.dataset.id === "aether" && image.complete && image.naturalWidth === 960 &&
      image.src.endsWith("/aether-960.webp") && getComputedStyle(image).objectFit === "contain" &&
      link.target === "_blank" && link.href.endsWith("/aether-uhd.webp") &&
      document.querySelector("#info .note").textContent.includes("Native 4K Blender artwork") &&
      document.documentElement.scrollWidth === document.documentElement.clientWidth;
  })()`);
  await send("Page.navigate", { url: new URL("studio/studies.html#tamerian", baseUrl).href });
  await waitFor("Aether Studies native artwork and preserved original link", `(() => {
    const chapter = document.querySelector('[data-collection="aether"]');
    const sceneLink = chapter?.querySelector('a[href="index.html#aether"]');
    const archiveLink = chapter?.querySelector('a[href="aether-original.webp"]');
    return chapter?.textContent.includes("Native 4K optical artwork") &&
      sceneLink?.textContent.includes("Open the Aether scene") && archiveLink?.target === "_blank";
  })()`);
  for (const [id, label] of [["aether", "Native 4K ↓"], ["filament", "Native 4K ↓"], ["tamerian", "Native 4K ↓"], ["foundation", "Camera-derived 4K ↓"]]) {
    await evaluate(`document.querySelector('[data-collection="${id}"] button.source-print').click()`);
    await waitFor("Study modal native provenance " + id, `(() => {
      const modal = document.querySelector("dialog"), original = document.querySelector("#original-art");
      return modal?.open && document.querySelector("#uhd").textContent === "${label}" &&
        !original.hidden && original.getAttribute("href") === "${id === "foundation" ? "harvest.webp" : (id === "tamerian" ? "engine" : id) + "-original.webp"}" &&
        modal.scrollWidth === modal.clientWidth;
    })()`);
    await evaluate('document.querySelector("#close").click()');
  }
  await evaluate('document.querySelector("#open").click()');
  await waitFor("Tamerian Cut Edge main study native master and original", `(() => {
    const modal = document.querySelector("dialog"), original = document.querySelector("#original-art");
    return modal?.open && document.querySelector("#uhd").textContent === "Native 4K ↓" &&
      original.getAttribute("href") === "tamerian-original.webp" && !original.hidden &&
      document.querySelector("#full").naturalWidth === 3840;
  })()`);
  await evaluate('document.querySelector("#close").click()');
  await evaluate(`document.querySelector('[data-collection="aether"] a[href="index.html#aether"]').click()`);
  await waitFor("Aether Studies returns to the exact Living Blueprint scene", `(() => {
    return location.hash === "#aether" && document.querySelector("#still")?.dataset.id === "aether" &&
      document.querySelector("#scene-title")?.textContent === "Project Aether";
  })()`);
  for (const [archiveId, world] of [["filament", "Tamerian Materials"], ["foundation", "The Peoples Foundation"]]) {
    await send("Page.navigate", { url: new URL("studio/studies.html#tamerian", baseUrl).href });
    await waitFor("Archive scene link " + archiveId, `(() => {
      const section = document.querySelector('[data-collection="${archiveId}"]');
      return !!section?.querySelector('a[href="index.html#${archiveId}"]');
    })()`);
    await evaluate(`document.querySelector('[data-collection="${archiveId}"] a[href="index.html#${archiveId}"]').click()`);
    await waitFor("Exact Studio scene " + archiveId, `(() => {
      return location.hash === "#${archiveId}" && document.querySelector("#still")?.dataset.id === "${archiveId}" &&
        document.querySelector("#scene-title")?.textContent === "${world}";
    })()`);
    if (archiveId === "filament") {
      await waitFor("Filament native 4K accessible", `(() => {
        const link = document.querySelector("#download"), image = document.querySelector("#still");
        return image?.complete && image.naturalWidth >= 960 && link?.target === "_blank" &&
          link.href.endsWith("/filament-uhd.webp") && document.querySelector("#info .note").textContent.includes("Native 4K Blender artwork");
      })()`);
      if (!viewport.mobile) {
        await evaluate('document.querySelector("#fit").click()');
        await waitFor("Filament inspection upgrades to full-frame source", `(() => {
          const image = document.querySelector("#still");
          return image?.dataset.id === "filament" && image.complete &&
            image.naturalWidth === 1672 && document.querySelector("#view").classList.contains("clean");
        })()`);
        await evaluate('document.querySelector("#fit").click()');
      }
    }
  }
  await evaluate('location.hash = "tamerian"');
  await waitFor("Cut Edge whole field and native master", `(() => {
    const image = document.querySelector("#still"), link = document.querySelector("#download");
    return image?.dataset.id === "tamerian" && image.complete && image.naturalWidth === 960 &&
      image.src.endsWith("/tamerian-960.webp") && getComputedStyle(image).objectFit === "contain" &&
      link?.target === "_blank" && link.href.endsWith("/tamerian-uhd.webp") &&
      document.querySelector("#info .note").textContent.includes("Native 4K Blender artwork") &&
      document.documentElement.scrollWidth === document.documentElement.clientWidth;
  })()`);
  if (!viewport.mobile) {
    await evaluate('document.querySelector("#fit").click()');
    await waitFor("Cut Edge full-frame inspection resolution upgrade", `(() => {
      const image = document.querySelector("#still");
      return image?.dataset.id === "tamerian" && image.complete && image.naturalWidth === 1672 &&
        document.querySelector("#view").classList.contains("clean");
    })()`);
    await evaluate('document.querySelector("#fit").click()');
  }
  await send("Page.navigate", { url: new URL("studio/studies.html#tamerian", baseUrl).href });
  await waitFor("Engine archive exact route and material link", `(() => {
    const chapter=document.querySelector('[data-collection="tamerian"]');
    return !!chapter?.querySelector('a[href="index.html#engine"]') &&
      !!chapter?.querySelector('a[href="engine-original.webp"]') &&
      !!chapter?.querySelector('a[href="engine-materials.html"]');
  })()`);
  await evaluate(`document.querySelector('[data-collection="tamerian"] a[href="index.html#engine"]').click()`);
  await waitFor("Engine whole field and labeled material link", `(() => {
    const image=document.querySelector("#still"), labels=document.querySelector("#engine-materials-study");
    return location.hash==="#engine" && image?.dataset.id==="engine" && image.complete && image.naturalWidth===960 &&
      getComputedStyle(image).objectFit==="contain" && !labels.hidden &&
      labels.href.endsWith("/studio/engine-materials.html") &&
      document.querySelector("#download").href.endsWith("/engine-uhd.webp") && document.querySelector("#download").target==="_blank" &&
      document.documentElement.scrollWidth===document.documentElement.clientWidth;
  })()`);
  await evaluate('document.querySelector("#engine-materials-study").click()');
  await waitFor("Engine material observatory loaded", `(() => {
    const plate=document.querySelector(".plate"), img=plate?.querySelector("img");
    const names=[...document.querySelectorAll(".materials strong")].map(x=>x.textContent);
    if(!img?.complete||img.naturalWidth<1||names.join("|")!=="Hemp-derived carbon|Miassite|Magnetite|Black tourmaline|Quartz|Calcite|Pyrite|BSCCO")return false;
    const p=plate.getBoundingClientRect(), marks=[...plate.querySelectorAll(".mark")].map(x=>x.getBoundingClientRect());
    return marks.length===6 && marks.every(m=>m.left>=p.left&&m.right<=p.right&&m.top>=p.top&&m.bottom<=p.bottom) &&
      !marks.some((a,i)=>marks.some((b,j)=>j>i&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)) &&
      document.documentElement.scrollWidth===document.documentElement.clientWidth;
  })()`);
  await waitFor("Engine actual source pixels and native master", `(async () => {
    // naturalWidth of a srcset image is density-corrected; decode the actual
    // selected source and the linked native master to test physical pixels.
    const image=document.querySelector(".plate img");
    const current=new URL(image.currentSrc).pathname.split("/").pop();
    const sizes={"engine-960.webp":[960,540],"engine.webp":[1672,941],"engine-uhd.webp":[3840,2160]};
    if(!sizes[current])return false;
    const picked=await createImageBitmap(await (await fetch(image.currentSrc)).blob());
    const matches=picked.width===sizes[current][0]&&picked.height===sizes[current][1];picked.close();
    const masterLink=document.querySelector('a[href="engine-uhd.webp"]');
    if(!matches||!masterLink)return false;
    const master=await createImageBitmap(await (await fetch(masterLink.href)).blob());
    const full=master.width===3840&&master.height===2160;master.close();
    return full;
  })()`);
  for (const number of [1,2,3,4,5,6]) {
    await evaluate(`document.querySelector('.mark[data-label="${number}"]').click()`);
    await waitFor("Engine material marker " + number, `document.querySelector('.entry[data-label="${number}"]').getAttribute("aria-pressed")==="true" && document.querySelector("#visual-coach").textContent.startsWith("0${number} ·")`);
  }
  await evaluate('document.querySelector("#toggle").click()');
  await waitFor("Engine labels toggle off", 'document.querySelector(".plate").classList.contains("labels-off")');
  await evaluate('document.querySelector("#toggle").click()');
  await waitFor("Engine labels toggle on", '!document.querySelector(".plate").classList.contains("labels-off")');
  await waitFor("Hopf fibers drawn and pulse off by default", 'document.querySelectorAll("#fibres path").length===1024 && document.querySelector("#pulse-toggle").getAttribute("aria-pressed")==="false" && document.querySelector("#pulse").getAttribute("visibility")==="hidden"');
  await evaluate('document.querySelector("#mode-toggle").click()');
  await waitFor("Isolated linked pair", 'document.querySelectorAll("#fibres path").length===256');
  await evaluate('document.querySelector("#mode-toggle").click()');
  await waitFor("Linked fiber family restored", 'document.querySelectorAll("#fibres path").length===1024');
  await evaluate('document.querySelector("#pulse-toggle").click()');
  await waitFor("Conceptual pulse opt-in", 'document.querySelector("#pulse-toggle").getAttribute("aria-pressed")==="true" && document.querySelector("#pulse").getAttribute("visibility")==="visible"');
  await evaluate('document.querySelector("#pulse-toggle").click()');
  await waitFor("Conceptual pulse pause", 'document.querySelector("#pulse-toggle").getAttribute("aria-pressed")==="false" && document.querySelector("#pulse").getAttribute("visibility")==="hidden"');
  await waitFor("Public design rationale and research boundaries", `(() => {
    const section=document.querySelector(".design-rationale");
    return [...section.querySelectorAll("h3")].map(x=>x.textContent).join("|")==="Fibonacci quantum dots|Flower of Life quantum wells|Casimir caverns · cavity research" &&
      section.querySelectorAll("svg").length===3 &&
      section.querySelector(".research-boundary")?.textContent.includes("ZPE research / quantum ground-state energy") &&
      section.querySelector(".research-boundary")?.textContent.includes("Neither demonstrates net useful energy extraction");
  })()`);
  await send("Page.navigate", { url: new URL("research/#engine", baseUrl).href });
  await waitFor("Research Lab links to labeled Engine materials", `!!document.querySelector('#engine a[href$="studio/engine-materials.html"]')`);
  const routeIssues = report.runtimeIssues.slice(issueStart);
  if (routeIssues.length) recordFailure(check, "Studio runtime or network errors", routeIssues);
  report.checks.push({
    check,
    status: report.failures.some(failure => failure.check === check) ? "failed" : "passed",
    ...scene,
    fullFrameUpgrade: !viewport.mobile,
    runtimeIssues: routeIssues.length,
  });
}

async function main() {
  let target;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const targets = await fetch(`${cdpEndpoint}/json`).then(response => {
      if (!response.ok)
        throw new Error(`CDP target request failed: ${response.status}`);
      return response.json();
    });
    target = targets.find(
      candidate =>
        candidate.type === "page" &&
        candidate.webSocketDebuggerUrl &&
        allowedBaseUrl(candidate.url)
    );
    if (target) break;
    await sleep(250);
  }
  if (!target?.webSocketDebuggerUrl)
    throw new Error("Allowlisted browser page target not found");

  baseUrl = new URL(allowedBaseUrl(target.url));
  report.baseUrl = baseUrl.href;

  if (!target.id) throw new Error("Bootstrap target had no ID");
  const browserVersion = await fetch(`${cdpEndpoint}/json/version`, {
    redirect: "error", signal: AbortSignal.timeout(5000),
  }).then(response => {
    if (!response.ok) throw new Error(`CDP browser version request failed: ${response.status}`);
    return response.json();
  });
  const browserWs = browserVersion.webSocketDebuggerUrl;
  if (!/^ws:\/\/127\.0\.0\.1:9222\/devtools\/browser\/[A-Za-z0-9-]+$/.test(browserWs || ""))
    throw new Error("Browser debugging endpoint outside the local audit allowlist");
  await connectSocket(browserWs);
  targetPool = createAuditTargetPool({
    command: send,
    useSession: id => { pageSession = id; },
    forbiddenTargetId: target.id,
  });

  activeCheck = "root audit tab setup";
  await targetPool.rotate();
  await auditRootDesktop();
  await auditRootMobileAndHk();
  for (const viewport of viewports) {
    for (const [i, route] of canonicalRoutes.entries()) {
      if (i % 6 === 0) {
        activeCheck = `${viewport.name}:route group ${i / 6 + 1} setup`;
        await targetPool.rotate();
      }
      await auditRoute(route, viewport);
    }
  }

  for (const viewport of viewports) {
    activeCheck = `${viewport.name}:Studio tab setup`;
    await targetPool.rotate();
    await auditStudioResponsiveArtwork(viewport);
  }

  activeCheck = "atlas capture tab setup";
  if (baseUrl.origin === "http://127.0.0.1:4173") await targetPool.rotate();
  await captureCinematicAtlasMaster();
  await targetPool.close();

  const apiLeaks = [...requestUrls.values()].filter(url =>
    /\/api\/trpc\//.test(url)
  );
  if (apiLeaks.length)
    recordFailure(
      "static runtime",
      "Static build attempted tRPC requests",
      apiLeaks
    );
  const expectedChecks = baseUrl.origin === "http://127.0.0.1:4173" ? 45 : 44;
  if (report.checks.length !== expectedChecks)
    recordFailure("route coverage", "Original audit coverage changed", { expectedChecks, actual: report.checks.length });

  report.finishedAt = new Date().toISOString();
  report.summary = {
    checks: report.checks.length,
    passed: report.checks.filter(check => check.status === "passed").length,
    failed: report.failures.length,
    runtimeIssues: report.runtimeIssues.length,
  };
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(JSON.stringify(report.summary));

  if (report.failures.length) {
    console.error(JSON.stringify(report.failures, null, 2));
    process.exitCode = 1;
  }
  socket.close();
}

try {
  await main();
} catch (error) {
  report.finishedAt = new Date().toISOString();
  recordFailure(
    activeCheck,
    "Audit harness failed",
    String(error?.stack || error)
  );
  try { await targetPool?.close(); }
  catch (cleanupError) {
    recordFailure("owned audit tab cleanup", "Could not close owned audit tab", String(cleanupError));
  }
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.error(error);
  process.exitCode = 1;
  socket?.close();
}

