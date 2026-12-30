import { createMainDocumentReadiness } from "./main-document-readiness.mjs";
import { writeFileSync } from "node:fs";

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const cdpEndpoint = "http://127.0.0.1:9222";
const reportPath = "/tmp/trai-experience-audit.json";
const allowedBaseUrls = new Set([
  "http://127.0.0.1:4173/trai-portfolio/",
  "https://heruahmose.github.io/trai-portfolio/",
]);

const report = { startedAt: new Date().toISOString(), checks: [], failures: [] };
let socket;
let sequence = 0;
const pending = new Map();
const readiness = createMainDocumentReadiness();

function fail(check, message, detail) {
  report.failures.push({ check, message, ...(detail === undefined ? {} : { detail }) });
}

function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result?.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text || "Evaluation failed");
  }
  return result?.result?.value;
}


// Public control viewport contract (actual Chromium; no external navigation).
const viewportButtonAudit = [];
async function auditPublicControls(scope, selector) {
  for (const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1440,1000]]) {
    await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
    const items = await evaluate(`(async () => {
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const root=document.querySelector(${JSON.stringify(selector)});
      if (!root) return [{missingRoot:true}];
      const controls=[...root.querySelectorAll('button:not([disabled]),a[href],summary,input:not([disabled]),[role="button"]')].filter(a=>a.getClientRects().length&&getComputedStyle(a).visibility!=='hidden'&&!a.closest('[hidden],[inert],[aria-hidden="true"]'));
      const initialBounds=controls.map(a=>a.getBoundingClientRect());
      const observed=[];
      for (const [index,a] of controls.entries()) {
        const before=initialBounds[index];
        const label=(a.getAttribute('aria-label')||a.innerText||a.textContent||a.getAttribute('title')||a.tagName).trim().slice(0,100);
        a.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
        a.focus({preventScroll:true});
        await new Promise(resolve=>requestAnimationFrame(resolve));
        const r=a.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, hit=document.elementFromPoint(x,y);
        observed.push({label,tag:a.tagName,initial:{x:before.left,y:before.top,w:before.width,h:before.height},rect:{x:r.left,y:r.top,w:r.width,h:r.height},focus:document.activeElement===a,within:x>=0&&x<innerWidth&&y>=0&&y<innerHeight,fullyWithin:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1,hit:hit===a||a.contains(hit),hitTag:hit?.tagName,hitClass:typeof hit?.className==='string'?hit.className:null,documentOverflow:document.documentElement.scrollWidth>innerWidth+2});
      }
      return observed;
    })()`);
    viewportButtonAudit.push({scope,width,height,items});
  }
  await send("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
}
function verifyPublicControls() {
  const failures=[];
  for(const sample of viewportButtonAudit) {
    for(const item of sample.items) {
      const critical=sample.scope==="intro"||/^Enter |^Close world portal$/.test(item.label||"");
      if(item.missingRoot||!item.focus||!item.within||!item.hit||item.rect.w<=0||item.rect.h<=0||item.documentOverflow||(critical&&!item.fullyWithin))
        failures.push({scope:sample.scope,width:sample.width,height:sample.height,...item});
    }
    if(sample.scope==="intro") {
      const toolbar=sample.items.filter(item=>/^(ENABLE SOUND|SOUND ON|SKIP INTRO|Open TRAI worlds)$/i.test(item.label||""));
      for(let i=0;i<toolbar.length;i++)for(let j=i+1;j<toolbar.length;j++){
        const a=toolbar[i].initial,b=toolbar[j].initial;
        const overlapWidth=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
        const overlapHeight=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
        if(overlapWidth>1&&overlapHeight>1) failures.push({scope:sample.scope,width:sample.width,height:sample.height,overlap:[toolbar[i].label,toolbar[j].label],overlapWidth,overlapHeight});
      }
    }
  }
  console.log("PUBLIC_CONTROL_VIEWPORT_AUDIT",JSON.stringify({samples:viewportButtonAudit,failures}));
  if(failures.length) throw new Error("PUBLIC_CONTROL_VIEWPORT_OBSTRUCTION "+JSON.stringify(failures));
  console.log("PUBLIC_CONTROL_VIEWPORT_AUDIT=PASS");
}
async function waitFor(label, expression, timeout = 12000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await evaluate(expression)) return;
    await sleep(125);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

async function trustedClick(selector) {
  const raw = await evaluate(`JSON.stringify((() => {
    const node = document.querySelector(${JSON.stringify(selector)});
    if (!node || !node.getClientRects().length) return null;
    const rect = node.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  })())`);
  const point = raw && JSON.parse(raw);
  if (!point) throw new Error(`Visible click target missing: ${selector}`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: point.x, y: point.y });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: point.x, y: point.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: point.x, y: point.y, button: "left", clickCount: 1 });
}

async function trustedClickButton(label) {
  const selector = `button[data-audit-target=${JSON.stringify(label)}]`;
  const installed = await evaluate(`(() => {
    const button = [...document.querySelectorAll('button')].find(node => node.textContent?.trim() === ${JSON.stringify(label)} && node.getClientRects().length > 0);
    if (!button) return false;
    button.dataset.auditTarget = ${JSON.stringify(label)};
    return true;
  })()`);
  if (!installed) throw new Error(`Visible button missing: ${label}`);
  await trustedClick(selector);
}

async function trustedKey(key, code, windowsVirtualKeyCode, modifiers = 0) {
  const params = { key, code, windowsVirtualKeyCode, modifiers };
  await send("Input.dispatchKeyEvent", { type: "keyDown", ...params });
  await send("Input.dispatchKeyEvent", { type: "keyUp", ...params });
}

async function navigate(url) {
  const result = await send("Page.navigate", { url });
  if (result?.errorText) throw new Error(result.errorText);
  if (!result?.frameId) throw new Error("Navigation did not identify the main frame");
  if (result.loaderId) {
    await readiness.waitFor({
      send,
      frameId: result.frameId,
      href: url,
      acceptLoader: loader => loader === result.loaderId,
      allowStateProof: true,
    });
  } else {
    // Same-document navigation has no new loader. Verify the exact destination
    // in the main frame; do not mistake the previous document for the new route.
    await readiness.waitFor({
      send,
      frameId: result.frameId,
      href: url,
      acceptLoader: () => true,
      requireLoaded: false,
    });
  }
  await waitFor("React root", `document.readyState === 'complete' && (document.getElementById('root')?.childElementCount || 0) > 0`);
  await sleep(250);
}

async function main() {
  let target;
  for (let i = 0; i < 40; i++) {
    const targets = await fetch(`${cdpEndpoint}/json`).then(r => r.json());
    target = targets.find(candidate => candidate.type === "page" && candidate.webSocketDebuggerUrl && allowedBaseUrls.has(new URL(candidate.url).href));
    if (target) break;
    await sleep(250);
  }
  if (!target?.webSocketDebuggerUrl) throw new Error("Allowlisted TRAI browser target not found");
  const baseUrl = new URL(target.url).href;
  report.baseUrl = baseUrl;

  socket = new WebSocket(target.webSocketDebuggerUrl);
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    readiness.observe(message);
    if (!message.id) return;
    const waiter = pending.get(message.id);
    if (!waiter) return;
    pending.delete(message.id);
    message.error ? waiter.reject(new Error(JSON.stringify(message.error))) : waiter.resolve(message.result);
  });
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  await send("Page.enable");
  await send("Page.setLifecycleEventsEnabled", { enabled: true });
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

  // Establish a deterministic fresh-visitor sound state.
  await navigate(baseUrl);
  await evaluate("localStorage.removeItem('soundPreferences')");
  const { frameTree: { frame: previous } } = await send("Page.getFrameTree");
  await send("Page.reload");
  await readiness.waitFor({
    send,
    frameId: previous.id,
    href: baseUrl,
    acceptLoader: loader => loader !== previous.loaderId,
    allowStateProof: true,
  });
  await waitFor("fresh ceremonial intro", `Boolean(document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]'))`);
  await waitFor("sound preferences hydration", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'off'`);
  // Keyboard regression: this real intro once allowed focus to reach its
  // obscured underlying home link on Tab from the in-intro world launcher.
  const introSelector = '[role="dialog"][aria-label="TRAI ceremonial introduction"]';
  await waitFor("intro world launcher", `Boolean(document.querySelector(${JSON.stringify(introSelector)} + ' [aria-label="Open TRAI worlds"]'))`);
  await waitFor("intro initial focus contained", `document.querySelector(${JSON.stringify(introSelector)})?.contains(document.activeElement)`);
  await auditPublicControls("intro", introSelector);
  await evaluate(`document.querySelector('button[data-intro-sound-toggle]')?.focus(); true`);
  const focusSteps = [];
  for (const reverse of [false, true]) {
    for (let n = 0; n < 8; n++) {
      await trustedKey("Tab", "Tab", 9, reverse ? 8 : 0);
      const result = JSON.parse(await evaluate(`JSON.stringify({
        inside: document.querySelector(${JSON.stringify(introSelector)})?.contains(document.activeElement),
        label: document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.trim().slice(0, 80)
      })`));
      if (!result.inside) fail("intro focus containment", "Tab reached content outside the modal", { reverse, step: n, ...result });
      focusSteps.push({ reverse, ...result });
    }
  }
  const forwardLabels = new Set(focusSteps.filter(step => !step.reverse).map(step => step.label));
  const reverseLabels = new Set(focusSteps.filter(step => step.reverse).map(step => step.label));
  if (forwardLabels.size < 4 || reverseLabels.size < 4) {
    fail("intro focus order", "Keyboard did not reach the four intro controls in both directions", focusSteps);
  }
  const inertMain = await evaluate(`Boolean(document.querySelector("main[data-sovereign-route-motion]")?.closest("[inert]"))`);
  if (!inertMain) fail("intro background isolation", "Main content remains interactive behind the modal");
  report.checks.push({
    check: "intro focus containment and background isolation",
    status: focusSteps.every(step => step.inside) && forwardLabels.size >= 4 && reverseLabels.size >= 4 && inertMain ? "passed" : "failed",
    focusSteps, inertMain
  });

  await trustedClick(introSelector + ' [aria-label="Open TRAI worlds"]');
  await waitFor("nested native world portal focus", `Boolean(document.querySelector("dialog[open]")?.contains(document.activeElement))`);
  // R01 companion links: exercise actual hosted Chromium DOM and native keyboard activation.
  // Deliberately prevent the final navigation in this audit only, after checking
  // whether application handlers intercepted it. No production endpoint is invoked.
  const companionExpected = [{"id": "nu-ta-meri", "label": "Nu Ta Meri · Meridian arrival", "url": "https://heruahmose.github.io/trai-portfolio/nu-ta-meri/#meridian-arrival"}, {"id": "trai-coin", "label": "TRAI Coin · Decision ledger", "url": "https://heruahmose.github.io/trai-portfolio/trai-coin/#decision-ledger"}, {"id": "aether-public-lab", "label": "Aether Genesis · Public resonance lab", "url": "https://heruahmose.github.io/trai-portfolio/research/#aether-resonance-lab"}, {"id": "living-blueprint", "label": "The Living Blueprint · Venture directory", "url": "https://heruahmose.github.io/trai-portfolio/studio/index.html#ventures"}];
  const companionResults = [];
  await send("Emulation.setEmulatedMedia", { features: [{name: "prefers-reduced-motion", value: "reduce"}] });
  for (const width of [320, 390, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {width,height:width===320?568:width===390?844:1000,deviceScaleFactor:1,mobile:false});
    await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))`);
    const links = await evaluate(`Array.from(document.querySelectorAll('dialog[open] .trai-v5-companions a')).map(a => ({id:a.dataset.traiEstateId,label:a.textContent,url:a.getAttribute('href')}))`);
    if (JSON.stringify(links) !== JSON.stringify(companionExpected))
      throw new Error("Estate companion identity mismatch at " + width + ": " + JSON.stringify(links));
    for (const item of companionExpected) {
      const rect = await evaluate(`(async () => {
        const a = document.querySelector('dialog[open] .trai-v5-companions a[data-trai-estate-id="' + ${JSON.stringify(item.id)} + '"]');
        a.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}); a.focus({preventScroll:true});
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const r = a.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
        window.__companionActivation = null;
        a.addEventListener('click',event=>{
          window.__companionActivation={trusted:event.isTrusted,defaultPrevented:event.defaultPrevented,href:a.getAttribute('href')};
          event.preventDefault();
        },{once:true});
        return {focus:document.activeElement===a,hit:hit===a||a.contains(hit),width:r.width,height:r.height,left:r.left,right:r.right,top:r.top,bottom:r.bottom,viewport:innerWidth,viewportHeight:innerHeight,hitTag:hit?.tagName,hitClass:typeof hit?.className==='string'?hit.className:null,scrollTop:a.closest('.trai-v5-shell')?.scrollTop,overflow:document.documentElement.scrollWidth>innerWidth+2};
      })()`);
      if (!rect.focus || !rect.hit || rect.height < 43 || rect.width <= 0 || rect.left < -1 || rect.right > rect.viewport+2 || rect.top < -1 || rect.bottom > rect.viewportHeight+1 || rect.overflow)
        throw new Error("Estate companion focus/reflow failure " + width + " " + item.id + ": " + JSON.stringify(rect));
      await trustedKey("Enter", "Enter", 13);
      const activation = await evaluate(`window.__companionActivation`);
      if (!activation?.trusted || activation.defaultPrevented || activation.href !== item.url)
        throw new Error("Estate companion native activation was intercepted: " + JSON.stringify(activation));
      companionResults.push({width,id:item.id,rect,activation});
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  await send("Emulation.setEmulatedMedia", {media:"screen",features:[{name:"prefers-reduced-motion",value:"no-preference"}]});
  console.log("TRAI_COMPANION_NATIVE_LINKS=PASS (12 trusted keyboard activations; 320/390/1440; reduced motion)", JSON.stringify(companionResults));
  await auditPublicControls("portal-current", "dialog[open]");
  await evaluate(`document.querySelector('dialog[open] [data-world-id="tamerian"]')?.scrollIntoView({block:"center",inline:"center",behavior:"instant"}); true`);
  await trustedClick('dialog[open] [data-world-id="tamerian"]');
  await auditPublicControls("portal-selected", "dialog[open]");
  verifyPublicControls();

  await trustedKey("Escape", "Escape", 27);
  await waitFor("native world portal closes without completing intro", `!document.querySelector("dialog[open]") && Boolean(document.querySelector(${JSON.stringify(introSelector)}))`);
  await waitFor("world launcher focus restored to intro", `document.activeElement?.getAttribute("aria-label") === "Open TRAI worlds" && document.querySelector(${JSON.stringify(introSelector)})?.contains(document.activeElement)`);
  report.checks.push({ check: "nested native portal Escape and intro focus restoration", status: "passed" });

  await trustedKey("Escape", "Escape", 27);
  await waitFor("intro Escape completes and returns focus to main", `!document.querySelector(${JSON.stringify(introSelector)}) && document.activeElement === document.querySelector("main[data-sovereign-route-motion]") && !document.activeElement?.closest("[inert]")`);
  report.checks.push({ check: "keyboard intro dismissal releases background and focuses main", status: "passed" });

  // Restart the original audio exercise with a clean, newly mounted intro.
  const { frameTree: { frame: afterFocusChecks } } = await send("Page.getFrameTree");
  await send("Page.reload");
  await readiness.waitFor({
    send,
    frameId: afterFocusChecks.id,
    href: baseUrl,
    acceptLoader: loader => loader !== afterFocusChecks.loaderId,
    allowStateProof: true,
  });
  await waitFor("fresh ceremonial intro after keyboard regression", `Boolean(document.querySelector(${JSON.stringify(introSelector)}))`);
  await waitFor("audio remains off after keyboard exercise", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'off'`);
  await evaluate(`window.__traiSfxEvents = []; window.addEventListener('trai:sfx', event => window.__traiSfxEvents.push(event.detail));`);

  const initial = JSON.parse(await evaluate(`JSON.stringify({
    introSound: document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound,
    globalEnabled: document.querySelector('[data-sovereign-audio-control]')?.dataset.audioEnabled,
    introToggle: document.querySelector('[data-intro-sound-toggle]')?.textContent?.trim(),
    routeMotion: Boolean(document.querySelector('[data-sovereign-route-motion="true"]')),
    protocolTransition: typeof window.TRAIOrganismV5?.transitionInternal
  })`));
  if (initial.introSound !== "off" || initial.globalEnabled !== "false" || initial.introToggle !== "Enable sound") {
    fail("audio opt-in", "Fresh visitor did not start truthfully silent", initial);
  }
  if (!initial.routeMotion || initial.protocolTransition !== "function") {
    fail("motion runtime", "Route/protocol transition layer is not active", initial);
  }

  await trustedClick('[data-intro-sound-toggle="true"]');
  await waitFor("sound opt-in", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'on'`);
  await waitFor("ambient engine enabled", `document.querySelector('[data-sovereign-audio-control]')?.dataset.audioEnabled === 'true'`);
  await waitFor("ambient engine initialized", `document.querySelector('[data-sovereign-audio-control]')?.dataset.audioInitialized === 'true'`);
  await waitFor("AudioContext running", `document.querySelector('[data-sovereign-audio-control]')?.dataset.audioContextState === 'running'`, 8000);

  await trustedClickButton("Continue");
  await waitFor("audible navigation SFX scheduling", `(window.__traiSfxEvents || []).some(event => event.type === 'navigate')`);
  const enabledState = JSON.parse(await evaluate(`JSON.stringify({
    enabled: document.querySelector('[data-sovereign-audio-control]')?.dataset.audioEnabled,
    initialized: document.querySelector('[data-sovereign-audio-control]')?.dataset.audioInitialized,
    context: document.querySelector('[data-sovereign-audio-control]')?.dataset.audioContextState,
    events: window.__traiSfxEvents || []
  })`));
  report.checks.push({ check: "audio opt-in + SFX", status: "passed", ...enabledState });

  await trustedClick('[data-intro-sound-toggle="true"]');
  await waitFor("sound mute", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'off'`);
  await evaluate(`window.__traiSfxEvents = []`);
  await trustedClickButton("Continue");
  await sleep(400);
  const mutedEvents = JSON.parse(await evaluate(`JSON.stringify(window.__traiSfxEvents || [])`));
  if (mutedEvents.length) fail("audio mute", "SFX escaped the muted master state", mutedEvents);
  report.checks.push({ check: "audio mute authority", status: mutedEvents.length ? "failed" : "passed", events: mutedEvents });

  await trustedClick('[data-intro-sound-toggle="true"]');
  await waitFor("sound re-enable", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'on'`);
  await evaluate(`window.__traiSfxEvents = []`);
  await trustedClickButton("Enter TRAI");
  await waitFor("intro handoff and main focus", `!document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]') && document.activeElement === document.querySelector("main[data-sovereign-route-motion]") && !document.activeElement?.closest("[inert]")`);
  await waitFor("final transition SFX", `(window.__traiSfxEvents || []).some(event => event.type === 'navigate' || event.type === 'chime')`);

  const finePointer = await evaluate(`matchMedia('(pointer: fine)').matches`);
  if (finePointer) {
    await waitFor("sovereign pointer halo", `Boolean(document.querySelector('[data-sovereign-cursor="true"]'))`);
  }
  const motionState = JSON.parse(await evaluate(`JSON.stringify({
    finePointer: matchMedia('(pointer: fine)').matches,
    cursor: Boolean(document.querySelector('[data-sovereign-cursor="true"]')),
    reduced: document.querySelector('[data-sovereign-route-motion]')?.dataset.motionReduced,
    route: document.querySelector('[data-sovereign-route-motion]')?.getAttribute('data-sovereign-route-motion'),
    soundLabel: document.querySelector('[data-navigation-sound-toggle]')?.getAttribute('aria-label')
  })`));
  if (motionState.reduced !== "false") fail("motion runtime", "Normal-motion route incorrectly marked reduced", motionState);
  if (motionState.finePointer && !motionState.cursor) fail("pointer runtime", "Fine-pointer halo did not mount", motionState);
  if (motionState.soundLabel !== "Mute sound") fail("audio control", "Navigation sound control is not synchronized", motionState);
  report.checks.push({ check: "active prestige motion", status: report.failures.some(f => ["motion runtime", "pointer runtime", "audio control"].includes(f.check)) ? "failed" : "passed", ...motionState });

  // Reduced-motion contract: route animation declares the reduced state and the
  // decorative pointer halo is absent.
  await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await navigate(new URL("melanina/", baseUrl).href);
  await waitFor("reduced-motion route", `document.querySelector('[data-sovereign-route-motion]')?.dataset.motionReduced === 'true'`);
  await waitFor("MeLaNiNa collection navigation", `Boolean(document.querySelector('nav[aria-label="Explore the collection"] a[href="#root-and-seam"]'))`);
  const rootControl = 'nav[aria-label="Explore the collection"] a[href="#root-and-seam"]';
  await evaluate(`document.querySelector(${JSON.stringify(rootControl)}).scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await trustedClick(rootControl);
  await waitFor("Root & Seam fragment", `location.hash === '#root-and-seam'`);
  await waitFor("three decoded original MeLaNiNa archive studies", `(() => {
    const artworks = Array.from(document.querySelectorAll('.melanina-edition__plates img'));
    return artworks.length === 3 && ['jacket', 'dress', 'low'].every((key, index) => {
      const image = artworks[index];
      return image.complete && image.naturalWidth > 0 && image.currentSrc.includes('/edition-' + key + '-');
    });
  })()`);
  await evaluate(`document.querySelector('.melanina-edition__plates button').click()`);
  await waitFor("decoded reduced-motion artwork inspection and exact mobility handoff", `(() => {
    const dialog = document.querySelector('#melanina-inspection[open]');
    const image = dialog?.querySelector('img');
    const handoff = dialog?.querySelector('.melanina-inspection__handoff')?.href || '';
    return image?.complete && image.naturalWidth > 0 && getComputedStyle(image).animationName === 'none' &&
      handoff.endsWith('/mela-nation/#road');
  })()`);
  await evaluate(`document.querySelector('#melanina-inspection button').click()`);
  await waitFor("close original look inspection", `!document.querySelector('#melanina-inspection[open]')`);
  await evaluate(`document.querySelector('#root-and-seam img').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await waitFor("decoded, unique Root & Seam concept with its linked detailed study", `(() => {
    const image = document.querySelector('#root-and-seam img');
    return image?.complete && image.naturalWidth > 0 &&
      /root-and-seam-(768|1440|3840)[.]webp$/.test(image.currentSrc) &&
      document.querySelectorAll('img[src*="root-and-seam-"]').length === 1 &&
      document.getElementById('root-and-seam')?.getAttribute('aria-labelledby') === 'root-and-seam-title';
  })()`);
  await evaluate(`document.querySelector('#root-and-seam img[src*="archive-root-back-"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await waitFor("decoded original Root & Seam archive comparison", `(() => {
    const image = document.querySelector('#root-and-seam img[src*="archive-root-back-"]');
    const original = document.querySelector('#root-and-seam a[href$="archive-root-back-2048.webp"]');
    return image?.complete && image.naturalWidth > 0 && original?.contains(image) &&
      document.querySelector('#root-and-seam figcaption')?.textContent.includes('native render provenance unverified');
  })()`);
  const archiveSummary = '[data-melanina-collection-archive="true"] > summary';
  // Use the native summary's default click action, not a forced open attribute.
  // This avoids a fixed portal control intercepting coordinate-based clicks.
  await evaluate(`(() => {
    const summary = document.querySelector(${JSON.stringify(archiveSummary)});
    summary.scrollIntoView({ block: 'center', behavior: 'instant' });
    summary.click();
  })()`);
  await waitFor("open original collection disclosure", `Boolean(document.querySelector('details[data-melanina-collection-archive="true"][open]'))`);
  await evaluate(`document.querySelector('[data-melanina-collection-archive="true"] img').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await waitFor("decoded original collection poster", `(() => {
    const image = document.querySelector('details[data-melanina-collection-archive="true"][open] img');
    return image?.complete && image.naturalWidth > 0 && image.getClientRects().length > 0 &&
      image.currentSrc.endsWith("/media/video/melanina-poster.jpg");
  })()`);
  const reduced = JSON.parse(await evaluate(`JSON.stringify({
    media: matchMedia('(prefers-reduced-motion: reduce)').matches,
    marker: document.querySelector('[data-sovereign-route-motion]')?.dataset.motionReduced,
    cursor: Boolean(document.querySelector('[data-sovereign-cursor="true"]')),
    overflow: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    collectionImage: Boolean(document.querySelector('details[data-melanina-collection-archive="true"][open] img')?.naturalWidth),
    conceptDecoded: Boolean(document.querySelector('#root-and-seam img')?.naturalWidth),
    fullHeroLink: /root-and-seam-3840[.]webp$/.test(document.querySelector('#root-and-seam a')?.href || ''),
    collectionAnchors: ['#pyramid-no-scheme', '#root-and-seam', '#atelier-studies'].every(hash =>
      document.querySelector('nav[aria-label="Explore the collection"] a[href="' + hash + '"]') &&
      document.getElementById(hash.slice(1))
    ),
    millLink: (document.querySelector('nav[aria-label="Explore the collection"] a[href$="#fashion"]')?.href || '').endsWith('/studio/index.html#fashion')
  })`));
  if (!reduced.media || reduced.marker !== "true" || reduced.cursor || reduced.overflow > 2 || !reduced.collectionImage || !reduced.conceptDecoded || !reduced.fullHeroLink || !reduced.collectionAnchors || !reduced.millLink) {
    fail("reduced motion", "Reduced-motion experience contract failed", reduced);
  }
  report.checks.push({ check: "reduced-motion experience", status: report.failures.some(f => f.check === "reduced motion") ? "failed" : "passed", ...reduced });

  // Use a static browser function and value-only CDP arguments. No values
  // obtained from the browser or loop variables are spliced into executable JS.
  const declaration = `async function(op, arg, arg2) {
    const q = selector => document.querySelector(selector);
    const qa = selector => [...document.querySelectorAll(selector)];
    const center = node => { if(node) node.scrollIntoView({block:"center",behavior:"instant"}); };
    const frame = () => new Promise(requestAnimationFrame);
    const hit = node => {
      const r=node?.getBoundingClientRect();
      return Boolean(r && r.top>=0 && r.bottom<=innerHeight && node.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)));
    };
    const rect = node => node?.getBoundingClientRect();
    switch(op){
      case "proofRoot": return new URLSearchParams(location.search).get("proof-audit")===String(arg) && qa("[data-evidence-choice]").length===6 && q("[data-evidence-result]")?.dataset.evidenceResult==="pending";
      case "focusCenter": { const b=q(arg); if(!b)return false;b.focus({preventScroll:true});center(b);return true; }
      case "hit": return hit(q(arg));
      case "point": {const r=rect(q(arg));return {x:r.left+r.width/2,y:r.top+r.height/2};}
      case "evidenceReady": return qa("[data-evidence-choice]")[arg]?.getAttribute("aria-pressed")==="true" && q("[data-evidence-result]")?.dataset.evidenceResult==="pending";
      case "evidenceState": return {selected:qa("[data-evidence-choice]")[arg]?.getAttribute("aria-pressed")==="true",one:qa("[data-evidence-choice][aria-pressed=true]").length===1,label:q(".coin-evidence-detail h3").textContent,fields:qa(".coin-evidence-detail dt").length,pending:q("[data-evidence-result]").dataset.evidenceResult==="pending",fit:qa("[data-evidence-choice],[data-review-choice]").every(b=>{const r=rect(b);return r.left>=0&&r.right<=innerWidth+1&&b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1;}),overflow:document.documentElement.scrollWidth>innerWidth+1};
      case "reviewReady": return q("[data-evidence-result]")?.dataset.evidenceResult===arg;
      case "reviewState": return {state:q("[data-evidence-result]").dataset.evidenceResult,diagram:q(".coin-evidence-map").dataset.reviewState,text:q("[data-evidence-result]").textContent};
      case "selectionFocus": return document.activeElement===qa("[data-evidence-choice]")[arg];
      case "creditHit": { const a=q(arg);center(a);await frame();const r=rect(a);return Boolean(r&&r.height>=44&&hit(a)); }
      case "finalState": { const link=q('.coin-hero-plate a[href$="network-3840.webp"]');const bitmap=await createImageBitmap(await (await fetch(link.href)).blob());return {pixels:[bitmap.width,bitmap.height],links:qa(".coin-organs a").map(a=>new URL(a.href).pathname.split("/").filter(Boolean).pop()),phases:qa(".coin-horizons li").length,noForm:!q(".coin-workbench form"),credit:q(".coin-hero-plate a").href.includes("#network"),notIssued:q(".return-ledger-title").textContent.includes("Not issued"),reduced:getComputedStyle(q(".coin-hero-atlas")).animationName==="none"}; }
      case "returnState": return location.pathname.replace(/[/]$/,"").endsWith("/trai-coin")&&location.hash==="#decision-ledger"&&new URLSearchParams(location.search).get("venture-audit")===String(arg)&&qa(".coin-organs a").length===7;
      case "ventureHref": return q(arg)?.getAttribute("href")?.replace(/[/]$/,"").endsWith("/"+arg2);
      case "centerHit": {const a=q(arg);if(!a)return false;center(a);await frame();await frame();return hit(a);}
      case "hitDiagnostic": {const a=q(arg),r=rect(a);return {href:location.href,rect:r?.toJSON(),hit:r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.outerHTML?.slice(0,300),viewport:[innerWidth,innerHeight],scrollY};}
      case "focused": {const a=q(arg);if(!a)return false;a.focus({preventScroll:true});await frame();return document.activeElement===a;}
      case "ventureState": return location.pathname.replace(/[/]$/,"").endsWith("/"+arg)&&document.body.innerText.toLowerCase().includes(arg2.toLowerCase());
      case "navigateDiagnostic": return {href:location.href,heading:q("main h1")?.innerText,focus:document.activeElement?.outerHTML?.slice(0,250),viewport:[innerWidth,innerHeight]};
      case "back": history.back(); return true;
      default: throw Error("Unknown audit operation");
    }
  }`;
  async function probe(op, ...args){
    const global=await send("Runtime.evaluate",{expression:"globalThis",returnByValue:false});
    const objectId=global?.result?.objectId;
    if(!objectId)throw Error("Browser global unavailable: "+op);
    try{
      const out=await send("Runtime.callFunctionOn",{objectId,functionDeclaration:declaration,arguments:[op,...args].map(value=>({value})),awaitPromise:true,returnByValue:true});
      if(out?.exceptionDetails)throw Error(out.exceptionDetails.exception?.description||out.exceptionDetails.text||"Audit probe failed");
      return out?.result?.value;
    }finally{
      await send("Runtime.releaseObject",{objectId}).catch(()=>{});
    }
  }
  async function waitProbe(label, op, ...args){
    const deadline=Date.now()+12000;
    while(Date.now()<deadline){if(await probe(op,...args))return;await sleep(125);}
    throw Error("Timed out waiting for "+label);
  }
  // Proof-of-progress is an educational state machine, never a token transaction.
  const proofWidths = [320, 390, 1440];
  const proofTitles = ["Filing receipt","Public URL","Facility access","Learning completion","Reviewed accounts","Award letter"];
  for (const width of proofWidths) {
    const mobile = width < 500;
    await send("Emulation.setDeviceMetricsOverride", {width,height:width===320?568:mobile?844:1000,deviceScaleFactor:1,mobile});
    await send("Emulation.setTouchEmulationEnabled",{enabled:mobile});
    await navigate(new URL("trai-coin/?proof-audit="+width+"#decision-ledger",baseUrl).href);
    await waitProbe("coin proof observatory fresh width","proofRoot",width);
    await sleep(350);
    const input = async selector => {
      await probe("focusCenter",selector);
      await sleep(125);
      await waitProbe("coin input visible "+selector,"centerHit",selector);
      const point = await probe("point",selector);
      if(mobile){
        await send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
        await send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      }else{
        await waitProbe("focused coin input "+selector,"focused",selector);
        await send("Input.dispatchKeyEvent",{type:"keyDown",key:" ",code:"Space",windowsVirtualKeyCode:32});
        await send("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32});
      }
    };
    let branches=0;
    for(let i=0;i<6;i++){
      await input('[data-evidence-choice="'+i+'"]');
      await waitProbe("coin evidence state "+width+"/"+i,"evidenceReady",i);
      const state=await probe("evidenceState",i);
      if(!state.selected||!state.one||state.label!==proofTitles[i]||state.fields!==3||!state.pending||!state.fit||state.overflow)throw Error("TRAI Coin evidence "+width+"/"+i+" "+JSON.stringify(state));
      for(const [choice,text] of [["missing","HOLD"],["verified","RECORD ONLY"]]){
        await input('[data-review-choice="'+choice+'"]');
        await waitProbe("coin branch "+width+"/"+i+"/"+choice,"reviewReady",choice);
        const result=await probe("reviewState");
        if(result.state!==choice||result.diagram!==choice||!result.text.startsWith(text))throw Error("TRAI Coin review branch "+width+"/"+i+" "+JSON.stringify(result));
        branches++;
      }
      if(mobile){
        await input(".coin-choose-again");
        if(!await probe("selectionFocus",i))throw Error("TRAI Coin mobile return focus");
      }
    }
    for(const selector of [".coin-hero-plate a[href*='credits.html']", ".coin-hero-plate a[href$='network-3840.webp']"]){
      await waitProbe("coin photo credit hit target "+width,"creditHit",selector);
    }
    const finalState=await probe("finalState");
    if(finalState.pixels.join('x')!=="3840x2160"||finalState.links.join(',')!=="materials,true-melange,queen-califia,mela-nation,melanina,community,peoples-foundation"||finalState.phases!==3||!finalState.noForm||!finalState.credit||!finalState.notIssued||!finalState.reduced)throw Error("TRAI Coin final contract "+JSON.stringify(finalState));
    report.checks.push({check:"TRAI Coin proof observatory "+width,status:"passed",evidenceSelections:6,reviewBranches:branches,...finalState});
  }
  const coinRoutes = [
    ["materials","TAMERIAN MATERIALS"], ["true-melange","True Mélange"],
    ["queen-califia","Queen Califia"], ["mela-nation","Mela Nation"],
    ["melanina","MeLaNiNa"], ["community","TECHBRIDGE"],
    ["peoples-foundation","The Peoples Foundation"],
  ];
  for(const width of [390,1440]){
    const mobile=width<500;
    await send("Emulation.setDeviceMetricsOverride",{width,height:mobile?844:1000,deviceScaleFactor:1,mobile});
    await send("Emulation.setTouchEmulationEnabled",{enabled:mobile});
    const root=new URL("trai-coin/?venture-audit="+width+"#decision-ledger",baseUrl).href;
    await navigate(root);
    await waitProbe("coin roundtrip root "+width,"returnState",width);
    for(let i=0;i<coinRoutes.length;i++){
      const [route,title]=coinRoutes[i], selector=".coin-organs a:nth-child("+(i+1)+")";
      await waitProbe("coin venture anchor "+route,"ventureHref",selector,route);
      await probe("focusCenter",selector);
      try{await waitProbe("unobscured coin venture "+width+"/"+route,"centerHit",selector);}
      catch(error){throw Error(error.message+" "+JSON.stringify(await probe("hitDiagnostic",selector)));}
      if(mobile){
        const point=await probe("point",selector);
        await send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
        await send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      }else{
        await waitProbe("focused coin venture "+route,"focused",selector);
        await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
        await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
      }
      try{await waitProbe("coin venture "+width+"/"+route,"ventureState",route,title);}
      catch(error){throw Error(error.message+" "+JSON.stringify(await probe("navigateDiagnostic")));}
      await probe("back");
      await waitProbe("coin return "+width+"/"+route,"returnState",width);
    }
    report.checks.push({check:"TRAI Coin venture roundtrips "+width,status:"passed",roundtrips:coinRoutes.length});
  }
  console.log("TRAI_COIN_PROOF_OBSERVATORY=PASS (54 evidence and review interactions; 14 venture roundtrips)");

  report.finishedAt = new Date().toISOString();
  report.summary = { checks: report.checks.length, failures: report.failures.length };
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
  fail("harness", "Experience audit failed", String(error?.stack || error));
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.error(error);
  process.exitCode = 1;
  socket?.close();
}
