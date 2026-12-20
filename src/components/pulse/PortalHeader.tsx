import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Menu, Search, ShieldCheck, X } from "lucide-react";

interface PortalHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenStudio: () => void;
  onScrollToSection: (id: string) => void;
  savedCount?: number;
  onOpenSavedDrawer?: () => void;
  showSearch?: boolean;
}

export function PortalHeader({
  searchQuery,
  onSearchChange,
  onOpenStudio,
  onScrollToSection,
  savedCount = 0,
  onOpenSavedDrawer,
  showSearch = true,
}: PortalHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        showSearch &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 40);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showSearch]);

  const handleNav = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      {/* Slim Glassmorphic Trust Bar */}
      <div className="border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between px-4 text-[11px] font-medium text-[#475569] sm:px-8">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0B4F6C]" aria-hidden="true" />
            <span className="truncate">
              Doctor-Reviewed Journalism • Zero Pharma Ads • Updated Hourly • 120+ Clinical Advisors
            </span>
          </div>
          <span className="hidden shrink-0 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#64748B] md:inline">
            X Protocol Clinical Network
          </span>
        </div>
      </div>

      {/* Single-Line Frosted Glass Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-8">
          {/* Left: Brand Mark */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-[#0F172A] transition-colors hover:border-[#0B4F6C] sm:h-9 sm:w-9 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNav("top");
              }}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap focus:outline-none sm:gap-2.5"
            >
              <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B111A] text-white shadow-sm sm:inline-flex">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
                </svg>
              </span>
              <span className="font-editorial whitespace-nowrap text-lg font-bold tracking-[-0.02em] text-[#0F172A] sm:text-xl">
                Pulse<span className="font-normal text-[#0B4F6C]">Axis</span>
              </span>
            </a>
          </div>

          {/* Center: 5 Crisp Single-Line Links */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => handleNav("clinical-infrastructure")}
              className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#334155] transition-colors hover:text-[#0B111A]"
            >
              Today&rsquo;s Brief
            </button>
            <button
              type="button"
              onClick={() => handleNav("research-desk")}
              className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#334155] transition-colors hover:text-[#0B111A]"
            >
              Research
            </button>
            <button
              type="button"
              onClick={() => handleNav("latest-stories")}
              className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#334155] transition-colors hover:text-[#0B111A]"
            >
              Conditions
            </button>
            <button
              type="button"
              onClick={() => handleNav("medical-board")}
              className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#334155] transition-colors hover:text-[#0B111A]"
            >
              Medical Board
            </button>
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0B111A] shadow-2xs transition-all hover:border-[#0B4F6C] hover:text-[#0B4F6C]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" aria-hidden="true" />
              Studio Admin
            </button>
          </nav>

          {/* Right: Search + Saved Drawer + Subscribe Pill */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {showSearch && (
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setTimeout(() => searchInputRef.current?.focus(), 40);
                }}
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all sm:h-9 sm:w-9 ${
                  searchOpen || searchQuery
                    ? "border-[#0B4F6C] bg-white text-[#0B4F6C]"
                    : "border-slate-200/90 bg-white/90 text-[#475569] hover:border-[#0B4F6C] hover:text-[#0F172A]"
                }`}
                aria-label="Toggle clinical search"
                aria-expanded={searchOpen}
              >
                <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
            )}

            {onOpenSavedDrawer && (
              <button
                type="button"
                onClick={onOpenSavedDrawer}
                className="inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/90 px-2.5 text-xs font-semibold text-[#0F172A] transition-all hover:border-[#0B4F6C] hover:text-[#0B4F6C] sm:h-9 sm:gap-1.5 sm:px-3"
                aria-label={`Open reading list (${savedCount} saved)`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    savedCount > 0 ? "fill-[#0B4F6C] text-[#0B4F6C]" : "text-[#475569]"
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Saved</span>
                <span className="tabular-nums">({savedCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav("newsletter-section")}
              className="inline-flex h-8 cursor-pointer items-center whitespace-nowrap rounded-full bg-[#0B111A] px-3.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0B4F6C] sm:h-9 sm:px-4"
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Animated Frosted Search Bar */}
        <AnimatePresence>
          {showSearch && (searchOpen || searchQuery.length > 0) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-200/70 bg-white/90 backdrop-blur-lg"
            >
              <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-2.5 sm:px-8">
                <Search className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search cardiology, sleep therapy, NPPA pricing, The Lancet..."
                  aria-label="Search PulseAxis articles"
                  className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    className="cursor-pointer rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0B4F6C] hover:bg-slate-200"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange("");
                    setSearchOpen(false);
                  }}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-200/70 bg-white/95 px-4 py-3 backdrop-blur-xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleNav("clinical-infrastructure")}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-[#0F172A]"
                >
                  Today&rsquo;s Brief
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("research-desk")}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-[#0F172A]"
                >
                  Research
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("latest-stories")}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-[#0F172A]"
                >
                  Conditions
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("medical-board")}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-[#0F172A]"
                >
                  Medical Board
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStudio();
                  }}
                  className="col-span-2 rounded-2xl bg-[#0B111A] px-3.5 py-2.5 text-left text-white"
                >
                  Open PulseAxis Studio Admin →
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
