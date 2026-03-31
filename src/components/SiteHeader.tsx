import { Link } from "react-router-dom";
import { AlertTriangle, Search, X } from "lucide-react";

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
  return (
    <header className="fixed top-0 left-0 right-0 z-[900]">
      <div
        className={[
          "bg-[hsl(222_47%_11%)]/55 backdrop-blur-xl border-b border-white/10",
          "transition-colors",
        ].join(" ")}
      >
        <div className="px-4 py-3 mx-auto max-w-7xl grid grid-cols-[auto_1fr_auto] items-center gap-4">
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
              <div className="text-sm font-extrabold tracking-tight text-white">
                AlerTAPS
              </div>
              <div className="text-[11px] text-white/60">
                Community safety map
              </div>
            </div>
          </Link>

          {/* Search */}
          <div className={showSearch ? "" : "hidden"}>
            <div className="mx-auto max-w-xl">
              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/5 border border-white/10">
                <Search size={16} className="text-white/60" />
                <input
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange?.(e.target.value)}
                  placeholder="Search reports (type, reporter)..."
                  className="w-full bg-transparent text-white placeholder:text-white/40 outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchClear?.();
                      onSearchQueryChange?.("");
                    }}
                    className="p-1 rounded-lg hover:bg-white/5 transition-colors text-white/70"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-2 text-sm font-medium text-white/80">
            <Link
              to="/"
              className="px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent transition-colors"
            >
              Map
            </Link>
            <Link
              to="/devlog"
              className="px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent transition-colors"
            >
              Devlog
            </Link>
            <Link
              to="/about"
              className="px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent transition-colors"
            >
              About
            </Link>
            <Link
              to="/feedback"
              className="px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent transition-colors"
            >
              Feedback / Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;

