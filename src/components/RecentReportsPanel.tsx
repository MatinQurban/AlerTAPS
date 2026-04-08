import { ChevronDown, ChevronUp, List } from "lucide-react";
import type { Report } from "../types/report";
import { formatSightingPlace } from "../utils/campusLots";

/** When the report was filed — clock time (reports are ≤2h old). */
function formatReportedTime(ts: number) {
  return new Date(ts).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Leave ~5.75rem on the right for Leaflet zoom (bottom-right) + margin — panel stays bottom-left. */
const PANEL_WIDTH =
  "w-[min(42rem,calc(100vw-0.75rem-5.75rem-env(safe-area-inset-right,0px)))]";

const panelMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px)))]";
const listScrollMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px))-3.5rem)]";

interface RecentReportsPanelProps {
  open: boolean;
  onToggle: () => void;
  reports: Report[];
  isLoading: boolean;
  onSelectReport: (report: Report) => void;
}

const RecentReportsPanel = ({
  open,
  onToggle,
  reports,
  isLoading,
  onSelectReport,
}: RecentReportsPanelProps) => {
  const sorted = [...reports].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div
      className={[
        "fixed left-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[830] pointer-events-auto",
        PANEL_WIDTH,
        panelMaxHeight,
      ].join(" ")}
    >
      {!open ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={false}
          aria-controls="recent-reports-content"
          className="flex items-center gap-2 rounded-2xl bg-[color:var(--surface-strong)] border border-[color:var(--surface-border)] backdrop-blur-xl shadow-lg px-4 py-3 min-w-[10rem] hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
          aria-label="Recent reports"
        >
          <List
            size={18}
            className="shrink-0 text-[hsl(37_95%_55%)]"
            aria-hidden
          />
          <span className="text-sm font-semibold text-[color:var(--app-text)]">
            Recent
          </span>
          <ChevronDown size={16} className="shrink-0 text-[color:var(--app-text-dim)]" />
        </button>
      ) : (
        <div className="rounded-2xl bg-[color:var(--surface-strong)] border border-[color:var(--surface-border)] backdrop-blur-xl shadow-lg overflow-hidden flex flex-col max-h-full min-w-0">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={true}
            aria-controls="recent-reports-content"
            className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50 shrink-0"
          >
            <span className="flex items-center gap-2 min-w-0">
              <List
                size={18}
                className="shrink-0 text-[hsl(37_95%_55%)]"
                aria-hidden
              />
              <span className="text-base font-semibold text-[color:var(--app-text)] truncate">
                Recent Reports
              </span>
            </span>
            <ChevronUp size={18} className="shrink-0 text-[color:var(--app-text-dim)]" />
          </button>

          <div
            id="recent-reports-content"
            className={[
              "overflow-y-auto overscroll-contain px-4 pb-4 pt-0 border-t border-[color:var(--surface-border)]",
              listScrollMaxHeight,
            ].join(" ")}
          >
            {isLoading ? (
              <p className="mt-2 text-xs text-[color:var(--app-text-dim)]">
                Loading reports…
              </p>
            ) : sorted.length === 0 ? (
              <p className="mt-2 text-xs text-[color:var(--app-text-dim)] leading-relaxed">
                No active reports in the last 2 hours.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {sorted.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onSelectReport(r)}
                      className="w-full text-left rounded-xl px-3 py-2.5 hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/40"
                    >
                      <div className="min-w-0">
                        <div className="flex items-start gap-2 min-w-0">
                          <span className="inline-flex w-2 h-2 rounded-full bg-[hsl(37_95%_55%)] shrink-0 mt-1.5" />
                          <span className="text-sm font-semibold text-[color:var(--app-text)] leading-snug line-clamp-3">
                            {formatSightingPlace(r.lat, r.lng).primary}
                          </span>
                        </div>
                        <p className="mt-1 pl-4 text-xs text-[color:var(--app-text-dim)] truncate">
                          <span className="tabular-nums">
                            {formatReportedTime(r.timestamp)}
                          </span>
                          {" · "}
                          {r.reportedBy}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentReportsPanel;
