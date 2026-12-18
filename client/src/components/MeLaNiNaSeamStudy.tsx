import "./MeLaNiNaSeamStudy.css";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";

const assetBase = import.meta.env.BASE_URL;
const media = assetBase + "media/melanina/";
const widths = [480, 768, 1152, 1440, 3840];

export function MeLaNiNaSeamStudy() {
  useArtworkFragment("split-apex-study", "interrupted-seam-study");
  return (
    <section
      id="interrupted-seam-study"
      className="seam-study scroll-mt-20"
      aria-labelledby="split-apex-study"
    >
      <div className="seam-study__spread">
        <figure className="seam-study__plate">
          <img
            data-interrupted-seam
            src={media + "interrupted-seam-768.webp"}
            srcSet={widths
              .map(width => `${media}interrupted-seam-${width}.webp ${width}w`)
              .join(", ")}
            sizes="(min-width: 2190px) 1100px, (min-width: 900px) 52vw, 100vw"
            width={3840}
            height={2160}
            loading="lazy"
            decoding="async"
            alt="Macro render of a copper-toned panel between dark teal seams, with visible topstitching and an interrupted triangular brass pull."
          />
          <figcaption>
            <span>
              Interrupted Seam · Blender render from a native 3840 × 2160
              master, not a photograph or a production sample.
            </span>
            <a href={media + "interrupted-seam-3840.webp"}>
              View full 4K render
            </a>
          </figcaption>
        </figure>

        <div className="seam-study__notes">
          <p className="seam-study__kicker">
            Collection 001 / Construction study
          </p>
          <h2 id="split-apex-study" tabIndex={-1} className="scroll-mt-24">
            The split-apex jacket.
          </h2>

          <a
            className="seam-study__match"
            href={assetBase + "nu-ta-meri/#meridian-arrival"}
            aria-label="Match cut: from the stepped vent to Nu Ta Meri’s terraces"
          >
            <img
              data-seam-preview
              src={media + "meridian-match-480.webp"}
              srcSet={`${media}meridian-match-480.webp 480w, ${media}meridian-match-800.webp 800w`}
              sizes="(min-width: 1350px) 550px, (min-width: 900px) 38vw, 90vw"
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span className="seam-study__match-label">
              <span className="seam-study__kicker">
                Match cut · City proposal
              </span>
              <strong>Nu Ta Meri</strong>
            </span>
            <span aria-hidden="true" className="seam-study__arrow">
              ↗
            </span>
          </a>

          <details>
            <summary>View the back construction drawing</summary>
            <p className="seam-study__archive">
              The archive’s broken-pyramid prints and bold back panels become
              two offset seams, a stepped back vent and one teal stitch at the
              hinge.
            </p>
            <svg
              viewBox="0 0 480 340"
              role="img"
              aria-label="Concept sketch: two offset diagonal seams meet a stepped back vent on a relaxed jacket."
              className="mt-4 h-auto w-full max-w-md"
            >
              <rect width="480" height="340" fill="#11151a" />
              <path
                d="M22 287H458M22 52H458M240 32V309"
                stroke="#334049"
                strokeDasharray="3 7"
              />
              <path
                d="M204 58Q240 72 276 58L326 83L389 233L355 250L322 182L324 292H155L157 182L124 250L90 233L153 83Z"
                fill="#282a29"
                stroke="#ded4bb"
                strokeWidth="2"
              />
              <path
                d="M155 102L229 167L324 103L325 143L229 200L156 142Z"
                fill="#70513e"
                stroke="#dfb78e"
              />
              <path
                d="M229 167L262 190L262 207L247 207L247 232L229 232V292"
                fill="none"
                stroke="#8ed6cd"
                strokeWidth="3"
              />
              <path
                d="M124 250L137 244M355 250L342 244M204 59Q240 87 276 59"
                fill="none"
                stroke="#c8bcaa"
                strokeWidth="2"
              />
              <path
                d="M264 206H410M285 132L353 70H442"
                fill="none"
                stroke="#c4b39a"
                strokeWidth="1"
              />
              <circle cx="264" cy="206" r="3" fill="#8ed6cd" />
              <circle cx="285" cy="132" r="3" fill="#dfb78e" />
            </svg>
          </details>
        </div>
      </div>
    </section>
  );
}
