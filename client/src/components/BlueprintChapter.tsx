import type { ReactNode } from "react";
import "./BlueprintChapter.css";

type Scene = { id: string; label: string };
type Props = {
  index: string; title: string; line: string; description: ReactNode;
  frame: string; alt: string; focus?: string;
  tone: "matter" | "access" | "return" | "identity"; scene: Scene; next: Scene;
  children?: ReactNode;
  artwork?: { src: string; srcSet: string; sizes: string; caption: string };
};

export function BlueprintChapter({
  index, title, line, description, frame, alt, focus = "center",
  tone, scene, next, children, artwork,
}: Props) {
  const studio = import.meta.env.BASE_URL + "studio/";
  const chapter = "blueprint-" + scene.id;
  return (
    <section className="blueprint-chapter" data-tone={tone} aria-labelledby={chapter}>
      <div className="blueprint-canvas" data-artwork={artwork ? "override" : undefined}>
        <figure className="blueprint-frame">
          <picture>
            {!artwork && <source media="(min-width: 1680px)" srcSet={studio + frame + "-uhd.webp"} />}
            <img src={artwork?.src ?? studio + frame + ".webp"} srcSet={artwork?.srcSet} sizes={artwork?.sizes} width={artwork ? 3840 : 1672} height={artwork ? 2160 : 941}
              alt={alt} fetchPriority="high" decoding="async" style={{ objectPosition: focus }} />
          </picture>
          <figcaption>{artwork?.caption ?? "Fictional concept frame · UHD derivative is upscaled"}</figcaption>
        </figure>
        <div className="blueprint-title">
          <p>{index} / The Living Blueprint</p>
          <h1 id={chapter}>{title}</h1>
          <span>{line}</span>
        </div>
      </div>
      <div className="blueprint-reading">
        <div className="blueprint-description"><p>{description}</p>{children}</div>
        <nav aria-label="Follow this chapter in The Living Blueprint">
          <a href={studio + "index.html#" + scene.id}><small>Watch this scene</small>{scene.label}<span aria-hidden="true"> ↗</span></a>
          <a href={studio + "index.html#" + next.id}><small>Follow the match cut</small>{next.label}<span aria-hidden="true"> ↗</span></a>
        </nav>
      </div>
    </section>
  );
}
