import Drawer from "./Drawer";
import type { Report } from "../types/report";
import { useReports } from "../context/ReportsContext";
import { toast } from "sonner";
import { formatSightingPlace } from "../utils/campusLots";

function formatAge(ts: number) {
  const deltaMs = Date.now() - ts;
  const mins = Math.floor(deltaMs / 60000);
  if (mins < 60) return `${Math.max(0, mins)} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface ReportDetailsDrawerProps {
  isOpen: boolean;
  report: Report | null;
  onClose: () => void;
  onReportHere: (lat: number, lng: number) => void;
}

const ReportDetailsDrawer = ({
  isOpen,
  report,
  onClose,
  onReportHere,
}: ReportDetailsDrawerProps) => {
  const { deleteReport, currentUid } = useReports();
  const canDelete = report != null && currentUid != null && report.uid === currentUid;

  if (!report) return null;

  const place = formatSightingPlace(report.lat, report.lng);

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Report details"
      maxWidthClassName="max-w-lg"
    >
      <div className="p-4 rounded-2xl bg-[color:var(--surface)] border border-[color:var(--surface-border)]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex w-2 h-2 rounded-full bg-[hsl(37_95%_55%)]" />
              <p className="text-base font-extrabold text-[color:var(--app-text)]">
                🚨 {report.type}
              </p>
            </div>
            <p className="mt-2 text-sm text-[color:var(--app-text-dim)]">
              Reported by{" "}
              <span className="font-semibold text-[color:var(--app-text)]">
                {report.reportedBy}
              </span>
            </p>
            <p className="mt-2 text-xs text-[color:var(--app-text)]/90">
              {formatAge(report.timestamp)} · {place.primary}
            </p>
            <p className="mt-0.5 text-[11px] text-[color:var(--app-text-dim)]">
              {place.coordinates}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[color:var(--app-text-dim)]">Status</p>
            <p className="mt-1 text-xs font-semibold text-[hsl(37_95%_55%)]">
              Active (last 2h)
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <button
          type="button"
          onClick={() => onReportHere(report.lat, report.lng)}
          className="w-full bg-[hsl(37_95%_55%)] hover:bg-[hsl(34_94%_50%)] text-[hsl(222_47%_11%)] font-bold py-4 rounded-2xl transition-colors shadow-[0_10px_30px_rgba(245,158,11,0.15)] focus:outline-none focus:ring-2 focus:ring-[hsl(37_95%_55%)]/50"
        >
          Report at this location
        </button>
        {canDelete ? (
          <button
            type="button"
            onClick={async () => {
              const ok = window.confirm("Delete this report?");
              if (!ok) return;
              try {
                await deleteReport(report.id);
                toast("Report deleted");
                onClose();
              } catch (e) {
                console.error("[ReportDetailsDrawer] delete failed", e);
                toast("Failed to delete report");
              }
            }}
            className="w-full bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-[color:var(--app-text)] font-semibold py-3 rounded-2xl transition-colors"
          >
            Delete my report
          </button>
        ) : null}
        <button
          type="button"
          onClick={onClose}
          className="w-full bg-[color:var(--surface)] hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] border border-[color:var(--surface-border)] text-[color:var(--app-text)] font-semibold py-3 rounded-2xl transition-colors"
        >
          Close
        </button>
      </div>
    </Drawer>
  );
};

export default ReportDetailsDrawer;

