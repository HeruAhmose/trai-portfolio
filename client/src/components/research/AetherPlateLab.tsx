import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  normalizedFrequency,
  displacement,
  nodalFractions,
  plateContours,
  PLATE_GEOMETRIES,
  PLATE_MODES,
} from "@shared/plateModes";
import "./aether-plate-lab.css";

const PROBE_SITES = [
  { id: "centre", label: "Center", x: 0.5, y: 0.5 },
  { id: "quarter", label: "Quarter point", x: 0.25, y: 0.25 },
  { id: "edge", label: "Supported edge", x: 0, y: 0.5 },
] as const;
const palette = Array.from({ length: 21 }, (_, index) => {
  const distance = Math.abs(index - 10);
  if (!distance) return "#22323a";
  const t = distance / 10;
  const edge = index > 10 ? [245, 175, 101] : [104, 222, 221];
  const center = [34, 50, 58];
  return (
    "#" +
    center
      .map((value, channel) =>
        Math.round(value + (edge[channel] - value) * t)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
});

export default function AetherPlateLab() {
  const [geometry, setGeometry] = useState(
    PLATE_GEOMETRIES[0] as (typeof PLATE_GEOMETRIES)[number]
  );
  const [mode, setMode] = useState(
    PLATE_MODES[1] as (typeof PLATE_MODES)[number]
  );
  const [probe, setProbe] = useState<(typeof PROBE_SITES)[number]>(
    PROBE_SITES[0]
  );
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);
  const svgRef = useRef<SVGSVGElement>(null);
  const title = useId();
  const description = useId();
  const ratio = normalizedFrequency(mode, geometry).toFixed(2);
  const contours = useMemo(() => plateContours(mode), [mode]);
  const width = 270 * geometry.aspect;
  const height = 270;
  const left = (700 - width) / 2;
  const top = 100;
  const vertical = nodalFractions(mode.m);
  const horizontal = nodalFractions(mode.n);
  const nodes = vertical.length + horizontal.length;
  const sample = Math.abs(displacement(mode, probe.x, probe.y)).toFixed(2);
  const px = left + probe.x * width;
  const py = top + probe.y * height;

  const download = () => {
    if (!svgRef.current) return;
    const plate = svgRef.current.cloneNode(true) as SVGSVGElement;
    // The download is the selected positive-phase scientific plate, not a video.
    plate.querySelector("[data-inverse-phase]")?.remove();
    plate.setAttribute("width", "3840");
    plate.setAttribute("height", "2160");
    plate.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(plate)], {
        type: "image/svg+xml;charset=utf-8",
      })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `aether-${geometry.id}-mode-${mode.id}-uhd.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <section
      className="aether-plate-lab"
      data-aether-plate
      data-playing={playing && !reduced ? "true" : "false"}
      aria-labelledby={title}
    >
      <div className="aether-plate-workbench">
        <svg
          ref={svgRef}
          viewBox="0 0 960 540"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby={description}
          className="aether-plate-diagram"
        >
          <title id={description}>
            {geometry.label} ideal plate, mode {mode.m},{mode.n}, {nodes}{" "}
            internal nodal {nodes === 1 ? "line" : "lines"}, frequency ratio{" "}
            {ratio}. Probe at {probe.label}, normalized displacement magnitude{" "}
            {sample}.
          </title>
          <rect width="960" height="540" fill="#0b151c" />
          <path
            d="M58 75H902M58 455H902M700 75V455"
            stroke="#344952"
            fill="none"
          />
          <text
            x="58"
            y="57"
            fill="#a0e2dd"
            fontFamily="monospace"
            fontSize="23"
            letterSpacing="4"
          >
            AETHER / MODE PLATE
          </text>
          <g transform={`translate(${left} ${top}) scale(${width} ${height})`}>
            <rect width="1" height="1" fill={palette[10]} />
            {contours.map(({ level, path }) => (
              <path key={level} d={path} fill={palette[level]} />
            ))}
          </g>
          <g
            data-inverse-phase=""
            opacity="0"
            transform={`translate(${left} ${top}) scale(${width} ${height})`}
          >
            <rect width="1" height="1" fill={palette[10]} />
            {contours.map(({ level, path }) => (
              <path key={level} d={path} fill={palette[20 - level]} />
            ))}
          </g>
          <g stroke="#dae7d9" strokeWidth="1.5" fill="none">
            <rect x={left} y={top} width={width} height={height} />
            {vertical.map(x => (
              <path
                key={x}
                d={`M${left + x * width} ${top}v${height}`}
                strokeDasharray="5 5"
              />
            ))}
            {horizontal.map(y => (
              <path
                key={y}
                d={`M${left} ${top + y * height}h${width}`}
                strokeDasharray="5 5"
              />
            ))}
            <path
              d={`M${left} 406h${width}m-${width} -6v12m${width} -12v12`}
              opacity=".65"
            />
          </g>
          <g
            data-probe-marker=""
            transform={`translate(${px} ${py})`}
            fill="none"
            stroke="#fff2d7"
          >
            <circle r="12" strokeWidth="2" />
            <path d="M-20 0h11m18 0h11M0 -20v11m0 18v11" strokeWidth="2" />
            <circle r="3" fill="#fff2d7" />
          </g>
          <g fill="#dae7d9" fontFamily="monospace" fontSize="18">
            <text x="350" y="434" textAnchor="middle">
              width / height = {geometry.aspect.toFixed(1)}
            </text>
            <text x="727" y="120" fill="#a0e2dd" letterSpacing="2">
              MODE
            </text>
            <text x="727" y="161" fontSize="35">
              ({mode.m},{mode.n})
            </text>
            <text x="727" y="221" fill="#a0e2dd" letterSpacing="2">
              FREQUENCY
            </text>
            <text x="727" y="263" fontSize="35">
              {ratio}×
            </text>
            <text x="727" y="294" fontSize="14">
              vs. square (1,1)
            </text>
            <text x="727" y="347" fill="#a0e2dd" letterSpacing="2">
              NODAL LINES
            </text>
            <text x="727" y="392" fontSize="35">
              {nodes}
            </text>
            <text x="58" y="502" fill="#f5b568">
              + PHASE
            </text>
            <text x="209" y="502" fill="#86e5e1">
              − PHASE
            </text>
            <text x="902" y="502" textAnchor="end">
              ANALYTIC MODEL · NOT MEASURED
            </text>
          </g>
        </svg>
      </div>
      <div className="aether-plate-bench">
        <p className="aether-plate-kicker">01 / Geometry and resonance</p>
        <h3 id={title}>Move the node</h3>
        <p>
          Make the plate wider. Switch the mode. See what moves, and where the
          plate stays still. Place the probe to compare a node with a moving
          region.
        </p>
        <div className="aether-plate-controls">
          <fieldset>
            <legend>Plate geometry</legend>
            {PLATE_GEOMETRIES.map(item => (
              <button
                key={item.id}
                type="button"
                aria-pressed={geometry.id === item.id}
                onClick={() => setGeometry(item)}
              >
                {item.label}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Mode (m,n)</legend>
            {PLATE_MODES.map(item => (
              <button
                key={item.id}
                type="button"
                aria-pressed={mode.id === item.id}
                onClick={() => setMode(item)}
              >
                ({item.m},{item.n})
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Probe location</legend>
            {PROBE_SITES.map(site => (
              <button
                key={site.id}
                type="button"
                aria-pressed={probe.id === site.id}
                onClick={() => setProbe(site)}
              >
                {site.label}
              </button>
            ))}
          </fieldset>
        </div>
        <p className="aether-plate-result" aria-live="polite">
          <b>{ratio}×</b> square fundamental · {nodes} internal nodal{" "}
          {nodes === 1 ? "line" : "lines"} · <b>{sample}</b> probe amplitude
          (0–1)
        </p>
        <div className="aether-plate-actions">
          {!reduced && (
            <button
              type="button"
              aria-pressed={playing}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? "Stop phase" : "Animate phase"}
            </button>
          )}
          <button type="button" onClick={download}>
            Download 4K diagram
          </button>
        </div>
        <details>
          <summary>Model and limits</summary>
          <p>
            Dimensionless example for a simply supported, uniform thin plate.
            Relative frequency is proportional to m²/a² + n²/b²; its reference
            is the (1,1) mode of a square plate. The phase animation is slowed
            for illustration.
          </p>
          <p>
            No calibrated specimen, measured resonance, material properties, or
            room-temperature quantum result is represented.
          </p>
        </details>
      </div>
    </section>
  );
}
