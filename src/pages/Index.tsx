import { useCallback, useState } from "react";
import { useReports } from "../context/ReportsContext";
import MapView from "../components/MapView";
import ReportForm from "../components/ReportForm";

const Index = () => {
    const { addReport } = useReports(); 
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeCoords, setActiveCoords] = useState<{ lat: number; lng: number } | null>(null);

    const handleMapClick = useCallback((lat: number, lng: number) => {
        console.log(`TAPS Sighting Reported at Latitude: ${lat}, Longitude: ${lng}`);
        // for testing --vv
        // alert(`Reporting TAPS at: \nLat: ${lat.toFixed(4)} \nLng: ${lng.toFixed(4)}`);
        setActiveCoords({ lat, lng });
        setIsFormOpen(true);
    }, []);

    const handleReportSubmit = (reportData: any) => {
        console.log("New TAPS Report:", reportData);
        addReport(reportData);
        setIsFormOpen(false);
        // TODO: save report to some backend and/or have state management
    }

    return (
    <div className="flex flex-col h-screen w-screen bg-slate-900 overflow-hidden">
        {/* Header */}
        <header className="p-4 border-b border-slate-700">
        <h1 className="text-2xl font-black text-amber-500 tracking-tighter">
            AlerTAPS
        </h1>
        </header>

        {/* Map Container */}
        <main className="flex relative z-0">
        <MapView onMapClick={handleMapClick}/>
        </main>

        {/* Report Form */}
        <ReportForm
            isOpen={isFormOpen}
            onClose={() => setIsFormOpen(false)}
            lat={activeCoords?.lat || null}
            lng={activeCoords?.lng || null}
            onSubmit={handleReportSubmit}
        />
    </div>
    );
};

export default Index;