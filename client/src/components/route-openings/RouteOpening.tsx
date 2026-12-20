import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { chapters, type OpeningName } from "./chapters";
import "./route-opening.css";

const base = import.meta.env.BASE_URL;
const scaleForFrame = [1, 1.075, 1.14];
const plateChapters: Record<string, string> = {
  tamerian: "tamerian",
  bridge: "bridge",
  melange: "melange",
  harvest: "foundation",
};
const geometries = [
  "cases",
  "materials",
  "community",
  "energy",
  "melange",
  "foundation",
  "timeline",
  "claims",
  "contact",
] as const;
type Geometry = (typeof geometries)[number];

function Diagram({ name }: { name: Geometry }) {
  return (
    <svg
      className="route-opening-diagram"
      viewBox="0 0 600 250"
      aria-hidden="true"
    >
      {name === "cases" && (
        <g className="route-opening-documents">
          <path d="M65 95h124v110H65zM75 113h76m-76 17h95m-95 18h58" />
          <path
            className="act-two"
            d="M226 95h124v110H226zM236 112h72m-72 19h86m-86 19h46"
          />
          <path
            className="act-three"
            d="M387 95h124v110H387zM407 145l20 20 57-61"
          />
        </g>
      )}
      {(name === "materials" || name === "claims") && (
        <g className="route-opening-specimen">
          <path d="M58 164h88l54-51h103l47-55h150" />
          <path
            className="act-two"
            d="M58 184h94l52-50h109l48-55h139M58 204h101l53-53h111l50-51h127"
          />
          <path
            className="act-three"
            d="M132 213V68m305 144V68m-305 8h305M153 65l-21 11 21 11m263-22 21 11-21 11"
          />
        </g>
      )}
      {name === "community" && (
        <g className="route-opening-crossing">
          <path d="M37 190h64v-26h70m257 0h70v26h65" />
          <path
            pathLength="1"
            className="act-two trace"
            d="M170 164h259M170 164Q300 27 430 164"
          />
          <path
            pathLength="1"
            className="act-three trace"
            d="M198 164v-26m34 26v-48m34 48v-62m34 62V96m34 68v-62m34 62v-48m34 48v-26"
          />
          <circle cx="171" cy="164" r="6" />
          <circle className="act-three" cx="429" cy="164" r="6" />
        </g>
      )}
      {name === "energy" && (
        <g className="route-opening-inputs">
          <path
            className="energy-stress"
            d="M49 113h111m-22-14 22 14-22 14m303-14h111m-89-14-22 14 22 14m-262-47h199v71H201z"
          />
          <path
            className="energy-heat"
            d="M68 170h123v-54h219v54h122M218 99c13-11-12-21 1-33m42 33c13-11-12-21 1-33m42 33c13-11-12-21 1-33m42 33c13-11-12-21 1-33"
          />
          <path
            className="energy-magnetic"
            d="M200 115h200v51H200zM111 141c34-104 340-104 378 0-38 107-343 107-378 0zm57 0c25-65 239-65 265 0-26 64-241 64-265 0z"
          />
        </g>
      )}
      {name === "melange" && (
        <g className="route-opening-vessel">
          <path
            pathLength="1"
            d="M263 90h74m-52 0v40l-34 50a20 20 0 0 0 17 31h64a20 20 0 0 0 17-31l-34-50V90"
          />
          <path className="act-two" d="M259 182q19-13 41 0t42 0" />
          <path className="act-three" d="M273 172q19-10 37 0m-37 23h58" />
        </g>
      )}
      {name === "foundation" && (
        <g className="route-opening-seed">
          <circle cx="131" cy="150" r="30" />
          <circle className="act-two" cx="299" cy="150" r="30" />
          <circle className="act-three" cx="467" cy="150" r="30" />
          <path d="M117 155q15-37 28-12-9 23-28 12z" />
          <path
            className="act-two trace"
            pathLength="1"
            d="M161 150h108m24-12h15m-15 11h15m-15 11h15"
          />
          <path
            className="act-three trace"
            pathLength="1"
            d="M329 150h108m18 4 9 8 16-21"
          />
        </g>
      )}
      {name === "timeline" && (
        <g className="route-opening-chronology">
          <path d="M70 178h460M110 167v21m189-21v21m190-21v21M150 173v10m38-10v10m37-10v10m38-10v10m73-10v10m37-10v10m37-10v10m39-10v10" />
          <circle className="timeline-marker" cx="110" cy="178" r="10" />
        </g>
      )}
      {name === "contact" && (
        <g className="route-opening-dispatch">
          <path d="M108 145h150m84 0h150M258 112h84v66h-84zM258 112l42 36 42-36" />
          <path
            className="act-two trace"
            pathLength="1"
            d="M108 145l31-24m-31 24 31 24"
          />
          <path
            className="act-three trace"
            pathLength="1"
            d="M492 145l-31-24m31 24-31 24"
          />
        </g>
      )}
    </svg>
  );
}

export function RouteOpening({ name }: { name: OpeningName }) {
  const chapter = chapters[name];
  const title = useId();
  const group = useId();
  const foundation = name === "foundation";
  const reduceMotion = useReducedMotion() === true;
  const [arrival, setArrival] = useState(() => foundation && document.documentElement.dataset.traiAuthoredEntry === "foundation");
  const [playing, setPlaying] = useState(arrival);
  const entryFromPortal = useRef(arrival);
  const opening = useRef<HTMLElement>(null);
  const playback = useRef<HTMLButtonElement>(null);
  const [requested, setRequested] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [decoded, setDecoded] = useState<string[]>([]);
  const [failed, setFailed] = useState<string[]>([]);
  const [view, setView] = useState({ current: 0, previous: 0 });
  const { current, previous } = view;
  const frame = chapter.frames[current];
  const pending = chapter.frames[requested].image.path;
  const unavailable = failed.includes(pending) && !decoded.includes(pending);

  useEffect(() => {
    if (decoded.includes(pending))
      setView(prior =>
        prior.current === requested
          ? prior
          : { current: requested, previous: prior.current }
      );
  }, [decoded, pending, requested]);

  function choose(index: number) {
    setVisited(prior => prior.includes(index) ? prior : [...prior, index]);
    setRequested(index);
  }
  function pause() { setPlaying(false); setRequested(current); }
  function startOpening() {
    choose(0);
    setArrival(true);
    setPlaying(!reduceMotion);
  }
  function closeOpening() {
    pause();
    setArrival(false);
    requestAnimationFrame(() => playback.current?.focus({ preventScroll: true }));
  }
  function toggleOpening() {
    if (!arrival) startOpening();
    else if (reduceMotion) closeOpening();
    else if (playing) pause();
    else if (current === chapter.frames.length - 1) startOpening();
    else setPlaying(true);
  }
  useEffect(() => {
    if (!entryFromPortal.current) return;
    entryFromPortal.current = false;
    delete document.documentElement.dataset.traiAuthoredEntry;
    opening.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  useEffect(() => {
    if (!playing) return;
    if (unavailable || (requested === current && current === chapter.frames.length - 1)) {
      setPlaying(false);
      return;
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) { pause(); return; }
    const stop = () => { if (motion.matches) pause(); };
    motion.addEventListener("change", stop);
    const timer = requested === current && decoded.includes(pending)
      ? window.setTimeout(() => choose(current + 1), 3400) : undefined;
    return () => { window.clearTimeout(timer); motion.removeEventListener("change", stop); };
  }, [playing, current, requested, pending, decoded, unavailable, chapter.frames.length]);

  const assets = [
    ...new Map(
      visited.map(index => {
        const item = chapter.frames[index].image;
        return [item.path, item];
      })
    ).values(),
  ];
  const currentCredit =
    frame.image.kind === "photo" ? frame.image.path : undefined;
  const relatedPlate =
    frame.image.kind === "plate" ? plateChapters[frame.image.path] : undefined;

  return (
    <section
      ref={opening}
      className="trai-route-opening scroll-mt-24"
      data-route-opening={name}
      data-cell={current}
      aria-labelledby={title}
    >
      <div className="route-opening-shot">
        {assets.map(({ kind, path }) => {
          const layer =
            frame.image.path === path
              ? "active"
              : chapter.frames[previous].image.path === path
                ? "underlay"
                : "waiting";
          const lens =
            layer === "active"
              ? current
              : layer === "underlay"
                ? previous
                : requested;
          const source =
            kind === "photo"
              ? `photography/${path}-960.webp`
              : kind === "plate"
                ? `studio/${path}.webp`
                : `media/archive/${path}`;
          return (
            <img
              key={path}
              data-frame-layer={layer}
              style={
                {
                  "--view-focus": chapter.frames[lens].image.focus ?? "center",
                  "--view-scale": scaleForFrame[lens],
                } as CSSProperties
              }
              src={base + source}
              srcSet={
                kind === "photo"
                  ? [960, 1920, 3840]
                      .map(
                        width =>
                          `${base}photography/${path}-${width}.webp ${width}w`
                      )
                      .join(", ")
                  : undefined
              }
              sizes="(min-width: 1500px) 700px, (min-width: 900px) 54vw, 92vw"
              alt=""
              decoding="async"
              onLoad={event => {
                const image = event.currentTarget;
                void image.decode().then(
                  () =>
                    setDecoded(all =>
                      all.includes(path) ? all : [...all, path]
                    ),
                  () =>
                    setFailed(all =>
                      all.includes(path) ? all : [...all, path]
                    )
                );
              }}
              onError={() =>
                setFailed(all => (all.includes(path) ? all : [...all, path]))
              }
            />
          );
        })}
        <div className="route-opening-luma" aria-hidden="true" />
        {name !== "founder" && <Diagram name={name} />}
        <div className="route-opening-super" aria-hidden="true">
          <span>0{current + 1} / 03</span>
          <span>{frame.heading}</span>
        </div>
      </div>
      <div className="route-opening-desk">
        <p className="route-opening-kicker">{chapter.kicker}</p>
        <h2 id={title}>{chapter.title}</h2>
        <p
          className="route-opening-story"
          aria-live="polite"
          aria-atomic="true"
        >
          {unavailable
            ? "The next frame could not load. The current view is retained."
            : frame.caption}
        </p>
        {foundation && (
          <div className="dispatch-opening-controls" role="group" aria-label="Foundation opening playback">
            <button ref={playback} type="button" onClick={toggleOpening}>
              {!arrival ? (reduceMotion ? "Open Foundation sequence" : "Play Foundation opening")
                : reduceMotion ? "Close opening"
                : playing ? "Pause opening" : current === chapter.frames.length - 1 ? "Replay opening" : "Resume opening"}
            </button>
            {arrival && !reduceMotion && <button type="button" onClick={closeOpening}>Skip opening</button>}
          </div>
        )}
        <fieldset>
          <legend className="sr-only">Select the next view</legend>
          {chapter.frames.map((item, i) => (
            <label key={item.action}>
              <input
                name={group}
                type="radio"
                checked={requested === i}
                onChange={() => {
                  setPlaying(false);
                  choose(i);
                }}
              />
              <span>
                <b aria-hidden="true">0{i + 1}</b>
                {item.action}
              </span>
            </label>
          ))}
        </fieldset>
        <p className="route-opening-boundary">
          {chapter.boundary}
          {currentCredit && (
            <a href={base + "photography/credits.html#" + currentCredit}>
              Photo credit ↗
            </a>
          )}
          {name === "contact" && (
            <a href="#contact-options">See contact options ↓</a>
          )}
          {name === "claims" && (
            <a href="#claim-filters">Open the actual claim filters ↓</a>
          )}
          {name === "timeline" && (
            <a href="#full-chronology">Open the full chronology ↓</a>
          )}
          {"photoCredit" in chapter &&
            (name === "cases" ||
              name === "materials" ||
              name === "timeline" ||
              name === "claims") && (
              <>
                <a
                  href={base + "photography/story.html#" + chapter.photoCredit}
                >
                  4K photo story ↗
                </a>
                <a
                  href={
                    base +
                    "studio/index.html#" +
                    (name === "materials" ? "tamerian" : "helm")
                  }
                >
                  Design study ↗
                </a>
              </>
            )}
          {relatedPlate && (
            <a href={base + "studio/index.html#" + relatedPlate}>
              Concept plate ↗
            </a>
          )}
        </p>
      </div>
    </section>
  );
}
