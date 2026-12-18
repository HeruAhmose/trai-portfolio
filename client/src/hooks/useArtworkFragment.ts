import { useLayoutEffect } from "react";

// A direct fragment can arrive before Vite's lazy route mounts its heading.
export function useArtworkFragment(id: string, scrollId = id) {
  useLayoutEffect(() => {
    if (window.location.hash !== `#${id}`) return;

    const frame = window.requestAnimationFrame(() => {
      if (window.location.hash !== `#${id}`) return;
      const heading = document.getElementById(id);
      heading?.focus({ preventScroll: true });
      document
        .getElementById(scrollId)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [id, scrollId]);
}
