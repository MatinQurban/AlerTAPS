import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReports } from "../context/ReportsContext";
import MapView, { type MapViewHandle } from "../components/MapView";
import ReportForm from "../components/ReportForm";
import SiteHeader from "../components/SiteHeader";
import ReportSearchDrawer from "../components/ReportSearchDrawer";
import ReportDetailsDrawer from "../components/ReportDetailsDrawer";
import MapInstructionsPanel from "../components/MapInstructionsPanel";
import RecentReportsPanel from "../components/RecentReportsPanel";
import type { NewReport } from "../types/report";
import type { Report } from "../types/report";
import { toast } from "sonner";
import type { CampusView } from "../utils/campusBounds";

const Index = () => {
    const { addReport, reports, isLoading, isError, errorMessage } = useReports();
    const [campusView, setCampusView] = useState<CampusView>("main");
    const [theme, setTheme] = useState<"dark" | "light">("light");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeCoords, setActiveCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);
    const [instructionsOpen, setInstructionsOpen] = useState(false);
    const [recentReportsOpen, setRecentReportsOpen] = useState(false);
    const mapRef = useRef<MapViewHandle | null>(null);
    const [geoPermission, setGeoPermission] = useState<
        "granted" | "denied" | "prompt" | "unknown"
    >("unknown");

    useEffect(() => {
        let cancelled = false;

        const updateFromPermissionsApi = async () => {
            try {
                const perms = (navigator as unknown as {
                    permissions?: {
                        query?: (desc: { name: "geolocation" }) => Promise<{ state: string }>;
                    };
                }).permissions;
                const res = await perms?.query?.({ name: "geolocation" });
                if (cancelled) return;
                if (res?.state === "granted" || res?.state === "denied" || res?.state === "prompt") {
                    setGeoPermission(res.state as "granted" | "denied" | "prompt");
                } else {
                    setGeoPermission("unknown");
                }
            } catch {
                if (!cancelled) setGeoPermission("unknown");
            }
        };

        void updateFromPermissionsApi();

        const onGeoEvent = (e: Event) => {
            const ce = e as CustomEvent<{ state?: "granted" | "denied" }>;
            const s = ce.detail?.state;
            if (s === "granted" || s === "denied") setGeoPermission(s);
        };
        window.addEventListener("alertaps:geo", onGeoEvent as EventListener);

        return () => {
            cancelled = true;
            window.removeEventListener("alertaps:geo", onGeoEvent as EventListener);
        };
    }, []);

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
        <div
            className="relative w-full h-[100dvh] min-h-screen overflow-hidden bg-[color:var(--app-bg)]"
            data-theme={theme}
        >
            <SiteHeader
                showSearch={true}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                onSearchClear={() => setSearchQuery("")}
            />

            {geoPermission !== "granted" ? (
                <div
                    className="fixed left-3 md:left-4 z-[850] pointer-events-auto"
                    style={{ top: "calc(var(--site-header-h, 96px) + 0.75rem)" }}
                >
                    <button
                        type="button"
                        onClick={() => {
                            mapRef.current?.requestGeolocation();
                        }}
                        className={[
                            "px-3 py-2 rounded-2xl",
                            "bg-[color:var(--surface)] border border-[color:var(--surface-border)] backdrop-blur-xl",
                            "text-xs font-semibold text-[color:var(--app-text)] shadow-lg",
                            "hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors",
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50",
                            "max-w-[calc(100vw-1.5rem)]",
                        ].join(" ")}
                        aria-label="Enable location"
                    >
                        Enable location
                    </button>
                </div>
            ) : null}

            <main className="absolute inset-0 z-0">
                <MapView
                    ref={mapRef}
                    onMapClick={handleMapClick}
                    onInvalidMapClick={handleInvalidMapClick}
                    campusView={campusView}
                    theme={theme}
                    searchQuery={searchQuery}
                    selectedReport={selectedReport}
                    onReportClick={(r) => setSelectedReport(r)}
                />
            </main>

            {/* Map controls: pinned below header (mobile-safe) */}
            <div
                className="fixed right-3 z-[850] pointer-events-auto flex items-center gap-2"
                style={{ top: "calc(var(--site-header-h, 96px) + 0.75rem)" }}
            >
                <button
                    type="button"
                    onClick={() =>
                        setCampusView((v) => (v === "main" ? "coastal" : "main"))
                    }
                    className="px-3 py-2 rounded-2xl bg-[color:var(--surface)] border border-[color:var(--surface-border)] backdrop-blur-xl text-xs text-[color:var(--app-text)] shadow-lg text-left cursor-pointer hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
                    aria-live="polite"
                    aria-label={
                        campusView === "main"
                            ? "Campus view: Main campus. Activate to switch to Coastal campus."
                            : "Campus view: Coastal campus. Activate to switch to Main campus."
                    }
                >
                    <span className="text-[color:var(--app-text-dim)]">View · </span>
                    <span className="font-semibold">
                        {campusView === "main"
                            ? "Main campus"
                            : "Coastal campus"}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setTheme((t) => (t === "dark" ? "light" : "dark"))
                    }
                    className="px-3 py-2 rounded-2xl bg-[color:var(--surface)] border border-[color:var(--surface-border)] backdrop-blur-xl text-xs font-semibold text-[color:var(--app-text)] shadow-lg hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
                    aria-label={
                        theme === "dark"
                            ? "Theme: Dark. Activate to switch to Light mode."
                            : "Theme: Light. Activate to switch to Dark mode."
                    }
                >
                    {theme === "dark" ? "Light" : "Dark"}
                </button>
            </div>

            <RecentReportsPanel
                open={recentReportsOpen}
                onToggle={() => setRecentReportsOpen((v) => !v)}
                reports={reports}
                isLoading={isLoading}
                onSelectReport={(r) => {
                    setSelectedReport(r);
                    setRecentReportsOpen(false);
                }}
            />

            <MapInstructionsPanel
                open={instructionsOpen}
                onToggle={() => setInstructionsOpen((v) => !v)}
            />

            {isLoading ? (
                <div
                    className="fixed left-3 md:left-4 z-[850] px-3 py-2 rounded-2xl bg-[color:var(--surface)] border border-[color:var(--surface-border)] backdrop-blur-xl text-xs text-[color:var(--app-text-dim)]"
                    style={{ top: "calc(var(--site-header-h, 96px) + 0.75rem)" }}
                >
                    Loading reports...
                </div>
            ) : null}

            {isError && errorMessage ? (
                <div
                    className="fixed left-3 md:left-4 z-[850] px-3 py-2 rounded-2xl bg-red-500/15 border border-red-500/30 backdrop-blur-xl text-xs text-[color:var(--app-text)]"
                    style={{ top: "calc(var(--site-header-h, 96px) + 0.75rem)" }}
                >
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