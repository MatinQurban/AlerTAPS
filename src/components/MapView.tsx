import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useReports } from '../context/ReportsContext';
import type { Report } from '../types/report';
import { toast } from 'sonner';
import {
    getBoundsForView,
    getCenterForView,
    getDefaultZoomForView,
    isInCampusBounds,
    type CampusView,
} from '../utils/campusBounds';
import { formatSightingPlace } from '../utils/campusLots';

interface MapViewProps {
    // For things like grabbing clicks and adding markers
    onMapClick: (lat: number, lng: number) => void;
    onInvalidMapClick?: (lat: number, lng: number) => void;
    campusView: CampusView;
    theme: 'dark' | 'light';
    searchQuery?: string;
    selectedReport?: Report | null;
    onReportClick?: (report: Report) => void;
}

export type MapViewHandle = {
    requestGeolocation: () => void;
};

function escapeHtml(s: string) {
    return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const MapView = forwardRef<MapViewHandle, MapViewProps>(({
    onMapClick,
    onInvalidMapClick,
    campusView,
    theme,
    searchQuery,
    selectedReport,
    onReportClick,
}: MapViewProps, ref) => {
    const mapRef = useRef<L.Map | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const markersRef = useRef<L.LayerGroup | null>(null);
    const userLocationLayerRef = useRef<L.LayerGroup | null>(null);
    const userDotRef = useRef<L.CircleMarker | null>(null);
    const userAccuracyRef = useRef<L.Circle | null>(null);
    const geoWatchIdRef = useRef<number | null>(null);
    const lastAppliedCampusViewRef = useRef<CampusView | null>(null);
    const { reports } = useReports();
    const onMapClickRef = useRef(onMapClick);
    const onInvalidMapClickRef = useRef(onInvalidMapClick);
    const campusViewRef = useRef(campusView);
    const themeRef = useRef(theme);
    const tileLayerRef = useRef<L.TileLayer | null>(null);
    const hasShownLocationErrorRef = useRef(false);
    const startGeoRef = useRef<((forcePrompt: boolean) => void) | null>(null);
    const didInvalidateAfterFirstGeoRef = useRef(false);

    useImperativeHandle(ref, () => ({
        requestGeolocation: () => startGeoRef.current?.(true),
    }), []);

    useEffect(() => {
        onMapClickRef.current = onMapClick;
        onInvalidMapClickRef.current = onInvalidMapClick;
        campusViewRef.current = campusView;
        themeRef.current = theme;
    }, [onMapClick, onInvalidMapClick, campusView, theme]);

    const visibleReports = useMemo(() => {
        const q = (searchQuery ?? '').trim().toLowerCase();
        if (!q) return reports;

        return reports.filter((r) => {
            const hay = `${r.type} ${r.reportedBy}`.toLowerCase();
            return hay.includes(q);
        });
    }, [reports, searchQuery]);

    // Map creation which includes click hadnling, runs once on component mount
    useEffect(() => {
        // If map already exists or the div isn't ready, stop.
        if (!containerRef.current || mapRef.current) return;

        // Initialize centered on UCSC main campus [lat, lng]
        const [initLat, initLng] = getCenterForView('main');
        const map = L.map(containerRef.current, {
            zoomControl: false,
            minZoom: 14,
            maxZoom: 19,
            preferCanvas: true,
        }).setView([initLat, initLng], getDefaultZoomForView('main'));

        const mainB = getBoundsForView('main');
        const bounds = L.latLngBounds(
            L.latLng(mainB.south, mainB.west),
            L.latLng(mainB.north, mainB.east),
        );
        map.setMaxBounds(bounds);
        map.options.maxBoundsViscosity = 1.0; // hard lock
        L.control.zoom({ position: 'bottomright' }).addTo(map);

        // Basemap tiles (swappable for light/dark mode)
        const tiles = themeRef.current === 'light'
            ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

        tileLayerRef.current = L.tileLayer(tiles, {
            attribution: '&copy; OpenStreetMap &copy; CARTO',
            maxNativeZoom: 19,
            maxZoom: 19,
        }).addTo(map);


        // Click handler
        map.on('click', (e: L.LeafletMouseEvent) => {
            const lat = e.latlng.lat;
            const lng = e.latlng.lng;
            if (!isInCampusBounds(lat, lng, campusViewRef.current)) {
                onInvalidMapClickRef.current?.(lat, lng);
                return;
            }
            onMapClickRef.current(lat, lng); // Pass the clicked coordinates to the parent component
        });

        mapRef.current = map;

        function startGeolocationWatch(forcePrompt: boolean) {
            if (!('geolocation' in navigator)) return;

            // iOS requires geolocation to be triggered directly from a user gesture.
            // So when forcePrompt=true, do NOT await anything before calling watchPosition().
            if (!forcePrompt) {
                void (async () => {
                    try {
                        const perms = (navigator as unknown as {
                            permissions?: { query?: (desc: { name: 'geolocation' }) => Promise<{ state: string }> };
                        }).permissions;
                        const state = await perms?.query?.({ name: 'geolocation' });
                        if (state?.state === 'denied') return;
                        if (state?.state !== 'granted') return;
                        startGeolocationWatch(true);
                    } catch {
                        // If we can't check permissions, don't auto-start.
                    }
                })();
                return;
            }

            geoWatchIdRef.current = navigator.geolocation.watchPosition(
                (pos) => {
                    const m = mapRef.current;
                    if (!m) return;

                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    const accuracy = Math.max(0, pos.coords.accuracy ?? 0);

                    if (!userLocationLayerRef.current) {
                        userLocationLayerRef.current = L.layerGroup().addTo(m);
                    }

                    const dotColor = '#2563eb'; // blue-600
                    const ringColor = 'rgba(37, 99, 235, 0.22)';

                    if (!userDotRef.current) {
                        userDotRef.current = L.circleMarker([lat, lng], {
                            radius: 7,
                            color: 'white',
                            weight: 2,
                            fillColor: dotColor,
                            fillOpacity: 1,
                        }).addTo(userLocationLayerRef.current);
                    } else {
                        userDotRef.current.setLatLng([lat, lng]);
                    }

                    if (!userAccuracyRef.current) {
                        userAccuracyRef.current = L.circle([lat, lng], {
                            radius: accuracy,
                            color: dotColor,
                            weight: 1,
                            opacity: 0.35,
                            fillColor: ringColor,
                            fillOpacity: 0.45,
                        }).addTo(userLocationLayerRef.current);
                    } else {
                        userAccuracyRef.current.setLatLng([lat, lng]);
                        userAccuracyRef.current.setRadius(accuracy);
                    }

                    if (!didInvalidateAfterFirstGeoRef.current) {
                        didInvalidateAfterFirstGeoRef.current = true;
                        m.invalidateSize({ animate: false });
                    }

                    window.dispatchEvent(
                        new CustomEvent('alertaps:geo', { detail: { state: 'granted' as const } })
                    );
                },
                (err) => {
                    // Avoid spamming errors; only notify once per mount
                    if (geoWatchIdRef.current === null) return;
                    console.warn('[MapView] geolocation error', err);
                    if (!hasShownLocationErrorRef.current) {
                        hasShownLocationErrorRef.current = true;
                        toast('Location unavailable', {
                            description:
                                err.code === err.PERMISSION_DENIED
                                    ? 'Enable location permissions to show your blue dot.'
                                    : 'Your device/browser could not provide location.',
                        });
                    }
                    if (err.code === err.PERMISSION_DENIED) {
                        window.dispatchEvent(
                            new CustomEvent('alertaps:geo', { detail: { state: 'denied' as const } })
                        );
                    }
                    if (geoWatchIdRef.current != null) {
                        navigator.geolocation.clearWatch(geoWatchIdRef.current);
                        geoWatchIdRef.current = null;
                    }
                },
                {
                    enableHighAccuracy: true,
                    maximumAge: 10_000,
                    timeout: 12_000,
                }
            );
        }

        startGeoRef.current = startGeolocationWatch;
        startGeolocationWatch(false);

        const invalidate = () => {
            map.invalidateSize({ animate: false });
        };

        // Leaflet caches tile layout against container pixel size. If we init before the
        // layout is final (mobile URL bar, dvh, fixed header), half the pane stays gray
        // until something triggers a resize — call invalidateSize when size actually changes.
        const ro = new ResizeObserver(() => {
            invalidate();
        });
        ro.observe(containerRef.current);

        const onWinResize = () => invalidate();
        window.addEventListener('resize', onWinResize);
        window.addEventListener('orientationchange', onWinResize);
        const vv = window.visualViewport;
        vv?.addEventListener('resize', onWinResize);
        vv?.addEventListener('scroll', onWinResize);

        const onVisibility = () => {
            if (document.visibilityState === 'visible') invalidate();
        };
        document.addEventListener('visibilitychange', onVisibility);

        requestAnimationFrame(() => {
            invalidate();
            requestAnimationFrame(invalidate);
        });
        const t1 = window.setTimeout(invalidate, 100);
        const t2 = window.setTimeout(invalidate, 400);

        // Cleanup function to remove map when component unmounts
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
            ro.disconnect();
            window.removeEventListener('resize', onWinResize);
            window.removeEventListener('orientationchange', onWinResize);
            vv?.removeEventListener('resize', onWinResize);
            vv?.removeEventListener('scroll', onWinResize);
            document.removeEventListener('visibilitychange', onVisibility);
            map.off(); // Remove event listeners
            if (geoWatchIdRef.current != null) {
                navigator.geolocation.clearWatch(geoWatchIdRef.current);
                geoWatchIdRef.current = null;
            }
            mapRef.current = null;
            markersRef.current = null; // Reset so remounts (e.g. React Strict Mode) attach a new layer group to the new map
            userLocationLayerRef.current = null;
            userDotRef.current = null;
            userAccuracyRef.current = null;
            startGeoRef.current = null;
            didInvalidateAfterFirstGeoRef.current = false;
            map.remove(); // Properly remove the map instance
        };
    }, []);

    // Swap basemap when theme changes
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const nextTiles = theme === 'light'
            ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

        tileLayerRef.current?.removeFrom(map);
        tileLayerRef.current = L.tileLayer(nextTiles, {
            attribution: '&copy; OpenStreetMap &copy; CARTO',
            maxNativeZoom: 19,
            maxZoom: 19,
        }).addTo(map);
        map.invalidateSize({ animate: false });
    }, [theme]);

    // Recenter and lock bounds when switching main ↔ coastal campus (not on first mount)
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        if (lastAppliedCampusViewRef.current === null) {
            lastAppliedCampusViewRef.current = campusView;
            return;
        }
        if (lastAppliedCampusViewRef.current === campusView) return;
        lastAppliedCampusViewRef.current = campusView;

        const b = getBoundsForView(campusView);
        const bounds = L.latLngBounds(
            L.latLng(b.south, b.west),
            L.latLng(b.north, b.east),
        );
        map.setMaxBounds(bounds);
        map.options.maxBoundsViscosity = 1.0;

        const [lat, lng] = getCenterForView(campusView);
        const z = getDefaultZoomForView(campusView);
        map.flyTo([lat, lng], z, {
            duration: 0.85,
            easeLinearity: 0.25,
        });
    }, [campusView]);

    // Focus map on a selected report
    useEffect(() => {
        const map = mapRef.current;
        if (!map || !selectedReport) return;
        map.flyTo([selectedReport.lat, selectedReport.lng], 16, {
            duration: 1.0,
            easeLinearity: 0.25,
        });
    }, [selectedReport]);


    // Adding markers for reports, runs every time the reports data changes
    useEffect(() => {
        const map = mapRef.current;
        if (!map) {
            console.log('[MapView] map not initialized yet, skipping markers');
            return;
        }

        console.log('[MapView] rendering markers, visible count:', visibleReports.length);

        if (!markersRef.current) {
            markersRef.current = L.layerGroup().addTo(map); // Create a new layer group for markers if it doesn't exist
        }
        markersRef.current.clearLayers(); // Clear all old markers before adding new ones

        // Loop through visible reports and add markers
        visibleReports.forEach(report => {
            const timestamp = typeof report.timestamp === 'string' ? Number(report.timestamp) : report.timestamp;
            const reportDate = new Date(timestamp);
            const ageInMinutes = (Date.now() - reportDate.getTime()) / (1000 * 60);
            const opacity = ageInMinutes < 20 ? 1 : Math.max(0.2, 1 - (ageInMinutes - 20) / 100); // Fade out after 20 min, fully gone at 2 hours
            const place = formatSightingPlace(report.lat, report.lng);

            // console.log(`Opacity for report at ${report.lat}, ${report.lng} is ${opacity.toFixed(2)} (age: ${ageInMinutes.toFixed(1)} min)`);
            console.log('[MapView] add marker', report);
            
            const marker = L.marker([report.lat, report.lng], {
                icon: L.divIcon({
                    className: '',
                    html: `
                      <div
                        class="aler-marker"
                        style="opacity: ${opacity}; transform: scale(${0.9 + opacity * 0.25})"
                        role="button"
                        aria-label="Report marker"
                      >
                        <div class="aler-marker__badge">🚨</div>
                        <div class="aler-marker__hint">${escapeHtml(report.type)}</div>
                      </div>
                    `,
                    iconSize: [34, 34],
                    iconAnchor: [17, 17],
                }),
            });
        
            marker.bindPopup(`
                <div style="
                  min-width: 180px;
                  background: ${themeRef.current === 'light' ? 'rgba(255,255,255,0.88)' : 'rgba(2, 6, 23, 0.82)'};
                  border: 1px solid ${themeRef.current === 'light' ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.14)'};
                  border-radius: 14px;
                  padding: 10px 12px;
                  color: ${themeRef.current === 'light' ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.92)'};
                  backdrop-filter: blur(10px);
                ">
                  <div style="display:flex; align-items:flex-start; justify-content:space-between; gap: 12px;">
                    <div style="font-weight: 800; color: hsl(37 95% 55%);">
                      🚨 ${escapeHtml(report.type)}
                    </div>
                    <div style="font-size: 11px; color: ${themeRef.current === 'light' ? 'rgba(15,23,42,0.62)' : 'rgba(255,255,255,0.68)'}; white-space: nowrap;">
                      ${escapeHtml(reportDate.toLocaleString())}
                    </div>
                  </div>
                  <div style="margin-top: 6px; font-size: 12px; color: ${themeRef.current === 'light' ? 'rgba(15,23,42,0.70)' : 'rgba(255,255,255,0.78)'};">
                    Reported by: <span style="color: ${themeRef.current === 'light' ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.92)'}; font-weight: 600;">${escapeHtml(report.reportedBy)}</span>
                  </div>
                  <div style="margin-top: 6px; font-size: 11px; color: ${themeRef.current === 'light' ? 'rgba(15,23,42,0.62)' : 'rgba(255,255,255,0.68)'};">
                    ${escapeHtml(place.primary)}<br/>
                    <span style="font-size: 10px;">${escapeHtml(place.coordinates)}</span>
                  </div>
                </div>
              `);

            marker.on('click', () => {
                onReportClick?.(report);
            });
            marker.addTo(markersRef.current!);
        });

    }, [visibleReports, onReportClick]); // Re-run this effect whenever visible reports change

    return <div ref={containerRef} className="w-full h-full min-h-0" />;
});

export default MapView;