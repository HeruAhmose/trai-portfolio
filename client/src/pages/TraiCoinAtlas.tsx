import { useId, useRef, useState } from "react";
import { Link } from "wouter";
import "./TraiCoinAtlas.css";

type Organ = readonly [string, string, string, string];
type EvidenceExample = { readonly label: string; readonly example: string; readonly route: string };

const layout = {
  "01": { x: 80, y: 245, icon: "M0 21 20 0 40 21 20 42ZM0 21H40M20 0v42M6 15l28 12M6 27l28-12" },
  "02": { x: 80, y: 420, icon: "M0 22h9l6-13 10 24 6-11h10M0 9h41M0 35h41" },
  "03": { x: 80, y: 595, icon: "M5 7h30v28H5zM15 0v7m10-7v7m-15 28v7m10-7v7m10-7v7M0 16h5m-5 10h5m30-10h6m-6 10h6M12 14h17v14H12z" },
  "04": { x: 80, y: 770, icon: "M1 5h17v12h24M1 37h17V25h24M6 5v32M35 17v8" },
  "05": { x: 1260, y: 303, icon: "M1 11 21 1 41 11 21 21ZM1 21l20 10 20-10M1 31l20 10 20-10" },
  "06": { x: 1260, y: 500, icon: "M2 36V15h8v14h7V6h8v23h7V15h8v21ZM6 36v5m30-5v5" },
  "07": { x: 1260, y: 697, icon: "M2 20h12l8-17 8 17h11M14 20l8 18 8-18M22 3v35M2 8v24m39-24v24" },
} as const;

export default function TraiCoinAtlas({
  organs,
  evidence,
}: {
  organs: readonly Organ[];
  evidence: readonly EvidenceExample[];
}) {
  const [selected, setSelected] = useState(organs[0][0]);
  const uid = useId();
  const baseId = "coin-role-" + uid.replace(/[^a-zA-Z0-9_-]/g, "");
  const detailId = baseId + "-detail";
  const selectedOrgan = organs.find(organ => organ[0] === selected) ?? organs[0];
  const example = evidence.find(entry => entry.route === selectedOrgan[3]);
  const detailRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const choose = (id: string, mobile: boolean, pointer: boolean) => {
    setSelected(id);
    if (mobile && pointer) {
      detailRef.current?.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };

  // This map supplements the review simulation with the seven documented
  // roles. Lines denote conceptual evidence relationships, not payments.
  return (
    <figure className="coin-role-atlas" aria-label="Seven distinct venture roles">
      <div className="coin-role-board" role="group" aria-label="Explore proposed coordination relationships">
        <svg className="coin-role-svg" width="3840" height="2160" viewBox="0 0 1920 1080" role="img" aria-labelledby={baseId + "-title " + baseId + "-desc"}>
          <title id={baseId + "-title"}>Shared evidence, distinct responsibilities</title>
          <desc id={baseId + "-desc"}>Seven separately attributable venture roles with illustrative relationships to a proposed transparency record. No payments, asset issuance, ownership or authorization are represented.</desc>
        <defs><linearGradient id={baseId + "-base"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#142c29" /><stop offset=".48" stopColor="#081615" /><stop offset="1" stopColor="#0e201d" /></linearGradient><linearGradient id={baseId + "-plate"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#28463d" /><stop offset=".52" stopColor="#132823" /><stop offset="1" stopColor="#101e1b" /></linearGradient><linearGradient id={baseId + "-bronze"} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e0bc78" /><stop offset=".4" stopColor="#8d7650" /><stop offset="1" stopColor="#2a3027" /></linearGradient><linearGradient id={baseId + "-record"} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#263c32" /><stop offset=".5" stopColor="#466052" /><stop offset="1" stopColor="#203831" /></linearGradient><pattern id={baseId + "-grid"} width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#8faaa0" strokeOpacity=".075" /></pattern></defs>
        <rect width="1920" height="1080" fill={"url(#" + baseId + "-base)"} />
        <rect width="1920" height="1080" fill={"url(#" + baseId + "-grid)"} />
        <rect x="30" y="30" width="1860" height="1020" rx="6" fill="none" stroke="#8d9b80" strokeOpacity=".65" strokeWidth="2" />
        <rect x="44" y="44" width="1832" height="992" fill="none" stroke="#789c8f" strokeOpacity=".24" />
        <text x="78" y="83" fontFamily="sans-serif" fontSize="20" fill="#d8b77a" fontWeight="600" textAnchor="start" letterSpacing="4">TRAI  /  COORDINATION STUDY</text>
        <text x="1842" y="83" fontFamily="sans-serif" fontSize="20" fill="#b6d8c9" fontWeight="600" textAnchor="end" letterSpacing="3">PROPOSED  ·  NOT ISSUED</text>
        <text x="78" y="140" fontFamily="Georgia, serif" fontSize="52" fill="#f3efde" fontWeight="400" textAnchor="start" letterSpacing="0">Shared evidence, distinct responsibilities</text>
        <text x="78" y="178" fontFamily="sans-serif" fontSize="25" fill="#b6cfc3" fontWeight="400" textAnchor="start" letterSpacing="0">Seven ventures retain separately attributable progress, legal status and approvals.</text>
        <path d="M78 200H1842" stroke="#d7bc7c" strokeOpacity=".55" strokeWidth="1.5" />
        <path d="M78 207H1842" stroke="#688c7c" strokeOpacity=".3" />
        <g id={baseId + "-central"}><path d="M732 254 960 214 1188 254v612l-228 38-228-38z" fill="#0b1815" stroke="#65867a" strokeWidth="2" /><rect x="752" y="249" width="416" height="615" fill={"url(#" + baseId + "-plate)"} stroke="#ad986d" strokeWidth="2" /><path d="M760 265H1160M760 848H1160" stroke="#d6b778" strokeWidth="2" /><rect x="771" y="275" width="378" height="572" fill="#10241f" stroke="#7d9e88" strokeWidth="1" /><path d="M796 281V842M1124 281V842" stroke="#a1b6ac" strokeOpacity=".25" /><rect x="786" y="289" width="348" height="543" fill="none" stroke="#b9ab7c" strokeOpacity=".5" /><path d="M777 310H1143M777 815H1143" stroke="#799c8a" strokeOpacity=".7" /></g>
        <text x="960" y="345" fontFamily="sans-serif" fontSize="25" fill="#f1dfac" fontWeight="600" textAnchor="middle" letterSpacing="3">SHARED EVIDENCE</text>
        <text x="960" y="386" fontFamily="Georgia, serif" fontSize="27" fill="#dce9de" fontWeight="400" textAnchor="middle" letterSpacing="0">Proposed transparency</text>
        <text x="960" y="419" fontFamily="Georgia, serif" fontSize="29" fill="#dce9de" fontWeight="400" textAnchor="middle" letterSpacing="0">record</text>
        <g transform="translate(810 457)"><path d="M0 0H300V47H0L-10 39V8Z" fill={"url(#" + baseId + "-record)"} stroke="#9ab5a3" strokeOpacity=".65" /><path d="M22 12h45M22 22h65M22 32h39M253 12h21v20h-21Z" fill="none" stroke="#ceceae" strokeWidth="2" strokeOpacity=".8" /><path d="M96 16h117M96 29h85" stroke="#96b7a7" strokeWidth="2" strokeOpacity=".4" /></g>
        <g transform="translate(810 519)"><path d="M0 0H300V47H0L-10 39V8Z" fill={"url(#" + baseId + "-record)"} stroke="#9ab5a3" strokeOpacity=".65" /><path d="M22 12h45M22 22h65M22 32h39M253 12h21v20h-21Z" fill="none" stroke="#ceceae" strokeWidth="2" strokeOpacity=".8" /><path d="M96 16h117M96 29h85" stroke="#96b7a7" strokeWidth="2" strokeOpacity=".4" /></g>
        <g transform="translate(810 581)"><path d="M0 0H300V47H0L-10 39V8Z" fill={"url(#" + baseId + "-record)"} stroke="#9ab5a3" strokeOpacity=".65" /><path d="M22 12h45M22 22h65M22 32h39M253 12h21v20h-21Z" fill="none" stroke="#ceceae" strokeWidth="2" strokeOpacity=".8" /><path d="M96 16h117M96 29h85" stroke="#96b7a7" strokeWidth="2" strokeOpacity=".4" /></g>
        <text x="960" y="690" fontFamily="sans-serif" fontSize="31" fill="#e7c781" fontWeight="650" textAnchor="middle" letterSpacing="2">RECORD ONLY</text>
        <text x="960" y="726" fontFamily="sans-serif" fontSize="19" fill="#b6d8c9" fontWeight="500" textAnchor="middle" letterSpacing="0">Not approval to spend</text>
        <text x="960" y="750" fontFamily="sans-serif" fontSize="19" fill="#b6d8c9" fontWeight="400" textAnchor="middle" letterSpacing="0">No asset, credit or funds move.</text>
        <path d="M814 772H1106" stroke="#a2b7a7" strokeOpacity=".5" />
          {organs.map(([id, role, name]) => {
            const station = layout[id as keyof typeof layout];
            if (!station) return null;
            const { x, y, icon } = station;
            const cy = y + 63, connector = x < 100 ? x + 580 : x, record = x < 100 ? 752 : 1168;
            return (
              <g key={id} className="coin-role-station" data-coin-organ-path={id} data-active={id === selected}>
                <path className="coin-role-path" d={"M" + connector + " " + cy + "H" + record} fill="none" stroke="#74988a" strokeWidth="3" />
                <path d={"M" + connector + " " + (cy - 5) + "H" + record} stroke="#83a99a" strokeOpacity=".22" />
                <rect x={record - 5} y={cy - 10} width="10" height="20" fill="#b0cbb5" />
                <rect className="coin-role-plate" x={x} y={y} width="580" height="126" rx="3" fill={"url(#" + baseId + "-plate)"} stroke="#64877b" strokeWidth="1.5" />
                <path d={"M" + (x + 8) + " " + (y + 10) + "H" + (x + 572) + "M" + (x + 8) + " " + (y + 116) + "H" + (x + 572)} stroke="#8fa69c" strokeOpacity=".28" />
                <path d={"M" + (x + 12) + " " + (y + 20) + "V" + (y + 106)} stroke={"url(#" + baseId + "-bronze)"} strokeWidth="5" />
                <rect x={x + 26} y={y + 31} width="64" height="64" fill="#11241f" stroke="#a49166" />
                <g transform={"translate(" + (x + 37) + " " + (y + 42) + ")"}>
                  <path d={icon} stroke="#d8b77a" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <text x={x + 111} y={y + 43} fontFamily="sans-serif" fontSize="20" fill="#e4c47d" fontWeight="600" letterSpacing="2">{id + " / " + role.toUpperCase()}</text>
                <text x={x + 110} y={y + 88} fontFamily="sans-serif" fontSize={name.length < 22 ? 32 : 28} fill="#eff1e5" fontWeight="550">{name}</text>
                <path d={"M" + (x + 551) + " " + (y + 40) + "l10 14-10 14"} stroke="#b6d8c9" strokeWidth="2.5" fill="none" />
              </g>
            );
          })}
        <path d="M78 924H1842" stroke="#a28e67" strokeWidth="1.5" />
        <rect x="80" y="944" width="1760" height="64" fill="#142820" stroke="#678779" strokeOpacity=".8" />
        <text x="111" y="972" fontFamily="sans-serif" fontSize="18" fill="#d8b77a" fontWeight="600" textAnchor="start" letterSpacing="2">ILLUSTRATIVE RELATIONSHIP</text>
        <text x="111" y="995" fontFamily="sans-serif" fontSize="23" fill="#dce7df" fontWeight="400" textAnchor="start" letterSpacing="0">Lines denote coordination context, never payments, ownership, issued assets or authorized allocations.</text>
        </svg>
        {organs.map(([id, role, name]) => {
          const station = layout[id as keyof typeof layout];
          return station ? (
            <button key={id} type="button" className="coin-role-target" data-coin-organ-select={id}
              style={{ left: 100 * station.x / 1920 + "%", top: 100 * station.y / 1080 + "%", width: 100 * 580 / 1920 + "%", height: 100 * 126 / 1080 + "%" }}
              aria-label={name + " — " + role} aria-controls={detailId} aria-pressed={id === selected}
              onClick={() => choose(id, false, false)} />
          ) : null;
        })}
      </div>
      <div ref={mobileRef} className="coin-role-mobile" role="group" aria-label="Explore the seven venture roles">
        {organs.map(([id, role, name]) => (
          <button key={id} type="button" className="coin-role-mobile-target" data-coin-organ-select={id}
            aria-controls={detailId} aria-pressed={id === selected}
            onClick={event => choose(id, true, event.detail > 0)}>
            <small>{id} / {role}</small><span>{name}</span><span className="coin-role-cue" aria-hidden="true">→</span>
          </button>
        ))}
        <div className="coin-role-mobile-record">
          <strong>Proposed transparency record</strong>
          <span>Record only. An evidenced milestone does not authorize payment, ownership or spending.</span>
        </div>
      </div>
      <figcaption>Conceptual evidence relationships, not payment routes or a live ledger. The existing Evidence Observatory's independent-review example remains separate.</figcaption>
      <section ref={detailRef} className="coin-role-detail" id={detailId} aria-live="polite" aria-atomic="true" data-coin-organ-detail={selected}>
        <div>
          <p className="coin-role-status">{selectedOrgan[0]} / {selectedOrgan[1]} / Concept only</p>
          <h3>{selectedOrgan[2]}</h3>
          <p>{example
            ? <>The Evidence Observatory associates this venture with an illustrative {example.label.toLowerCase()} example (“{example.example}”). That is not a claim of an actual milestone.</>
            : <>The page designates this venture as the {selectedOrgan[1]}. It assigns no separate named evidence-class example to this role.</>}</p>
          <p>Separate venture evidence and approvals remain distinct. This is not an issued token, ownership claim, financial return or authorization to spend.</p>
        </div>
        <div className="coin-role-actions">
          <Link href={selectedOrgan[3]} data-coin-organ-role-link={selected}>Explore {selectedOrgan[2]} →</Link>
          <button type="button" className="coin-role-choose" onClick={() => {
            const control = mobileRef.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
            control?.focus({ preventScroll: true });
            control?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
          }}>Choose another role ↑</button>
        </div>
      </section>
    </figure>
  );
}
