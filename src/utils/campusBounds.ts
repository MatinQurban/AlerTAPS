/**
 * Campus bounding boxes and map centers for UCSC main vs coastal campus views.
 * Bounds are used to lock the map and validate report placement per active view.
 */

export type CampusView = "main" | "coastal";

/** UCSC main (hill) campus — rough bounding box */
export const MAIN_CAMPUS_BOUNDS = {
  south: 36.970,
  west: -122.075,
  north: 37.014,
  east: -122.045,
} as const;

/** UCSC Coastal Campus — around 36.95149° N, 122.06545° W */
export const COASTAL_CAMPUS_BOUNDS = {
  south: 36.942,
  west: -122.078,
  north: 36.962,
  east: -122.052,
} as const;

/** Default map centers (lat, lng) */
export const MAIN_CAMPUS_CENTER = [36.9955, -122.0588] as const;
export const COASTAL_CAMPUS_CENTER = [36.95149, -122.06545] as const;

const DEFAULT_ZOOM_MAIN = 15;
const DEFAULT_ZOOM_COASTAL = 16;

export function getBoundsForView(view: CampusView) {
  return view === "main" ? MAIN_CAMPUS_BOUNDS : COASTAL_CAMPUS_BOUNDS;
}

export function getCenterForView(view: CampusView): [number, number] {
  return view === "main"
    ? [...MAIN_CAMPUS_CENTER]
    : [...COASTAL_CAMPUS_CENTER];
}

export function getDefaultZoomForView(view: CampusView): number {
  return view === "main" ? DEFAULT_ZOOM_MAIN : DEFAULT_ZOOM_COASTAL;
}

export function isInCampusBounds(
  lat: number,
  lng: number,
  view: CampusView,
): boolean {
  const b = getBoundsForView(view);
  return (
    lat >= b.south &&
    lat <= b.north &&
    lng >= b.west &&
    lng <= b.east
  );
}

/** @deprecated Use MAIN_CAMPUS_BOUNDS */
export const CAMPUS_BOUNDS = MAIN_CAMPUS_BOUNDS;
