/* Same-site chapter presentation only: exact URLs, no new protocol worlds. */
(function () {
  "use strict";
  var script = document.currentScript;
  if (!script) return;
  var home = new URL(".", script.src);
  var key = "trai-estate-arrival-v1";
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var stops = {
    "nu-ta-meri/#meridian-arrival": ["meridian", "studio/meridian.webp"],
    "trai-coin/#decision-ledger": ["ledger", "photography/network-960.webp"],
    "research/#aether-resonance-lab": ["resonance", "studio/aether.webp"],
    "studio/index.html#ventures": ["ventures", "studio/first-light.webp"],
  };
  function chapter(href) {
    return Object.keys(stops).find(function (route) {
      return new URL(route, home).href === href;
    });
  }
  function arm(href) {
    if (!chapter(href) || motion.matches || document.hidden) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({ href: href, at: Date.now() }));
    } catch { /* Ordinary navigation works with storage disabled. */ }
  }
  window.TRAIEstateArrival = Object.freeze({ arm: arm });

  var route = chapter(location.href);
  if (!route) return;
  var pass;
  try {
    pass = JSON.parse(sessionStorage.getItem(key) || "null");
    if (!pass || pass.href !== location.href) return;
    sessionStorage.removeItem(key);
  } catch { return; }

  var age = Date.now() - pass.at;
  var navigation = performance.getEntriesByType("navigation")[0];
  if (!(age >= 0 && age <= 12000) || (navigation && navigation.type !== "navigate") ||
      motion.matches || document.hidden || !Element.prototype.animate) return;

  var scene = stops[route], href = location.href;
  var img = new Image();
  img.alt = "";
  img.src = new URL(scene[1], home).href;
  var cancelled = false, layer, clean, watcher;
  function remove() {
    cancelled = true;
    if (layer) layer.remove();
    if (clean) window.clearTimeout(clean);
    if (watcher) watcher.disconnect();
    motion.removeEventListener("change", remove);
    window.removeEventListener("pagehide", remove);
  }
  motion.addEventListener("change", remove);
  window.addEventListener("pagehide", remove, { once: true });

  // A failed or slow plate is never an obstacle to the existing anchored scene.
  clean = window.setTimeout(remove, 2100);
  img.decode().then(function () {
    var targetId = location.hash.slice(1);
    function revealWhenMounted() {
      if (cancelled) return;
      var target = document.getElementById(targetId);
      if (!target || !target.getClientRects().length) return;
      watcher.disconnect();
      // Let the chapter's own fragment focus and scrolling run first.
      window.requestAnimationFrame(function () { window.requestAnimationFrame(reveal); });
    }
    watcher = new MutationObserver(revealWhenMounted);
    watcher.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    revealWhenMounted();
  }, remove);
  function reveal() {
    if (cancelled || motion.matches || document.hidden || location.href !== href) {
      remove();
      return;
    }
    window.clearTimeout(clean);
    layer = document.createElement("div");
    layer.dataset.traiEstateOpening = scene[0];
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:fixed;inset:0;z-index:2147481200;pointer-events:none;" +
      "overflow:hidden;contain:strict;box-shadow:inset 0 0 3rem #d6a33a55";
    img.style.cssText = "display:block;width:100%;height:100%;object-fit:cover;opacity:.74";
    layer.appendChild(img);
    document.body.appendChild(layer);
    clean = window.setTimeout(remove, 860);
    try {
      layer.animate([
        { opacity: 0.35, transform: "scale(1)" },
        { opacity: 0.24, offset: 0.38 },
        { opacity: 0, transform: "scale(1.035)" },
      ], { duration: 800, easing: "cubic-bezier(.22,.7,.2,1)" }).finished.then(remove, remove);
    } catch { remove(); }
  }
})();
