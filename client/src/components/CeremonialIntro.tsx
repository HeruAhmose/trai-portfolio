import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSoundPreferences } from "@/contexts/SoundPreferencesContext";
import { useSovereignSound } from "@/hooks/useSovereignSound";

interface CeremonialIntroProps {
  onComplete: () => void;
}

type IntroPhase = 0 | 1 | 2;

const phaseCopy = [
  {
    eyebrow: "HeruAhmose Studios  /  The Living Blueprint",
    title: "Five minutes to six.",
    body: "A shop in Concord is closing. A MeLaNiNa jacket still has to cross town. At the door, a Mela Nation driver takes the last box.",
    art: "mobility",
  },
  {
    eyebrow: "Queen Califia  /  Mandate of Mistrust",
    title: "A warning at dispatch.",
    body: "In a simulated case, someone wants the workstation taken offline. Queen Califia checks who asked. Even a score of 0.96 cannot give a viewer that authority.",
    art: "califia",
  },
  {
    eyebrow: "Mela Nation  /  A delivery concept",
    title: "A light in the window.",
    body: "The driver knocks. Inside, the same triangle that passed in gold on the side of the truck lies stitched in bronze on the jacket.",
    art: "arrival",
  },
] as const;

export function CeremonialIntro({ onComplete }: CeremonialIntroProps) {

  const completedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<IntroPhase>(0);
  const [visible, setVisible] = useState(true);
  const { preferences, updatePreferences } = useSoundPreferences();
  const sound = useSovereignSound();

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    sound.chime();
    setVisible(false);
    exitTimerRef.current = window.setTimeout(onComplete, 260);
  }, [onComplete, sound]);

  const advance = useCallback(() => {
    sound.navigate();
    setPhase(current => {
      if (current === 2) {
        finish();
        return current;
      }
      return (current + 1) as IntroPhase;
    });
  }, [finish, sound]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null)
        window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // A native modal owns keys from its controls, even if this intro
      // is still mounted behind the browser's top layer.
      if (event.defaultPrevented || completedRef.current ||
          (event.target instanceof Element && event.target.closest("dialog[open]"))) return;
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        advance();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [advance, finish]);

  const current = phaseCopy[phase];
  const picture = import.meta.env.BASE_URL + "studio/" + phaseCopy[phase].art;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="TRAI ceremonial introduction"
          data-ceremonial-sound={preferences.enabled ? "on" : "off"}
          className="first-light-prologue fixed inset-0 z-[2147483000]"
          style={{ background: "#050709" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <img className="prologue-still" key={picture} src={picture+".webp"}
            srcSet={picture+".webp 1672w, "+picture+"-uhd.webp 3840w"}
            sizes="100vw" alt="" fetchPriority="high" />
          <span className="prologue-imprint">TRAI &nbsp; / &nbsp; 0{phase+1} — 03</span>
          <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-8 sm:top-8">
            <button
              type="button"
              data-intro-sound-toggle="true"
              onClick={() => updatePreferences({ enabled: !preferences.enabled })}
              aria-pressed={preferences.enabled}
              className="rounded-full border border-[#d8aa43]/45 bg-black/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#f7d778] transition-colors hover:border-[#f7d778] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7d778]"
            >
              {preferences.enabled ? "Sound on" : "Enable sound"}
            </button>
            <button
              type="button"
              onClick={finish}
              className="rounded-full border border-white/30 bg-black/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#d8aa43] hover:text-[#f7d778] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7d778]"
            >
              Skip intro
            </button>
          </div>

          <div className="prologue-words">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl"
              >
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d8aa43] sm:text-xs">
                  {current.eyebrow}
                </p>
                <h1
                  className="text-[clamp(2.3rem,7vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#f4f0e6]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {current.title}
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-[#f4f0e6]/70 sm:text-base">
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>

            <div
              className="mt-8 flex items-center gap-2"
              aria-label={`Introduction step ${phase + 1} of 3`}
            >
              {[0, 1, 2].map(index => (
                <span
                  key={index}
                  className={`h-1.5 rounded-full transition-all ${
                    index === phase ? "w-8 bg-[#d8aa43]" : "w-3 bg-white/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              autoFocus
              onClick={advance}
              onMouseEnter={sound.hover}
              className="mt-7 min-w-48 rounded-full bg-[#d8aa43] px-7 py-3 text-sm font-black uppercase tracking-[0.16em] text-[#050709] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {phase === 2 ? "Enter TRAI" : "Continue"}
            </button>
            <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-white/45">
              User-paced · Enter or Space activates · Right Arrow continues · Escape skips
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
