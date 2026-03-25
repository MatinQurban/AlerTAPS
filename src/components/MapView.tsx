import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  // For things like grabbing clicks and adding markers
  onMapClick: (lat: number, lng: number) => void;
}

const MapView = ({ onMapClick }: MapViewProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Map creation which includes click hadnling, runs once on component mount
  useEffect(() => {
    // If map already exists or the div isn't ready, stop.
    if (!containerRef.current || mapRef.current) return;

    // Initialize the map centered on UCSC, coordinates formula: [Latitude, Longitude]
    const map = L.map(containerRef.current).setView([36.9914, -122.0609], 15);

    // The Dark (sigma) Mode skin CartoDB Dark Matter, todo play around with other options
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO'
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
        map.remove(); // Properly remove the map instance
    };
  }, [onMapClick]);

  return <div ref={containerRef} className="w-full h-full min-h-[500px]" />;
};

export default MapView;