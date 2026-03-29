import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useReports } from '../context/ReportsContext';

interface MapViewProps {
    // For things like grabbing clicks and adding markers
    onMapClick: (lat: number, lng: number) => void;
}

const MapView = ({ onMapClick }: MapViewProps) => {
    const mapRef = useRef<L.Map | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const markersRef = useRef<L.LayerGroup | null>(null);
    const { reports } = useReports();

    // Map creation which includes click hadnling, runs once on component mount
    useEffect(() => {
        // If map already exists or the div isn't ready, stop.
        if (!containerRef.current || mapRef.current) return;

        // Initialize the map centered on UCSC, coordinates formula: [Latitude, Longitude]
        const map = L.map(containerRef.current).setView([36.9914, -122.0609], 15);

        // The Dark (sigma) Mode skin CartoDB Dark Matter, todo play around with other options
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap &copy; CARTO' // citatoins are neccesary for academic integriddy 🤓☝️
        }).addTo(map);


        // Click handler
        map.on('click', (e: L.LeafletMouseEvent) => {
            const lat = e.latlng.lat;
            const lng = e.latlng.lng;
            onMapClick(lat, lng); // Pass the clicked coordinates to the parent component
        });

        mapRef.current = map;

        // Cleanup function to remove map when component unmounts
        return () => {
            map.off(); // Remove event listeners
            mapRef.current = null;
            markersRef.current = null; // Reset so remounts (e.g. React Strict Mode) attach a new layer group to the new map
            map.remove(); // Properly remove the map instance
        };
    }, [onMapClick]);


    // Adding markers for reports, runs every time the reports data changes
    useEffect(() => {
        const map = mapRef.current;
        if (!map) {
            console.log('[MapView] map not initialized yet, skipping markers');
            return;
        }

        console.log('[MapView] rendering markers, report count:', reports.length);

        if (!markersRef.current) {
            markersRef.current = L.layerGroup().addTo(map); // Create a new layer group for markers if it doesn't exist
        }
        markersRef.current.clearLayers(); // Clear all old markers before adding new ones

        // Loop through reports and add markers
        reports.forEach(report => {
            const timestamp = typeof report.timestamp === 'string' ? Number(report.timestamp) : report.timestamp;
            const reportDate = new Date(timestamp);
            const ageInMinutes = (Date.now() - reportDate.getTime()) / (1000 * 60);
            const opacity = ageInMinutes < 20 ? 1 : Math.max(0.2, 1 - (ageInMinutes - 20) / 100); // Fade out after 20 min, fully gone at 2 hours

            // console.log(`Opacity for report at ${report.lat}, ${report.lng} is ${opacity.toFixed(2)} (age: ${ageInMinutes.toFixed(1)} min)`);
            console.log('[MapView] add marker', report);
            
            const marker = L.marker([report.lat, report.lng], {
                icon: L.divIcon({
                    className: 'custom-alert-marker',
                    html: `<div style="opacity: ${opacity}; transform: scale(${opacity + 0.5})" >🚨</div>`, // Just gonna use an emoji for now, can replace with custom SVG or image later
                    iconSize: [30, 30]
                })
            });
        
            marker.bindPopup(`
                <div class="text-slate-900 p-2 rounded bg-amber-500">
                    <strong> ${report.type}</strong><br/>
                    <span class="text-xs text-slate-500">${reportDate.toLocaleString()}</span>
                    </div>
                    `);

            marker.addTo(markersRef.current!);
        });

    }, [reports]); // Re-run this effect whenever the reports data changes

    return <div ref={containerRef} className="w-full h-full min-h-[500px]" />;
};

export default MapView;