import { useCallback, useMemo, useState } from "react";
import { useReports } from "../context/ReportsContext";
import MapView from "../components/MapView";
import ReportForm from "../components/ReportForm";
import SiteHeader from "../components/SiteHeader";
import ReportSearchDrawer from "../components/ReportSearchDrawer";
import ReportDetailsDrawer from "../components/ReportDetailsDrawer";
import type { NewReport } from "../types/report";
import type { Report } from "../types/report";
import { toast } from "sonner";
import type { CampusView } from "../utils/campusBounds";

const Index = () => {
    const { addReport, reports, isLoading, isError, errorMessage } = useReports();
    const [campusView, setCampusView] = useState<CampusView>("main");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeCoords, setActiveCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);

    const handleMapClick = useCallback((lat: number, lng: number) => {
        console.log(`TAPS Sighting Reported at Latitude: ${lat}, Longitude: ${lng}`);
        // for testing --vv
        // alert(`Reporting TAPS at: \nLat: ${lat.toFixed(4)} \nLng: ${lng.toFixed(4)}`);
        setActiveCoords({ lat, lng });
        setIsFormOpen(true);
    }, []);

    const handleInvalidMapClick = useCallback(() => {
        toast("Outside campus boundary", {
            description: "Reports can only be placed on campus.",
        });
    }, []);

    const handleReportSubmit = async (reportData: NewReport) => {
        console.log("New TAPS Report:", reportData);
        await addReport(reportData);
    };

    const searchResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return [];

        return reports
            .filter((r) => `${r.type} ${r.reportedBy}`.toLowerCase().includes(q))
            .slice(0, 12);
    }, [reports, searchQuery]);

    const isSearchOpen = searchQuery.trim().length > 0;

    return (
        <div className="relative w-full h-[100dvh] min-h-screen overflow-hidden bg-[hsl(222_47%_11%)]">
            <SiteHeader
                showSearch={true}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                onSearchClear={() => setSearchQuery("")}
            />

            <main className="absolute inset-0 z-0">
                <MapView
                    onMapClick={handleMapClick}
                    onInvalidMapClick={handleInvalidMapClick}
                    campusView={campusView}
                    searchQuery={searchQuery}
                    selectedReport={selectedReport}
                    onReportClick={(r) => setSelectedReport(r)}
                />
            </main>

            <button
                type="button"
                onClick={() =>
                    setCampusView((v) => (v === "main" ? "coastal" : "main"))
                }
                className="absolute top-28 md:top-[4.75rem] right-3 z-[850] pointer-events-auto max-w-[min(100vw-1.5rem,18rem)] px-3 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-xs text-white/90 shadow-lg text-left cursor-pointer hover:bg-white/10 hover:border-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
                aria-live="polite"
                aria-label={
                    campusView === "main"
                        ? "Campus view: Main campus. Activate to switch to Coastal campus."
                        : "Campus view: Coastal campus. Activate to switch to Main campus."
                }
            >
                <span className="text-white/55">View · </span>
                <span className="font-semibold text-white">
                    {campusView === "main" ? "Main campus" : "Coastal campus"}
                </span>
            </button>

            {isLoading ? (
                <div className="absolute top-3 md:top-[72px] left-3 md:left-4 z-[850] px-3 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-xs text-white/70">
                    Loading reports...
                </div>
            ) : null}

            {isError && errorMessage ? (
                <div className="absolute top-3 md:top-[72px] left-3 md:left-4 z-[850] px-3 py-2 rounded-2xl bg-red-500/15 border border-red-500/30 backdrop-blur-xl text-xs text-red-200">
                    {errorMessage}
                </div>
            ) : null}

            {/* Search results drawer */}
            <ReportSearchDrawer
                isOpen={isSearchOpen}
                query={searchQuery}
                reports={searchResults}
                onClose={() => setSearchQuery("")}
                onSelectReport={(r) => {
                    setSelectedReport(r);
                    setSearchQuery("");
                }}
            />

            {/* Report details drawer */}
            <ReportDetailsDrawer
                isOpen={selectedReport != null}
                report={selectedReport}
                onClose={() => setSelectedReport(null)}
                onReportHere={(lat, lng) => {
                    setSelectedReport(null);
                    setActiveCoords({ lat, lng });
                    setIsFormOpen(true);
                }}
            />

            {/* Report form drawer */}
            <ReportForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                lat={activeCoords?.lat || null}
                lng={activeCoords?.lng || null}
                campusView={campusView}
                onSubmit={handleReportSubmit}
            />
        </div>
    );
};

export default Index;