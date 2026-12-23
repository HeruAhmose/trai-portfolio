import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX, Search, ChevronDown } from "lucide-react";
import "../styles/premiumDesign.css";

interface PremiumNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isMuted: boolean;
  onMuteToggle: () => void;
  onSearchOpen?: () => void;
}

/**
 * Premium Navigation Component — search, full estate routing and explicit sound state.
 */
export const PremiumNavigation: React.FC<PremiumNavigationProps> = ({
  activeTab,
  onTabChange,
  isMuted,
  onMuteToggle,
  onSearchOpen,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreTrigger = useRef<HTMLButtonElement>(null);
  const moreMenu = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const pendingMoreFocus = useRef<"first" | "last" | null>(null);

  function moreItems() {
    return Array.from(moreMenu.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]") ?? []);
  }

  function closeMore(restoreFocus = false) {
    pendingMoreFocus.current = null;
    setMoreOpen(false);
    if (restoreFocus) moreTrigger.current?.focus();
  }

  function openMore(position: "first" | "last") {
    if (moreOpen) {
      const items = moreItems();
      items[position === "first" ? 0 : items.length - 1]?.focus();
      return;
    }
    pendingMoreFocus.current = position;
    setMoreOpen(true);
  }

  useEffect(() => {
    if (!moreOpen || !pendingMoreFocus.current) return;
    const items = moreItems();
    items[pendingMoreFocus.current === "first" ? 0 : items.length - 1]?.focus();
    pendingMoreFocus.current = null;
  }, [moreOpen]);

  function onMoreTriggerKey(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMore(event.key === "ArrowUp" ? "last" : "first");
    } else if (event.key === "Escape" && moreOpen) {
      event.preventDefault();
      closeMore(true);
    }
  }

  function onMoreMenuKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeMore(true);
      return;
    }
    if (event.key === "Tab") {
      // Let the browser choose the next sequential focus target before closing.
      window.requestAnimationFrame(() => closeMore());
      return;
    }
    const items = moreItems();
    if (!items.length) return;
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    let next: number | undefined;
    if (event.key === "ArrowDown") next = (at + 1) % items.length;
    if (event.key === "ArrowUp") next = at < 0 ? items.length - 1 : (at - 1 + items.length) % items.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = items.length - 1;
    if (/^[a-z]$/i.test(event.key) && !event.altKey && !event.ctrlKey && !event.metaKey) {
      for (let offset = 1; offset <= items.length; offset++) {
        const index = (at + offset) % items.length;
        if (items[index].dataset.menuLabel?.toLowerCase().startsWith(event.key.toLowerCase())) {
          next = index;
          break;
        }
      }
    }
    if (next !== undefined) {
      event.preventDefault();
      items[next]?.focus();
    }
  }

  function closeMobileFromKeyboard(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !isOpen) return;
    event.preventDefault();
    event.stopPropagation();
    setIsOpen(false);
    mobileTrigger.current?.focus();
  }

  const primaryNav = [
    { id: "hero", label: "Home" },
    { id: "materials", label: "Materials" },
    { id: "quantum", label: "Quantum" },
    { id: "energy", label: "Energy" },
    { id: "community", label: "Community" },
    { id: "research", label: "Research" },
    { id: "patents", label: "Patents" },
  ];

  const moreNav = [
    { id: "manufacturing", label: "Manufacturing", icon: "🏭" },
    { id: "applications", label: "Applications", icon: "🔧" },
    { id: "timeline", label: "Timeline", icon: "⏳" },
    { id: "case-studies", label: "Validation Plans", icon: "✓" },
    { id: "true-melange", label: "True Mélange Φ", icon: "🌿" },
    { id: "queen-califia", label: "Queen Califia", icon: "👑" },
    { id: "mela-nation", label: "Mela Nation", icon: "↗" },
    { id: "melanina", label: "MeLaNiNa", icon: "◇" },
    { id: "nu-ta-meri", label: "Nu Ta Meri", icon: "▦" },
    { id: "trai-coin", label: "TRAI Coin", icon: "◇" },
    { id: "founder", label: "Jonathan Peoples", icon: "◉" },
    { id: "peoples-foundation", label: "The Peoples Foundation", icon: "◈" },
    { id: "contact", label: "Contact", icon: "◎" },
  ];

  const activeMoreItem = moreNav.find(item => item.id === activeTab);

  const handleNavClick = (id: string) => {
    if (isOpen) mobileTrigger.current?.focus();
    setIsOpen(false);
    closeMore(moreOpen);
    onTabChange(id);
  };

  return (
    <motion.nav
      data-premium-navigation="true"
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-accent-gold/20"
      style={{
        background:
          "linear-gradient(180deg, rgba(5,6,7,0.97) 0%, rgba(10,13,16,0.90) 100%)",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div className="flex-shrink-0" whileHover={{ scale: 1.05 }}>
            <a
              href={import.meta.env.BASE_URL}
              className="flex items-center gap-3 text-2xl font-bold text-gradient tracking-widest"
            >
              TRAI
              <img
                src={`${import.meta.env.BASE_URL}media/archive/founder-portrait.jpg`}
                alt="Jonathan Peoples"
                className="w-8 h-8 rounded-full object-cover object-top border border-[#d8aa43]/30 hidden xl:block"
                style={{ filter: "none" }}
              />
            </a>
          </motion.div>

          <div className="hidden lg:flex items-center gap-0.5">
            {primaryNav.map(item => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={activeTab === item.id ? "page" : undefined}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  activeTab === item.id
                    ? "text-accent-gold"
                    : "text-gray-400 hover:text-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-gold to-accent-cyan"
                    layoutId="navUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 40 }}
                  />
                )}
              </motion.button>
            ))}

            <div className="relative">
              <motion.button
                ref={moreTrigger}
                id="trai-more-button"
                onClick={() => moreOpen ? closeMore(true) : openMore("first")}
                onKeyDown={onMoreTriggerKey}
                aria-controls={moreOpen ? "trai-more-menu" : undefined}
                className={`relative z-50 flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeMoreItem ? "text-accent-gold" : "text-gray-400 hover:text-white"}`}
                aria-label={activeMoreItem ? `More pages — current: ${activeMoreItem.label}` : "More pages"}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
              >
                More
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                />
              </motion.button>
              {/* Remove closed menu controls immediately so a fast re-open cannot focus an exiting menu. */}
              {moreOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => closeMore(true)}
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.12 }}
                      className="absolute top-full right-0 mt-1 w-60 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[#0a0d10] border border-[#d6a33a]/20 rounded-xl shadow-2xl z-50 py-1"
                      ref={moreMenu}
                      id="trai-more-menu"
                      role="menu"
                      aria-labelledby="trai-more-button"
                      onKeyDown={onMoreMenuKey}
                      onBlur={event => {
                        // A click on the trigger must reach its own toggle handler.
                        if (event.relatedTarget !== moreTrigger.current && !event.currentTarget.contains(event.relatedTarget as Node | null)) closeMore();
                      }}
                    >
                      {moreNav.map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                aria-current={activeTab === item.id ? "page" : undefined}
                          className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors hover:bg-[#d6a33a]/10 ${
                            activeTab === item.id
                              ? "text-[#d6a33a]"
                              : "text-white/70 hover:text-white"
                          }`}
                          role="menuitem"
                          tabIndex={-1}
                          aria-label={item.label}
                          data-menu-label={item.label}
                        >
                          <span aria-hidden="true">{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <motion.button
              onClick={onSearchOpen}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#d6a33a]/30 hover:bg-[#d6a33a]/5 transition-all text-sm text-white/50 hover:text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              title="Search (Cmd+K)"
              aria-label="Open command search"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline text-xs">Search</span>
              <kbd className="hidden xl:inline text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono">
                ⌘K
              </kbd>
            </motion.button>

            <motion.button
              data-navigation-sound-toggle="true"
              onClick={onMuteToggle}
              className="p-2 rounded-lg hover:bg-[#d6a33a]/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={isMuted ? "Enable sound" : "Mute sound"}
              aria-label={isMuted ? "Enable sound" : "Mute sound"}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-[#d6a33a]" />
              ) : (
                <Volume2 className="w-5 h-5 text-[#d6a33a]" />
              )}
            </motion.button>

            <motion.button
              ref={mobileTrigger}
              onClick={() => setIsOpen(!isOpen)}
              onKeyDown={closeMobileFromKeyboard}
              aria-controls={isOpen ? "trai-mobile-menu" : undefined}
              className="lg:hidden p-2 rounded-lg hover:bg-[#d6a33a]/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-[#d6a33a]" />
              ) : (
                <Menu className="w-6 h-6 text-[#d6a33a]" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="trai-mobile-menu"
              onKeyDown={closeMobileFromKeyboard}
              className="lg:hidden pb-4 space-y-1 border-t border-white/5 pt-3 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {[...primaryNav, ...moreNav].map(item => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                aria-current={activeTab === item.id ? "page" : undefined}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === item.id
                      ? "bg-[#d6a33a]/20 text-[#d6a33a]"
                      : "text-gray-300 hover:bg-[#d6a33a]/10 hover:text-white"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  {"icon" in item ? `${item.icon} ${item.label}` : item.label}
                </motion.button>
              ))}
              {onSearchOpen && (
                <motion.button
                  onClick={() => {
                    onSearchOpen();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-[#d6a33a]/10 hover:text-white transition-all"
                  whileHover={{ x: 4 }}
                >
                  🔍 Search (⌘K)
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
