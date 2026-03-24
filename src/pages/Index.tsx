import { useCallback } from "react";
import MapView from "../components/MapView";

const Index = () => {
    const handleMapClick = useCallback((lat: number, lng: number) => {
        console.log(`TAPS Sighting Reported at Latitude: ${lat}, Longitude: ${lng}`);
        alert(`Reporting TAPS at: \nLat: ${lat.toFixed(4)} \nLng: ${lng.toFixed(4)}`);
    }, []);


    return (
    <div className="flex flex-col h-screen w-screen bg-slate-900 overflow-hidden">
        {/* Header */}
        <header className="p-4 border-b border-slate-700">
        <h1 className="text-2xl font-black text-amber-500 tracking-tighter">
            AlerTAPS
        </h1>
        </header>

        {/* Map Container */}
        <main className="flex relative">
        <MapView onMapClick={handleMapClick}/>
        </main>
    </div>
    );
};

export default Index;