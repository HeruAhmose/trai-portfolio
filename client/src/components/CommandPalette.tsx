import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const navigatingRef = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    navigatingRef.current = false;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(timer);
      if (!navigatingRef.current) {
        const opener = openerRef.current;
        const fallback = [...document.querySelectorAll<HTMLElement>('[aria-label="Open navigation menu"], [aria-label="Open command search"]')].find(node => node.getClientRects().length > 0);
        const target = opener?.isConnected && opener !== document.body && opener.getClientRects().length ? opener : fallback;
        target?.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  const handleDialogKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
    if (e.key === "Tab") {
      const controls = [...(panelRef.current?.querySelectorAll<HTMLElement>('input, button:not([disabled])') || [])];
      const first = controls[0], last = controls.at(-1);
      if (e.shiftKey && document.activeElement === first && last) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last && first) { e.preventDefault(); first.focus(); }
    }
  };

  const handleSelect = useCallback(
    (url: string) => {
      navigatingRef.current = true;
      onClose();
      if (url.startsWith("http")) {
        window.open(url, "_blank");
      } else {
        navigate(url);
      }
    },
    [onClose, navigate]
  );

  const routes = [
    {
      title: "TRAI Sovereignty Stack",
      url: "/",
      icon: "◎",
      description: "Seven independently viable, mutually reinforcing organs",
    },
    { title: "Quantum Research", url: "/quantum", icon: "⚛️" },
    { title: "Materials Science", url: "/materials", icon: "🔬" },
    { title: "Community Impact / TechBridge", url: "/community", icon: "🤝" },
    { title: "Patent Claims", url: "/patent-claims", icon: "📜" },
    { title: "Validation Plans", url: "/case-studies", icon: "✓" },
    { title: "Queen Califia", url: "/queen-califia", icon: "👑" },
    { title: "The Peoples Foundation", url: "/peoples-foundation", icon: "◈" },
    { title: "TRAI Coin", url: "/trai-coin", icon: "◎", description: "Proof of progress · evidence observatory · coordination concept" },
    { title: "True Mélange Φ", url: "/true-melange", icon: "Φ", description: "Blue-Gold Daily · biological stewardship" },
    { title: "Mela Nation", url: "/mela-nation", icon: "↗", description: "Mobility and delivery" },
    { title: "MeLaNiNa", url: "/melanina", icon: "◇", description: "Fashion · apparel · Pyramid No Scheme" },
    { title: "Nu Ta Meri", url: "/nu-ta-meri", icon: "⌂", description: "Proposed regenerative city" },
    { title: "Research Lab", url: "/research", icon: "⊙", description: "Project Aether" },
    { title: "Energy Harvesting", url: "/energy", icon: "ϟ" },
    { title: "Manufacturing", url: "/manufacturing", icon: "⌬" },
    { title: "Applications", url: "/applications", icon: "▣" },
    { title: "Timeline", url: "/timeline", icon: "◷" },
    { title: "Founder", url: "/founder", icon: "◉" },
    { title: "Contact", url: "/contact", icon: "✉" },
  ];
  const normalized = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const results =
    query.trim().length < 2
      ? routes
      : routes.filter(route =>
          normalized(`${route.title} ${route.description || ""}`)
            .includes(normalized(query.trim()))
        );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reducedMotion ? 1 : 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: reducedMotion ? 0 : 0.15, ease: [0.23, 1, 0.32, 1] }}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search the TRAI estate"
            onKeyDown={handleDialogKey}
            className="fixed top-[10%] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-2xl z-[101]"
          >
            <div className="bg-[#0a0d10] border border-[#d6a33a]/30 rounded-2xl shadow-2xl shadow-[#d6a33a]/10 overflow-hidden flex flex-col max-h-[80dvh]">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-4 border-b border-[#d6a33a]/20">
                <Search className="w-5 h-5 text-[#d6a33a] flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  aria-label="Search estate destinations"
                  placeholder="Search the portfolio... (Esc to close)"
                  onKeyDown={e => { if (e.key === "Enter" && results.length) { e.preventDefault(); handleSelect(results[0].url); } else if (e.key === "ArrowDown" && results.length) { e.preventDefault(); panelRef.current?.querySelector<HTMLButtonElement>('[data-estate-search-result]')?.focus(); } }}
                  className="flex-1 min-w-0 bg-transparent text-white placeholder-white/40 text-base outline-none"
                />
                <button
                  onClick={onClose}
                  type="button"
                  aria-label="Close estate search"
                  className="min-w-11 min-h-11 grid place-items-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <div className="min-h-0 overflow-y-auto">
                {results.length > 0 ? (
                  <div className="p-3">
                    <p className="text-xs text-white/40 uppercase tracking-wider px-2 mb-2">
                      Verified routes
                    </p>
                    {results.map(link => (
                      <button
                        key={link.url}
                        type="button"
                        data-estate-search-result
                        onClick={() => handleSelect(link.url)}
                        className="w-full min-h-11 flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#d6a33a]/10 transition-colors text-left group"
                      >
                        <span className="text-xl">{link.icon}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-white/80 group-hover:text-white transition-colors">
                            {link.title}
                          </span>
                          {"description" in link && link.description && (
                            <span className="mt-0.5 block truncate text-xs text-white/35">
                              {link.description}
                            </span>
                          )}
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#d6a33a] ml-auto transition-colors" />
                      </button>
                    ))}
                  </div>
                ) : query.trim().length >= 2 ? (
                  <div className="p-8 text-center text-white/40">
                    <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
                    <p>No results for "{query}"</p>
                    <p className="text-sm mt-1">Try different keywords</p>
                  </div>
                ) : null}
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-[#d6a33a]/10 flex items-center gap-4 text-xs text-white/30">
                <span>
                  <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/50">
                    ↵
                  </kbd>{" "}
                  opens first result
                </span>
                <span>
                  <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/50">
                    Esc
                  </kbd>{" "}
                  to close
                </span>
                <span className="ml-auto hidden sm:inline">TRAI Search</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
