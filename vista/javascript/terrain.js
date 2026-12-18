import * as THREE from 'three';

export const WORLD_RADIUS = 500;          // 500m Island Radius
export const SEA_LEVEL = 0;               // Ocean level (zero tide)
export const CLIFF_HEIGHT_BASE = 14;      // Slightly flatter island plateau

let scene = null;

// =========================================================================
// VARIED ISLAND SHAPE WITH FJORDS, ESTUARIES, COVES & STEEP COASTAL CLIFFS
// =========================================================================
export function getIslandRadius(theta) {
  const base = 398
    + 28 * Math.sin(2 * theta + 0.5)
    + 24 * Math.cos(3 * theta - 0.7)
    + 18 * Math.sin(4 * theta + 1.2)
    + 14 * Math.cos(5 * theta - 0.4)
    + 8 * Math.sin(7 * theta + 0.9);

  // Deep fjords & estuaries
  const northFjord = 68 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta + 1.52), Math.cos(theta + 1.52)), 2) / 0.045);
  const eastEstuary = 58 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta - 0.06), Math.cos(theta - 0.06)), 2) / 0.065);
  const swWaterfallCove = 48 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta - 2.52), Math.cos(theta - 2.52)), 2) / 0.055);
  const nwFjord = 42 * Math.exp(-Math.pow(Math.atan2(Math.sin(theta + 2.35), Math.cos(theta + 2.35)), 2) / 0.04);

  return THREE.MathUtils.clamp(base - northFjord - eastEstuary - swWaterfallCove - nwFjord, 275, WORLD_RADIUS - 36);
}

// Coastal sectors with sheer cliffs (> 45° slope, un-climbable back up from beach)
function isSteepCliffSector(theta) {
  const a = Math.atan2(Math.sin(theta), Math.cos(theta));
  return (a > 0.65 && a < 1.38) || (a > -2.18 && a < -1.68) || (a > 2.05 && a < 2.42);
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
export const VOLCANO = { x: -185, z: -165, radius: 96, height: 78, craterR: 20 };

// 1 above-sea-level central lake (no tide)
export const CENTRAL_LAKE = { x: 24, z: -22, r: 44, surfaceY: 11.5 };
export const LAKES = [
  { x: CENTRAL_LAKE.x, z: CENTRAL_LAKE.z, r: CENTRAL_LAKE.r, depth: 7.5, surfaceY: CENTRAL_LAKE.surfaceY }
];

// Rivers descending gradually from the elevated central lake (11.5m) down to sea level (0m)
export const RIVERS = [
  {
    name: 'east_harbour_river',
    width: 11,
    points: [
      { x: 64, z: -18, y: 11.4 },
      { x: 118, z: -12, y: 9.2 },
      { x: 175, z: 2, y: 6.4 },
      { x: 235, z: 14, y: 3.4 },
      { x: 292, z: 18, y: 0.9 },
      { x: 358, z: 20, y: 0.0 }
    ]
  },
  {
    name: 'north_fjord_river',
    width: 10,
    points: [
      { x: 18, z: -64, y: 11.4 },
      { x: 26, z: -122, y: 9.0 },
      { x: 14, z: -188, y: 6.0 },
      { x: 24, z: -252, y: 2.8 },
      { x: 18, z: -342, y: 0.0 }
    ]
  },
  {
    name: 'sw_waterfall_river',
    width: 10,
    points: [
      { x: -16, z: -4, y: 11.4 },
      { x: -64, z: 32, y: 10.6 },
      { x: -124, z: 68, y: 9.6 },
      { x: -176, z: 104, y: 9.0 },   // Waterfall crest
      { x: -194, z: 116, y: 0.1 },   // Waterfall plunge pool
      { x: -242, z: 146, y: 0.05 },
      { x: -325, z: 196, y: 0.0 }
    ]
  }
];

export const WATERFALL = { x: -184, z: 110, topY: 9.2, bottomY: 0.0, width: 10.5 };

// Southern Hemisphere Snowy Mountain Range (z > 140)
const SNOW_PEAKS = [
  { x: -45, z: 238, r: 78, h: 42 },
  { x: 42, z: 256, r: 86, h: 52 },
  { x: 122, z: 224, r: 72, h: 38 },
  { x: -122, z: 222, r: 66, h: 32 }
];

// 26 named quest-ready houses across the island
export const HOUSES = [
  // Walled Town (North) — 6 houses
  { id: 't1', name: 'Northgate Keep', region: 'walled_town', quest: 'q_town_watch', x: -18, z: -215, rotY: 0.15, w: 6.0, d: 5.0, h: 3.4, style: 'town' },
  { id: 't2', name: 'Baker House', region: 'walled_town', quest: 'q_warm_bread', x: 8, z: -218, rotY: -0.2, w: 5.0, d: 4.5, h: 3.1, style: 'town' },
  { id: 't3', name: 'Town Apothecary', region: 'walled_town', quest: 'q_herbs', x: -32, z: -192, rotY: 1.4, w: 4.8, d: 4.2, h: 3.0, style: 'town' },
  { id: 't4', name: 'Town Smithy', region: 'walled_town', quest: 'q_iron', x: 16, z: -194, rotY: -1.5, w: 5.4, d: 4.4, h: 3.0, style: 'town' },
  { id: 't5', name: 'Guild Hall', region: 'walled_town', quest: 'q_charter', x: -6, z: -178, rotY: 0.0, w: 6.6, d: 4.8, h: 3.6, style: 'town' },
  { id: 't6', name: 'Watchman Cottage', region: 'walled_town', quest: 'q_lanterns', x: -24, z: -232, rotY: 0.4, w: 4.5, d: 4.0, h: 2.9, style: 'town' },

  // Harbour Village (East) — 5 houses
  { id: 'h1', name: 'Harbourmaster House', region: 'harbour_village', quest: 'q_manifest', x: 256, z: -12, rotY: 1.6, w: 5.6, d: 4.4, h: 3.2, style: 'harbour' },
  { id: 'h2', name: 'Netmaker Hut', region: 'harbour_village', quest: 'q_nets', x: 274, z: 38, rotY: -1.3, w: 4.8, d: 4.2, h: 2.9, style: 'harbour' },
  { id: 'h3', name: 'Shipwright Shed', region: 'harbour_village', quest: 'q_timber', x: 242, z: 32, rotY: 2.1, w: 5.8, d: 4.6, h: 3.1, style: 'harbour' },
  { id: 'h4', name: 'Salt & Lantern Inn', region: 'harbour_village', quest: 'q_rumors', x: 254, z: -42, rotY: 1.2, w: 6.2, d: 4.8, h: 3.4, style: 'harbour' },
  { id: 'h5', name: 'Ferryman Cabin', region: 'harbour_village', quest: 'q_ferry', x: 282, z: -18, rotY: 1.5, w: 4.6, d: 4.0, h: 2.8, style: 'harbour' },

  // Tree Village (West) — 5 houses
  { id: 'w1', name: 'Boughwatch Lodge', region: 'tree_village', quest: 'q_canopy', x: -205, z: -18, rotY: 0.8, w: 5.2, d: 4.4, h: 3.2, style: 'tree' },
  { id: 'w2', name: 'Acorn Store', region: 'tree_village', quest: 'q_seeds', x: -228, z: 12, rotY: -0.5, w: 4.6, d: 4.2, h: 3.0, style: 'tree' },
  { id: 'w3', name: 'Mossroof Hut', region: 'tree_village', quest: 'q_moss', x: -188, z: 18, rotY: 2.4, w: 4.8, d: 4.2, h: 3.0, style: 'tree' },
  { id: 'w4', name: 'Fletcher Home', region: 'tree_village', quest: 'q_arrows', x: -214, z: -46, rotY: 1.1, w: 5.0, d: 4.2, h: 3.1, style: 'tree' },
  { id: 'w5', name: 'Woodcarver Den', region: 'tree_village', quest: 'q_totem', x: -236, z: -22, rotY: 0.2, w: 4.6, d: 4.0, h: 2.9, style: 'tree' },

  // Snowy Village (South) — 5 houses
  { id: 's1', name: 'Hearthstone Chalet', region: 'snowy_village', quest: 'q_firewood', x: -12, z: 176, rotY: 3.1, w: 5.4, d: 4.6, h: 3.2, style: 'snow' },
  { id: 's2', name: 'Woolweaver Cabin', region: 'snowy_village', quest: 'q_cloak', x: 18, z: 182, rotY: -2.8, w: 4.8, d: 4.2, h: 3.0, style: 'snow' },
  { id: 's3', name: 'Icefisher Shed', region: 'snowy_village', quest: 'q_catch', x: -34, z: 192, rotY: 2.7, w: 4.6, d: 4.0, h: 2.9, style: 'snow' },
  { id: 's4', name: 'Sledmaker Hut', region: 'snowy_village', quest: 'q_sled', x: 38, z: 196, rotY: -2.5, w: 5.0, d: 4.4, h: 3.0, style: 'snow' },
  { id: 's5', name: 'Glacier Shrine House', region: 'snowy_village', quest: 'q_relic', x: 2, z: 204, rotY: 3.14, w: 5.8, d: 4.8, h: 3.4, style: 'snow' },

  // 5 Special Named Quest Houses around the map
  { id: 'q1', name: 'Waterfall Watch', region: 'waterfall', quest: 'q_waterfall_pearl', x: -212, z: 138, rotY: 0.9, w: 4.8, d: 4.2, h: 3.0, style: 'harbour' },
  { id: 'q2', name: 'Lakeside Landing', region: 'central_lake', quest: 'q_lake_boat', x: 74, z: -48, rotY: -0.9, w: 5.0, d: 4.4, h: 3.1, style: 'town' },
  { id: 'q3', name: "Ember's Rest", region: 'volcano', quest: 'q_obsidian', x: -112, z: -112, rotY: 0.75, w: 5.0, d: 4.4, h: 3.1, style: 'volcano' },
  { id: 'q4', name: 'Frostpeak Lodge', region: 'snow_mountains', quest: 'q_summit_bell', x: 46, z: 242, rotY: 3.0, w: 5.6, d: 4.6, h: 3.3, style: 'snow' },
  { id: 'q5', name: 'Cliffside Hermitage', region: 'north_fjord', quest: 'q_stargazer', x: -78, z: -268, rotY: 0.4, w: 4.6, d: 4.0, h: 3.0, style: 'town' }
];

// Town wall around the North Walled Town
export const TOWN_WALL = { x: -8, z: -206, r: 46 };

// Distance to river segment & interpolated water elevation (descending from 11.5m to 0m)
function sampleRiver(px, pz) {
  let bestDist = Infinity;
  let bestW = 10;
  let bestWaterY = SEA_LEVEL;
  for (let r = 0; r < RIVERS.length; r++) {
    const rv = RIVERS[r];
    const pts = rv.points;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const lenSq = dx * dx + dz * dz;
      const t = lenSq > 1e-6 ? THREE.MathUtils.clamp(((px - a.x) * dx + (pz - a.z) * dz) / lenSq, 0, 1) : 0;
      const d = Math.hypot(px - (a.x + t * dx), pz - (a.z + t * dz));
      if (d < bestDist) {
        bestDist = d;
        bestW = rv.width;
        bestWaterY = THREE.MathUtils.lerp(a.y, b.y, t);
      }
    }
  }
  return { dist: bestDist, width: bestW, waterY: bestWaterY };
}

export function getRiverDistance(x, z) {
  return sampleRiver(x, z);
}

// Flat walkable wooden pier in the eastern harbour village
export function getBridgeDeckY(x, z) {
  if (x >= 286 && x <= 326 && Math.abs(z - 12) <= 3.2) {
    return 1.35;
  }
  return -Infinity;
}

export function getCountrysideHeight(x, z) {
  const dist = Math.hypot(x, z);
  const spawnFlatten = THREE.MathUtils.smoothstep(dist, 18, 42);

  // Slightly flatter, gentler rolling plateau
  const h1 = Math.sin(x * 0.015) * Math.cos(z * 0.013) * 6.8;
  const h2 = Math.sin(x * 0.036 + 1.3) * Math.sin(z * 0.032 + 0.7) * 3.0;
  const h3 = Math.cos((x + z) * 0.07) * 1.1;

  let h = CLIFF_HEIGHT_BASE + (h1 + h2 + h3) * spawnFlatten;

  // Steep-sided Volcano cone (> 45° near the top so players cannot climb to the rim)
  const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (vDist < VOLCANO.radius) {
    const u = 1 - THREE.MathUtils.clamp((vDist - VOLCANO.craterR) / (VOLCANO.radius - VOLCANO.craterR), 0, 1);
    const steepProfile = Math.pow(u, 1.55); // gentle foothills, very steep upper cone (>45°)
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

  // Elevated Central Lake basin (above sea level, water surface at 11.5m)
  const ld = Math.hypot(x - CENTRAL_LAKE.x, z - CENTRAL_LAKE.z);
  if (ld < CENTRAL_LAKE.r * 1.25) {
    const lt = 1 - THREE.MathUtils.smoothstep(ld, CENTRAL_LAKE.r * 0.55, CENTRAL_LAKE.r * 1.25);
    const rimTarget = CENTRAL_LAKE.surfaceY + 0.9;
    h = THREE.MathUtils.lerp(h, rimTarget, lt * 0.85);
    if (ld < CENTRAL_LAKE.r * 0.95) {
      const bedT = 1 - THREE.MathUtils.smoothstep(ld, 0, CENTRAL_LAKE.r * 0.95);
      h = THREE.MathUtils.lerp(h, CENTRAL_LAKE.surfaceY - 4.2, bedT * 0.92);
    }
  }

  // Carve descending river channels gently below each river's local water elevation
  const rInfo = sampleRiver(x, z);
  const chanHalf = rInfo.width * 0.88;
  if (rInfo.dist < chanHalf * 1.8 && vDist > VOLCANO.craterR * 1.5) {
    const rt = 1 - THREE.MathUtils.smoothstep(rInfo.dist, chanHalf * 0.35, chanHalf * 1.8);
    const bedY = Math.min(rInfo.waterY - 1.6, h);
    h = THREE.MathUtils.lerp(h, bedY, rt * 0.92);
  }

  // Flatten slightly around town wall for the northern Walled Town
  const td = Math.hypot(x - TOWN_WALL.x, z - TOWN_WALL.z);
  if (td < TOWN_WALL.r + 18) {
    const tt = 1 - THREE.MathUtils.smoothstep(td, TOWN_WALL.r, TOWN_WALL.r + 18);
    h = THREE.MathUtils.lerp(h, CLIFF_HEIGHT_BASE - 0.5, tt * 0.65);
  }

  return h;
}

export function getTerrainHeight(x, z) {
  const dist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);
  const cliffR = getIslandRadius(theta);
  const steep = isSteepCliffSector(theta);
  const innerDrop = steep ? cliffR - 3 : cliffR - 14; // steep cliffs drop over 9m -> >45°
  const beachFootR = cliffR + 6;
  const waterEdgeR = cliffR + 28;
  const inlandH = getCountrysideHeight(x, z);

  if (dist <= innerDrop) {
    return inlandH;
  } else if (dist < beachFootR) {
    const t = THREE.MathUtils.smoothstep(dist, innerDrop, beachFootR);
    const cliffNoise = Math.sin(theta * 36) * 0.6 + Math.cos(dist * 0.9) * 0.4;
    return THREE.MathUtils.lerp(inlandH, 2.2, t) + cliffNoise * (1 - Math.abs(t * 2 - 1));
  } else if (dist < waterEdgeR) {
    const t = THREE.MathUtils.smoothstep(dist, beachFootR, waterEdgeR);
    return THREE.MathUtils.lerp(2.2, SEA_LEVEL - 0.15, t);
  } else {
    const t = THREE.MathUtils.clamp((dist - waterEdgeR) / 28, 0, 1);
    return THREE.MathUtils.lerp(SEA_LEVEL - 0.15, -6.5, t);
  }
}

// =========================================================================
// ISLAND TERRAIN MESH
// =========================================================================
function createGrassTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#e5eae0';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, size, size);

  let s = 918273;
  const texRand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  for (let i = 0; i < 420; i++) {
    const x = texRand() * size;
    const y = texRand() * size;
    const rad = 8 + texRand() * 26;
    const shade = Math.floor(205 + texRand() * 42);
    const bShade = Math.floor(100 + texRand() * 55);
    cCtx.fillStyle = `rgba(${shade - 6}, ${shade}, ${shade - 10}, 0.14)`;
    cCtx.beginPath(); cCtx.arc(x, y, rad, 0, Math.PI * 2); cCtx.fill();
    bCtx.fillStyle = `rgba(${bShade}, ${bShade}, ${bShade}, 0.18)`;
    bCtx.beginPath(); bCtx.arc(x, y, rad, 0, Math.PI * 2); bCtx.fill();
  }

  for (let i = 0; i < 3200; i++) {
    const x = texRand() * size;
    const y = texRand() * size;
    const len = 4 + texRand() * 10;
    const ang = (texRand() - 0.5) * 0.7;
    const bright = texRand() > 0.45;
    const cVal = bright ? Math.floor(232 + texRand() * 23) : Math.floor(172 + texRand() * 34);
    const bVal = bright ? Math.floor(165 + texRand() * 75) : Math.floor(55 + texRand() * 45);
    cCtx.strokeStyle = `rgba(${cVal - 5}, ${cVal}, ${cVal - 10}, 0.42)`;
    cCtx.lineWidth = 1.2;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len);
    cCtx.stroke();
    bCtx.strokeStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.5)`;
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping; bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;
  return { map, bumpMap };
}

function buildIslandTerrain() {
  const radialSegs = 148;
  const angularSegs = 180;
  const maxMeshR = WORLD_RADIUS + 26;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cLowGrass = new THREE.Color(0x3a8436);
  const cMidGrass = new THREE.Color(0x4f9f41);
  const cHighGrass = new THREE.Color(0x78b854);
  const cCliffTop = new THREE.Color(0x7c7465);
  const cCliffRock = new THREE.Color(0x524c44);
  const cSand = new THREE.Color(0xe6cf9a);
  const cWetSand = new THREE.Color(0xc2a972);
  const cSeabed = new THREE.Color(0x2a4552);
  const cVolcanoBasalt = new THREE.Color(0x383432);
  const cVolcanoAsh = new THREE.Color(0x5c534c);
  const cVolcanoCrater = new THREE.Color(0x7a2e1d);
  const cSnow = new THREE.Color(0xf1f5f9);
  const cIce = new THREE.Color(0xcbe0f5);

  positions.push(0, getTerrainHeight(0, 0), 0);
  colors.push(cMidGrass.r, cMidGrass.g, cMidGrass.b);
  uvs.push(0, 0);

  for (let r = 1; r <= radialSegs; r++) {
    const radius = (r / radialSegs) * maxMeshR;
    for (let a = 0; a < angularSegs; a++) {
      const theta = (a / angularSegs) * Math.PI * 2;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const y = getTerrainHeight(x, z);
      positions.push(x, y, z);
      uvs.push(x * 0.16, z * 0.16);

      const cliffR = getIslandRadius(theta);
      const beachFootR = cliffR + 6;
      const waterEdgeR = cliffR + 28;
      const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
      const col = new THREE.Color();

      if (radius > waterEdgeR + 4) {
        col.copy(cSeabed);
      } else if (radius >= beachFootR - 1) {
        const bt = THREE.MathUtils.clamp((radius - beachFootR) / (waterEdgeR - beachFootR), 0, 1);
        col.copy(cSand).lerp(cWetSand, bt);
      } else if (radius > cliffR - 10) {
        const cliffT = THREE.MathUtils.clamp((y - 2.2) / 14, 0, 1);
        col.copy(cCliffRock).lerp(cCliffTop, cliffT);
      } else if (vDist < VOLCANO.radius * 0.90 && y > 22) {
        const vt = THREE.MathUtils.clamp((y - 22) / 50, 0, 1);
        col.copy(cVolcanoAsh).lerp(cVolcanoBasalt, vt);
        if (vDist < VOLCANO.craterR * 1.15) {
          const ct = 1 - THREE.MathUtils.smoothstep(vDist, 0, VOLCANO.craterR * 1.15);
          col.lerp(cVolcanoCrater, ct * 0.75);
        }
      } else if (z > 135 && y > 18) {
        // Southern hemisphere snow cap on the southern mountain range
        const st = THREE.MathUtils.clamp((y - 18) / 14, 0, 1);
        col.copy(cMidGrass).lerp(cIce, st * 0.7).lerp(cSnow, st);
      } else if (y < 2.2) {
        if (y < SEA_LEVEL - 0.5) col.copy(cSeabed);
        else col.copy(cSand).lerp(cWetSand, THREE.MathUtils.clamp((2.2 - y) / 2.7, 0, 1));
      } else {
        const t = THREE.MathUtils.clamp((y - 6) / 20, 0, 1);
        col.copy(cLowGrass).lerp(cMidGrass, THREE.MathUtils.clamp(t * 1.4, 0, 1));
        if (t > 0.55) col.lerp(cHighGrass, (t - 0.55) * 1.6);
        if (z > 155) {
          col.lerp(cSnow, THREE.MathUtils.clamp((z - 155) / 65, 0, 0.78));
        }
      }

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let a = 0; a < angularSegs; a++) {
    const nextA = (a + 1) % angularSegs;
    indices.push(0, 1 + nextA, 1 + a);
  }
  for (let r = 1; r < radialSegs; r++) {
    const ringStart = 1 + (r - 1) * angularSegs;
    const nextRingStart = 1 + r * angularSegs;
    for (let a = 0; a < angularSegs; a++) {
      const nextA = (a + 1) % angularSegs;
      const v00 = ringStart + a, v01 = ringStart + nextA;
      const v10 = nextRingStart + a, v11 = nextRingStart + nextA;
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
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: grassTex, bumpMap: grassBumpTex, bumpScale: 0.25,
    roughness: 0.94, metalness: 0.02, flatShading: false
  });
  scene.add(new THREE.Mesh(terrainGeo, terrainMat));
}

// =========================================================================
// ELEVATED CENTRAL LAKE, DESCENDING RIVERS & ANIMATED WATERFALL
// =========================================================================
const freshWaterMat = new THREE.MeshStandardMaterial({
  color: 0x1680a6, roughness: 0.14, metalness: 0.28,
  side: THREE.DoubleSide, transparent: true, opacity: 0.86
});

const WF_COUNT = 90;
const wfPositions = new Float32Array(WF_COUNT * 3);
const wfData = [];
let wfGeo = null;

function buildFreshwaterAndWaterfall() {
  // Elevated central lake disc at surfaceY = 11.5 (zero tide)
  const lakeGeo = new THREE.CircleGeometry(CENTRAL_LAKE.r * 0.98, 40);
  lakeGeo.rotateX(-Math.PI / 2);
  const lakeMesh = new THREE.Mesh(lakeGeo, freshWaterMat);
  lakeMesh.position.set(CENTRAL_LAKE.x, CENTRAL_LAKE.surfaceY, CENTRAL_LAKE.z);
  scene.add(lakeMesh);

  // Descending river ribbons
  for (let r = 0; r < RIVERS.length; r++) {
    const rv = RIVERS[r];
    const pts = rv.points;
    const positions = [];
    const indices = [];
    const segsPerSpan = 8;
    let vCount = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      const px = -dz / len * (rv.width * 0.58);
      const pz = dx / len * (rv.width * 0.58);
      for (let s = 0; s < segsPerSpan; s++) {
        const t = s / segsPerSpan;
        const cx = THREE.MathUtils.lerp(a.x, b.x, t);
        const cz = THREE.MathUtils.lerp(a.z, b.z, t);
        const cy = THREE.MathUtils.lerp(a.y, b.y, t);
        positions.push(cx - px, cy, cz - pz, cx + px, cy, cz + pz);
        if (vCount >= 2) {
          indices.push(vCount - 2, vCount - 1, vCount + 1, vCount - 2, vCount + 1, vCount);
        }
        vCount += 2;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, freshWaterMat));
  }

  // Animated waterfall particles plunging at SW cove
  for (let i = 0; i < WF_COUNT; i++) {
    const life = Math.random();
    const spread = (Math.random() - 0.5) * WATERFALL.width;
    wfData.push({ life, speed: 0.75 + Math.random() * 0.55, spread });
    wfPositions[i * 3] = WATERFALL.x + spread * 0.6;
    wfPositions[i * 3 + 1] = THREE.MathUtils.lerp(WATERFALL.topY, WATERFALL.bottomY, life);
    wfPositions[i * 3 + 2] = WATERFALL.z + spread * 0.6;
  }
  wfGeo = new THREE.BufferGeometry();
  wfGeo.setAttribute('position', new THREE.BufferAttribute(wfPositions, 3));
  const wfMat = new THREE.PointsMaterial({
    color: 0xe6f9ff, size: 1.45, transparent: true, opacity: 0.85, depthWrite: false
  });
  scene.add(new THREE.Points(wfGeo, wfMat));
}

// =========================================================================
// GRASS TUFTS
// =========================================================================
function buildGrassTufts() {
  const positions = [];
  const colors = [];
  const cRoot = new THREE.Color(0x285e2a);
  const cTip = new THREE.Color(0x7cc452);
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
    if (z > 165) continue; // keep snow mostly clear of grass tufts
    if (sampleRiver(x, z).dist < sampleRiver(x, z).width * 1.15) continue;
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
// OCEAN WAVES (ZERO TIDE)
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
    const x = oceanBasePos[i * 3];
    const z = oceanBasePos[i * 3 + 2];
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
}

// =========================================================================
// VOLCANO LAVA POOL, STREAMS, NIGHT GLOW HALO & PLUME
// =========================================================================
function createLavaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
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
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0.0, 'rgba(255, 195, 95, 0.95)'); g.addColorStop(0.28, 'rgba(255, 90, 20, 0.58)');
  g.addColorStop(0.62, 'rgba(210, 38, 6, 0.22)'); g.addColorStop(1.0, 'rgba(120, 10, 0, 0.0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
  const segs = 22;
  for (let s = 0; s < streamAngles.length; s++) {
    const baseAngle = streamAngles[s];
    const startR = VOLCANO.craterR * 0.78;
    const endR = VOLCANO.radius * (0.62 + (s % 2) * 0.14);
    const positions = [], indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const r = THREE.MathUtils.lerp(startR, endR, t);
      const a = baseAngle + Math.sin(t * 7.5 + s * 2.1) * (0.06 + t * 0.04);
      const cx = VOLCANO.x + Math.cos(a) * r, cz = VOLCANO.z + Math.sin(a) * r;
      const w = (1.6 + Math.sin(t * Math.PI) * 1.9) * (1 - t * 0.35);
      const px = -Math.sin(a) * w, pz = Math.cos(a) * w;
      positions.push(cx - px, getTerrainHeight(cx - px, cz - pz) + 0.55, cz - pz,
                     cx + px, getTerrainHeight(cx + px, cz + pz) + 0.55, cz + pz);
      if (i < segs) { const idx = i * 2; indices.push(idx, idx + 1, idx + 3, idx, idx + 3, idx + 2); }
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
    const spread = p.rad + p.life * 22.0;
    const a = p.ang + p.life * 1.55;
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
// UNDERWATER WORLD + WATERFALL ANIMATION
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
    const y = getTerrainHeight(x, z);
    const scale = 0.55 + uRand() * 1.15;
    const isCoral = uRand() > 0.55;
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
    const fishGroup = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: fishColors[i % fishColors.length], roughness: 0.45, flatShading: true });
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.52, 6), fMat); body.rotation.x = Math.PI / 2;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), fMat); tail.rotation.x = -Math.PI / 2; tail.position.z = -0.32;
    fishGroup.add(body, tail);
    scene.add(fishGroup);
    fishList.push({ mesh: fishGroup, cx, cz, orbitR, depth, angle: uRand() * Math.PI * 2, speed: (0.35 + uRand() * 0.45) * (uRand() > 0.5 ? 1 : -1), phase: uRand() * Math.PI * 2 });
  }

  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const a = uRand() * Math.PI * 2;
    const r = getIslandRadius(a) + 30 + uRand() * 75;
    const bx = Math.cos(a) * r, bz = Math.sin(a) * r;
    const floorY = getTerrainHeight(bx, bz);
    const life = uRand();
    bubbleData.push({ bx, bz, floorY, speed: 0.4 + uRand() * 0.5, life, phase: uRand() * Math.PI * 2 });
    bubblePositions[i * 3] = bx;
    bubblePositions[i * 3 + 1] = THREE.MathUtils.lerp(floorY, SEA_LEVEL - 0.1, life);
    bubblePositions[i * 3 + 2] = bz;
  }
  bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePositions, 3));
  scene.add(new THREE.Points(bubbleGeo, new THREE.PointsMaterial({ color: 0xe0f7ff, size: 0.14, transparent: true, opacity: 0.72, depthWrite: false })));
}

export function updateUnderwater(dt, elapsedSec) {
  for (let i = 0; i < fishList.length; i++) {
    const f = fishList[i];
    f.angle += f.speed * dt;
    f.mesh.position.set(f.cx + Math.cos(f.angle) * f.orbitR, f.depth + Math.sin(elapsedSec * 2.0 + f.phase) * 0.28, f.cz + Math.sin(f.angle) * f.orbitR);
    f.mesh.rotation.y = -f.angle + (f.speed > 0 ? 0 : Math.PI);
  }
  if (bubbleGeo) {
    const pos = bubbleGeo.attributes.position;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const b = bubbleData[i];
      b.life += dt * b.speed * 0.35;
      if (b.life >= 1.0) b.life = 0;
      pos.setXYZ(i, b.bx + Math.sin(elapsedSec * 2.5 + b.phase) * 0.18, THREE.MathUtils.lerp(b.floorY + 0.15, SEA_LEVEL - 0.08, b.life), b.bz + Math.cos(elapsedSec * 2.1 + b.phase) * 0.18);
    }
    pos.needsUpdate = true;
  }
  if (wfGeo) {
    const pos = wfGeo.attributes.position;
    for (let i = 0; i < WF_COUNT; i++) {
      const p = wfData[i];
      p.life += dt * p.speed;
      if (p.life >= 1.0) p.life = 0;
      const y = THREE.MathUtils.lerp(WATERFALL.topY, WATERFALL.bottomY, p.life * p.life);
      pos.setXYZ(i, WATERFALL.x + p.spread * 0.65 - p.life * 7.0, y, WATERFALL.z + p.spread * 0.65 + p.life * 5.0);
    }
    pos.needsUpdate = true;
  }
}

// =========================================================================
// 26 HOUSES, WALLED TOWN WALL, HARBOUR PIER, ROCKS, BUSHES & TREES
// =========================================================================
export const colliders = [];
export const oakPlacements = [];

let seed = 42197;
export function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

function buildTownAndVillages() {
  const wallMats = {
    town: new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.90 }),
    harbour: new THREE.MeshStandardMaterial({ color: 0xb78b5e, roughness: 0.92 }),
    tree: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.93 }),
    snow: new THREE.MeshStandardMaterial({ color: 0xc2b6a3, roughness: 0.90 }),
    volcano: new THREE.MeshStandardMaterial({ color: 0x615752, roughness: 0.94 })
  };
  const roofMats = {
    town: new THREE.MeshStandardMaterial({ color: 0x8c3b2b, roughness: 0.88, flatShading: true }),
    harbour: new THREE.MeshStandardMaterial({ color: 0x355c7d, roughness: 0.88, flatShading: true }),
    tree: new THREE.MeshStandardMaterial({ color: 0x355e3b, roughness: 0.92, flatShading: true }),
    snow: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.86, flatShading: true }),
    volcano: new THREE.MeshStandardMaterial({ color: 0x3b2f2c, roughness: 0.92, flatShading: true })
  };
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x4b2f1c, roughness: 0.9 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6b6f75, roughness: 0.95 });
  const winGlowMat = new THREE.MeshBasicMaterial({ color: 0xffc86b });

  for (let i = 0; i < HOUSES.length; i++) {
    const c = HOUSES[i];
    const groundY = getTerrainHeight(c.x, c.z);
    const g = new THREE.Group();
    g.position.set(c.x, groundY - 0.25, c.z);
    g.rotation.y = c.rotY;

    const base = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.35, 0.9, c.d + 0.35), stoneMat);
    base.position.y = 0.45; g.add(base);
    const body = new THREE.Mesh(new THREE.BoxGeometry(c.w, c.h, c.d), wallMats[c.style] || wallMats.harbour);
    body.position.y = 0.9 + c.h * 0.5; g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(c.w, c.d) * 0.78, 2.35, 4), roofMats[c.style] || roofMats.town);
    roof.position.y = 0.9 + c.h + 1.05; roof.rotation.y = Math.PI / 4;
    roof.scale.set(c.w / Math.max(c.w, c.d) * 1.12, 1, c.d / Math.max(c.w, c.d) * 1.12);
    g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.95, 0.14), trimMat);
    door.position.set(0, 0.9 + 0.98, c.d * 0.5 + 0.03); g.add(door);
    const fw = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.12), winGlowMat);
    fw.position.set(c.w * 0.28, 0.9 + 1.65, c.d * 0.5 + 0.04); g.add(fw);
    g.userData = { id: c.id, name: c.name, region: c.region, quest: c.quest };
    scene.add(g);
    colliders.push({ x: c.x, z: c.z, radius: Math.max(c.w, c.d) * 0.55, type: 'house' });
  }

  // Northern Walled Town low stone perimeter wall (with south & north gates)
  const segs = 22;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const isGate = Math.abs(Math.sin(a - Math.PI / 2)) > 0.96 || Math.abs(Math.sin(a + Math.PI / 2)) > 0.96;
    if (isGate) continue;
    const wx = TOWN_WALL.x + Math.cos(a) * TOWN_WALL.r;
    const wz = TOWN_WALL.z + Math.sin(a) * TOWN_WALL.r;
    const wy = getTerrainHeight(wx, wz);
    const segLen = (2 * Math.PI * TOWN_WALL.r) / segs + 0.8;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(segLen, 4.4, 2.2), stoneMat);
    wall.position.set(wx, wy + 1.8, wz);
    wall.rotation.y = -a + Math.PI / 2;
    scene.add(wall);
    colliders.push({ x: wx, z: wz, radius: 3.4, type: 'wall' });
  }

  // Eastern Harbour Village wooden pier
  const pier = new THREE.Mesh(new THREE.BoxGeometry(40, 0.5, 6.2), new THREE.MeshStandardMaterial({ color: 0x6e4b2e, roughness: 0.92 }));
  pier.position.set(306, 1.1, 12);
  scene.add(pier);
}

const rockMats = [
  new THREE.MeshStandardMaterial({ color: 0x6e757d, roughness: 0.92, flatShading: true }),
  new THREE.MeshStandardMaterial({ color: 0x565c63, roughness: 0.94, flatShading: true })
];
const plantMat = new THREE.MeshStandardMaterial({ color: 0x3f9142, roughness: 0.85, flatShading: true });
const flowerMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.7, flatShading: true });

function addRock(x, z) {
  const y = getTerrainHeight(x, z), scale = 0.75 + rand() * 1.5;
  const geo = new THREE.DodecahedronGeometry(scale, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) * (0.85 + rand() * 0.35), pos.getY(i) * (0.65 + rand() * 0.35), pos.getZ(i) * (0.85 + rand() * 0.35));
  }
  geo.computeVertexNormals();
  const rock = new THREE.Mesh(geo, rockMats[Math.floor(rand() * rockMats.length)]);
  rock.position.set(x, y + scale * 0.38, z);
  rock.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
  scene.add(rock);
  colliders.push({ x, z, radius: scale * 0.92, type: 'rock' });
}

function addPlant(x, z) {
  const y = getTerrainHeight(x, z), scale = 0.65 + rand() * 0.7;
  const group = new THREE.Group(); group.position.set(x, y, z);
  const clumps = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < clumps; i++) {
    const r = (0.46 + rand() * 0.3) * scale, ang = (i / clumps) * Math.PI * 2 + rand() * 0.5;
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), plantMat);
    bush.position.set(Math.cos(ang) * r * 0.55, r * 0.72, Math.sin(ang) * r * 0.55);
    group.add(bush);
  }
  if (rand() > 0.45) {
    const bud = new THREE.Mesh(new THREE.OctahedronGeometry(0.16 * scale, 0), flowerMat);
    bud.position.set(0, 0.95 * scale, 0); group.add(bud);
  }
  scene.add(group);
  colliders.push({ x, z, radius: 0.74 * scale, type: 'plant' });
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
      if (sampleRiver(x, z).dist < sampleRiver(x, z).width * 1.3) continue;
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
    const x = -212 + Math.cos(ang) * rad, z = -12 + Math.sin(ang) * rad;
    let blocked = false;
    for (let k = 0; k < colliders.length; k++) {
      const c = colliders[k];
      if (Math.hypot(x - c.x, z - c.z) < c.radius + 5.2) { blocked = true; break; }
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
  buildFreshwaterAndWaterfall();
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
