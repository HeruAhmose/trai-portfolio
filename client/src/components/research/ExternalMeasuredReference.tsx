/**
 * External data: Wasi Ahmadi, University of Bristol (2024),
 * https://doi.org/10.5281/zenodo.10640302 (CC BY 4.0).
 * Figure and descriptive baseline independently derived from BB_data.mat/t0.mat.
 * The external specimen is not Project Aether hardware.
 */
export default function ExternalMeasuredReference() {
  const chart = import.meta.env.BASE_URL + "studio/aether-external-measured-reference";
  const linkStyle = "inline-flex min-h-11 items-center text-[#dbbe8e] underline underline-offset-4 break-words";
  return (
    <section
      id="aether-external-evidence"
      tabIndex={-1}
      aria-labelledby="aether-external-evidence-title"
      className="container mx-auto scroll-mt-24 border-t border-border px-4 py-16"
    >
      <p className="text-xs uppercase tracking-widest text-[#dbbe8e]">
        External evidence / Published mechanical measurement
      </p>
      <h2 id="aether-external-evidence-title" className="mt-4 font-serif text-3xl sm:text-4xl">
        Evidence is more than a fit
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
        A published University of Bristol passive cantilever decay record shows
        why a mathematical model needs evidence beyond the data used to fit it.
        This specimen is not the Aether plate model above.
      </p>
      <figure className="mt-8 min-w-0">
        <picture>
          <source media="(max-width: 639px)" srcSet={chart + "-mobile.svg"} />
          <img
          src={chart + ".svg"}
          width={3840}
          height={2160}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-lg border border-border"
          alt="External measured modal decay, cycle frequency, amplitude versus an exponential baseline, and residual. The baseline departs from the observed amplitude in the held-out half; exact values and source follow."
          />
        </picture>
        <figcaption className="mt-3 text-sm leading-relaxed text-foreground/70">
          Cyan: response derived from published measurement. Gold: simple descriptive
          baseline, not a measured result. Shading marks the second half that was
          not used in fitting. Independent analysis of the processed modal record.
        </figcaption>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <a className={linkStyle} href={chart + ".svg"}>Inspect scalable chart ↗</a>
          <a className={linkStyle} href={chart + ".png"}>Open native 4K chart ↗</a>
        </div>
      </figure>
      <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="min-w-0">
          <dt className="text-sm leading-relaxed text-foreground/70">External record</dt>
          <dd className="mt-1 font-serif text-3xl text-[#dbbe8e]">124 cycles</dd>
          <dd className="mt-1 text-sm leading-relaxed text-foreground/75">
            124,000 processed rows; not independent samples or raw camera frames.
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm leading-relaxed text-foreground/70">Observed cycle frequency · medians</dt>
          <dd className="mt-1 font-serif text-3xl text-[#dbbe8e]">6.431 → 6.172 Hz</dd>
          <dd className="mt-1 text-sm leading-relaxed text-foreground/75">
            First 20 vs last 20 reciprocal cycle durations.
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm leading-relaxed text-foreground/70">Log-amplitude residual · RMS</dt>
          <dd className="mt-1 font-serif text-3xl text-[#dbbe8e]">0.083 → 0.539</dd>
          <dd className="mt-1 text-sm leading-relaxed text-foreground/75">
            62 fit cycles vs 62 held-out cycles: the simple baseline misses the later decay.
          </dd>
        </div>
      </dl>
      <details className="mt-6 rounded-lg border border-border bg-card p-4 sm:p-6">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-foreground">
          Read how the comparison was made
        </summary>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
          From the archived cycle timestamps, take reciprocal duration in hertz.
          Compare the cycle half-range with a baseline fitted to the natural log
          of relative amplitude using the first 62 cycles; measure residuals in
          the remaining 62. Early frequency interquartile range: 6.358–6.518 Hz;
          late range: 6.166–6.174 Hz. These describe variation within this single
          sequential record, not confidence intervals or instrument calibration.
          The external study's nonlinear model is not replicated here.
        </p>
      </details>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-foreground/80">
        No owner-specific physical Aether evidence has been established; this
        external record does not establish any integrated Aether performance, energy extraction or
        superconductivity result. Independent
        repeats and calibration evidence are not supplied by this archive.
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/70">
        Data: Wasi Ahmadi, University of Bristol (2024), Experimental ROM-based
        nonlinear system identification of damped nonlinear structures.
        Derived analysis and chart adapted from the archived measured response.
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5">
        <a className={linkStyle} href="https://doi.org/10.5281/zenodo.10640302">Dataset DOI ↗</a>
        <a className={linkStyle} href="https://doi.org/10.1016/j.ymssp.2024.111893">Primary published paper ↗</a>
        <a className={linkStyle} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0 ↗</a>
      </div>
    </section>
  );
}
