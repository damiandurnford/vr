import * as THREE from 'three';
import { buildDecorativeHouses } from './houses.js?v=0.48';
import { buildLighthouse, getLighthouseApronY } from './lighthouse.js?v=0.48';

export const WORLD_RADIUS = 500;          // 500m Island Radius
export const SEA_LEVEL = 0;               // Ocean level (zero tide)
export const CLIFF_HEIGHT_BASE = 14.0;    // Hero cottage/campfire plateau height

let scene = null;

// =========================================================================
// VARIED ISLAND SHAPE WITH FJORDS, EAST HARBOUR, SW WATERFALL COVE & CLIFFS
// =========================================================================
export function getIslandRadius(theta) {
  const base = 402
    + 26 * Math.sin(2 * theta + 0.5)
    + 22 * Math.cos(3 * theta - 0.7)
    + 16 * Math.sin(4 * theta + 1.2)
    + 12 * Math.cos(5 * theta - 0.4)
    + 7 * Math.sin(7 * theta + 0.9);

  // Fjords, sheltered east harbour estuary & SW waterfall cove
  const northFjord = 62 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta + 1.52), Math.cos(theta + 1.52)), 2) / 0.045);
  const eastHarbour = 76 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta - 0.04), Math.cos(theta - 0.04)), 2) / 0.075);
  const swWaterfallCove = 52 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta - 2.58), Math.cos(theta - 2.58)), 2) / 0.055);
  const nwFjord = 40 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta + 2.35), Math.cos(theta + 2.35)), 2) / 0.04);

  return THREE.MathUtils.clamp(base - northFjord - eastHarbour - swWaterfallCove - nwFjord, 272, WORLD_RADIUS - 36);
}

// Coastal sectors with sheer cliffs (> 45° slope, un-climbable back up from beach)
function isSteepCliffSector(theta) {
  const a = Math.atan2(Math.sin(theta), Math.cos(theta));
  return (a > 0.65 && a < 1.38) || (a > -2.18 && a < -1.68) || (a > 2.05 && a < 2.40);
}

export const cliffOutline = [];
export const beachOutline = [];
for (let i = 0; i < 180; i++) {
  const theta = (i / 180) * Math.PI * 2;
  const rCliff = getIslandRadius(theta);
  const rBeach = rCliff + 28;
  cliffOutline.push({ x: Math.cos(theta) * rCliff, z: Math.sin(theta) * rCliff });
  beachOutline.push({ x: Math.cos(theta) * rBeach, z: Math.sin(theta) * rBeach });
}

// Key landmarks
export const VOLCANO = { x: -190, z: -170, radius: 96, height: 78, craterR: 20 };

// 1 above-sea-level lake MOVED AWAY from the central cottage & LOWER than cottage (9.2m vs 14.0m)
export const CENTRAL_LAKE = { x: 68, z: -88, r: 44, surfaceY: 9.2 };
export const LAKES = [
  { x: CENTRAL_LAKE.x, z: CENTRAL_LAKE.z, r: CENTRAL_LAKE.r, depth: 6.2, surfaceY: CENTRAL_LAKE.surfaceY }
];

// ONLY 2 bendy rivers flowing continuously from the lake into the ocean (zero breaks, descending elevations)
export const RIVERS = [
  {
    name: 'east_harbour_river',
    width: 11.5,
    points: [
      { x: 76,  z: -88, y: 9.2 },   // Starts deep inside lake so zero seam gap
      { x: 102, z: -86, y: 9.2 },
      { x: 132, z: -78, y: 8.6 },
      { x: 158, z: -48, y: 7.8 },
      { x: 150, z: -10, y: 6.9 },
      { x: 182, z: 22,  y: 6.0 },   // East cascade top
      { x: 202, z: 18,  y: 2.8 },   // East cascade plunge
      { x: 238, z: 6,   y: 1.6 },
      { x: 262, z: 10,  y: 0.5 },
      { x: 278, z: 12,  y: 0.05 }   // Stops cleanly at the stone-walled East Harbour estuary
    ]
  },
  {
    name: 'west_waterfall_river',
    width: 10.5,
    points: [
      { x: 58,   z: -80, y: 9.2 },  // Starts deep inside lake so zero seam gap
      { x: 36,   z: -66, y: 9.2 },
      { x: 16,   z: -48, y: 8.8 },
      { x: -24,  z: -36, y: 8.4 },
      { x: -66,  z: -24, y: 8.0 },
      { x: -86,  z: 18,  y: 7.6 },
      { x: -126, z: 42,  y: 7.2 },
      { x: -162, z: 72,  y: 6.8 },
      { x: -192, z: 98,  y: 6.4 },  // Big SW waterfall crest
      { x: -214, z: 116, y: 0.15 }, // Waterfall plunge pool
      { x: -268, z: 148, y: 0.05 },
      { x: -365, z: 198, y: 0.0 }   // Well into SW ocean cove
    ]
  }
];

export const WATERFALLS = [
  { x: 192,  z: 20,  topY: 6.0, bottomY: 2.8, width: 11.5, dx: 1.0,  dz: -0.2 }, // East river cascade
  { x: -203, z: 107, topY: 6.4, bottomY: 0.15, width: 11.0, dx: -0.8, dz: 0.6 }  // Main SW waterfall
];

// Southern Hemisphere Snowy Mountain Range (z > 140)
export const SNOW_PEAKS = [
  { x: -48, z: 242, r: 78, h: 42 },
  { x: 42,  z: 258, r: 86, h: 52 },
  { x: 124, z: 226, r: 72, h: 38 },
  { x: -122, z: 224, r: 66, h: 32 }
];

// Town wall around the North Walled Town
export const TOWN_WALL = { x: -14, z: -212, r: 52 };

// 26 named quest-ready houses across the island (each given a wide flat building pad!)
export const HOUSES = [
  // Walled Town (North) — 6 houses
  { id: 't1', name: 'Northgate Keep',     region: 'walled_town', quest: 'q_town_watch',  x: -24, z: -222, rotY: 0.15, w: 6.0, d: 5.0, h: 3.4, style: 'town', padY: 14.0 },
  { id: 't2', name: 'Baker House',        region: 'walled_town', quest: 'q_warm_bread',  x: 4,   z: -224, rotY: -0.2, w: 5.0, d: 4.5, h: 3.1, style: 'town', padY: 14.0 },
  { id: 't3', name: 'Town Apothecary',    region: 'walled_town', quest: 'q_herbs',       x: -36, z: -196, rotY: 1.4,  w: 4.8, d: 4.2, h: 3.0, style: 'town', padY: 14.0 },
  { id: 't4', name: 'Town Smithy',        region: 'walled_town', quest: 'q_iron',        x: 10,  z: -196, rotY: -1.5, w: 5.4, d: 4.4, h: 3.0, style: 'town', padY: 14.0 },
  { id: 't5', name: 'Guild Hall',         region: 'walled_town', quest: 'q_charter',     x: -14, z: -180, rotY: 0.0,  w: 6.6, d: 4.8, h: 3.6, style: 'town', padY: 14.0 },
  { id: 't6', name: 'Watchman Cottage',   region: 'walled_town', quest: 'q_lanterns',    x: -28, z: -242, rotY: 0.4,  w: 4.5, d: 4.0, h: 2.9, style: 'town', padY: 14.0 },

  // Harbour Village (East) — 5 houses safely on dry land beside the cobblestone quay plaza
  { id: 'h1', name: 'Harbourmaster House', region: 'harbour_village', quest: 'q_manifest', x: 254, z: -34, rotY: 1.55, w: 5.6, d: 4.4, h: 3.2, style: 'harbour', padY: 2.60 },
  { id: 'h2', name: 'Netmaker Hut',        region: 'harbour_village', quest: 'q_nets',     x: 254, z: 48,  rotY: -1.3, w: 4.8, d: 4.2, h: 2.9, style: 'harbour', padY: 2.60 },
  { id: 'h3', name: 'Shipwright Shed',     region: 'harbour_village', quest: 'q_timber',   x: 242, z: 46,  rotY: 2.0,  w: 5.8, d: 4.6, h: 3.1, style: 'harbour', padY: 3.40 },
  { id: 'h4', name: 'Salt & Lantern Inn',  region: 'harbour_village', quest: 'q_rumors',   x: 244, z: -54, rotY: 1.2,  w: 6.2, d: 4.8, h: 3.4, style: 'harbour', padY: 4.40 },
  { id: 'h5', name: 'Ferryman Cabin',      region: 'harbour_village', quest: 'q_ferry',    x: 254, z: -14, rotY: 1.5,  w: 4.6, d: 4.0, h: 2.8, style: 'harbour', padY: 2.60 },

  // Tree Village (West) — 5 houses nestled among dense oaks
  { id: 'w1', name: 'Boughwatch Lodge', region: 'tree_village', quest: 'q_canopy', x: -214, z: -24, rotY: 0.8,  w: 5.2, d: 4.4, h: 3.2, style: 'tree', padY: 14.5 },
  { id: 'w2', name: 'Acorn Store',      region: 'tree_village', quest: 'q_seeds',  x: -236, z: 10,  rotY: -0.5, w: 4.6, d: 4.2, h: 3.0, style: 'tree', padY: 14.2 },
  { id: 'w3', name: 'Mossroof Hut',     region: 'tree_village', quest: 'q_moss',   x: -196, z: 16,  rotY: 2.4,  w: 4.8, d: 4.2, h: 3.0, style: 'tree', padY: 14.0 },
  { id: 'w4', name: 'Fletcher Home',    region: 'tree_village', quest: 'q_arrows', x: -222, z: -54, rotY: 1.1,  w: 5.0, d: 4.2, h: 3.1, style: 'tree', padY: 14.8 },
  { id: 'w5', name: 'Woodcarver Den',   region: 'tree_village', quest: 'q_totem',  x: -248, z: -28, rotY: 0.2,  w: 4.6, d: 4.0, h: 2.9, style: 'tree', padY: 14.5 },

  // Snowy Village (South) — 5 houses with flat snowy terraces
  { id: 's1', name: 'Hearthstone Chalet',  region: 'snowy_village', quest: 'q_firewood', x: -16, z: 164, rotY: 3.1,  w: 5.4, d: 4.6, h: 3.2, style: 'snow', padY: 18.0 },
  { id: 's2', name: 'Woolweaver Cabin',    region: 'snowy_village', quest: 'q_cloak',    x: 22,  z: 168, rotY: -2.8, w: 4.8, d: 4.2, h: 3.0, style: 'snow', padY: 18.5 },
  { id: 's3', name: 'Icefisher Shed',      region: 'snowy_village', quest: 'q_catch',    x: -44, z: 182, rotY: 2.7,  w: 4.6, d: 4.0, h: 2.9, style: 'snow', padY: 20.0 },
  { id: 's4', name: 'Sledmaker Hut',       region: 'snowy_village', quest: 'q_sled',     x: 48,  z: 184, rotY: -2.5, w: 5.0, d: 4.4, h: 3.0, style: 'snow', padY: 20.5 },
  { id: 's5', name: 'Glacier Shrine House',region: 'snowy_village', quest: 'q_relic',    x: 4,   z: 194, rotY: 3.14, w: 5.8, d: 4.8, h: 3.4, style: 'snow', padY: 22.0 },

  // 5 Special Named Quest Houses
  { id: 'q1', name: 'Waterfall Watch',    region: 'waterfall',      quest: 'q_waterfall_pearl', x: -234, z: 174, rotY: 2.35, w: 4.8, d: 4.2, h: 3.0, style: 'harbour', padY: 4.2 },
  { id: 'q2', name: 'Lakeside Landing',   region: 'central_lake',   quest: 'q_lake_boat',       x: 112,  z: -136,rotY: -0.9, w: 5.0, d: 4.4, h: 3.1, style: 'town',    padY: 12.2 },
  { id: 'q3', name: "Ember's Rest",       region: 'volcano',        quest: 'q_obsidian',        x: -102, z: -124,rotY: 0.75, w: 5.0, d: 4.4, h: 3.1, style: 'volcano', padY: 15.2 },
  { id: 'q4', name: 'Frostpeak Lodge',    region: 'snow_mountains', quest: 'q_summit_bell',     x: 44,   z: 242, rotY: 3.0,  w: 5.6, d: 4.6, h: 3.3, style: 'snow',    padY: 42.0 },
  { id: 'q5', name: 'Cliffside Hermitage',region: 'north_fjord',    quest: 'q_stargazer',       x: -88,  z: -268,rotY: 0.4,  w: 4.6, d: 4.0, h: 3.0, style: 'town',    padY: 14.0 }
];

// Wooden bridges spanning the bendy rivers wherever paths cross them
export const BRIDGES = [
  { x: -24,  z: -36,   width: 5.6, length: 30, rotY: 1.856, baseY: 9.8 }, // Hub <-> North Walled Town & Lake
  { x: 116,  z: -82.3, width: 5.4, length: 30, rotY: 1.310, baseY: 9.5 }, // Hub <-> Lakeside Landing crossing
  { x: 150,  z: -10,   width: 5.6, length: 30, rotY: 0.330, baseY: 8.4 }, // Hub <-> East Harbour Village
  { x: -126, z: 42,    width: 5.2, length: 30, rotY: 2.189, baseY: 8.6 }, // Hub <-> West Tree Village / Waterfall
  { x: 238,  z: 6,     width: 5.4, length: 30, rotY: 1.654, baseY: 3.2 }  // Harbour village north <-> south bridge
];

// Dirt path network linking the hero cottage hub across all bridges to towns & houses
export const PATHS = [
  // Hub -> North bridge -> Walled Town
  { width: 4.8, points: [{ x: 0, z: 8 }, { x: -12, z: -14 }, { x: -24, z: -36 }, { x: -28, z: -92 }, { x: -18, z: -158 }, { x: -14, z: -182 }] },
  // Walled Town -> Ember's Rest & Cliffside Hermitage
  { width: 4.2, points: [{ x: -36, z: -196 }, { x: -68, z: -152 }, { x: -102, z: -124 }] },
  { width: 4.0, points: [{ x: -28, z: -242 }, { x: -62, z: -256 }, { x: -88, z: -268 }] },
  // Hub -> East bridge -> Harbour Village
  { width: 4.8, points: [{ x: 8, z: 4 }, { x: 58, z: 2 }, { x: 112, z: -6 }, { x: 150, z: -10 }, { x: 212, z: -16 }, { x: 256, z: -26 }, { x: 282, z: -16 }] },
  // East Harbour N <-> S across harbour bridge
  { width: 4.4, points: [{ x: 246, z: -54 }, { x: 264, z: -28 }, { x: 238, z: 6 }, { x: 244, z: 46 }, { x: 278, z: 48 }] },
  // Hub -> West bridge -> Tree Village & Waterfall Watch
  { width: 4.6, points: [{ x: -6, z: 10 }, { x: -62, z: 22 }, { x: -126, z: 42 }, { x: -178, z: 22 }, { x: -214, z: -24 }, { x: -236, z: 10 }] },
  { width: 4.2, points: [{ x: -196, z: 16 }, { x: -218, z: 82 }, { x: -234, z: 174 }] },
  // SW Estuary -> Waterfall -> Lake continuous riverside trail
  { width: 4.6, points: [
    { x: -286, z: 192 }, { x: -260, z: 180 }, { x: -234, z: 174 }, { x: -206, z: 148 },
    { x: -182, z: 118 }, { x: -146, z: 80 },  { x: -108, z: 48 },  { x: -72, z: 22 },
    { x: -52, z: -12 },  { x: -18, z: -20 },  { x: 18, z: -28 },   { x: 46, z: -50 }
  ] },
  // Hub -> South Snowy Village & Frostpeak Lodge
  { width: 4.8, points: [{ x: 0, z: 12 }, { x: -6, z: 68 }, { x: -8, z: 124 }, { x: -16, z: 164 }, { x: 4, z: 194 }, { x: 44, z: 242 }] },
  // Hub -> Lakeside Landing (north-east along lake rim)
  { width: 4.2, points: [{ x: 112, z: -6 }, { x: 118, z: -68 }, { x: 112, z: -136 }] }
];

// =========================================================================
// RIVER, PATH, BRIDGE & PIER SAMPLING HELPERS
// =========================================================================
function samplePolyline(px, pz, points) {
  let bestDist = Infinity;
  let bestT = 0;
  let bestA = points[0];
  let bestB = points[0];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    const dx = b.x - a.x, dz = b.z - a.z;
    const lenSq = dx * dx + dz * dz;
    const t = lenSq > 1e-6 ? THREE.MathUtils.clamp(((px - a.x) * dx + (pz - a.z) * dz) / lenSq, 0, 1) : 0;
    const d = Math.hypot(px - (a.x + t * dx), pz - (a.z + t * dz));
    if (d < bestDist) {
      bestDist = d; bestT = t; bestA = a; bestB = b;
    }
  }
  return { dist: bestDist, t: bestT, a: bestA, b: bestB };
}

function sampleRiver(px, pz) {
  let bestDist = Infinity;
  let bestW = 10;
  let bestWaterY = SEA_LEVEL;
  for (let r = 0; r < RIVERS.length; r++) {
    const rv = RIVERS[r];
    const s = samplePolyline(px, pz, rv.points);
    if (s.dist < bestDist) {
      bestDist = s.dist;
      bestW = rv.width;
      bestWaterY = THREE.MathUtils.lerp(s.a.y ?? 0, s.b.y ?? 0, s.t);
    }
  }
  return { dist: bestDist, width: bestW, waterY: bestWaterY };
}

export function getRiverDistance(x, z) {
  return sampleRiver(x, z);
}

export function getPathDistance(x, z) {
  let bestDist = Infinity;
  let bestW = 4.4;
  for (let i = 0; i < PATHS.length; i++) {
    const s = samplePolyline(x, z, PATHS[i].points);
    if (s.dist < bestDist) {
      bestDist = s.dist;
      bestW = PATHS[i].width;
    }
  }
  return { dist: bestDist, width: bestW };
}

// Angled timber finger jetties inside the E-shaped East Harbour (shared by mesh & walkable physics)
const HARBOUR_FINGERS = [
  { x: 298, z: -32, len: 18, w: 3.6, rot: 0.36 },
  { x: 326, z: -34, len: 16, w: 3.6, rot: 0.12 },
  { x: 300, z: 56,  len: 18, w: 3.6, rot: -0.34 },
  { x: 328, z: 58,  len: 16, w: 3.6, rot: -0.10 }
];
const HARBOUR_DECK_Y = 2.60;  // Cobblestone market quay plaza (highest tier)
const LH_APRON_Y = 2.54;      // Circular lighthouse harbour-wall walkway (slightly proud of northHook)
const HARBOUR_WALL_Y = 2.52;  // Side breakwater arms & outer hooks (slightly lower than cobbled street to stop flashing)
const HARBOUR_JETTY_Y = 2.44; // Central timber jetty & finger jetties (slightly lower than harbour walls to stop flashing)

// Flat walkable height for all 5 arched wooden bridges + stepped E-shaped East Harbour
export function getBridgeDeckY(x, z) {
  let deckY = -Infinity;

  // Arched river bridges
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    const dx = x - b.x, dz = z - b.z;
    const c = Math.cos(b.rotY), s = Math.sin(b.rotY);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) <= b.length * 0.52 && Math.abs(lz) <= b.width * 0.54) {
      const t = Math.min(1, Math.abs(lx) / (b.length * 0.5));
      deckY = Math.max(deckY, b.baseY + (1 - t * t) * 1.1);
    }
  }

  // Solid cobblestone quay plaza aprons (north & south halves, x = 258..280.4)
  if (x >= 257.8 && x <= 280.6) {
    if (z >= -45.5 && z <= 7.4) deckY = Math.max(deckY, HARBOUR_DECK_Y);
    if (z >= 16.6 && z <= 69.5) deckY = Math.max(deckY, HARBOUR_DECK_Y);
  }

  // Central walkable timber jetty (anchored inland at x=258, stepped slightly below quay/walls)
  if (x >= 257.8 && x <= 358.4 && Math.abs(z - 12) <= 4.35) {
    deckY = Math.max(deckY, HARBOUR_JETTY_Y);
  }

  // North & south stone breakwater arms + outer hooks (stepped slightly below cobbled quay)
  if (x >= 273.6 && x <= 370.8 && Math.abs(z + 44) <= 4.1) deckY = Math.max(deckY, HARBOUR_WALL_Y);
  if (x >= 273.6 && x <= 370.8 && Math.abs(z - 68) <= 4.1) deckY = Math.max(deckY, HARBOUR_WALL_Y);
  if (x >= 363.2 && x <= 371.8 && z >= -45.5 && z <= -16.6) deckY = Math.max(deckY, HARBOUR_WALL_Y);
  if (x >= 363.2 && x <= 371.8 && z >= 40.6 && z <= 69.5) deckY = Math.max(deckY, HARBOUR_WALL_Y);

  // Circular lighthouse harbour-wall walkway
  const lhApronY = getLighthouseApronY(x, z);
  if (lhApronY > -100) deckY = Math.max(deckY, lhApronY);

  // Angled timber finger jetties (stepped slightly below harbour walls)
  for (let i = 0; i < HARBOUR_FINGERS.length; i++) {
    const f = HARBOUR_FINGERS[i];
    const dx = x - f.x, dz = z - f.z;
    const c = Math.cos(f.rot), s = Math.sin(f.rot);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) <= f.w * 0.55 && Math.abs(lz) <= f.len * 0.53) {
      deckY = Math.max(deckY, HARBOUR_JETTY_Y);
    }
  }

  return deckY;
}

export function isInRiver(x, z) {
  if (getBridgeDeckY(x, z) > -100) return false;
  const rInfo = sampleRiver(x, z);
  return rInfo.dist < rInfo.width * 0.92;
}

// =========================================================================
// HEIGHTFIELD: DRY HUB, WIDE FLAT HOUSE PADS, RAISED RIVERBANKS, VOLCANO & SNOW
// =========================================================================
export function getCountrysideHeight(x, z) {
  const dist = Math.hypot(x, z);
  const spawnFlatten = THREE.MathUtils.smoothstep(dist, 26, 52);

  const h1 = Math.sin(x * 0.015) * Math.cos(z * 0.013) * 6.0;
  const h2 = Math.sin(x * 0.035 + 1.3) * Math.sin(z * 0.031 + 0.7) * 2.6;
  const h3 = Math.cos((x + z) * 0.07) * 0.9;

  let h = CLIFF_HEIGHT_BASE + (h1 + h2 + h3) * spawnFlatten;

  // Steep-sided Volcano cone (> 45° near top)
  const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (vDist < VOLCANO.radius) {
    const u = 1 - THREE.MathUtils.clamp((vDist - VOLCANO.craterR) / (VOLCANO.radius - VOLCANO.craterR), 0, 1);
    const steepProfile = Math.pow(u, 1.55);
    const ridgeNoise = Math.sin(Math.atan2(z - VOLCANO.z, x - VOLCANO.x) * 7) * 2.4 * steepProfile;
    h += steepProfile * VOLCANO.height + ridgeNoise;
    if (vDist < VOLCANO.craterR) {
      const ct = 1 - THREE.MathUtils.smoothstep(vDist, 0, VOLCANO.craterR);
      h -= 22.0 * ct;
    }
  }

  // Southern Hemisphere Snowy Mountain Range
  for (let i = 0; i < SNOW_PEAKS.length; i++) {
    const pk = SNOW_PEAKS[i];
    const pd = Math.hypot(x - pk.x, z - pk.z);
    if (pd < pk.r) {
      const pt = 1 - pd / pk.r;
      h += Math.pow(pt, 1.45) * pk.h;
    }
  }

  // Elevated lake basin (surfaceY = 9.2m, lower than hero cottage at 14.0m)
  const ld = Math.hypot(x - CENTRAL_LAKE.x, z - CENTRAL_LAKE.z);
  if (ld < CENTRAL_LAKE.r * 1.35) {
    const rimT = 1 - THREE.MathUtils.smoothstep(ld, CENTRAL_LAKE.r * 0.82, CENTRAL_LAKE.r * 1.35);
    h = THREE.MathUtils.lerp(h, CENTRAL_LAKE.surfaceY + 1.4, rimT * 0.85);
    if (ld < CENTRAL_LAKE.r * 0.98) {
      const bedT = 1 - THREE.MathUtils.smoothstep(ld, 0, CENTRAL_LAKE.r * 0.98);
      h = THREE.MathUtils.lerp(h, CENTRAL_LAKE.surfaceY - 3.6, bedT * 0.96);
    }
  }

  // Gentle slope down toward the East Harbour shoreline + LARGER deep carved E-harbour basin
  if (x > 215 && Math.abs(z - 12) < 118) {
    const ht = THREE.MathUtils.smoothstep(x, 215, 276);
    h = THREE.MathUtils.lerp(h, 2.5, ht * 0.82);
  }
  const harbDx = x - 332;
  const harbDz = z - 12;
  const harbDist = Math.hypot(harbDx * 0.88, harbDz * 0.92);
  if (harbDist < 62 && x > 278) {
    const hbT = 1 - THREE.MathUtils.smoothstep(harbDist, 38, 62);
    h = Math.min(h, THREE.MathUtils.lerp(h, SEA_LEVEL - 3.2, hbT));
  }

  // Wide flat ground pads around ALL 26 houses (ample flat yard space around each house!)
  for (let i = 0; i < HOUSES.length; i++) {
    const hs = HOUSES[i];
    const hd = Math.hypot(x - hs.x, z - hs.z);
    const flatR = Math.max(hs.w, hs.d) * 1.2 + 8.5;
    const blendR = flatR + 11.0;
    if (hd < blendR) {
      const pt = 1 - THREE.MathUtils.smoothstep(hd, flatR, blendR);
      h = THREE.MathUtils.lerp(h, hs.padY, pt);
    }
  }

  // Riverbeds carved strictly BELOW water all the way from INSIDE the lake to the ocean (zero gaps!)
  const rInfo = sampleRiver(x, z);
  const chanHalf = rInfo.width * 0.68;
  const bankOuter = rInfo.width * 2.55;
  if (rInfo.dist < bankOuter && vDist > VOLCANO.craterR * 1.4) {
    if (rInfo.dist < chanHalf * 1.35) {
      // Strictly clamp bed below water surface so neither lake rim nor hills can ever poke across rivers
      const ct = 1 - THREE.MathUtils.smoothstep(rInfo.dist, chanHalf * 0.65, chanHalf * 1.35);
      const targetBed = THREE.MathUtils.lerp(h, rInfo.waterY - 2.35, Math.max(ct, rInfo.dist < chanHalf ? 0.99 : 0));
      h = Math.min(h, targetBed);
    } else if (ld > CENTRAL_LAKE.r * 0.92 && harbDist > 42) {
      // Ensure BOTH banks are strictly higher than the river water level (outside lake & harbour openings)
      const bt = 1 - THREE.MathUtils.smoothstep(rInfo.dist, chanHalf * 1.35, bankOuter);
      const minBankY = rInfo.waterY + 1.15;
      if (h < minBankY) {
        h = THREE.MathUtils.lerp(h, minBankY, bt * 0.95);
      }
    }
  }

  // Smoothly ramp the ground at both ends of all 4 bridges so paths meet decks flush (< 45° slope)
  if (rInfo.dist > rInfo.width * 0.68) {
    for (let i = 0; i < BRIDGES.length; i++) {
      const b = BRIDGES[i];
      const halfSpan = b.length * 0.48;
      const ex = Math.cos(b.rotY) * halfSpan;
      const ez = -Math.sin(b.rotY) * halfSpan;
      for (const sgn of [-1, 1]) {
        const dEnd = Math.hypot(x - (b.x + ex * sgn), z - (b.z + ez * sgn));
        if (dEnd < 16.0) {
          const rt = 1 - THREE.MathUtils.smoothstep(dEnd, 3.0, 16.0);
          h = THREE.MathUtils.lerp(h, b.baseY - 0.05, rt * 0.94);
        }
      }
    }
  }

  // Keep terrain strictly below every bridge deck so green bank mounds never poke through planks
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    const dx = x - b.x, dz = z - b.z;
    const c = Math.cos(b.rotY), s = Math.sin(b.rotY);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) <= b.length * 0.50 && Math.abs(lz) <= b.width * 0.65) {
      h = Math.min(h, b.baseY - 0.85);
    }
  }

  return h;
}

export function getTerrainHeight(x, z) {
  const dist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);
  const cliffR = getIslandRadius(theta);
  const steep = isSteepCliffSector(theta);
  const innerDrop = steep ? cliffR - 3 : cliffR - 16;
  const beachFootR = cliffR + 6;
  const waterEdgeR = cliffR + 28;
  const inlandH = getCountrysideHeight(x, z);

  let h;
  if (dist <= innerDrop) {
    h = inlandH;
  } else if (dist < beachFootR) {
    const t = THREE.MathUtils.smoothstep(dist, innerDrop, beachFootR);
    const cliffNoise = Math.sin(theta * 36) * 0.55 + Math.cos(dist * 0.9) * 0.35;
    h = THREE.MathUtils.lerp(inlandH, 2.0, t) + cliffNoise * (1 - Math.abs(t * 2 - 1));
  } else if (dist < waterEdgeR) {
    const t = THREE.MathUtils.smoothstep(dist, beachFootR, waterEdgeR);
    h = THREE.MathUtils.lerp(2.0, SEA_LEVEL - 0.2, t);
  } else {
    const t = THREE.MathUtils.clamp((dist - waterEdgeR) / 28, 0, 1);
    h = THREE.MathUtils.lerp(SEA_LEVEL - 0.2, -6.5, t);
  }

  // Carve a real flaring SW estuary straight through the beach/coastline so the river meets the ocean openly
  if (x < -170 && z > 85) {
    const est = samplePolyline(x, z, RIVERS[1].points.slice(7));
    const mouthT = THREE.MathUtils.smoothstep(dist, 225, 345);
    const halfW = THREE.MathUtils.lerp(9.5, 28.0, mouthT);
    const outerW = halfW + 18.0;
    if (est.dist < outerW) {
      const ct = 1 - THREE.MathUtils.smoothstep(est.dist, halfW * 0.35, outerW);
      const targetY = est.dist < halfW ? SEA_LEVEL - 1.6 : SEA_LEVEL + 0.6;
      if (h > targetY) {
        h = THREE.MathUtils.lerp(h, targetY, ct * 0.96);
      }
    }
  }

  // Carve an open channel straight through the beach/coastline strictly INSIDE the E-shaped East Harbour walls
  if (x > 278.5 && z > -44 && z < 68) {
    const channelHalfZ = THREE.MathUtils.lerp(50, 40, THREE.MathUtils.smoothstep(x, 345, 420));
    const dz = Math.abs(z - 12);
    if (dz < channelHalfZ + 4) {
      const sideT = 1 - THREE.MathUtils.smoothstep(dz, channelHalfZ - 4, channelHalfZ + 4);
      const eastT = THREE.MathUtils.smoothstep(x, 278.5, 287.0);
      const targetY = SEA_LEVEL - 3.6;
      if (h > targetY) {
        h = THREE.MathUtils.lerp(h, targetY, sideT * eastT);
      }
    }
  }

  // Meet the solid cobblestone quay plaza (x = 258..280, top y = HARBOUR_DECK_Y) cleanly with zero flashing/gaps:
  // - Grass blends smoothly to HARBOUR_DECK_Y - 0.04 on the land side (x = 240..259.5)
  // - Terrain drops strictly BELOW the stone quay surface inside x = 260..279.5 so triangles can never z-fight!
  if (x > 240 && x <= 280.0 && z > -56 && z < 80) {
    const riverGap = Math.abs(z - 12);
    if (riverGap > 5.8) {
      const gapFade = THREE.MathUtils.smoothstep(riverGap, 5.8, 10.5);
      const endFade = Math.min(
        THREE.MathUtils.smoothstep(z, -56, -45),
        1 - THREE.MathUtils.smoothstep(z, 69, 80)
      );
      if (x <= 259.5) {
        const landX = THREE.MathUtils.smoothstep(x, 240, 258.5);
        h = THREE.MathUtils.lerp(h, HARBOUR_DECK_Y - 0.04, landX * gapFade * endFade);
      } else {
        const sinkT = THREE.MathUtils.smoothstep(x, 259.5, 263.5);
        const tuckedY = HARBOUR_DECK_Y - 1.1; // Safely below stone quay top to kill all z-fighting
        if (h > tuckedY) {
          h = THREE.MathUtils.lerp(h, tuckedY, sinkT * gapFade * endFade);
        }
      }
    }
  }

  // Outer flank grass fills so the shoreline meets the outside of both north & south breakwater arms levelly (no ditch)
  if (x >= 266 && x <= 372) {
    const flankX = Math.min(
      THREE.MathUtils.smoothstep(x, 266, 276),
      1 - THREE.MathUtils.smoothstep(x, 362, 372)
    );
    if (z >= 71.0 && z <= 90.0) {
      const flankZ = 1 - THREE.MathUtils.smoothstep(z, 71.5, 90.0);
      h = THREE.MathUtils.lerp(h, HARBOUR_DECK_Y - 0.05, flankX * flankZ);
    } else if (z <= -47.0 && z >= -66.0) {
      const flankZ = 1 - THREE.MathUtils.smoothstep(-z, 47.5, 66.0);
      h = THREE.MathUtils.lerp(h, HARBOUR_DECK_Y - 0.05, flankX * flankZ);
    }
  }

  return h;
}

// =========================================================================
// ISLAND TERRAIN MESH (With Painted Dirt Paths, Snow, Volcano & Beaches)
// =========================================================================
function createGrassTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas'); colorCanvas.width = size; colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');
  const bumpCanvas = document.createElement('canvas'); bumpCanvas.width = size; bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');
  cCtx.fillStyle = '#e5eae0'; cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878'; bCtx.fillRect(0, 0, size, size);
  let s = 918273;
  const texRand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 400; i++) {
    const x = texRand() * size, y = texRand() * size, rad = 8 + texRand() * 26;
    const shade = Math.floor(205 + texRand() * 42), bShade = Math.floor(100 + texRand() * 55);
    cCtx.fillStyle = `rgba(${shade - 6}, ${shade}, ${shade - 10}, 0.14)`;
    cCtx.beginPath(); cCtx.arc(x, y, rad, 0, Math.PI * 2); cCtx.fill();
    bCtx.fillStyle = `rgba(${bShade}, ${bShade}, ${bShade}, 0.18)`;
    bCtx.beginPath(); bCtx.arc(x, y, rad, 0, Math.PI * 2); bCtx.fill();
  }
  for (let i = 0; i < 3000; i++) {
    const x = texRand() * size, y = texRand() * size, len = 4 + texRand() * 10, ang = (texRand() - 0.5) * 0.7;
    const bright = texRand() > 0.45;
    const cVal = bright ? Math.floor(232 + texRand() * 23) : Math.floor(172 + texRand() * 34);
    const bVal = bright ? Math.floor(165 + texRand() * 75) : Math.floor(55 + texRand() * 45);
    cCtx.strokeStyle = `rgba(${cVal - 5}, ${cVal}, ${cVal - 10}, 0.42)`; cCtx.lineWidth = 1.2;
    cCtx.beginPath(); cCtx.moveTo(x, y); cCtx.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len); cCtx.stroke();
    bCtx.strokeStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.5)`; bCtx.lineWidth = 1.2;
    bCtx.beginPath(); bCtx.moveTo(x, y); bCtx.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len); bCtx.stroke();
  }
  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping; bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.anisotropy = 4;
  return { map, bumpMap };
}

function buildIslandTerrain() {
  const radialSegs = 196, angularSegs = 224, maxMeshR = WORLD_RADIUS + 26;
  const positions = [], colors = [], uvs = [], indices = [];

  const cLowGrass = new THREE.Color(0x3a8436), cMidGrass = new THREE.Color(0x4f9f41), cHighGrass = new THREE.Color(0x78b854);
  const cCliffTop = new THREE.Color(0x7c7465), cCliffRock = new THREE.Color(0x524c44);
  const cSand = new THREE.Color(0xe6cf9a), cWetSand = new THREE.Color(0xc2a972), cSeabed = new THREE.Color(0x2a4552);
  const cVolcanoBasalt = new THREE.Color(0x383432), cVolcanoAsh = new THREE.Color(0x5c534c), cVolcanoCrater = new THREE.Color(0x7a2e1d);
  const cSnow = new THREE.Color(0xf1f5f9), cIce = new THREE.Color(0xcbe0f5), cPath = new THREE.Color(0xc8ab72);

  positions.push(0, getTerrainHeight(0, 0), 0);
  colors.push(cMidGrass.r, cMidGrass.g, cMidGrass.b);
  uvs.push(0, 0);

  for (let r = 1; r <= radialSegs; r++) {
    const radius = (r / radialSegs) * maxMeshR;
    for (let a = 0; a < angularSegs; a++) {
      const theta = (a / angularSegs) * Math.PI * 2;
      const x = Math.cos(theta) * radius, z = Math.sin(theta) * radius;
      const y = getTerrainHeight(x, z);
      positions.push(x, y, z); uvs.push(x * 0.16, z * 0.16);

      const cliffR = getIslandRadius(theta), beachFootR = cliffR + 6, waterEdgeR = cliffR + 28;
      const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
      const col = new THREE.Color();

      if (radius > waterEdgeR + 4) col.copy(cSeabed);
      else if (radius >= beachFootR - 1) {
        col.copy(cSand).lerp(cWetSand, THREE.MathUtils.clamp((radius - beachFootR) / (waterEdgeR - beachFootR), 0, 1));
      } else if (radius > cliffR - 10) {
        col.copy(cCliffRock).lerp(cCliffTop, THREE.MathUtils.clamp((y - 2.0) / 14, 0, 1));
      } else if (vDist < VOLCANO.radius * 0.90 && y > 22) {
        col.copy(cVolcanoAsh).lerp(cVolcanoBasalt, THREE.MathUtils.clamp((y - 22) / 50, 0, 1));
        if (vDist < VOLCANO.craterR * 1.15) {
          col.lerp(cVolcanoCrater, (1 - THREE.MathUtils.smoothstep(vDist, 0, VOLCANO.craterR * 1.15)) * 0.75);
        }
      } else if (z > 135 && y > 18) {
        const st = THREE.MathUtils.clamp((y - 18) / 14, 0, 1);
        col.copy(cMidGrass).lerp(cIce, st * 0.65).lerp(cSnow, st);
      } else if (y < 2.2) {
        if (y < SEA_LEVEL - 0.5) col.copy(cSeabed);
        else col.copy(cSand).lerp(cWetSand, THREE.MathUtils.clamp((2.2 - y) / 2.7, 0, 1));
      } else {
        const t = THREE.MathUtils.clamp((y - 6) / 20, 0, 1);
        col.copy(cLowGrass).lerp(cMidGrass, THREE.MathUtils.clamp(t * 1.4, 0, 1));
        if (t > 0.55) col.lerp(cHighGrass, (t - 0.55) * 1.6);
        if (z > 155) col.lerp(cSnow, THREE.MathUtils.clamp((z - 155) / 65, 0, 0.78));
      }

      // Blend dirt paths cleanly across terrain
      const pInfo = getPathDistance(x, z);
      if (pInfo.dist < pInfo.width && radius < cliffR - 6) {
        const pt = 1 - THREE.MathUtils.smoothstep(pInfo.dist, pInfo.width * 0.35, pInfo.width);
        col.lerp(cPath, pt * 0.85);
      }

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let a = 0; a < angularSegs; a++) indices.push(0, 1 + ((a + 1) % angularSegs), 1 + a);
  for (let r = 1; r < radialSegs; r++) {
    const ringStart = 1 + (r - 1) * angularSegs, nextRingStart = 1 + r * angularSegs;
    for (let a = 0; a < angularSegs; a++) {
      const nextA = (a + 1) % angularSegs;
      const v00 = ringStart + a, v01 = ringStart + nextA, v10 = nextRingStart + a, v11 = nextRingStart + nextA;
      indices.push(v00, v01, v11, v00, v11, v10);
    }
  }

  const terrainGeo = new THREE.BufferGeometry();
  terrainGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  terrainGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  terrainGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  terrainGeo.setIndex(indices);
  terrainGeo.computeVertexNormals();

  const { map: grassTex, bumpMap: grassBumpTex } = createGrassTextures();
  scene.add(new THREE.Mesh(terrainGeo, new THREE.MeshStandardMaterial({
    vertexColors: true, map: grassTex, bumpMap: grassBumpTex, bumpScale: 0.24, roughness: 0.94, metalness: 0.02
  })));
}

// =========================================================================
// ELEVATED LAKE, ANIMATED FLOWING RIVERS & WATERFALLS (NO BREAKS!)
// =========================================================================
function createFlowingWaterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1888b2';
  ctx.fillRect(0, 0, 128, 256);
  // Subtle white/cyan current streaks moving downward along +V
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 256;
    const h = 24 + Math.random() * 52;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, 'rgba(210, 245, 255, 0)');
    g.addColorStop(0.5, 'rgba(210, 245, 255, 0.58)');
    g.addColorStop(1, 'rgba(210, 245, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 3 + Math.random() * 4, h);
    if (y + h > 256) ctx.fillRect(x, y - 256, 3 + Math.random() * 4, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const riverFlowTex = createFlowingWaterTexture();
const freshWaterMat = new THREE.MeshStandardMaterial({
  color: 0x1a94be, roughness: 0.14, metalness: 0.25,
  side: THREE.DoubleSide, transparent: true, opacity: 0.88
});
const riverFlowMat = new THREE.MeshStandardMaterial({
  map: riverFlowTex, color: 0xbdeeff, roughness: 0.12, metalness: 0.18,
  side: THREE.DoubleSide, transparent: true, opacity: 0.90
});

const wfSystems = [];

function buildFreshwaterAndWaterfalls() {
  // Elevated lake disc at (68, -88), surfaceY = 9.2m
  const lakeGeo = new THREE.CircleGeometry(CENTRAL_LAKE.r * 1.02, 44);
  lakeGeo.rotateX(-Math.PI / 2);
  const lakeMesh = new THREE.Mesh(lakeGeo, freshWaterMat);
  lakeMesh.position.set(CENTRAL_LAKE.x, CENTRAL_LAKE.surfaceY, CENTRAL_LAKE.z);
  scene.add(lakeMesh);

  // Flowing river ribbons with continuous V-coordinates from lake -> ocean
  for (let r = 0; r < RIVERS.length; r++) {
    const rv = RIVERS[r];
    const pts = rv.points;
    const positions = [], uvs = [], indices = [];
    const segsPerSpan = 8;
    let vCount = 0;
    let distAccum = 0;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const segLen = Math.hypot(dx, dz) || 1;
      for (let s = 0; s < segsPerSpan; s++) {
        const t = s / segsPerSpan;
        const cx = THREE.MathUtils.lerp(a.x, b.x, t);
        const cz = THREE.MathUtils.lerp(a.z, b.z, t);
        const cy = THREE.MathUtils.lerp(a.y, b.y, t);
        // Flare the SW river mouth wider into an estuary where it joins the ocean
        const estFlare = (rv.name === 'west_waterfall_river' && i >= 7)
          ? THREE.MathUtils.lerp(1.0, 2.0, THREE.MathUtils.clamp(((i - 7) + t) / (pts.length - 8), 0, 1))
          : 1.0;
        const px = -dz / segLen * (rv.width * 0.92 * estFlare);
        const pz = dx / segLen * (rv.width * 0.92 * estFlare);
        const vCoord = (distAccum + segLen * t) * 0.045;
        positions.push(cx - px, cy, cz - pz, cx + px, cy, cz + pz);
        uvs.push(0, vCoord, 1, vCoord);
        if (vCount >= 2) {
          indices.push(vCount - 2, vCount - 1, vCount + 1, vCount - 2, vCount + 1, vCount);
        }
        vCount += 2;
      }
      distAccum += segLen;
    }
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const ldx = last.x - prev.x, ldz = last.z - prev.z, llen = Math.hypot(ldx, ldz) || 1;
    const lpx = -ldz / llen * (rv.width * 0.92), lpz = ldx / llen * (rv.width * 0.92);
    positions.push(last.x - lpx, last.y, last.z - lpz, last.x + lpx, last.y, last.z + lpz);
    uvs.push(0, distAccum * 0.045, 1, distAccum * 0.045);
    indices.push(vCount - 2, vCount - 1, vCount + 1, vCount - 2, vCount + 1, vCount);

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, riverFlowMat));
  }

  // Animated waterfall sprays for both drops
  const wfMat = new THREE.PointsMaterial({ color: 0xe6f9ff, size: 1.45, transparent: true, opacity: 0.85, depthWrite: false });
  for (let w = 0; w < WATERFALLS.length; w++) {
    const wf = WATERFALLS[w];
    const count = 65;
    const wfPos = new Float32Array(count * 3);
    const data = [];
    for (let i = 0; i < count; i++) {
      const life = Math.random();
      const spread = (Math.random() - 0.5) * wf.width * 0.85;
      data.push({ life, speed: 0.75 + Math.random() * 0.55, spread });
      wfPos[i * 3] = wf.x + spread * 0.4;
      wfPos[i * 3 + 1] = THREE.MathUtils.lerp(wf.topY, wf.bottomY, life);
      wfPos[i * 3 + 2] = wf.z + spread * 0.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(wfPos, 3));
    scene.add(new THREE.Points(g, wfMat));
    wfSystems.push({ wf, geo: g, data, count });
  }
}

// =========================================================================
// WOODEN BRIDGES, EAST HARBOUR QUAY, PIERS & BOBBING BOATS
// =========================================================================
const bobbingBoats = [];

function buildBridgesAndHarbour() {
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x7c5333, roughness: 0.90 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x4b311d, roughness: 0.92 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6b6f75, roughness: 0.95 });

  // 4 arched wooden river bridges
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    const g = new THREE.Group();
    g.position.set(b.x, b.baseY, b.z);
    g.rotation.y = b.rotY;
    const planks = 16, plankLen = b.length / planks;
    for (let p = 0; p < planks; p++) {
      const lx = -b.length * 0.5 + (p + 0.5) * plankLen;
      const t = Math.abs(lx) / (b.length * 0.5);
      const arch = (1 - t * t) * 1.1;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(plankLen * 0.92, 0.24, b.width), deckMat);
      plank.position.set(lx, arch - 0.12, 0);
      g.add(plank);
    }
    for (const side of [-1, 1]) {
      const pz = side * (b.width * 0.5 - 0.18);
      for (let p = 0; p < 5; p++) {
        const lx = -b.length * 0.45 + (p / 4) * (b.length * 0.90);
        const arch = (1 - Math.pow(Math.abs(lx) / (b.length * 0.5), 2)) * 1.1;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.3, 0.24), postMat);
        post.position.set(lx, arch + 0.48, pz); g.add(post);
      }
      for (let p = 0; p < 4; p++) {
        const x0 = -b.length * 0.45 + (p / 4) * (b.length * 0.90);
        const x1 = -b.length * 0.45 + ((p + 1) / 4) * (b.length * 0.90);
        const y0 = (1 - Math.pow(Math.abs(x0) / (b.length * 0.5), 2)) * 1.1 + 1.02;
        const y1 = (1 - Math.pow(Math.abs(x1) / (b.length * 0.5), 2)) * 1.1 + 1.02;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(x1 - x0, y1 - y0), 0.14, 0.16), deckMat);
        rail.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, pz);
        rail.rotation.z = Math.atan2(y1 - y0, x1 - x0);
        g.add(rail);
      }
    }
    scene.add(g);
  }

  // Low-poly medieval East Harbour (all walls, cobblestone quay plaza, breakwaters & jetties DEAD-LEVEL at HARBOUR_DECK_Y = 2.60)
  function createCobbleTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8b8a84'; ctx.fillRect(0, 0, 256, 256);
    const cols = ['#a8a59c', '#98968f', '#b2afa5', '#8f8e88', '#a09c92'];
    let cs = 12345;
    const cr = () => { cs = (cs * 1664525 + 1013904223) >>> 0; return cs / 4294967296; };
    for (let row = 0; row < 12; row++) {
      const y = row * 22;
      const off = (row % 2) * 14;
      for (let col = -1; col < 10; col++) {
        ctx.fillStyle = cols[Math.floor(cr() * cols.length)];
        ctx.fillRect(col * 30 + off + 2, y + 2, 26, 18);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 6); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function createPlankTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6a472a'; ctx.fillRect(0, 0, 256, 256);
    const cols = ['#9c6e44', '#8f6239', '#a6764b', '#875b34'];
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(0, i * 32 + 2, 256, 28);
      ctx.fillStyle = 'rgba(40, 24, 12, 0.25)';
      ctx.fillRect(0, i * 32, 256, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 1); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const cobbleTex = createCobbleTexture();
  const plankTex = createPlankTexture();
  const quayDeckMat = new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.92 });
  const timberDeckMat = new THREE.MeshStandardMaterial({ map: plankTex, roughness: 0.88 });
  const quayWallMat = new THREE.MeshStandardMaterial({ color: 0x7c7d7a, roughness: 0.94, flatShading: true });
  const quayCapMat = new THREE.MeshStandardMaterial({ color: 0xa6a39a, roughness: 0.88, flatShading: true });
  const harbourLanternMat = new THREE.MeshBasicMaterial({ color: 0xffe29a });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6ded0, roughness: 0.90, flatShading: true });
  const trimRedMat = new THREE.MeshStandardMaterial({ color: 0xa83e32, roughness: 0.82, flatShading: true });
  const slateCapMat = new THREE.MeshStandardMaterial({ color: 0x434850, roughness: 0.85, flatShading: true });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.5, metalness: 0.6 });
  const crateMat = new THREE.MeshStandardMaterial({ color: 0xa47444, roughness: 0.88, flatShading: true });
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x6f4827, roughness: 0.90, flatShading: true });

  const Y_TOP = HARBOUR_DECK_Y;
  const WALL_TOP = HARBOUR_WALL_Y;
  const JETTY_TOP = HARBOUR_JETTY_Y;
  const WALL_H = 5.96; // Extends from y = -3.60 up to Y_TOP - 0.24 (strictly below top cap slabs to kill ALL z-fighting!)
  const WALL_MID_Y = (Y_TOP - 0.24) - WALL_H * 0.5;
  const SIDE_WALL_H = (WALL_TOP - 0.24) - (-3.60);
  const SIDE_WALL_MID_Y = (WALL_TOP - 0.24) - SIDE_WALL_H * 0.5;

  // Solid cobblestone quay plaza aprons (north & south halves, x = 258..280, top EXACTLY y = 2.60)
  // Support block ends 0.24m below top slab so zero co-planar faces can flash/z-fight
  for (const [cz, len] of [[-19, 52], [43, 52]]) {
    const quayBlock = new THREE.Mesh(new THREE.BoxGeometry(22.0, WALL_H, len), quayWallMat);
    quayBlock.position.set(269.0, WALL_MID_Y, cz);
    scene.add(quayBlock);
    const quaySurface = new THREE.Mesh(new THREE.BoxGeometry(22.0, 0.24, len), quayDeckMat);
    quaySurface.position.set(269.0, Y_TOP - 0.12, cz);
    scene.add(quaySurface);
    // Raised bevel coping strip right along the water-facing edge (+0.08m lip, zero co-planar z-fighting)
    const coping = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.32, len + 0.4), quayCapMat);
    coping.position.set(279.6, Y_TOP - 0.08, cz);
    scene.add(coping);
  }

  // North stone breakwater arm (top y = HARBOUR_WALL_Y, slightly lower than cobbled quay to stop flashing) + hook south
  const northArm = new THREE.Mesh(new THREE.BoxGeometry(96, SIDE_WALL_H, 7.6), quayWallMat);
  northArm.position.set(322, SIDE_WALL_MID_Y, -44);
  scene.add(northArm);
  const northArmTop = new THREE.Mesh(new THREE.BoxGeometry(96.4, 0.24, 8.2), quayCapMat);
  northArmTop.position.set(322, WALL_TOP - 0.12, -44);
  scene.add(northArmTop);
  const northHook = new THREE.Mesh(new THREE.BoxGeometry(7.8, SIDE_WALL_H, 28), quayWallMat);
  northHook.position.set(367.5, SIDE_WALL_MID_Y, -31);
  scene.add(northHook);
  const northHookTop = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.24, 28.4), quayCapMat);
  northHookTop.position.set(367.5, WALL_TOP - 0.12, -31);
  scene.add(northHookTop);

  // South stone breakwater arm (top y = HARBOUR_WALL_Y, slightly lower than cobbled quay to stop flashing) + hook north
  const southArm = new THREE.Mesh(new THREE.BoxGeometry(96, SIDE_WALL_H, 7.6), quayWallMat);
  southArm.position.set(322, SIDE_WALL_MID_Y, 68);
  scene.add(southArm);
  const southArmTop = new THREE.Mesh(new THREE.BoxGeometry(96.4, 0.24, 8.2), quayCapMat);
  southArmTop.position.set(322, WALL_TOP - 0.12, 68);
  scene.add(southArmTop);
  const southHook = new THREE.Mesh(new THREE.BoxGeometry(7.8, SIDE_WALL_H, 28), quayWallMat);
  southHook.position.set(367.5, SIDE_WALL_MID_Y, 55);
  scene.add(southHook);
  const southHookTop = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.24, 28.4), quayCapMat);
  southHookTop.position.set(367.5, WALL_TOP - 0.12, 55);
  scene.add(southHookTop);

  // Triple-size walkable Coastal Lighthouse with harbour-wall walkway, circular door, spiral stairs & spinning beacon
  buildLighthouse(scene, LH_APRON_Y);

  // Matching compact stone lantern beacon on the South Harbour Pierhead (367.5, 42.5)
  const sBeacon = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 1.6, 8), quayCapMat);
  sBeacon.position.set(367.5, WALL_TOP + 0.8, 42.5); scene.add(sBeacon);
  const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 3.8, 6), ironMat);
  sPole.position.set(367.5, WALL_TOP + 3.5, 42.5); scene.add(sPole);
  const sGlow = new THREE.Mesh(new THREE.SphereGeometry(0.68, 8, 8), harbourLanternMat);
  sGlow.position.set(367.5, WALL_TOP + 5.7, 42.5); scene.add(sGlow);

  // Wide central walkable timber Jetty (middle bar of the E) — stepped slightly below harbour walls (JETTY_TOP = 2.44)
  const centerPier = new THREE.Mesh(new THREE.BoxGeometry(100, 0.56, 8.2), timberDeckMat);
  centerPier.position.set(308, JETTY_TOP - 0.28, 12);
  scene.add(centerPier);
  // Support pilings extending deep into the harbour bed along both sides of the jetty
  for (let px = 278; px <= 354; px += 12) {
    for (const pz of [8.1, 15.9]) {
      const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 6.8, 8), postMat);
      pile.position.set(px, JETTY_TOP - 3.3, pz);
      scene.add(pile);
      // Rope cap collar right at deck level
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.55, 8), ironMat);
      cap.position.set(px, JETTY_TOP + 0.28, pz);
      scene.add(cap);
    }
  }

  // Angled timber finger jetties — ALL stepped slightly below harbour walls (JETTY_TOP = 2.44) with pilings
  for (let i = 0; i < HARBOUR_FINGERS.length; i++) {
    const f = HARBOUR_FINGERS[i];
    const fg = new THREE.Group();
    fg.position.set(f.x, JETTY_TOP, f.z);
    fg.rotation.y = f.rot;
    const fj = new THREE.Mesh(new THREE.BoxGeometry(f.w, 0.48, f.len), timberDeckMat);
    fj.position.y = -0.24;
    fg.add(fj);
    for (const pz of [-f.len * 0.42, 0, f.len * 0.42]) {
      for (const px of [-f.w * 0.44, f.w * 0.44]) {
        const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 6.4, 6), postMat);
        pile.position.set(px, -3.1, pz);
        fg.add(pile);
      }
    }
    scene.add(fg);
  }

  // Harbour lantern posts along the central timber jetty & cobblestone quay plaza
  const lanternCoords = [[284, 8.2], [312, 8.2], [340, 8.2], [284, 15.8], [312, 15.8], [340, 15.8], [278, -8], [278, 32], [278, -32], [278, 52]];
  for (let i = 0; i < lanternCoords.length; i++) {
    const [lx, lz] = lanternCoords[i];
    const lp = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 3.0, 6), ironMat);
    lp.position.set(lx, Y_TOP + 1.5, lz); scene.add(lp);
    const lBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.42), harbourLanternMat);
    lBox.position.set(lx, Y_TOP + 3.1, lz); scene.add(lBox);
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 4), ironMat);
    lCap.position.set(lx, Y_TOP + 3.45, lz); lCap.rotation.y = Math.PI / 4; scene.add(lCap);
  }

  // Wooden medieval jib cargo crane on the South Quay edge (275.5, 29.5)
  const crane = new THREE.Group();
  crane.position.set(275.5, Y_TOP, 29.5);
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 2.4), postMat);
  cBase.position.y = 0.3; crane.add(cBase);
  const cMast = new THREE.Mesh(new THREE.BoxGeometry(0.52, 6.2, 0.52), postMat);
  cMast.position.y = 3.4; crane.add(cMast);
  const cBoom = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.42, 0.42), deckMat);
  cBoom.position.set(2.8, 6.0, 0); cBoom.rotation.z = 0.34; crane.add(cBoom);
  const cRope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.8, 5), ironMat);
  cRope.position.set(5.6, 5.1, 0); crane.add(cRope);
  const cLoad = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), crateMat);
  cLoad.position.set(5.6, 2.5, 0); crane.add(cLoad);
  scene.add(crane);

  // Market stalls with bright striped canvas awnings along the cobblestone quay plaza
  const stallSpecs = [
    { x: 266.5, z: -23, color: 0xb93b32 },
    { x: 266.5, z: -3,  color: 0x2f855a },
    { x: 266.5, z: 32,  color: 0x2b6cb0 }
  ];
  for (let i = 0; i < stallSpecs.length; i++) {
    const st = stallSpecs[i];
    const sg = new THREE.Group();
    sg.position.set(st.x, Y_TOP, st.z);
    for (const px of [-1.4, 1.4]) {
      for (const pz of [-2.2, 2.2]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.7, 0.16), postMat);
        p.position.set(px, 1.35, pz); sg.add(p);
      }
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.95, 4.4), deckMat);
    counter.position.set(0.3, 0.475, 0); sg.add(counter);
    const awningMat = new THREE.MeshStandardMaterial({ color: st.color, roughness: 0.78, flatShading: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.78, flatShading: true });
    for (let s = 0; s < 5; s++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.92), s % 2 === 0 ? awningMat : whiteMat);
      strip.position.set(0.1, 2.78, -1.84 + s * 0.92);
      strip.rotation.z = -0.24;
      sg.add(strip);
    }
    scene.add(sg);
  }

  // Stacked wooden crates & barrels scattered along the quay plaza
  const propClusters = [[275.5, 22], [275.5, -14], [274.5, -38], [274.5, 46], [269, 4]];
  for (let i = 0; i < propClusters.length; i++) {
    const [cx, cz] = propClusters[i];
    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), crateMat);
    crate1.position.set(cx, Y_TOP + 0.55, cz); crate1.rotation.y = 0.25 * i; scene.add(crate1);
    const crate2 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), crateMat);
    crate2.position.set(cx + 0.2, Y_TOP + 1.52, cz - 0.1); crate2.rotation.y = -0.4; scene.add(crate2);
    const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 1.05, 8), barrelMat);
    b1.position.set(cx - 0.95, Y_TOP + 0.525, cz + 0.6); scene.add(b1);
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.42, 1.0, 8), barrelMat);
    b2.position.set(cx - 0.85, Y_TOP + 0.50, cz - 0.55); scene.add(b2);
  }

  // Boats moored in the sheltered E harbour bays (2 sailboats + 1 wooden rowboat + 1 twin-masted merchant ship)
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.85, flatShading: true });
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.8, side: THREE.DoubleSide });
  const redSailMat = new THREE.MeshStandardMaterial({ color: 0xb94a3e, roughness: 0.82, side: THREE.DoubleSide });
  for (const [bx, bz, rot] of [[338, -14, 0.28], [336, 38, -0.30]]) {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.6, 3.8), hullMat);
    hull.position.y = 0.4; boat.add(hull);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.22, 3.2), deckMat);
    deck.position.y = 1.25; boat.add(deck);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 9.0, 8), postMat);
    mast.position.set(0.4, 4.8, 0); boat.add(mast);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 5.6), sailMat);
    sail.position.set(0.4, 5.3, 0.2); boat.add(sail);
    boat.position.set(bx, SEA_LEVEL + 0.1, bz);
    boat.rotation.y = rot;
    scene.add(boat);
    bobbingBoats.push({ boat, phase: bx * 0.1 });
  }

  // Small wooden rowboat near the inner north finger jetties
  const rowboat = new THREE.Group();
  const rHull = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.9, 1.9), deckMat);
  rHull.position.y = 0.25; rowboat.add(rHull);
  const rSeat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 1.7), postMat);
  rSeat.position.set(0, 0.58, 0); rowboat.add(rSeat);
  rowboat.position.set(312, SEA_LEVEL + 0.08, -10);
  rowboat.rotation.y = -0.35;
  scene.add(rowboat);
  bobbingBoats.push({ boat: rowboat, phase: 2.9 });

  // Larger twin-masted harbour merchant ship with cabin, bowsprit, red-and-cream sails & masthead pennant!
  const ship = new THREE.Group();
  const sHull = new THREE.Mesh(new THREE.BoxGeometry(14.5, 2.4, 5.4), hullMat);
  sHull.position.y = 0.6; ship.add(sHull);
  const sDeck = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.25, 4.8), deckMat);
  sDeck.position.y = 1.85; ship.add(sDeck);
  const sCabin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.8, 3.8), deckMat);
  sCabin.position.set(-4.2, 2.8, 0); ship.add(sCabin);
  const bowsprit = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 5.2, 8), postMat);
  bowsprit.rotation.z = -Math.PI / 2 + 0.25;
  bowsprit.position.set(8.6, 2.1, 0); ship.add(bowsprit);
  for (const [mx, mh, smat, sw, sh] of [[-1.2, 12.2, redSailMat, 6.2, 6.4], [3.6, 10.6, sailMat, 5.2, 5.4]]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, mh, 8), postMat);
    m.position.set(mx, mh * 0.5 + 1.2, 0); ship.add(m);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), smat);
    s.position.set(mx + 0.1, mh * 0.55 + 1.8, 0.25); ship.add(s);
  }
  const pennant = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.6, 0.08), trimRedMat);
  pennant.position.set(-0.2, 13.5, 0); ship.add(pennant);
  ship.position.set(380, SEA_LEVEL + 0.12, 12);
  ship.rotation.y = 0.18;
  scene.add(ship);
  bobbingBoats.push({ boat: ship, phase: 1.7 });
}

// =========================================================================
// GRASS TUFTS
// =========================================================================
function buildGrassTufts() {
  const positions = [], colors = [];
  const cRoot = new THREE.Color(0x285e2a), cTip = new THREE.Color(0x7cc452);
  for (let b = 0; b < 5; b++) {
    const ang = (b / 5) * Math.PI * 2 + (b % 2) * 0.25;
    const ox = Math.cos(ang) * 0.09, oz = Math.sin(ang) * 0.09;
    const tx = ox + Math.cos(ang) * 0.14, tz = oz + Math.sin(ang) * 0.14;
    const h = 0.28 + (b % 3) * 0.08, w = 0.055;
    const px = -Math.sin(ang) * w, pz = Math.cos(ang) * w;
    positions.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, tx, h, tz);
    colors.push(cRoot.r, cRoot.g, cRoot.b, cRoot.r, cRoot.g, cRoot.b, cTip.r, cTip.g, cTip.b);
  }
  const tuftGeo = new THREE.BufferGeometry();
  tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  tuftGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  tuftGeo.computeVertexNormals();
  const tuftMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, side: THREE.DoubleSide });
  const TUFT_COUNT = 2800;
  const instGrass = new THREE.InstancedMesh(tuftGeo, tuftMat, TUFT_COUNT);
  instGrass.frustumCulled = false;
  const dummy = new THREE.Object3D();
  let gs = 73319;
  const gRand = () => { gs = (gs * 1664525 + 1013904223) >>> 0; return gs / 4294967296; };
  let placed = 0, guard = 0;
  while (placed < TUFT_COUNT && guard < TUFT_COUNT * 4) {
    guard++;
    const theta = gRand() * Math.PI * 2;
    const maxR = getIslandRadius(theta) - 10;
    const r = 4 + Math.sqrt(gRand()) * (maxR - 4);
    const x = Math.cos(theta) * r, z = Math.sin(theta) * r;
    if (Math.hypot(x - CENTRAL_LAKE.x, z - CENTRAL_LAKE.z) < CENTRAL_LAKE.r + 3) continue;
    if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.radius * 0.85) continue;
    if (z > 165) continue;
    if (sampleRiver(x, z).dist < sampleRiver(x, z).width * 1.15) continue;
    if (getPathDistance(x, z).dist < getPathDistance(x, z).width * 1.1) continue;
    const y = getTerrainHeight(x, z);
    if (y < 2.2 || y > 32) continue;
    dummy.position.set(x, y - 0.03, z);
    dummy.rotation.set(0, gRand() * Math.PI * 2, 0);
    dummy.scale.set(0.7 + gRand() * 0.65, 0.7 + gRand() * 0.75, 0.7 + gRand() * 0.65);
    dummy.updateMatrix();
    instGrass.setMatrixAt(placed++, dummy.matrix);
  }
  instGrass.count = placed;
  instGrass.instanceMatrix.needsUpdate = true;
  scene.add(instGrass);
}

// =========================================================================
// OCEAN WAVES & FLOWING RIVER TEXTURE SCROLL (ZERO TIDE)
// =========================================================================
const oceanGeo = new THREE.PlaneGeometry(2400, 2400, 120, 120);
oceanGeo.rotateX(-Math.PI / 2);
const oceanBasePos = Float32Array.from(oceanGeo.attributes.position.array);
const oceanMat = new THREE.MeshStandardMaterial({
  color: 0x0b3b5c, roughness: 0.14, metalness: 0.35,
  side: THREE.DoubleSide, transparent: true, opacity: 0.86
});
const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
oceanMesh.position.y = SEA_LEVEL;

export function updateOcean(timeSec, dayFactor) {
  const pos = oceanGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = oceanBasePos[i * 3], z = oceanBasePos[i * 3 + 2];
    pos.setY(i,
      Math.sin(x * 0.032 + timeSec * 1.45) * 0.55
      + Math.cos(z * 0.028 - timeSec * 1.15) * 0.42
      + Math.sin((x + z) * 0.055 + timeSec * 2.1) * 0.22
    );
  }
  pos.needsUpdate = true;
  oceanGeo.computeVertexNormals();
  oceanMat.color.setHex(0x051829).lerp(new THREE.Color(0x0f5c82), dayFactor);
  freshWaterMat.color.setHex(0x082a40).lerp(new THREE.Color(0x1b8fb8), dayFactor);
  riverFlowTex.offset.y = -timeSec * 0.38; // Scrolls streaks downhill toward the ocean!

  for (let i = 0; i < bobbingBoats.length; i++) {
    const b = bobbingBoats[i];
    b.boat.position.y = SEA_LEVEL + 0.08 + Math.sin(timeSec * 1.6 + b.phase) * 0.16;
    b.boat.rotation.z = Math.sin(timeSec * 1.2 + b.phase) * 0.04;
  }
}

// =========================================================================
// VOLCANO LAVA POOL, STREAMS, NIGHT GLOW HALO & PLUME
// =========================================================================
function createLavaTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#3b0b04'; ctx.fillRect(0, 0, 256, 256);
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0.0, '#fff2a6'); grad.addColorStop(0.38, '#ff7a14');
  grad.addColorStop(0.75, '#d12604'); grad.addColorStop(1.0, '#4a0c04');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    ctx.save(); ctx.translate(Math.random() * 256, Math.random() * 256); ctx.rotate(Math.random() * Math.PI);
    ctx.fillStyle = 'rgba(32, 8, 4, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, 0, 8 + Math.random() * 24, 5 + Math.random() * 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lavaGeo = new THREE.CircleGeometry(VOLCANO.craterR * 0.80, 32);
lavaGeo.rotateX(-Math.PI / 2);
const lavaMat = new THREE.MeshBasicMaterial({ map: createLavaTexture(), color: 0xffaa66, fog: false });
const lavaPool = new THREE.Mesh(lavaGeo, lavaMat);
lavaPool.position.set(VOLCANO.x, getTerrainHeight(VOLCANO.x, VOLCANO.z) + 2.4, VOLCANO.z);

function createGlowHaloTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0.0, 'rgba(255, 195, 95, 0.95)'); g.addColorStop(0.28, 'rgba(255, 90, 20, 0.58)');
  g.addColorStop(0.62, 'rgba(210, 38, 6, 0.22)'); g.addColorStop(1.0, 'rgba(120, 10, 0, 0.0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

const volcanoHaloMat = new THREE.SpriteMaterial({
  map: createGlowHaloTexture(), transparent: true, opacity: 0.72,
  blending: THREE.AdditiveBlending, depthWrite: false, fog: false
});
const volcanoHalo = new THREE.Sprite(volcanoHaloMat);
volcanoHalo.position.set(VOLCANO.x, lavaPool.position.y + 18.0, VOLCANO.z);
volcanoHalo.scale.set(VOLCANO.craterR * 5.2, VOLCANO.craterR * 4.2, 1);

const lavaStreamsGroup = new THREE.Group();
const lavaStreamMat = new THREE.MeshBasicMaterial({
  color: 0xff5a12, transparent: true, opacity: 0.9,
  blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
});
function buildLavaStreams() {
  const streamAngles = [0.35, 1.48, 2.65, 3.92, 5.15];
  for (let s = 0; s < streamAngles.length; s++) {
    const baseAngle = streamAngles[s], startR = VOLCANO.craterR * 0.78, endR = VOLCANO.radius * (0.62 + (s % 2) * 0.14);
    const positions = [], indices = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22, r = THREE.MathUtils.lerp(startR, endR, t);
      const a = baseAngle + Math.sin(t * 7.5 + s * 2.1) * (0.06 + t * 0.04);
      const cx = VOLCANO.x + Math.cos(a) * r, cz = VOLCANO.z + Math.sin(a) * r;
      const w = (1.6 + Math.sin(t * Math.PI) * 1.9) * (1 - t * 0.35);
      const px = -Math.sin(a) * w, pz = Math.cos(a) * w;
      positions.push(cx - px, getTerrainHeight(cx - px, cz - pz) + 0.55, cz - pz,
                     cx + px, getTerrainHeight(cx + px, cz + pz) + 0.55, cz + pz);
      if (i < 22) { const idx = i * 2; indices.push(idx, idx + 1, idx + 3, idx, idx + 3, idx + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    lavaStreamsGroup.add(new THREE.Mesh(g, lavaStreamMat));
  }
}
buildLavaStreams();

const volcanoLight = new THREE.PointLight(0xff4e08, 35.0, 260, 1.35);
volcanoLight.position.set(VOLCANO.x, lavaPool.position.y + 10.0, VOLCANO.z);

const PLUME_COUNT = 130;
const plumePositions = new Float32Array(PLUME_COUNT * 3);
const plumeData = [];
for (let i = 0; i < PLUME_COUNT; i++) {
  const ang = Math.random() * Math.PI * 2, rad = Math.random() * 9.5, life = Math.random();
  plumeData.push({ ang, rad, speed: 0.22 + Math.random() * 0.36, life });
  plumePositions[i * 3] = VOLCANO.x + Math.cos(ang) * rad;
  plumePositions[i * 3 + 1] = lavaPool.position.y + life * 72;
  plumePositions[i * 3 + 2] = VOLCANO.z + Math.sin(ang) * rad;
}
const plumeGeo = new THREE.BufferGeometry();
plumeGeo.setAttribute('position', new THREE.BufferAttribute(plumePositions, 3));
const plumeMat = new THREE.PointsMaterial({
  color: 0xff8a2b, size: 2.35, transparent: true, opacity: 0.85,
  blending: THREE.AdditiveBlending, depthWrite: false, fog: false
});
const plumePoints = new THREE.Points(plumeGeo, plumeMat);

export function updateVolcanoPlume(dt, elapsedSec, dayFactor = 1.0) {
  const nightFactor = 1 - THREE.MathUtils.clamp(dayFactor, 0, 1);
  const pulse = Math.sin(elapsedSec * 5.2) * 0.14 + Math.cos(elapsedSec * 11.7) * 0.08;
  const pos = plumeGeo.attributes.position;
  for (let i = 0; i < PLUME_COUNT; i++) {
    const p = plumeData[i];
    p.life += dt * p.speed;
    if (p.life >= 1.0) { p.life = 0; p.ang = Math.random() * Math.PI * 2; p.rad = Math.random() * 8.5; }
    const spread = p.rad + p.life * 22.0, a = p.ang + p.life * 1.55;
    pos.setXYZ(i, VOLCANO.x + Math.cos(a) * spread, lavaPool.position.y + 1.5 + p.life * 76.0, VOLCANO.z + Math.sin(a) * spread);
  }
  pos.needsUpdate = true;
  lavaPool.rotation.y += dt * 0.06;
  lavaMat.color.setHex(0xff6b22).lerp(new THREE.Color(0xffe099), nightFactor * 0.55 + Math.max(0, pulse));
  lavaStreamMat.opacity = THREE.MathUtils.lerp(0.35, 0.96, nightFactor) + pulse * 0.12;
  lavaStreamMat.color.setHex(0xd93806).lerp(new THREE.Color(0xff9b33), nightFactor * 0.72 + pulse * 0.25);
  volcanoHaloMat.opacity = THREE.MathUtils.lerp(0.18, 0.88, nightFactor) + pulse * 0.14;
  const hs = 1 + pulse * 0.18 + nightFactor * 0.25;
  volcanoHalo.scale.set(VOLCANO.craterR * 5.2 * hs, VOLCANO.craterR * 4.2 * hs, 1);
  plumeMat.opacity = THREE.MathUtils.lerp(0.55, 0.95, nightFactor);
  volcanoLight.intensity = THREE.MathUtils.lerp(14.0, 95.0, nightFactor) * (1 + pulse * 0.85);
}

// =========================================================================
// UNDERWATER LIFE & WATERFALL PARTICLE UPDATES
// =========================================================================
const fishList = [];
const BUBBLE_COUNT = 120;
const bubblePositions = new Float32Array(BUBBLE_COUNT * 3);
const bubbleData = [];
let bubbleGeo = null;

function buildUnderwaterWorld() {
  let us = 55109;
  const uRand = () => { us = (us * 1664525 + 1013904223) >>> 0; return us / 4294967296; };
  const seabedRockMat = new THREE.MeshStandardMaterial({ color: 0x3b4d59, roughness: 0.9, flatShading: true });
  const coralMats = [
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.75, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xfb923c, roughness: 0.75, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.75, flatShading: true })
  ];
  for (let i = 0; i < 90; i++) {
    const theta = uRand() * Math.PI * 2;
    const waterEdgeR = getIslandRadius(theta) + 28;
    const r = waterEdgeR + 6 + uRand() * (WORLD_RADIUS - waterEdgeR - 14);
    const x = Math.cos(theta) * r, z = Math.sin(theta) * r;
    const y = getTerrainHeight(x, z), scale = 0.55 + uRand() * 1.15, isCoral = uRand() > 0.55;
    const mesh = new THREE.Mesh(
      isCoral ? new THREE.IcosahedronGeometry(scale * 0.65, 0) : new THREE.DodecahedronGeometry(scale, 0),
      isCoral ? coralMats[Math.floor(uRand() * coralMats.length)] : seabedRockMat
    );
    mesh.position.set(x, y + scale * 0.3, z);
    mesh.rotation.set(uRand() * 0.5, uRand() * Math.PI * 2, uRand() * 0.5);
    scene.add(mesh);
  }

  const fishColors = [0x38bdf8, 0xfbbf24, 0xfb7185, 0x34d399];
  for (let i = 0; i < 30; i++) {
    let cx, cz, orbitR, depth;
    if (i < 8) {
      cx = CENTRAL_LAKE.x; cz = CENTRAL_LAKE.z;
      orbitR = 8 + uRand() * (CENTRAL_LAKE.r * 0.45);
      depth = CENTRAL_LAKE.surfaceY - (1.0 + uRand() * 1.5);
    } else {
      const theta = uRand() * Math.PI * 2;
      const r = getIslandRadius(theta) + 38 + uRand() * 45;
      cx = Math.cos(theta) * r; cz = Math.sin(theta) * r;
      orbitR = 8 + uRand() * 14;
      depth = SEA_LEVEL - (1.2 + uRand() * 2.2);
    }
    const fg = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: fishColors[i % fishColors.length], roughness: 0.45, flatShading: true });
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.52, 6), fMat); body.rotation.x = Math.PI / 2;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), fMat); tail.rotation.x = -Math.PI / 2; tail.position.z = -0.32;
    fg.add(body, tail); scene.add(fg);
    fishList.push({ mesh: fg, cx, cz, orbitR, depth, angle: uRand() * Math.PI * 2, speed: (0.35 + uRand() * 0.45) * (uRand() > 0.5 ? 1 : -1), phase: uRand() * Math.PI * 2 });
  }

  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const a = uRand() * Math.PI * 2, r = getIslandRadius(a) + 30 + uRand() * 75;
    const bx = Math.cos(a) * r, bz = Math.sin(a) * r, floorY = getTerrainHeight(bx, bz), life = uRand();
    bubbleData.push({ bx, bz, floorY, speed: 0.4 + uRand() * 0.5, life, phase: uRand() * Math.PI * 2 });
    bubblePositions[i * 3] = bx; bubblePositions[i * 3 + 1] = THREE.MathUtils.lerp(floorY, SEA_LEVEL - 0.1, life); bubblePositions[i * 3 + 2] = bz;
  }
  bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePositions, 3));
  scene.add(new THREE.Points(bubbleGeo, new THREE.PointsMaterial({ color: 0xe0f7ff, size: 0.14, transparent: true, opacity: 0.72, depthWrite: false })));
}

export function updateUnderwater(dt, elapsedSec) {
  for (let i = 0; i < fishList.length; i++) {
    const f = fishList[i]; f.angle += f.speed * dt;
    f.mesh.position.set(f.cx + Math.cos(f.angle) * f.orbitR, f.depth + Math.sin(elapsedSec * 2.0 + f.phase) * 0.28, f.cz + Math.sin(f.angle) * f.orbitR);
    f.mesh.rotation.y = -f.angle + (f.speed > 0 ? 0 : Math.PI);
  }
  if (bubbleGeo) {
    const pos = bubbleGeo.attributes.position;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const b = bubbleData[i]; b.life += dt * b.speed * 0.35; if (b.life >= 1.0) b.life = 0;
      pos.setXYZ(i, b.bx + Math.sin(elapsedSec * 2.5 + b.phase) * 0.18, THREE.MathUtils.lerp(b.floorY + 0.15, SEA_LEVEL - 0.08, b.life), b.bz + Math.cos(elapsedSec * 2.1 + b.phase) * 0.18);
    }
    pos.needsUpdate = true;
  }
  for (let s = 0; s < wfSystems.length; s++) {
    const sys = wfSystems[s], wf = sys.wf, pos = sys.geo.attributes.position;
    for (let i = 0; i < sys.count; i++) {
      const p = sys.data[i]; p.life += dt * p.speed; if (p.life >= 1.0) p.life = 0;
      const y = THREE.MathUtils.lerp(wf.topY, wf.bottomY, p.life * p.life);
      pos.setXYZ(i, wf.x + p.spread * 0.45 + wf.dx * p.life * 8.0, y, wf.z + p.spread * 0.45 + wf.dz * p.life * 8.0);
    }
    pos.needsUpdate = true;
  }
}

// =========================================================================
// 26 HOUSES, WALLED TOWN WALL, ROCKS, BUSHES & TREES
// =========================================================================
export const colliders = [];
export const oakPlacements = [];
let seed = 42197;
export function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

function buildTownAndVillages() {
  // 26 distinctive decorative walk-in houses (see houses.js) with 6-pane arched windows & animated doors
  buildDecorativeHouses(scene, HOUSES);

  // North Walled Town — dead-level buried stone perimeter wall with crenellations, watchtowers & medieval gatehouse
  const wallTopY = 20.5;
  const wallBottomY = 4.0;
  const wallH = wallTopY - wallBottomY; // 16.5m tall, buried deep so tops stay dead level across uneven terrain
  const wallMidY = (wallTopY + wallBottomY) * 0.5;

  const castleStoneMat = new THREE.MeshStandardMaterial({ color: 0x9c968b, roughness: 0.94, flatShading: true });
  const castleTrimMat = new THREE.MeshStandardMaterial({ color: 0x7e786f, roughness: 0.95, flatShading: true });
  const slateRoofMat = new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.88, flatShading: true });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2a2d32, roughness: 0.55, metalness: 0.65 });
  const woodGateMat = new THREE.MeshStandardMaterial({ color: 0x6b4426, roughness: 0.90, flatShading: true });
  const slitMat = new THREE.MeshBasicMaterial({ color: 0x1a1c20 });
  const bannerMat = new THREE.MeshStandardMaterial({ color: 0x8d8170, roughness: 0.85, side: THREE.DoubleSide });

  const segs = 28;
  const segArc = (2 * Math.PI * TOWN_WALL.r) / segs;
  const gateAngle = Math.PI / 2; // South gate at (-14, -160) where the path from the hub meets the wall

  function addCrenellations(parent, width, topY, depth, count) {
    const merlonW = Math.min(1.35, width / (count * 1.9));
    for (let m = 0; m < count; m++) {
      const t = count === 1 ? 0 : (m / (count - 1)) - 0.5;
      const mx = t * (width - merlonW * 1.15);
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(merlonW, 1.35, depth), castleStoneMat);
      merlon.position.set(mx, topY + 0.67, 0);
      parent.add(merlon);
    }
  }

  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const dGate = Math.abs(Math.atan2(Math.sin(a - gateAngle), Math.cos(a - gateAngle)));
    if (dGate < 0.21) continue; // Leave wide clear opening for the elaborate South Gatehouse

    const wx = TOWN_WALL.x + Math.cos(a) * TOWN_WALL.r;
    const wz = TOWN_WALL.z + Math.sin(a) * TOWN_WALL.r;
    const segGroup = new THREE.Group();
    segGroup.position.set(wx, 0, wz);
    segGroup.rotation.y = -a + Math.PI / 2;

    const wallW = segArc + 0.9;
    const body = new THREE.Mesh(new THREE.BoxGeometry(wallW, wallH, 2.6), castleStoneMat);
    body.position.y = wallMidY;
    segGroup.add(body);

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(wallW + 0.15, 0.55, 3.1), castleTrimMat);
    cornice.position.y = wallTopY - 0.28;
    segGroup.add(cornice);

    addCrenellations(segGroup, wallW - 0.6, wallTopY, 2.4, 4);
    scene.add(segGroup);
    colliders.push({ x: wx, z: wz, radius: 3.1, type: 'wall' });
  }

  // Helper to build a low-poly octagonal stone tower buried deep with level crenellated crown
  function buildOctagonalTower(tx, tz, radius, crownY, hasRoof, hasFlag) {
    const tg = new THREE.Group();
    tg.position.set(tx, 0, tz);

    const tH = crownY - wallBottomY;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.03, tH, 8), castleStoneMat);
    shaft.position.y = wallBottomY + tH * 0.5;
    tg.add(shaft);

    // Flared stone plinth base
    const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.08, radius * 1.24, 12.0, 8), castleTrimMat);
    base.position.y = wallBottomY + 6.0;
    tg.add(base);

    // Corbelled crown ledge + ring of merlons
    const corbel = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.18, radius * 1.04, 1.3, 8), castleTrimMat);
    corbel.position.y = crownY - 0.65;
    tg.add(corbel);

    const parapetRing = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.16, radius * 1.16, 1.2, 8), castleStoneMat);
    parapetRing.position.y = crownY + 0.6;
    tg.add(parapetRing);

    for (let m = 0; m < 8; m++) {
      const ma = (m / 8) * Math.PI * 2 + Math.PI / 8;
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.42, 1.25, 0.72), castleStoneMat);
      merlon.position.set(Math.cos(ma) * (radius * 1.02), crownY + 1.82, Math.sin(ma) * (radius * 1.02));
      merlon.rotation.y = -ma + Math.PI / 2;
      tg.add(merlon);
    }

    // Narrow dark arrow-slit windows facing outward
    for (let w = 0; w < 4; w++) {
      const wa = (w / 4) * Math.PI * 2;
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 0.2), slitMat);
      slit.position.set(Math.cos(wa) * (radius * 0.99), crownY - 3.6, Math.sin(wa) * (radius * 0.99));
      slit.rotation.y = -wa + Math.PI / 2;
      tg.add(slit);
    }

    if (hasRoof) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.02, 5.2, 8), slateRoofMat);
      roof.position.y = crownY + 3.8;
      tg.add(roof);
      if (hasFlag) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.6, 6), ironMat);
        pole.position.y = crownY + 7.9;
        tg.add(pole);
        const flag = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 0.08), bannerMat);
        flag.position.set(1.15, crownY + 9.0, 0);
        tg.add(flag);
      }
    }

    scene.add(tg);
    colliders.push({ x: tx, z: tz, radius: radius * 1.06, type: 'wall' });
  }

  // Elaborate South Gatehouse spanning the incoming path at (-14, -160)
  const gateX = TOWN_WALL.x;
  const gateZ = TOWN_WALL.z + TOWN_WALL.r;
  const gateGroup = new THREE.Group();
  gateGroup.position.set(gateX, 0, gateZ);

  // Twin octagonal flanking towers (clear central opening ~6.8m wide between tower faces)
  const towerOffX = 7.4;
  buildOctagonalTower(gateX - towerOffX, gateZ + 0.6, 4.0, 24.0, true, true);
  buildOctagonalTower(gateX + towerOffX, gateZ + 0.6, 4.0, 24.0, true, true);

  // Central stone bridge wall ABOVE the open walkable archway (clear headroom up to y=19.6)
  const archSpanW = 8.4;
  const archTopY = 19.6;
  const gateWallTopY = 22.4;
  const lintelH = gateWallTopY - archTopY + 1.0;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(archSpanW, lintelH, 4.2), castleStoneMat);
  lintel.position.set(0, archTopY + lintelH * 0.5, 0);
  gateGroup.add(lintel);

  // Level cornice & crenellations over the gatehouse center
  const gateCornice = new THREE.Mesh(new THREE.BoxGeometry(archSpanW + 0.4, 0.6, 4.8), castleTrimMat);
  gateCornice.position.set(0, gateWallTopY + 0.3, 0);
  gateGroup.add(gateCornice);
  addCrenellations(gateGroup, archSpanW - 0.4, gateWallTopY + 0.6, 4.4, 4);

  // Archway stone frame piers + curved keystone arch ring
  for (const side of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.4, archTopY - wallBottomY, 4.5), castleTrimMat);
    pier.position.set(side * 3.8, (archTopY + wallBottomY) * 0.5, 0);
    gateGroup.add(pier);
  }
  const archRingGeo = new THREE.TorusGeometry(3.2, 0.62, 6, 12, Math.PI);
  const archRing = new THREE.Mesh(archRingGeo, castleTrimMat);
  archRing.position.set(0, archTopY - 2.6, 2.0);
  gateGroup.add(archRing);
  const archRingBack = archRing.clone();
  archRingBack.position.z = -2.0;
  gateGroup.add(archRingBack);

  // Raised iron portcullis grille tucked inside the top of the archway
  const pcY = archTopY - 1.1;
  for (let b = -2; b <= 2; b++) {
    const vBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 6), ironMat);
    vBar.position.set(b * 1.1, pcY, 0.6);
    gateGroup.add(vBar);
  }
  for (let r = 0; r < 2; r++) {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 0.14), ironMat);
    hBar.position.set(0, pcY - 0.7 + r * 1.0, 0.6);
    gateGroup.add(hBar);
  }

  // Open heavy wooden gate leaves swung inward so the path stays wide open
  for (const side of [-1, 1]) {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.8, 2.6), woodGateMat);
    leaf.position.set(side * 2.95, 16.2, -1.0);
    leaf.rotation.y = side * -0.18;
    gateGroup.add(leaf);
  }

  scene.add(gateGroup);

  // Perimeter watchtowers (East, West, and taller roofed North tower)
  buildOctagonalTower(TOWN_WALL.x + TOWN_WALL.r, TOWN_WALL.z, 3.2, 22.0, false, false);
  buildOctagonalTower(TOWN_WALL.x - TOWN_WALL.r, TOWN_WALL.z, 3.2, 22.0, false, false);
  buildOctagonalTower(TOWN_WALL.x, TOWN_WALL.z - TOWN_WALL.r, 3.6, 23.5, true, true);
}

const rockMats = [
  new THREE.MeshStandardMaterial({ color: 0x6e757d, roughness: 0.92, flatShading: true }),
  new THREE.MeshStandardMaterial({ color: 0x565c63, roughness: 0.94, flatShading: true })
];
const plantMat = new THREE.MeshStandardMaterial({ color: 0x3f9142, roughness: 0.85, flatShading: true });
const flowerMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.7, flatShading: true });

function addRock(x, z) {
  const y = getTerrainHeight(x, z), scale = 0.75 + rand() * 1.5;
  const geo = new THREE.DodecahedronGeometry(scale, 0), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) * (0.85 + rand() * 0.35), pos.getY(i) * (0.65 + rand() * 0.35), pos.getZ(i) * (0.85 + rand() * 0.35));
  geo.computeVertexNormals();
  const rock = new THREE.Mesh(geo, rockMats[Math.floor(rand() * rockMats.length)]);
  rock.position.set(x, y + scale * 0.38, z); rock.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
  scene.add(rock); colliders.push({ x, z, radius: scale * 0.92, type: 'rock' });
}

function addPlant(x, z) {
  const y = getTerrainHeight(x, z), scale = 0.65 + rand() * 0.7;
  const group = new THREE.Group(); group.position.set(x, y, z);
  const clumps = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < clumps; i++) {
    const r = (0.46 + rand() * 0.3) * scale, ang = (i / clumps) * Math.PI * 2 + rand() * 0.5;
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), plantMat);
    bush.position.set(Math.cos(ang) * r * 0.55, r * 0.72, Math.sin(ang) * r * 0.55); group.add(bush);
  }
  if (rand() > 0.45) {
    const bud = new THREE.Mesh(new THREE.OctahedronGeometry(0.16 * scale, 0), flowerMat);
    bud.position.set(0, 0.95 * scale, 0); group.add(bud);
  }
  scene.add(group); colliders.push({ x, z, radius: 0.74 * scale, type: 'plant' });
}

function scatterWorldObjects() {
  const tryPlace = (minDist, minSpacing, fn) => {
    for (let attempt = 0; attempt < 25; attempt++) {
      const theta = rand() * Math.PI * 2;
      const cliffR = getIslandRadius(theta) - 14;
      const r = minDist + Math.sqrt(rand()) * Math.max(10, cliffR - minDist);
      const x = Math.cos(theta) * r, z = Math.sin(theta) * r;
      if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.radius * 0.85) continue;
      if (Math.hypot(x - CENTRAL_LAKE.x, z - CENTRAL_LAKE.z) < CENTRAL_LAKE.r + 6) continue;
      if (sampleRiver(x, z).dist < sampleRiver(x, z).width * 1.45) continue;
      if (getPathDistance(x, z).dist < getPathDistance(x, z).width * 1.6) continue;
      const h = getTerrainHeight(x, z);
      if (h < 2.2 || h > 36) continue;
      let blocked = false;
      for (let i = 0; i < colliders.length; i++) {
        const c = colliders[i];
        if (Math.hypot(x - c.x, z - c.z) < c.radius + minSpacing) { blocked = true; break; }
      }
      if (!blocked) { fn(x, z); return; }
    }
  };

  // Extra dense oak grove around the West Tree Village
  for (let i = 0; i < 80; i++) {
    const ang = rand() * Math.PI * 2, rad = Math.sqrt(rand()) * 68;
    const x = -222 + Math.cos(ang) * rad, z = -16 + Math.sin(ang) * rad;
    if (getPathDistance(x, z).dist < 6.0 || sampleRiver(x, z).dist < 14) continue;
    let blocked = false;
    for (let k = 0; k < colliders.length; k++) {
      if (Math.hypot(x - colliders[k].x, z - colliders[k].z) < colliders[k].radius + 5.6) { blocked = true; break; }
    }
    if (!blocked && getTerrainHeight(x, z) > 3) {
      const scale = 0.88 + rand() * 0.55;
      oakPlacements.push({ x, z, scale, rotY: rand() * Math.PI * 2 });
      colliders.push({ x, z, radius: 0.65 * scale, type: 'tree' });
    }
  }
  for (let i = 0; i < 290; i++) {
    tryPlace(22, 4.6, (x, z) => {
      const scale = 0.85 + rand() * 0.55;
      oakPlacements.push({ x, z, scale, rotY: rand() * Math.PI * 2 });
      colliders.push({ x, z, radius: 0.65 * scale, type: 'tree' });
    });
  }
  for (let i = 0; i < 240; i++) tryPlace(20, 2.6, addRock);
  for (let i = 0; i < 280; i++) tryPlace(19, 2.0, addPlant);
}

export function initTerrain(targetScene) {
  scene = targetScene;
  buildIslandTerrain();
  buildFreshwaterAndWaterfalls();
  buildBridgesAndHarbour();
  buildGrassTufts();
  buildTownAndVillages();
  scene.add(oceanMesh);
  scene.add(lavaPool);
  scene.add(lavaStreamsGroup);
  scene.add(volcanoHalo);
  scene.add(volcanoLight);
  scene.add(plumePoints);
  buildUnderwaterWorld();
  scatterWorldObjects();
}
