import { useMemo, useState } from 'react';
import { useIdentity } from '../context/IdentityContext';
import type { NewReport } from '../types/report';
import Drawer from './Drawer';
import { AlertTriangle } from 'lucide-react';
import { isInCampusBounds, type CampusView } from '../utils/campusBounds';
import { formatSightingPlace } from '../utils/campusLots';
import { toast } from 'sonner';

interface ReportFormProps {
    isOpen: boolean;
    onClose: () => void;
    lat: number | null;
    lng: number | null;
    campusView: CampusView;
    onSubmit: (data: NewReport) => void | Promise<void>;
}

const ReportForm = ({ isOpen, onClose, lat, lng, campusView, onSubmit }: ReportFormProps) => {
    const [type, setType] = useState('TAPS SUV');
    const { identity, incrementReportCount } = useIdentity();

    const placePreview = useMemo(() => {
        if (lat == null || lng == null) return null;
        return formatSightingPlace(lat, lng, { campus: campusView });
    }, [lat, lng, campusView]);

    return (
      <Drawer isOpen={isOpen} onClose={onClose} title="Report Sighting">
        <div className="flex items-start gap-3">
          <div className="mt-1 p-2 rounded-xl bg-[hsl(37_95%_55%)]/15 border border-[hsl(37_95%_55%)]/25">
            <AlertTriangle size={18} className="text-[hsl(37_95%_55%)]" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-[color:var(--app-text)]/90 leading-snug">
              Tap the map to pick a location, then submit the sighting type.
            </p>
            {placePreview ? (
              <div className="mt-2 space-y-0.5">
                <p className="text-xs text-[color:var(--app-text)]/90">
                  {placePreview.primary}
                </p>
                <p className="text-[11px] text-[color:var(--app-text-dim)]">
                  {placePreview.coordinates}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-[color:var(--app-text-dim)]">Location not set.</p>
            )}
          </div>
        </div>

        {/* User identity */}
        <div className="mt-5 p-4 rounded-2xl bg-[color:var(--surface)] border border-[color:var(--surface-border)]">
          <p className="text-sm text-[color:var(--app-text-dim)]">
            Reporting as{" "}
            <span className="font-semibold text-[hsl(37_95%_55%)]">
              {identity?.nickname || "Anonymous Slug"}
            </span>
          </p>
          <p className="mt-1 text-sm text-[color:var(--app-text-dim)]">
            Total reports{" "}
            <span className="font-semibold text-[hsl(37_95%_55%)]">
              {identity?.reportCount || 0}
            </span>
          </p>
        </div>

        {/* Report type + submit */}
        <div className="mt-6 space-y-4">
          <div>
            <label
              className="block text-xs font-semibold text-[color:var(--app-text-dim)] uppercase tracking-wide mb-2"
              htmlFor="report-type"
            >
              Vehicle Type
            </label>
            <select
              id="report-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[color:var(--surface)] border border-[color:var(--surface-border)] text-[color:var(--app-text)] rounded-2xl p-3 outline-none focus:border-[hsl(37_95%_55%)]/60 focus:ring-2 focus:ring-[hsl(37_95%_55%)]/30"
            >
              <option className="text-[color:var(--app-text)]">TAPS SUV</option>
              <option className="text-[color:var(--app-text)]">White Truck</option>
              <option className="text-[color:var(--app-text)]">Motorcycle</option>
              <option className="text-[color:var(--app-text)]">Officer on Foot</option>
              <option className="text-[color:var(--app-text)]">Other</option>
            </select>
          </div>

          <button
            onClick={async () => {
              if (lat == null || lng == null) return;
              if (!isInCampusBounds(lat, lng, campusView)) {
                toast("Invalid location", {
                  description: "Reports can only be placed within campus bounds.",
                });
                return;
              }
              try {
                await onSubmit({
                  lat,
                  lng,
                  type,
                  timestamp: Date.now(),
                  reportedBy: identity?.nickname ?? "Anonymous Slug",
                });
                incrementReportCount();
                onClose();
              } catch (e) {
                console.error("[ReportForm]", e);
              }
            }}
            className="w-full bg-[hsl(37_95%_55%)] hover:bg-[hsl(34_94%_50%)] text-[hsl(222_47%_11%)] font-bold py-4 rounded-2xl transition-colors shadow-[0_10px_30px_rgba(245,158,11,0.15)] focus:outline-none focus:ring-2 focus:ring-[hsl(37_95%_55%)]/50"
          >
            Submit Report
          </button>
        </div>
      </Drawer>
    );
};

export default ReportForm;