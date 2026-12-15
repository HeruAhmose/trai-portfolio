import {
  useCallback,
  useEffect,
  lazy,
  Suspense,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CeremonialIntro } from "./components/CeremonialIntro";
import { PremiumNavigation } from "./components/PremiumNavigation";
import {
  SoundPreferencesProvider,
  useSoundPreferences,
} from "./contexts/SoundPreferencesContext";
import { VoicePreferencesProvider } from "./contexts/VoicePreferencesContext";
import { GestureNavigationProvider } from "./contexts/GestureNavigationContext";
import { PremiumFooter } from "./components/PremiumFooter";
import { SovereignAudioEngine } from "./components/SovereignAudioEngine";
import { SovereignCursor } from "./components/SovereignCursor";
import { ScrollProgressIndicator } from "./components/ScrollProgressIndicator";
import { useSovereignSound } from "./hooks/useSovereignSound";
import { estatePathForTab, estateTabForPath } from "./lib/estateRoutes";

const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const MaterialsScience = lazy(() => import("./pages/MaterialsScience"));
const CommunityImpact = lazy(() => import("./pages/CommunityImpact"));
const ResearchLab = lazy(() => import("./pages/ResearchLab"));
const Timeline = lazy(() => import("./pages/Timeline"));
const SearchablePatentClaims = lazy(
  () => import("./components/SearchablePatentClaims")
);
const EnergyHarvesting = lazy(() =>
  import("./pages/EnergyHarvesting").then(m => ({ default: m.EnergyHarvesting }))
);
const Manufacturing = lazy(() =>
  import("./pages/Manufacturing").then(m => ({ default: m.Manufacturing }))
);
const Applications = lazy(() =>
  import("./pages/Applications").then(m => ({ default: m.Applications }))
);
const QuantumResearchEnhanced = lazy(
  () => import("./pages/QuantumResearchEnhanced")
);
const NotFound = lazy(() => import("./pages/NotFound"));
const HomeSovereign = lazy(() => import("./pages/HomeSovereign"));
const TrueMelangePhi = lazy(() => import("./pages/TrueMelangePhi"));
const QueenCalifiaPage = lazy(() => import("./pages/QueenCalifia"));
const MelaNationPage = lazy(() => import("./pages/MelaNation"));
const MeLaNiNaPage = lazy(() => import("./pages/MeLaNiNa"));
const NuTaMeriPage = lazy(() => import("./pages/NuTaMeri"));
const TraiCoinPage = lazy(() => import("./pages/TraiCoin"));
const FounderPage = lazy(() => import("./pages/FounderPage"));
const PeoplesFoundation = lazy(() => import("./pages/PeoplesFoundation"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const HKAssistant = lazy(() => import("./components/HKAssistant"));
const CommandPalette = lazy(() =>
  import("./components/CommandPalette").then(module => ({
    default: module.CommandPalette,
  }))
);

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 border-2 border-[#d6a33a]/30 border-t-[#d6a33a] rounded-full animate-spin" />
      <span className="text-white/40 text-sm font-mono">Loading...</span>
    </div>
  </div>
);

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={HomeSovereign} />
        <Route path="/case-studies" component={CaseStudies} />
        <Route path="/materials" component={MaterialsScience} />
        <Route path="/community" component={CommunityImpact} />
        <Route path="/research" component={ResearchLab} />
        <Route path="/timeline" component={Timeline} />
        <Route path="/patent-claims" component={SearchablePatentClaims} />
        <Route path="/energy" component={EnergyHarvesting} />
        <Route path="/manufacturing" component={Manufacturing} />
        <Route path="/quantum" component={QuantumResearchEnhanced} />
        <Route path="/applications" component={Applications} />
        <Route path="/true-melange" component={TrueMelangePhi} />
        <Route path="/queen-califia" component={QueenCalifiaPage} />
        <Route path="/mela-nation" component={MelaNationPage} />
        <Route path="/melanina" component={MeLaNiNaPage} />
        <Route path="/nu-ta-meri" component={NuTaMeriPage} />
        <Route path="/trai-coin" component={TraiCoinPage} />
        <Route path="/founder" component={FounderPage} />
        <Route path="/peoples-foundation" component={PeoplesFoundation} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function SovereignRuntime() {
  const hkLauncherRef = useRef<HTMLButtonElement>(null);
  const [hkAssistantOpen, setHkAssistantOpen] = useState(false);
  const [hkAssistantLoaded, setHkAssistantLoaded] = useState(false);
  const [mobileHeader, setMobileHeader] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches);
  const [worldPortalReady, setWorldPortalReady] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [commandPaletteLoaded, setCommandPaletteLoaded] = useState(false);
  const [location, setLocation] = useLocation();
  const reduceMotion = useReducedMotion();
  const { preferences, updatePreferences } = useSoundPreferences();
  const sound = useSovereignSound();
  const [introPhase, setIntroPhase] = useState<"sovereign" | "done">(() => {
    if (typeof window !== "undefined") {
      const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
      const rootPath = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
      if (currentPath !== rootPath) return "done";
    }
    return "sovereign";
  });

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const sync = () => setMobileHeader(query.matches);
    sync();
    query.addEventListener("change", sync);
    const ready = () => setWorldPortalReady(typeof (window as any).TRAIOrganismV5?.open === "function");
    window.addEventListener("trai:organism-ready", ready);
    ready();
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("trai:organism-ready", ready);
    };
  }, []);

  const toggleSound = useCallback(() => {
    updatePreferences({ enabled: !preferences.enabled });
  }, [preferences.enabled, updatePreferences]);

  const closeHkAssistant = useCallback(() => {
    setHkAssistantOpen(false);
    window.requestAnimationFrame(() => hkLauncherRef.current?.focus());
  }, []);

  useEffect(() => {
    if (hkAssistantOpen) setHkAssistantLoaded(true);
  }, [hkAssistantOpen]);

  useEffect(() => {
    if (commandPaletteOpen) setCommandPaletteLoaded(true);
  }, [commandPaletteOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        sound.click();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sound]);

  const handleTabChange = (tabId: string) => {
    const route = estatePathForTab(tabId);
    sound.navigate();
    const transition = (window as any).TRAIOrganismV5?.transitionInternal;
    if (typeof transition === "function") {
      void transition(() => setLocation(route), { label: tabId });
      return;
    }
    setLocation(route);
  };


  const hkLauncher = (<motion.button
              ref={hkLauncherRef}
              onClick={() => {
                sound.unlock();
                setHkAssistantOpen(!hkAssistantOpen);
              }}
              onMouseEnter={sound.hover}
              className={mobileHeader ? "flex min-h-11 items-center justify-center rounded-lg px-2 text-[#d6a33a] hover:bg-white/5" : "fixed bottom-4 left-4 z-[2147482400] flex h-14 items-center gap-2 rounded-full px-4 shadow-2xl"}
              style={mobileHeader ? undefined : {
                background: "linear-gradient(135deg, #D4AF37, #B87333)",
                boxShadow: "0 0 30px rgba(212,175,55,0.5)",
              }}
              whileHover={mobileHeader ? undefined : {
                scale: 1.06,
                boxShadow: "0 0 50px rgba(212,175,55,0.8)",
              }}
              whileTap={{ scale: 0.94 }}
              title="Open H.K. Assistant"
              aria-label={
                hkAssistantOpen
                  ? "Close H.K. Assistant"
                  : "Open H.K. Assistant"
              }
              aria-expanded={hkAssistantOpen}
            >
              <span className={mobileHeader ? "text-xs font-bold tracking-wider" : "text-base font-black tracking-[0.12em] text-black"}>
                H.K.
              </span>
              {!mobileHeader && <span className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-black/70 sm:inline">Assistant</span>}
            </motion.button>);
  const mobileUtilities = mobileHeader ? (
    <>
      {hkLauncher}
      {worldPortalReady && (
        <button
          type="button"
          data-mobile-world-launcher="true"
          aria-label="Open TRAI worlds"
          aria-haspopup="dialog"
          className="min-h-11 rounded-lg px-2 text-xs font-medium text-[#d6a33a] hover:bg-white/5"
          onClick={event => {
            const portal = (window as any).TRAIOrganismV5;
            const next = portal?.manifest?.worlds?.find((world: { id: string }) => world.id !== portal.world);
            portal?.open?.(next?.id, event.currentTarget);
          }}
        >
          Worlds
        </button>
      )}
    </>
  ) : null;

  return (
    <VoicePreferencesProvider>
      <GestureNavigationProvider>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <SovereignCursor />
            {commandPaletteLoaded && (
              <Suspense fallback={null}>
                <CommandPalette
                  isOpen={commandPaletteOpen}
                  onClose={() => setCommandPaletteOpen(false)}
                />
              </Suspense>
            )}
            {introPhase === "sovereign" && (
              <CeremonialIntro onComplete={() => setIntroPhase("done")} />
            )}
            <PremiumNavigation
              activeTab={estateTabForPath(location)}
              onTabChange={handleTabChange}
              isMuted={!preferences.enabled}
              onMuteToggle={toggleSound}
              mobileUtilities={mobileUtilities}
              onSearchOpen={() => {
                sound.click();
                setCommandPaletteOpen(true);
              }}
            />
            <motion.main
              key={location}
              data-sovereign-route-motion="true"
              data-motion-reduced={reduceMotion ? "true" : "false"}
              className="pt-16 min-h-screen bg-background"
              initial={reduceMotion ? false : { opacity: 0.72, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
            >
              <Router />
            </motion.main>
            <PremiumFooter />
            <ScrollProgressIndicator />
            <SovereignAudioEngine
              enabled={preferences.enabled}
              masterVolume={preferences.masterVolume}
              onToggle={toggleSound}
            />
            {!mobileHeader && hkLauncher}
            {hkAssistantLoaded && (
              <Suspense fallback={null}>
                <HKAssistant
                  isOpen={hkAssistantOpen}
                  onClose={closeHkAssistant}
                />
              </Suspense>
            )}
          </TooltipProvider>
        </ThemeProvider>
      </GestureNavigationProvider>
    </VoicePreferencesProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <SoundPreferencesProvider>
        <SovereignRuntime />
      </SoundPreferencesProvider>
    </ErrorBoundary>
  );
}

export default App;
