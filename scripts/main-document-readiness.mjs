export function createMainDocumentReadiness() {
  const loaded = new Set();
  const key = (frameId, loaderId) => JSON.stringify([frameId, loaderId]);

  function observe(message) {
    const event = message?.params;
    if (message?.method === "Page.lifecycleEvent" && event?.name === "load" &&
        event.frameId && event.loaderId) {
      loaded.add(key(event.frameId, event.loaderId));
    }
  }

  async function waitFor({
    send, frameId, href, acceptLoader, requireLoaded = true,
    allowStateProof = false, timeout = 12_000, interval = 125,
  }) {
    const deadline = Date.now() + timeout;
    let lastFrame;
    const timeoutError = () => new Error(
      `Timed out waiting for main document load: ${href}; readiness=${JSON.stringify({
        requestedFrameId: frameId,
        lastFrame,
        observedLoadCount: loaded.size,
      })}`,
    );
    let timer;
    const stop = new Promise((_, reject) => {
      timer = setTimeout(() => reject(timeoutError()), timeout);
    });
    try {
      while (Date.now() < deadline) {
        const { frameTree: { frame } } = await Promise.race([
          send("Page.getFrameTree"), stop,
        ]);
        // Chrome reports Page.Frame.url without its hash and places it in
        // urlFragment. Reconstruct the exact destination, including hash.
        const frameHref = frame.url + (frame.urlFragment || "");
        lastFrame = {
          id: frame.id, href: frameHref, loaderId: frame.loaderId,
          acceptedLoader: Boolean(frame.loaderId && acceptLoader(frame.loaderId)),
          matchingLoad: loaded.has(key(frame.id, frame.loaderId)),
        };
        const exactFrame = frame.id === frameId && frameHref === href &&
          frame.loaderId && acceptLoader(frame.loaderId);
        if (exactFrame) {
          if (!requireLoaded || loaded.has(key(frame.id, frame.loaderId))) return;
          // A lifecycle event may be lost or delayed on a busy target. The
          // actual new document can independently prove readiness. Never
          // accept interactive/loading, a previous loader or another URL.
          if (allowStateProof) {
            let state;
            try {
              const probe = await Promise.race([
                send("Runtime.evaluate", {
                  expression: "({href:location.href,readyState:document.readyState})",
                  returnByValue: true, awaitPromise: false,
                }), stop,
              ]);
              if (probe.exceptionDetails) throw new Error("Main document readiness probe raised an exception");
              state = probe.result?.value;
            } catch (error) {
              if (!/Inspected target navigated or closed|Execution context was destroyed|Cannot find context with specified id/i.test(String(error.message || error))) throw error;
            }
            if (state?.href === href && state.readyState === "complete") {
              const { frameTree: { frame: after } } = await Promise.race([
                send("Page.getFrameTree"), stop,
              ]);
              if (after.id === frameId && after.loaderId === frame.loaderId &&
                  after.url + (after.urlFragment || "") === href) {
                console.log("MAIN_DOCUMENT_STATE_PROOF", href, after.loaderId);
                return;
              }
            }
          }
        }
        await Promise.race([
          new Promise(resolve => setTimeout(resolve, interval)), stop,
        ]);
      }
      throw timeoutError();
    } finally {
      clearTimeout(timer);
    }
  }

  return { observe, waitFor };
}
