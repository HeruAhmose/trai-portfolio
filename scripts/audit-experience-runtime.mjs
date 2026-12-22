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

async function navigate(url) {
  const result = await send("Page.navigate", { url });
  if (result?.errorText) throw new Error(result.errorText);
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
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

  // Establish a deterministic fresh-visitor sound state.
  await navigate(baseUrl);
  await evaluate(`localStorage.removeItem('soundPreferences'); location.reload()`);
  await waitFor("fresh ceremonial intro", `Boolean(document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]'))`);
  await waitFor("sound preferences hydration", `document.querySelector('[data-ceremonial-sound]')?.dataset.ceremonialSound === 'off'`);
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
  await waitFor("intro handoff", `!document.querySelector('[role="dialog"][aria-label="TRAI ceremonial introduction"]')`);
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

  // Proof-of-progress is an educational state machine, never a token transaction.
  const proofWidths = [320, 390, 1440];
  const proofTitles = ["Filing receipt","Public URL","Facility access","Learning completion","Reviewed accounts","Award letter"];
  for (const width of proofWidths) {
    const mobile = width < 500;
    await send("Emulation.setDeviceMetricsOverride", {width,height:width===320?568:mobile?844:1000,deviceScaleFactor:1,mobile});
    await send("Emulation.setTouchEmulationEnabled",{enabled:mobile});
    await navigate(new URL("trai-coin/?proof-audit="+width+"#decision-ledger",baseUrl).href);
    await waitFor("coin proof observatory fresh width", `new URLSearchParams(location.search).get("proof-audit")===String(${width}) && document.querySelectorAll('[data-evidence-choice]').length===6 && document.querySelector('[data-evidence-result]')?.dataset.evidenceResult==="pending"`);
    await sleep(350);
    const input = async selector => {
      await evaluate(`(() => {const b=document.querySelector(${JSON.stringify(selector)});b.focus({preventScroll:true});b.scrollIntoView({block:'center',behavior:'instant'});})()`);
      await sleep(125);
      await waitFor("coin input visible "+selector,`(() => {const b=document.querySelector(${JSON.stringify(selector)}),r=b?.getBoundingClientRect();return r&&r.top>=0&&r.bottom<=innerHeight&&b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));})()`);
      const point = JSON.parse(await evaluate(`JSON.stringify((() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})())`));
      if(mobile){
        await send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
        await send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      }else{
        await send("Input.dispatchKeyEvent",{type:"keyDown",key:" ",code:"Space",windowsVirtualKeyCode:32});
        await send("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32});
      }
    };
    let branches=0;
    for(let i=0;i<6;i++){
      await input('[data-evidence-choice="'+i+'"]');
      await waitFor("coin evidence state "+width+"/"+i,`document.querySelectorAll('[data-evidence-choice]')[${i}].getAttribute('aria-pressed')==='true' && document.querySelector('[data-evidence-result]').dataset.evidenceResult==='pending'`);
      const state = await evaluate(`(() => {const n=document.querySelectorAll('[data-evidence-choice]')[${i}];return {selected:n.getAttribute('aria-pressed')==='true',one:document.querySelectorAll('[data-evidence-choice][aria-pressed=true]').length===1,label:document.querySelector('.coin-evidence-detail h3').textContent,fields:document.querySelectorAll('.coin-evidence-detail dt').length,pending:document.querySelector('[data-evidence-result]').dataset.evidenceResult==='pending',fit:[...document.querySelectorAll('[data-evidence-choice],[data-review-choice]')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1;}),overflow:document.documentElement.scrollWidth>innerWidth+1};})()`);
      if(!state.selected||!state.one||state.label!==proofTitles[i]||state.fields!==3||!state.pending||!state.fit||state.overflow)throw Error("TRAI Coin evidence "+width+"/"+i+" "+JSON.stringify(state));
      for(const [choice,text] of [["missing","HOLD"],["verified","RECORD ONLY"]]){
        await input('[data-review-choice="'+choice+'"]');
        await waitFor("coin branch "+width+"/"+i+"/"+choice,`document.querySelector('[data-evidence-result]').dataset.evidenceResult===${JSON.stringify(choice)}`);
        const result=await evaluate("({state:document.querySelector('[data-evidence-result]').dataset.evidenceResult,diagram:document.querySelector('.coin-evidence-map').dataset.reviewState,text:document.querySelector('[data-evidence-result]').textContent})");
        if(result.state!==choice||result.diagram!==choice||!result.text.startsWith(text))throw Error("TRAI Coin review branch "+width+"/"+i+" "+JSON.stringify(result));
        branches++;
      }
      if(mobile){
        await input(".coin-choose-again");
        const restored=await evaluate(`document.activeElement===document.querySelectorAll('[data-evidence-choice]')[${i}]`);
        if(!restored)throw Error("TRAI Coin mobile return focus");
      }
    }
    for(const selector of [".coin-hero-plate a[href*='credits.html']", ".coin-hero-plate a[href$='network-3840.webp']"]){
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"center",behavior:"instant"})`);
      await waitFor("coin photo credit hit target "+width,`(() => {const a=document.querySelector(${JSON.stringify(selector)}),r=a.getBoundingClientRect();return r.height>=44&&a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));})()`);
    }
    const finalState=await evaluate(`(async()=>{const link=document.querySelector('.coin-hero-plate a[href$="network-3840.webp"]');const bitmap=await createImageBitmap(await (await fetch(link.href)).blob());return {pixels:[bitmap.width,bitmap.height],links:[...document.querySelectorAll('.coin-organs a')].map(a=>new URL(a.href).pathname.split('/').filter(Boolean).pop()),phases:document.querySelectorAll('.coin-horizons li').length,noForm:!document.querySelector('.coin-workbench form'),credit:document.querySelector('.coin-hero-plate a').href.includes('#network'),notIssued:document.querySelector('.return-ledger-title').textContent.includes('Not issued'),reduced:getComputedStyle(document.querySelector('.coin-hero-atlas')).animationName==='none'};})()`);
    if(finalState.pixels.join('x')!=="3840x2160"||finalState.links.join(',')!=="materials,true-melange,queen-califia,mela-nation,melanina,community,peoples-foundation"||finalState.phases!==3||!finalState.noForm||!finalState.credit||!finalState.notIssued||!finalState.reduced)throw Error("TRAI Coin final contract "+JSON.stringify(finalState));
    report.checks.push({check:"TRAI Coin proof observatory "+width,status:"passed",evidenceSelections:6,reviewBranches:branches,...finalState});
  }
  const coinRoutes = [
    ["materials","TAMERIAN MATERIALS"], ["true-melange","True Mélange"],
    ["queen-califia","Queen Califia"], ["mela-nation","Mela Nation"],
    ["melanina","MeLaNiNa"], ["community","TECHBRIDGE"],
    ["peoples-foundation","The Peoples Foundation"],
  ];
  // Exercise real mobile taps and keyboard activation, not a mouse event
  // immediately after the CDP target has switched from mobile touch emulation.
  for(const width of [390,1440]){
    const mobile=width<500;
    await send("Emulation.setDeviceMetricsOverride",{width,height:mobile?844:1000,deviceScaleFactor:1,mobile});
    await send("Emulation.setTouchEmulationEnabled",{enabled:mobile});
    const root=new URL("trai-coin/?venture-audit="+width+"#decision-ledger",baseUrl).href;
    await navigate(root);
    const returnState=`location.pathname.replace(/[/]$/,'').endsWith('/trai-coin') && location.hash==='#decision-ledger' && new URLSearchParams(location.search).get('venture-audit')===String(${width}) && document.querySelectorAll('.coin-organs a').length===7`;
    await waitFor("coin roundtrip root "+width,returnState);
    for(let i=0;i<coinRoutes.length;i++){
      const [route,title]=coinRoutes[i], selector=".coin-organs a:nth-child("+(i+1)+")";
      await waitFor("coin venture anchor "+route,`document.querySelector(${JSON.stringify(selector)})?.getAttribute('href')?.replace(/[/]$/,'').endsWith('/'+${JSON.stringify(route)})`);
      await evaluate(`(() => {const a=document.querySelector(${JSON.stringify(selector)});a.focus({preventScroll:true});a.scrollIntoView({block:"center",behavior:"instant"});})()`);
      // Lazy route images and scroll restoration can move the anchor after the
      // first scroll. Re-center until its real hit target stays unobscured.
      try {
        await waitFor("unobscured coin venture "+width+"/"+route,`(async () => {const a=document.querySelector(${JSON.stringify(selector)});if(!a)return false;a.scrollIntoView({block:"center",behavior:"instant"});await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);const r=a.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));})()`);
      } catch (error) {
        const state=await evaluate(`(() => {const a=document.querySelector(${JSON.stringify(selector)}),r=a?.getBoundingClientRect();return {href:location.href,rect:r?.toJSON(),hit:r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.outerHTML?.slice(0,300),viewport:[innerWidth,innerHeight],scrollY};})()`);
        throw Error(error.message+" "+JSON.stringify(state));
      }
      if(mobile){
        const point=await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
        await send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
        await send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      }else{
        await waitFor("focused coin venture "+route,`(async()=>{const a=document.querySelector(${JSON.stringify(selector)});if(!a)return false;a.focus({preventScroll:true});await new Promise(requestAnimationFrame);return document.activeElement===a;})()`);
        await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
        await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
      }
      try {
        await waitFor("coin venture "+width+"/"+route,`location.pathname.replace(/[/]$/,"").endsWith("/"+${JSON.stringify(route)}) && document.body.innerText.toLowerCase().includes(${JSON.stringify(title.toLowerCase())})`);
      } catch(error) {
        const state=await evaluate(`({href:location.href,heading:document.querySelector('main h1')?.innerText,focus:document.activeElement?.outerHTML?.slice(0,250),viewport:[innerWidth,innerHeight]})`);
        throw Error(error.message+" "+JSON.stringify(state));
      }
      await evaluate("history.back(); true");
      await waitFor("coin return "+width+"/"+route,returnState);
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
