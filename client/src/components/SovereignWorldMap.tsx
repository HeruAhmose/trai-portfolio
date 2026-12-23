import React, { useState } from "react";
import { asset } from "@/lib/media";
import "./SovereignWorldMap.css";

interface Region {
  id: number;
  name: string;
  role: string;
  organ: string;
  desc: string;
  route: string;
  external?: string;
  x: number; // % of canvas width
  y: number; // % of canvas height
  color: string;
  glyph: string;
}

const REGIONS: Region[] = [
  {
    id: 0,
    name: "Carbon Forge",
    role: "Skeleton",
    organ: "Tamerian Materials",
    desc: "Bio-derived multifunctional composites for self-powered sensing. Integrated performance remains unvalidated.",
    route: "/materials",
    external: "https://tamerian-materials.com/",
    x: 24,
    y: 25,
    color: "#c87941",
    glyph: "⬡",
  },
  {
    id: 1,
    name: "Saffron Gardens",
    role: "Heart",
    organ: "True Mélange Φ",
    desc: "Saffron-hemp biotechnology platform. First product: Blue-Gold Daily RTD tea. Biological sovereignty — what the organism metabolizes.",
    route: "/true-melange",
    x: 32,
    y: 19,
    color: "#d8aa43",
    glyph: "Φ",
  },
  {
    id: 2,
    name: "Blue Cyber Citadel",
    role: "Brain",
    organ: "Queen Califia",
    desc: "Human-authorized, evidence-bound cybersecurity command demo. Triple-core: Cyber, Identity, Markets.",
    route: "/queen-califia",
    external: "https://heruahmose.github.io/QueenCalifia-CyberAI/",
    x: 70,
    y: 19,
    color: "#4a9eff",
    glyph: "◈",
  },
  {
    id: 3,
    name: "Caravan Arteries",
    role: "Vessels",
    organ: "Mela Nation",
    desc: "Last-mile logistics, community access, resilient distribution. Mobility sovereignty — the blood vessels of the organism.",
    route: "/mela-nation",
    x: 86,
    y: 26,
    color: "#e85d3a",
    glyph: "⟳",
  },
  {
    id: 4,
    name: "Woven Identity Coast",
    role: "Skin",
    organ: "MeLaNiNa",
    desc: "Hemp apparel, cultural expression, employee-ownership pathways. Identity sovereignty — the skin that carries memory.",
    route: "/melanina",
    x: 87,
    y: 78,
    color: "#9b59b6",
    glyph: "◉",
  },
  {
    id: 5,
    name: "Digital Bridge Delta",
    role: "Hands",
    organ: "TechBridge",
    desc: "Planned Digital Navigator hubs with deterministic H.K. triage. Community reach — the hands designed to build bridges.",
    route: "/community",
    external: "https://techbridge-collective.org/",
    x: 64,
    y: 79,
    color: "#2ecc71",
    glyph: "⌬",
  },
  {
    id: 6,
    name: "Foundation Hearth",
    role: "Lymphatic",
    organ: "The Peoples Foundation",
    desc: "Separate regenerative-beneficiary affiliate. EIN obtained; tax-exempt status pending counsel confirmation. Intended regenerative-return channel.",
    route: "/peoples-foundation",
    x: 26,
    y: 79,
    color: "#d8aa43",
    glyph: "∞",
  },
];

// Original relationship graph preserved; map symbols indicate organ relationships only.
const CONNECTIONS = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[1,5],[2,4],[0,6]];
interface Props {
  onRegionClick?: (region: Region) => void;
  onRegionHover?: (id: number) => void;
  soundHover?: () => void;
  soundClick?: () => void;
}
export function SovereignWorldMap({ onRegionClick }: Props) {
  const [active, setActive] = useState(1);
  const region=REGIONS[active];
  const enter=(r:Region)=>{setActive(r.id); onRegionClick?.(r);};
  return <div className="rw-atlas">
    <div className="rw-stage">
      <img loading="lazy" decoding="async" width="1600" height="900"
        src={asset("/media/cinematic/remembered-world.svg")}
        alt="The Americas shown as borderless physical geography, under the founder's visionary name Ameru-ca. Lemuria and Atlantis are linked visionary identities of Ameru-ca, not geographic places."/>
      <svg className="rw-orbit" viewBox="0 0 1600 900" aria-hidden="true">
        {CONNECTIONS.map(([a,b],i)=>{
          const A=REGIONS[a],B=REGIONS[b],x=A.x*16,y=A.y*9,X=B.x*16,Y=B.y*9;
          const mx=(x+X)/2+(Y-y)*.12,my=(y+Y)/2-(X-x)*.10;
          return <path key={i} d={`M ${x} ${y} Q ${mx} ${my} ${X} ${Y}`} className={a===active||b===active?"rw-line rw-line-active":"rw-line"} />;
        })}
      </svg>
      <div className="rw-hotspots">
        {REGIONS.map(r=><button key={r.id} type="button" className={`rw-hotspot ${active===r.id?"rw-selected":""}`}
          style={{left:r.x+"%",top:r.y+"%","--rw-accent":r.color} as React.CSSProperties}
          aria-label={`Enter ${r.organ}, ${r.role}`} aria-pressed={active===r.id}
          onClick={()=>enter(r)}>
          <span className="rw-sigil" aria-hidden="true">{r.glyph}</span><span className="rw-role">{r.role}</span>
        </button>)}
      </div>
    </div>
    <div className="rw-context">
      <p><strong>Ameru-ca</strong> · The founder’s cosmological vision of the Americas remembered before colonial borders. <strong>Lemuria and Atlantis</strong> are linked symbolic identities of Ameru-ca in the TRAI cosmology, not established historical equivalences or geographic locations.</p>
      <p className="rw-small">Physical geography: present-day generalised coastline, rivers and lakes; no reconstructed ancient shoreline, political borders, tribal territories or sacred claims. Indigenous peoples have distinct, longstanding histories and living nations. Orbiting icons are the seven TRAI ventures, not geographic sites.</p>
      <div className="rw-references"><a href={asset("/media/cinematic/remembered-world-3840.png")} target="_blank" rel="noopener noreferrer">Inspect native UHD plate →</a><a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer">Physical map data →</a><a href="https://americanindian.si.edu/nk360/about/essential-understandings" target="_blank" rel="noopener noreferrer">Indigenous histories →</a></div>
    </div>
    <div className="rw-mobile" aria-label="Seven interconnected TRAI worlds">
      {REGIONS.map(r=><button key={r.id} type="button" className={`rw-mobile-control ${active===r.id?"rw-selected":""}`}
        style={{"--rw-accent":r.color} as React.CSSProperties}
        aria-label={`Enter ${r.organ}, ${r.role}`} aria-pressed={active===r.id}
        onClick={()=>enter(r)}>
        <span className="rw-sigil" aria-hidden="true">{r.glyph}</span><span><small>{r.role}</small>{r.organ}</span><span aria-hidden="true">→</span>
      </button>)}
    </div>
    <div className="rw-detail" aria-live="polite">
      <div><p className="rw-region" style={{color:region.color}}>{region.name} · {region.role}</p><h3>{region.organ}</h3><p>{region.desc}</p></div>
      <div className="rw-actions"><button type="button" onClick={()=>enter(region)}>Enter world →</button>{region.external&&<a href={region.external} target="_blank" rel="noopener noreferrer">Open live site →</a>}</div>
    </div>
  </div>;
}
