import { ChevronDown, ChevronUp, List } from "lucide-react";
import type { Report } from "../types/report";

function formatAge(ts: number) {
  const deltaMs = Date.now() - ts;
  const mins = Math.floor(deltaMs / 60000);
  if (mins < 60) return `${Math.max(0, mins)} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const panelMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px)))]";
const listScrollMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px))-3.25rem)]";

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
        "max-w-md w-[min(28rem,calc((100vw-2.5rem)/2))] sm:w-[min(28rem,calc((100vw-3rem)/2))]",
        panelMaxHeight,
      ].join(" ")}
    >
      {!open ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={false}
          aria-controls="recent-reports-content"
          className="flex items-center gap-2 rounded-2xl bg-[color:var(--surface-strong)] border border-[color:var(--surface-border)] backdrop-blur-xl shadow-lg px-3 py-2.5 hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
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
        <div className="rounded-2xl bg-[color:var(--surface-strong)] border border-[color:var(--surface-border)] backdrop-blur-xl shadow-lg overflow-hidden flex flex-col max-h-full">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={true}
            aria-controls="recent-reports-content"
            className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50 shrink-0"
          >
            <span className="flex items-center gap-2 min-w-0">
              <List
                size={18}
                className="shrink-0 text-[hsl(37_95%_55%)]"
                aria-hidden
              />
              <span className="text-sm font-semibold text-[color:var(--app-text)] truncate">
                Recent Reports
              </span>
            </span>
            <ChevronUp size={18} className="shrink-0 text-[color:var(--app-text-dim)]" />
          </button>

          <div
            id="recent-reports-content"
            className={[
              "overflow-y-auto overscroll-contain px-3 pb-3 pt-0 border-t border-[color:var(--surface-border)]",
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
              <ul className="mt-2 space-y-1.5">
                {sorted.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onSelectReport(r)}
                      className="w-full text-left rounded-xl px-2 py-2 hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/40"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="inline-flex w-1.5 h-1.5 rounded-full bg-[hsl(37_95%_55%)] shrink-0 mt-1.5" />
                            <span className="text-xs font-semibold text-[color:var(--app-text)] truncate">
                              🚨 {r.type}
                            </span>
                          </div>
                          <div className="mt-0.5 pl-3 text-[11px] text-[color:var(--app-text-dim)] truncate">
                            {r.reportedBy}
                          </div>
                        </div>
                        <span className="text-[11px] text-[color:var(--app-text-dim)] whitespace-nowrap shrink-0 tabular-nums">
                          {formatAge(r.timestamp)}
                        </span>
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
