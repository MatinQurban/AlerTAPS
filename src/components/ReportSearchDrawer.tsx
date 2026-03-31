import Drawer from "./Drawer";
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

interface ReportSearchDrawerProps {
  isOpen: boolean;
  query: string;
  reports: Report[];
  onClose: () => void;
  onSelectReport: (report: Report) => void;
}

const ReportSearchDrawer = ({
  isOpen,
  query,
  reports,
  onClose,
  onSelectReport,
}: ReportSearchDrawerProps) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Search results"
      maxWidthClassName="max-w-lg"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-sm text-white/80">
            Query:{" "}
            <span className="font-semibold text-white">
              {query.trim() ? `"${query.trim()}"` : "—"}
            </span>
          </p>
          <p className="mt-1 text-xs text-white/55">
            Showing {reports.length} match{reports.length === 1 ? "" : "es"}.
          </p>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-sm text-white/80">No matching reports.</p>
          <p className="mt-1 text-xs text-white/55">
            Try searching by vehicle type or reporter nickname.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {reports.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelectReport(r)}
              className="w-full text-left p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/7 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex w-2 h-2 rounded-full bg-[hsl(37_95%_55%)]" />
                    <span className="text-sm font-semibold text-white/90">
                      🚨 {r.type}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-white/60 truncate">
                    Reported by: {r.reportedBy}
                  </div>
                </div>
                <div className="text-xs text-white/55 whitespace-nowrap">
                  {formatAge(r.timestamp)}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </Drawer>
  );
};

export default ReportSearchDrawer;

