import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Menu, Search, X } from "lucide-react";
import SideMenu from "./SideMenu";

interface SiteHeaderProps {
  showSearch?: boolean;
  searchQuery?: string;
  onSearchQueryChange?: (next: string) => void;
  onSearchClear?: () => void;
}

const SiteHeader = ({
  showSearch = true,
  searchQuery = "",
  onSearchQueryChange,
  onSearchClear,
}: SiteHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const setVar = () => {
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--site-header-h", `${h}px`);
    };

    setVar();
    const ro = new ResizeObserver(() => setVar());
    ro.observe(el);

    window.addEventListener("resize", setVar);
    window.addEventListener("orientationchange", setVar);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", setVar);
      window.removeEventListener("orientationchange", setVar);
    };
  }, []);

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-[900]">
      <div
        className={[
          "bg-[color:var(--surface)] backdrop-blur-xl border-b border-[color:var(--surface-border)]",
          "transition-colors",
        ].join(" ")}
      >
        <div className="px-4 py-4 md:px-3 md:py-3 mx-auto max-w-7xl">
          {/* Mobile: Logo row + menu, then search full width */}
          <div className="md:hidden">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/"
                className="flex items-center gap-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[hsl(37_95%_55%)]/40"
                aria-label="Back to map"
                title="Back to map"
              >
                <div className="w-11 h-11 rounded-2xl bg-[hsl(37_95%_55%)]/15 border border-[hsl(37_95%_55%)]/25 flex items-center justify-center">
                  <AlertTriangle size={18} className="text-[hsl(37_95%_55%)]" />
                </div>
                <div className="leading-tight">
                  <div className="text-base font-extrabold tracking-tight text-[color:var(--app-text)]">
                    AlerTAPS
                  </div>
                  <div className="text-[12px] text-[color:var(--app-text-dim)]">
                    Community TAPS tracker
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="p-2.5 rounded-2xl hover:bg-black/5 transition-colors text-[color:var(--app-text)] border border-[color:var(--surface-border)]"
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>
            </div>

            <div className={showSearch ? "mt-3" : "hidden"}>
              <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/5 border border-[color:var(--surface-border)]">
                <Search size={18} className="text-[color:var(--app-text-dim)]" />
                <input
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange?.(e.target.value)}
                  placeholder="Search reports (type, reporter)..."
                  className="w-full bg-transparent text-[color:var(--app-text)] placeholder:text-[color:var(--app-text-dim)] outline-none text-[15px]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchClear?.();
                      onSearchQueryChange?.("");
                    }}
                    className="p-1.5 rounded-lg hover:bg-black/5 transition-colors text-[color:var(--app-text-dim)]"
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Desktop: 3-column layout */}
          <div className="hidden md:grid grid-cols-[auto_1fr_auto] items-center gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[hsl(37_95%_55%)]/40"
              aria-label="Back to map"
              title="Back to map"
            >
              <div className="w-10 h-10 rounded-2xl bg-[hsl(37_95%_55%)]/15 border border-[hsl(37_95%_55%)]/25 flex items-center justify-center">
                <AlertTriangle size={18} className="text-[hsl(37_95%_55%)]" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-extrabold tracking-tight text-[color:var(--app-text)]">
                  AlerTAPS
                </div>
                <div className="text-[11px] text-[color:var(--app-text-dim)]">
                  Community TAPS tracker
                </div>
              </div>
            </Link>

            {/* Search */}
            <div className={showSearch ? "" : "hidden"}>
              <div className="mx-auto w-full max-w-xl">
                <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-black/5 border border-[color:var(--surface-border)]">
                  <Search size={16} className="text-[color:var(--app-text-dim)]" />
                  <input
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange?.(e.target.value)}
                    placeholder="Search reports (type, reporter)..."
                    className="w-full bg-transparent text-[color:var(--app-text)] placeholder:text-[color:var(--app-text-dim)] outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSearchClear?.();
                        onSearchQueryChange?.("");
                      }}
                      className="p-1 rounded-lg hover:bg-black/5 transition-colors text-[color:var(--app-text-dim)]"
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-[color:var(--app-text-dim)]">
            <Link
              to="/"
              className="px-3 py-2 rounded-xl hover:bg-black/5 border border-transparent transition-colors"
            >
              Map
            </Link>
            <Link
              to="/devlog"
              className="px-3 py-2 rounded-xl hover:bg-black/5 border border-transparent transition-colors"
            >
              DevNotes
            </Link>
            <Link
              to="/about"
              className="px-3 py-2 rounded-xl hover:bg-black/5 border border-transparent transition-colors"
            >
              About
            </Link>
            <Link
              to="/feedback"
              className="px-3 py-2 rounded-xl hover:bg-black/5 border border-transparent transition-colors"
            >
              Feedback / Contact
            </Link>
            </nav>
          </div>
        </div>
      </div>

      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
};

export default SiteHeader;

