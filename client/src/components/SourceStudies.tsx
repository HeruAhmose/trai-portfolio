import groups from "./sourceStudies.json";
import type { CSSProperties } from "react";

export function SourceStudies({ collection }: { collection: keyof typeof groups }) {
  const group = groups[collection];
  const heading = "source-" + collection;
  const nativeArtwork = collection === "aether" || collection === "filament" || collection === "tamerian";
  const cameraPhoto = collection === "foundation";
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
            <a key={item.file} className="source-print" href={import.meta.env.BASE_URL + "studio/" + item.uhd} aria-label={"View " + item.title + (cameraPhoto ? " as a camera-derived 4K photograph" : nativeArtwork ? " as a native 4K image" : " as an upscaled 4K image")}>
              <img src={url} width={item.width} height={item.height} alt={item.alt} decoding="async" loading="lazy" />
              <span className="source-index">0{i+1} · {cameraPhoto ? "Camera-derived 4K" : nativeArtwork ? "Native 4K" : "4K upscale"} ↗</span>
              {item.title}
            </a>
          );
        })}
      </div>
      {cameraPhoto && <div><a href="https://www.pexels.com/photo/crop-ethnic-women-harvesting-vegetables-in-green-garden-5529760/" target="_blank" rel="noopener noreferrer">Photo: Zen Chung / Pexels ↗</a>{" · "}<a href={import.meta.env.BASE_URL + "studio/harvest.webp"} target="_blank" rel="noopener noreferrer">Original 1672 × 941 concept ↗</a></div>}
      {nativeArtwork && <a href={import.meta.env.BASE_URL + "studio/" + (collection === "tamerian" ? "engine" : collection) + "-original.webp"} target="_blank" rel="noopener noreferrer">Original 1672 × 941 concept ↗</a>}
    </section>
  );
}
