/**
 * Named campus areas as axis-aligned rectangles (south/west/north/east in WGS84).
 * matching is point-in-rectangle with optional “near” band.
 */

import { isInCampusBounds, type CampusView } from "./campusBounds";

/** One parking lot / zone. Edges are inclusive on the min side; use small gaps between neighbors if needed. */
export type CampusLotRect = {
  /** Stable key for debugging, future use. */
  id: string;
  /** Shown in the UI, e.g. "East Remote". */
  name: string;
  campus: CampusView;
  south: number;
  west: number;
  north: number;
  east: number;
  /**
   * When a point falls inside more than one rectangle, the highest `priority` wins.
   * If tied, the smaller rectangle (by area) wins — use this for a large “Campus core”
   * vs smaller lots inside it.
   */
  priority?: number;
};

export type ResolvedCampusLot = {
  name: string;
  relation: "at" | "near";
};

/** Expand boxes by this much (meters) for the “near {name}” case. */
export const NEAR_BUFFER_METERS = 80;


// 0 is the highest priority
export const CAMPUS_LOT_RECTS: CampusLotRect[] = [
  {
    id: "east-remote",
    name: "East Remote",
    campus: "main",
    south: 36.989891,
    west: -122.054956,
    north: 36.992515,
    east: -122.050669,
    priority: 0,
  },
  {
    id: "east-field-house",
    name: "East Field House",
    campus: "main",
    south: 36.994379, 
    west: -122.055630,
    north: 36.995412,
    east: -122.053430,
    priority: 0,
  },
  {
    id: "cowell-apts",
    name: "Cowell Apartments",
    campus: "main",
    south: 36.995947,
    west: -122.055209,
    north: 36.996258,
    east: -122.054294,
    priority: 0,
  },
  {
    id: "cowell-stevenson-lots",
    name: "Cowell/Stevenson Lots",
    campus: "main",
    south: 36.997508,
    west: -122.054738,
    north: 36.998672,
    east: -122.052355,
    priority: 1,
  },
  {
    id: "stevenson-low-lots",
    name: "Stevenson Lower Lots",
    campus: "main",
    south: 36.998220,
    west: -122.053425,
    north: 36.998594,
    east: -122.050740,
    priority: 0,
  },
  {
    id: "stevenson-college",
    name: "Stevenson College",
    campus: "main",
    south: 36.995806,
    west: -122.052333,
    north: 36.997972,
    east: -122.050702,
    priority: 0,
  },
  {
    id: "merrill-college",
    name: "Merrill College",
    campus: "main",
    south: 36.998902,
    west: -122.053383,
    north: 37.000176,
    east: -122.050321,
    priority: 0,
  },
  {
    id: "crown-college",
    name: "Crown College",
    campus: "main",
    south: 37.000618,
    west: -122.052333,
    north: 37.001600,
    east: -122.053378,
    priority: 1,
  },
  {
    id: "crown-merrill-apts",
    name: "Crown/Merrill Apartments",
    campus: "main",
    south: 37.001646,
    west: -122.055800,
    north: 37.002206,
    east: -122.052088,
    priority: 0,
  },
  {
    id: "quarry-plaza",
    name: "Quarry Plaza",
    campus: "main",
    south: 36.997248,
    west: -122.056490,
    north: 36.998124,
    east: -122.055310,
    priority: 0,
  },
  {
    id: "student-services",
    name: "Hahn Student Services Center",
    campus: "main",
    south: 36.994275,
    west: -122.057674,
    north: 36.996486,
    east: -122.056348,
    priority: 0,
  },
  {
    id: "health-center",
    name: "Health Center",
    campus: "main",
    south: 36.999137,
    west: -122.058774,
    north: 36.999950,
    east: -122.057088,
    priority: 0,
  },
  {
    id: "c9-jrl", // This covers all of C9, JRL, social sciences, and apts. Revisit this later for more specificity.
    name: "College 9/JRL",
    campus: "main",
    south: 37.000183,
    west: -122.059697,
    north: 37.003613,
    east: -122.056583,
    priority: 0,
  },
  {
    id: "baskin-engineering",
    name: "Baskin Engineering",
    campus: "main",
    south: 36.999575,
    west: -122.064264,
    north: 37.000672,
    east: -122.063777,
    priority: 0,
  },
  {
    id: "engineering-2",
    name: "Engineering II", 
    campus: "main",
    south: 37.000863,
    west: -122.063969,
    north: 37.001961,
    east: -122.060719,
    priority: 0,
  },
  {
    id: "core-west",
    name: "Core West Parking Structure",
    campus: "main",
    south: 36.998815,
    west: -122.064394,
    north: 36.999514,
    east: -122.062984,
    priority: 0,
  },
  {
    id: "north-heller",
    name: "North Perimeter / Heller Extenstion",
    campus: "main",
    south: 36.999434,
    west: -122.066318,
    north: 37.003587,
    east: -122.064212,
    priority: 1,
  },
  {
    id: "grad-student-apts",
    name: "Graduate Student Apartments",
    campus: "main",
    south: 36.999676,
    west: -122.065005, 
    north: 37.000187,
    east: -122.064317,
    priority: 0,
  },
  {
    id: "kresge-academy",
    name: "Kresge Academy",
    campus: "main",
    south: 36.998500,
    west: -122.066809, 
    north: 36.999608,
    east: -122.065816,
    priority: 0,
  },
  {
    id: "kresge-college",
    name: "Kresge College",
    campus: "main",
    south: 36.996614,
    west: -122.067509, 
    north: 36.997741,
    east: -122.065008,
    priority: 1,
  },
  {
    id: "redwood-grove",
    name: "Redwood Grove",
    campus: "main",
    south: 36.996979,
    west: -122.064760,
    north: 36.998676,
    east: -122.064021,
    priority: 0,
  },
  {
    id: "science-buildings",
    name: "Science Buildings",
    campus: "main",
    south: 36.998042,
    west: -122.062878,
    north: 36.999664,
    east: -122.060121,
    priority: 0,
  },
  {
    id: "mchenry-library",
    name: "McHenry Library",
    campus: "main",
    south: 36.994983,
    west: -122.060516,
    north: 36.996545,
    east: -122.058293,
    priority: 0,
  },
  {
    id: "kerr-hall",
    name: "Kerr Hall",
    campus: "main",
    south: 36.996060,
    west: -122.062395,
    north: 36.997436,
    east: -122.061505,
    priority: 0,
  },
  {
    id: "media-arts-building",
    name: "Media and Performing Arts Buildings",
    campus: "main",
    south: 36.993171,
    west: -122.062813,
    north: 36.995867,
    east: -122.060822,
    priority: 0,
  },
  {
    id: "porter-college",
    name: "Porter College",
    campus: "main",
    south: 36.993636,
    west: -122.066590,
    north: 36.995650,
    east: -122.063660,
    priority: 0,
  },
  {
    id: "rcc-oakes-college",
    name: "RCC/Oakes College",
    campus: "main",
    south: 36.989798,
    west: -122.066587,
    north: 36.992969,
    east: -122.062497,
    priority: 0,
  },
  {
    id: "west-remote",
    name: "West Remote Lot",
    campus: "main",
    south: 36.988281,
    west: -122.067080,
    north: 36.988783,
    east: -122.064595,
    priority: 0,
  },
  {
    id: "family-housing",
    name: "Family Student Housing",
    campus: "main",
    south: 36.989996,
    west: -122.069267,
    north: 36.993106,
    east: -122.066588,
    priority: 0,
  },
];

function pointInRect(
  lat: number,
  lng: number,
  r: Pick<CampusLotRect, "south" | "west" | "north" | "east">,
): boolean {
  return lat >= r.south && lat <= r.north && lng >= r.west && lng <= r.east;
}

function rectArea(r: CampusLotRect): number {
  return Math.max(0, r.north - r.south) * Math.max(0, r.east - r.west);
}

function metersToLatDelta(meters: number): number {
  return meters / 111_320;
}

function metersToLngDelta(meters: number, atLat: number): number {
  const cos = Math.cos((atLat * Math.PI) / 180);
  const denom = 111_320 * Math.max(cos, 1e-6);
  return meters / denom;
}

function expandRect(
  r: CampusLotRect,
  latPad: number,
  lngPad: number,
): Pick<CampusLotRect, "south" | "west" | "north" | "east"> {
  return {
    south: r.south - latPad,
    west: r.west - lngPad,
    north: r.north + latPad,
    east: r.east + lngPad,
  };
}

function pickBest(candidates: CampusLotRect[]): CampusLotRect | null {
  if (candidates.length === 0) return null;
  return candidates.reduce((best, cur) => {
    const pc = cur.priority ?? 0;
    const pb = best.priority ?? 0;
    if (pc !== pb) return pc > pb ? cur : best;
    return rectArea(cur) < rectArea(best) ? cur : best;
  });
}

/** Which campus bounds contain this point (for choosing which lot list to use). */
export function inferCampusView(lat: number, lng: number): CampusView | null {
  const inMain = isInCampusBounds(lat, lng, "main");
  const inCoastal = isInCampusBounds(lat, lng, "coastal");
  if (inMain && !inCoastal) return "main";
  if (inCoastal && !inMain) return "coastal";
  if (inMain && inCoastal) return "main";
  return null;
}

/**
 * Resolve a human-readable lot. If `campus` is omitted, it is inferred from coordinates;
 * if inference fails, rectangles from both campuses are considered.
 */
export function resolveCampusLot(
  lat: number,
  lng: number,
  options?: { campus?: CampusView | null },
): ResolvedCampusLot | null {
  const inferred = inferCampusView(lat, lng);
  const campus = options?.campus ?? inferred;

  const rects =
    campus != null
      ? CAMPUS_LOT_RECTS.filter((r) => r.campus === campus)
      : CAMPUS_LOT_RECTS;

  const latPad = metersToLatDelta(NEAR_BUFFER_METERS);
  const lngPad = metersToLngDelta(NEAR_BUFFER_METERS, lat);

  const inside = rects.filter((r) => pointInRect(lat, lng, r));
  const bestInside = pickBest(inside);
  if (bestInside) return { name: bestInside.name, relation: "at" };

  const nearCandidates = rects.filter((r) => {
    if (pointInRect(lat, lng, r)) return false;
    return pointInRect(lat, lng, expandRect(r, latPad, lngPad));
  });
  const bestNear = pickBest(nearCandidates);
  if (bestNear) return { name: bestNear.name, relation: "near" };

  return null;
}

/** Primary sentence + coordinate line for UI. */
export function formatSightingPlace(
  lat: number,
  lng: number,
  options?: { campus?: CampusView | null },
): { primary: string; coordinates: string } {
  const resolved = resolveCampusLot(lat, lng, options);
  const coordinates = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  if (!resolved) {
    return { primary: "Sighted on campus", coordinates };
  }
  const prep = resolved.relation === "at" ? "at" : "near";
  return { primary: `Sighted ${prep} ${resolved.name}`, coordinates };
}
