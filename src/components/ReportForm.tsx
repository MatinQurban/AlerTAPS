import { useState } from 'react';
import { useIdentity } from '../context/IdentityContext';
import type { NewReport } from '../types/report';
import Drawer from './Drawer';
import { AlertTriangle } from 'lucide-react';
import { isInCampusBounds, type CampusView } from '../utils/campusBounds';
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

    return (
      <Drawer isOpen={isOpen} onClose={onClose} title="Report Sighting">
        <div className="flex items-start gap-3">
          <div className="mt-1 p-2 rounded-xl bg-[hsl(37_95%_55%)]/15 border border-[hsl(37_95%_55%)]/25">
            <AlertTriangle size={18} className="text-[hsl(37_95%_55%)]" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/80 leading-snug">
              Tap the map to pick a location, then submit the sighting type.
            </p>
            {lat != null && lng != null ? (
              <p className="mt-2 text-xs text-white/60">
                Location: {lat.toFixed(4)}, {lng.toFixed(4)}
              </p>
            ) : (
              <p className="mt-2 text-xs text-white/60">Location not set.</p>
            )}
          </div>
        </div>

        {/* User identity */}
        <div className="mt-5 p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-sm text-white/70">
            Reporting as{" "}
            <span className="font-semibold text-[hsl(37_95%_55%)]">
              {identity?.nickname || "Anonymous Slug"}
            </span>
          </p>
          <p className="mt-1 text-sm text-white/70">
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
              className="block text-xs font-semibold text-white/60 uppercase tracking-wide mb-2"
              htmlFor="report-type"
            >
              Vehicle Type
            </label>
            <select
              id="report-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white rounded-2xl p-3 outline-none focus:border-[hsl(37_95%_55%)]/60 focus:ring-2 focus:ring-[hsl(37_95%_55%)]/30"
            >
              <option className="text-white">TAPS SUV</option>
              <option className="text-white">White Truck</option>
              <option className="text-white">Motorcycle</option>
              <option className="text-white">Officer on Foot</option>
              <option className="text-white">Other</option>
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