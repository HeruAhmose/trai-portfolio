import groups from "./sourceStudies.json";
import type { CSSProperties } from "react";

export function SourceStudies({ collection }: { collection: keyof typeof groups }) {
  const group = groups[collection];
  const heading = "source-" + collection;
  const nativeArtwork = collection === "aether" || collection === "filament" || collection === "tamerian";
  return (
    <section className="source-study" data-collection={collection} aria-labelledby={heading}>
      <div className="source-head">
        <div>
          <span>{group.tag}</span>
          <h2 id={heading}>{group.title}</h2>
        </div>
        <p>{group.text}</p>
      </div>
      <div className="source-frames" style={{ "--count": group.items.length } as CSSProperties}>
        {group.items.map((item,i)=>{
          const url = import.meta.env.BASE_URL + "studio/" + item.file;
          return (
            <a key={item.file} className="source-print" href={import.meta.env.BASE_URL + "studio/" + item.uhd} aria-label={"View " + item.title + (nativeArtwork ? " as a native 4K image" : " as an upscaled 4K image")}>
              <img src={url} width={item.width} height={item.height} alt={item.alt} decoding="async" loading="lazy" />
              <span className="source-index">0{i+1} · {nativeArtwork ? "Native 4K" : "4K upscale"} ↗</span>
              {item.title}
            </a>
          );
        })}
      </div>
      {nativeArtwork && <a href={import.meta.env.BASE_URL + "studio/" + (collection === "tamerian" ? "engine" : collection) + "-original.webp"} target="_blank" rel="noopener noreferrer">Original 1672 × 941 concept ↗</a>}
    </section>
  );
}
