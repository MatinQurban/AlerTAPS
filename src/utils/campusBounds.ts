/**
 * Campus bounding box used to "lock" the map and validate report placement.
 *
 * This is like horrible rn but it's a start and we can improve it later. (how do coordinate bounds workkkkk)
 */
export const CAMPUS_BOUNDS = {
  // Rough UCSC campus area (Santa Cruz, CA)
  south: 37.974,
  west: -122.110,
  north: 38.110,
  east: -121.040,
} as const;

export function isInCampusBounds(lat: number, lng: number): boolean {
  return (
    lat >= CAMPUS_BOUNDS.south &&
    lat <= CAMPUS_BOUNDS.north &&
    lng >= CAMPUS_BOUNDS.west &&
    lng <= CAMPUS_BOUNDS.east
  );
}

