import { useEffect, useRef, useState } from "react";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import { asset } from "@/lib/media";

const atlas = (width: number) => asset(`/media/cinematic/atlas-${width}.webp`);

export function AtlasRender() {
  const panel = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(() => window.location.hash === "#atlas-render");

  useEffect(() => {
    const follow = () => {
      if (window.location.hash !== "#atlas-render" || !panel.current) return;
      panel.current.open = true;
      setOpen(true);
      document.getElementById("atlas-render")?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  useArtworkFragment("atlas-render");

  return (
    <aside className="mx-auto w-full max-w-[1328px] px-6 py-8 lg:px-12" aria-label="Sovereignty Atlas model">
      <details ref={panel} open={open} onToggle={event => setOpen(event.currentTarget.open)}
        className="group border-y border-[#d8aa43]/30">
        <summary id="atlas-render"
          className="flex min-h-14 scroll-mt-24 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold tracking-wide text-[#f2d4a0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8aa43] [&::-webkit-details-marker]:hidden">
          <span>Inspect the 4K model</span>
          <span aria-hidden="true" className="text-2xl font-normal group-open:hidden">+</span>
          <span aria-hidden="true" className="hidden text-2xl font-normal group-open:inline">−</span>
        </summary>
        {open && (
          <figure className="pb-5">
            <img
              className="block h-auto w-full border border-[#d8aa43]/20 bg-[#080a0d]"
              src={atlas(768)}
              srcSet={`${atlas(768)} 768w, ${atlas(1440)} 1440w`}
              sizes="(min-width: 1328px) 1232px, (min-width: 1024px) calc(100vw - 96px), calc(100vw - 48px)"
              width={3840} height={2160} decoding="async"
              alt="Seven carved and inlaid specimens on dark stone, joined by bronze tracks to a central junction."
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pt-3 text-sm leading-relaxed text-[#f4f0e6]/85">
              <p>Blender concept render. Not a manufactured object or a measured system.</p>
              <a className="inline-flex min-h-11 items-center text-[#f2d4a0] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8aa43]"
                href={atlas(3840)} target="_blank" rel="noopener">Open native 4K · 3840 × 2160 ↗</a>
            </figcaption>
          </figure>
        )}
      </details>
    </aside>
  );
}
