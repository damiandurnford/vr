import * as THREE from 'three';

/**
 * Deterministic 2D hash & value noise (no external dependencies)
 */
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * noise2(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return value;
}

function ridgedFbm(x, y, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = noise2(x * freq, y * freq);
    const r = 1.0 - Math.abs(n * 2.0 - 1.0);
    value += amp * r * r;
    freq *= 2.07;
    amp *= 0.5;
  }
  return value;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// ------------------------------------------------------------------
// Island Layout Constants (1km diameter => radius 500m)
// ------------------------------------------------------------------
export const ISLAND_RADIUS = 500;
export const SEA_LEVEL = 0;
export const VOLCANO_POS = { x: -155, z: -210 };
export const VOLCANO_BASE_RADIUS = 150; // 300m diameter
export const VOLCANO_CRATER_RADIUS = 30;
export const HARBOR_POS = { x: 32, z: 432 };

// Fault line splits the island into Upper Level (north, z < faultZ)
// and Lower Level (south, ~1/3 of island, z > faultZ).
export function getFaultZ(x) {
  return 28 * Math.sin(x * 0.009) + 16 * Math.cos(x * 0.017) - 18;
}

// Winding river spine from upper saddle -> waterfall drop at fault -> lower basin -> harbor bay
const RIVER_WAYPOINTS = [
  new THREE.Vector3(24, 0, -255),
  new THREE.Vector3(-18, 0, -205),
  new THREE.Vector3(16, 0, -145),
  new THREE.Vector3(-14, 0, -88),
  new THREE.Vector3(0, 0, -24),   // Approach to waterfall cliff
  new THREE.Vector3(0, 0, 8),     // Plunge pool just below cliff
  new THREE.Vector3(18, 0, 72),
  new THREE.Vector3(-12, 0, 148),
  new THREE.Vector3(24, 0, 232),
  new THREE.Vector3(14, 0, 315),
  new THREE.Vector3(28, 0, 385),
  new THREE.Vector3(34, 0, 445),  // Mouth at sheltered harbor bay
];

const riverCurve = new THREE.CatmullRomCurve3(RIVER_WAYPOINTS);
const RIVER_SAMPLES = 160;
const riverSamplePts = riverCurve.getPoints(RIVER_SAMPLES);

export function getRiverCurve() {
  return riverCurve;
}

/**
 * Find closest point on the sampled river curve.
 * Returns { dist, t, point, tangentX, tangentZ, width }
 */
export function queryRiver(x, z) {
  let minDistSq = Infinity;
  let bestIdx = 0;

  for (let i = 0; i <= RIVER_SAMPLES; i++) {
    const p = riverSamplePts[i];
    const dx = x - p.x;
    const dz = z - p.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < minDistSq) {
      minDistSq = d2;
      bestIdx = i;
    }
  }

  const t = bestIdx / RIVER_SAMPLES;
  const pt = riverSamplePts[bestIdx];
  const prev = riverSamplePts[Math.max(0, bestIdx - 1)];
  const next = riverSamplePts[Math.min(RIVER_SAMPLES, bestIdx + 1)];
  const tx = next.x - prev.x;
  const tz = next.z - prev.z;
  const len = Math.hypot(tx, tz) || 1;

  // River is wide and widens further toward the plunge pool and harbor mouth
  let width = 19.0 + t * 14.0;
  const distToPool = Math.hypot(x - 0, z - 10);
  if (distToPool < 40) {
    width += (1 - distToPool / 40) * 18.0;
  }

  return {
    dist: Math.sqrt(minDistSq),
    t,
    point: pt,
    tangentX: tx / len,
    tangentZ: tz / len,
    width,
  };
}

/**
 * Irregular, crinkly coastline radius for a given polar angle
 */
export function getCoastRadius(angle) {
  const cx = Math.cos(angle);
  const cz = Math.sin(angle);
  const n1 = fbm(cx * 2.2 + 11.4, cz * 2.2 + 7.1, 4);
  const n2 = fbm(cx * 6.5 - 3.2, cz * 6.5 + 19.3, 3);
  return 472 + (n1 - 0.5) * 62 + (n2 - 0.5) * 26;
}

/**
 * Core terrain height function (single source of truth for rendering + physics)
 */
export function getTerrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const angle = Math.atan2(z, x);
  const coastR = getCoastRadius(angle);

  // Normalized distance inside coastline (1 at shore, 0 at center)
  const edgeDist = coastR - r;

  // Deep ocean floor outside the island
  if (edgeDist < -90) {
    return -18;
  }

  // Harbor bay indentation carved into the south-southeast coastline
  const hdx = x - HARBOR_POS.x;
  const hdz = z - HARBOR_POS.z;
  const harborDist = Math.hypot(hdx * 0.85, hdz * 1.1);
  const harborCarve = (1.0 - smoothstep(42, 118, harborDist));

  // Two-level earthquake split (upper plateau north, lower sector south)
  const faultZ = getFaultZ(x);
  const distFromFault = z - faultZ; // negative = upper level, positive = lower level

  // Transition width varies along X:
  // - Sheer cliff at waterfall (|x| < 38)
  // - Gentle walkable side slopes flanking waterfall (45 < |x| < 165)
  // - Alternating cliffs & slopes further east/west
  const absX = Math.abs(x);
  let transitionWidth;
  if (absX < 38) {
    transitionWidth = 7.5; // sheer waterfall drop
  } else {
    const sideBlend = smoothstep(38, 72, absX);
    const gentleW = 7.5 + sideBlend * 52.0; // smooth gentle slope paths!
    const wave = 0.5 + 0.5 * Math.sin(x * 0.028);
    const outerW = 12 + wave * 34;
    // Smooth blend past x=150 so there's never a sudden seam or cliff kink
    const farBlend = smoothstep(145, 195, absX);
    transitionWidth = gentleW * (1 - farBlend) + outerW * farBlend;
  }

  const levelBlend = smoothstep(-transitionWidth, transitionWidth, distFromFault);
  // Upper plateau ~21m, lower basin ~6.5m
  let h = 21.5 * (1.0 - levelBlend) + 6.5 * levelBlend;

  // Rolling diverse hills & mounds across the island away from the fault & river
  const hillsLarge = (fbm(x * 0.005 + 3.1, z * 0.005 + 9.4, 4) - 0.45) * 18;
  const hillsSmall = (fbm(x * 0.019 - 5.2, z * 0.019 + 2.7, 3) - 0.5) * 5.2;
  const shoreMask = smoothstep(10, 120, edgeDist);
  h += (hillsLarge + hillsSmall) * shoreMask;

  // ----------------------------------------------------------------
  // Active Volcano (NW highlands, base diameter 300m, peak ~245m)
  // ----------------------------------------------------------------
  const vx = x - VOLCANO_POS.x;
  const vz = z - VOLCANO_POS.z;
  const vd = Math.hypot(vx, vz);
  if (vd < VOLCANO_BASE_RADIUS + 40) {
    const vn = Math.max(0, 1.0 - vd / VOLCANO_BASE_RADIUS);
    // Concave volcanic cone profile
    let cone = Math.pow(vn, 1.45) * 238;
    // Slight radial ridges / lava flutes on the flanks
    const vAngle = Math.atan2(vz, vx);
    const flutes = Math.sin(vAngle * 9.0 + fbm(x * 0.02, z * 0.02, 2) * 2.5) * 5.5;
    cone += flutes * vn * (1.0 - vn) * 3.0;
    cone += (ridgedFbm(x * 0.016, z * 0.016, 3) - 0.4) * 12 * vn;

    // Crater scoop at the peak
    if (vd < VOLCANO_CRATER_RADIUS + 14) {
      const craterFactor = 1.0 - smoothstep(VOLCANO_CRATER_RADIUS * 0.55, VOLCANO_CRATER_RADIUS + 14, vd);
      cone -= craterFactor * 48;
    }
    h += Math.max(0, cone);
  }

  // ----------------------------------------------------------------
  // Snowy Mountain Range 1 (NE highlands, spanning ~400m)
  // ----------------------------------------------------------------
  const r1Peaks = [
    { x: 115, z: -260, rad: 120, height: 155 },
    { x: 205, z: -205, rad: 135, height: 198 },
    { x: 275, z: -120, rad: 115, height: 148 },
    { x: 315, z: -45, rad: 90, height: 96 },
  ];
  for (const p of r1Peaks) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.rad) {
      const n = 1.0 - d / p.rad;
      const ridge = ridgedFbm(x * 0.014 + 4.0, z * 0.014 - 2.0, 4);
      h += Math.pow(n, 1.55) * p.height * (0.68 + 0.55 * ridge);
    }
  }

  // ----------------------------------------------------------------
  // Snowy Mountain Range 2 (West / SW ridge flanking the island)
  // ----------------------------------------------------------------
  const r2Peaks = [
    { x: -330, z: -55, rad: 112, height: 138 },
    { x: -295, z: 65, rad: 118, height: 156 },
    { x: -235, z: 175, rad: 100, height: 108 },
  ];
  for (const p of r2Peaks) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.rad) {
      const n = 1.0 - d / p.rad;
      const ridge = ridgedFbm(x * 0.015 - 7.1, z * 0.015 + 3.4, 4);
      h += Math.pow(n, 1.55) * p.height * (0.66 + 0.56 * ridge);
    }
  }

  // ----------------------------------------------------------------
  // Gentle Coastal Slope down to Sandy Beach & Uncrossable Ocean
  // ----------------------------------------------------------------
  const beachT = smoothstep(-24, 92, edgeDist);
  const seabed = -14 + 14 * smoothstep(-85, 0, edgeDist);
  h = seabed * (1.0 - beachT) + h * beachT;

  // Flatten the sandy beach transition nicely around sea level
  if (edgeDist > -6 && edgeDist < 38) {
    const bFactor = smoothstep(-6, 18, edgeDist) * (1.0 - smoothstep(18, 38, edgeDist));
    h = h * (1.0 - bFactor * 0.55) + 1.2 * (bFactor * 0.55);
  }

  // Carve sheltered Harbor Bay water
  if (harborCarve > 0.001) {
    const bayFloor = -5.2;
    h = h * (1.0 - harborCarve * 0.92) + bayFloor * (harborCarve * 0.92);
  }

  // ----------------------------------------------------------------
  // Curving River Bed & Raised Bank Carving (guarantees banks ALWAYS meet the water edge!)
  // ----------------------------------------------------------------
  if (z > -270 && z < 460 && Math.abs(x) < 135) {
    const rq = queryRiver(x, z);
    const bankOuter = rq.width + 26;
    if (rq.dist < bankOuter) {
      const waterY = getRiverWaterHeight(rq.t);
      const bedY = waterY - 3.8;     // deep enough to wade & submerge with bubbles
      const rimY = waterY + 1.6;     // firm riverbank strictly ABOVE the water edge!

      if (rq.dist < rq.width * 0.42) {
        // Deep flat center channel
        h = bedY;
      } else if (rq.dist < rq.width * 0.68) {
        // Crisp sloped bank rising from riverbed straight through water surface up to rimY
        const tBank = smoothstep(rq.width * 0.42, rq.width * 0.68, rq.dist);
        h = bedY * (1.0 - tBank) + rimY * tBank;
      } else {
        // Smooth blend from raised bank rim back into natural surrounding terrain
        const tOuter = smoothstep(rq.width * 0.68, bankOuter, rq.dist);
        h = rimY * (1.0 - tOuter) + h * tOuter;
      }
    }
  }

  return h;
}

/**
 * Compute surface normal via central finite differences
 */
export function getTerrainNormal(x, z, target = new THREE.Vector3()) {
  const eps = 1.2;
  const hL = getTerrainHeight(x - eps, z);
  const hR = getTerrainHeight(x + eps, z);
  const hD = getTerrainHeight(x, z - eps);
  const hU = getTerrainHeight(x, z + eps);
  return target.set(hL - hR, 2 * eps, hD - hU).normalize();
}

/**
 * Returns approximate water surface Y for the river at a given normalized curve param t
 */
export function getRiverWaterHeight(t) {
  const pt = riverCurve.getPoint(t);
  const faultZ = getFaultZ(pt.x);
  const df = pt.z - faultZ;
  // Upper section slopes gently from ~18.5m down to 16.0m; drops dramatically at cliff lip (df -9..2)
  // Lower section sits low and natural (1.6m down to 0.08m at harbor mouth) so it never floats above the lower basin
  if (df < -9) {
    return 16.0 + Math.min(2.5, Math.max(0, (-(df + 9)) * 0.008));
  } else if (df > 2) {
    const lowerT = smoothstep(2, 430, df);
    return 1.6 * (1.0 - lowerT) + 0.08 * lowerT;
  } else {
    const dropT = smoothstep(-9, 2, df);
    return 16.0 * (1.0 - dropT) + 1.6 * dropT;
  }
}

/**
 * Returns the water surface height at (x, z) if inside the river or ocean, otherwise null.
 */
export function getWaterSurfaceAt(x, z) {
  if (z > -270 && z < 460 && Math.abs(x) < 135) {
    const rq = queryRiver(x, z);
    if (rq.dist < rq.width * 0.85) {
      return getRiverWaterHeight(rq.t);
    }
  }
  if (getTerrainHeight(x, z) < SEA_LEVEL + 0.05) {
    return SEA_LEVEL;
  }
  return null;
}

// Exact rendered mesh height grid (single source of truth for player ground collision)
const TERRAIN_SIZE = 1140;
const TERRAIN_SEGMENTS = 220;
const TERRAIN_STRIDE = TERRAIN_SEGMENTS + 1;
let terrainGridY = null;

/**
 * Sample the exact rendered triangle height of the terrain mesh at (x, z).
 * Prevents ever stepping inside a hill due to coarse-grid vs continuous-math mismatch.
 */
export function getRenderedTerrainHeight(x, z) {
  if (!terrainGridY) return getTerrainHeight(x, z);

  const half = TERRAIN_SIZE * 0.5;
  const fx = ((x + half) / TERRAIN_SIZE) * TERRAIN_SEGMENTS;
  const fz = ((z + half) / TERRAIN_SIZE) * TERRAIN_SEGMENTS;

  if (fx < 0 || fx >= TERRAIN_SEGMENTS || fz < 0 || fz >= TERRAIN_SEGMENTS) {
    return getTerrainHeight(x, z);
  }

  const ix = Math.floor(fx);
  const iz = Math.floor(fz);
  const tx = fx - ix;
  const tz = fz - iz;

  const row0 = iz * TERRAIN_STRIDE;
  const row1 = (iz + 1) * TERRAIN_STRIDE;
  const h00 = terrainGridY[row0 + ix];
  const h10 = terrainGridY[row0 + ix + 1];
  const h01 = terrainGridY[row1 + ix];
  const h11 = terrainGridY[row1 + ix + 1];

  // Match PlaneGeometry triangle diagonal split: (h00, h01, h10) and (h01, h11, h10)
  if (tx + tz <= 1.0) {
    return h00 + (h10 - h00) * tx + (h01 - h00) * tz;
  }
  return h11 + (h01 - h11) * (1.0 - tx) + (h10 - h11) * (1.0 - tz);
}

/**
 * Build the complete Stage 1 terrain, ocean, river, waterfall, and volcano atmosphere
 */
export function buildTerrain(scene) {
  const SIZE = TERRAIN_SIZE;
  const SEGMENTS = TERRAIN_SEGMENTS;

  const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEGMENTS, SEGMENTS);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  terrainGridY = new Float32Array(pos.count);

  const tmpColor = new THREE.Color();
  const cDeepSand = new THREE.Color(0x8e8363);
  const cBeach = new THREE.Color(0xdcc797);
  const cGrassLow = new THREE.Color(0x5d8b41);
  const cGrassHigh = new THREE.Color(0x4b7438);
  const cHighland = new THREE.Color(0x6b7054);
  const cCliff = new THREE.Color(0x595755);
  const cVolcanoRock = new THREE.Color(0x2d292a);
  const cLavaGlow = new THREE.Color(0xe65319);
  const cSnow = new THREE.Color(0xeef3f8);
  const cRiverbed = new THREE.Color(0x46514b);

  // Pass 1: heights (also cache into terrainGridY for exact triangle collision)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const hy = getTerrainHeight(x, z);
    pos.setY(i, hy);
    terrainGridY[i] = hy;
  }
  geo.computeVertexNormals();
  const normals = geo.attributes.normal;

  // Pass 2: vertex colors based on elevation, slope, volcano proximity & river
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ny = normals.getY(i); // 1 = flat, 0 = vertical cliff

    const vd = Math.hypot(x - VOLCANO_POS.x, z - VOLCANO_POS.z);
    const isVolcano = vd < VOLCANO_BASE_RADIUS + 20;

    // Base biome color by elevation
    if (y < -1.0) {
      tmpColor.copy(cDeepSand);
    } else if (y < 3.4) {
      const t = smoothstep(-0.5, 3.4, y);
      tmpColor.copy(cBeach).lerp(cGrassLow, smoothstep(2.0, 3.6, y) * t);
    } else if (y < 24) {
      const t = smoothstep(3.4, 24, y);
      tmpColor.copy(cGrassLow).lerp(cGrassHigh, t);
    } else if (y < 78) {
      const t = smoothstep(24, 78, y);
      tmpColor.copy(cGrassHigh).lerp(cHighland, t);
    } else if (y < 105) {
      const t = smoothstep(78, 105, y);
      tmpColor.copy(cHighland).lerp(cCliff, t);
    } else {
      tmpColor.copy(cCliff);
    }

    // Subtle organic variation
    const nVar = (fbm(x * 0.035, z * 0.035, 2) - 0.5) * 0.08;
    tmpColor.offsetHSL(nVar * 0.25, nVar * 0.3, nVar);

    // Steep slopes become exposed rock/cliff face
    const cliffBlend = 1.0 - smoothstep(0.68, 0.88, ny);
    if (cliffBlend > 0.01) {
      tmpColor.lerp(cCliff, cliffBlend * 0.92);
    }

    // Volcano basalt & ash coating + subtle glowing fissures near crater
    if (isVolcano) {
      const vBlend = 1.0 - smoothstep(VOLCANO_BASE_RADIUS * 0.6, VOLCANO_BASE_RADIUS + 18, vd);
      tmpColor.lerp(cVolcanoRock, vBlend * 0.95);

      // Glowing ember streaks descending from crater rim
      if (y > 95) {
        const ang = Math.atan2(z - VOLCANO_POS.z, x - VOLCANO_POS.x);
        const fissure = Math.pow(Math.max(0, Math.sin(ang * 7.0 + y * 0.04)), 14);
        const craterGlow = 1.0 - smoothstep(14, VOLCANO_CRATER_RADIUS + 10, vd);
        const glowAmt = Math.min(1, fissure * smoothstep(110, 175, y) * 0.85 + craterGlow * 0.9);
        if (glowAmt > 0.02) {
          tmpColor.lerp(cLavaGlow, glowAmt);
        }
      }
    }

    // Snow caps on the 2 mountain ranges (excluded from active volcano)
    if (!isVolcano || vd > VOLCANO_BASE_RADIUS - 15) {
      const snowLine = 74 + (fbm(x * 0.025, z * 0.025, 2) - 0.5) * 18;
      const snowHeight = smoothstep(snowLine, snowLine + 24, y);
      const snowSlope = smoothstep(0.45, 0.78, ny);
      const snowAmt = snowHeight * snowSlope;
      if (snowAmt > 0.01) {
        tmpColor.lerp(cSnow, snowAmt);
      }
    }

    // Dark riverbed stones under curving river
    if (z > -270 && z < 460 && Math.abs(x) < 120) {
      const rq = queryRiver(x, z);
      if (rq.dist < rq.width * 0.78) {
        const rb = 1.0 - smoothstep(rq.width * 0.35, rq.width * 0.78, rq.dist);
        tmpColor.lerp(cRiverbed, rb * 0.7);
      }
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.02,
    flatShading: false,
  });

  const terrainMesh = new THREE.Mesh(geo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  terrainMesh.name = 'island_terrain';
  scene.add(terrainMesh);

  // ------------------------------------------------------------------
  // Vast Ocean Boundary
  // ------------------------------------------------------------------
  const oceanGeo = new THREE.CircleGeometry(2200, 96);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x0e5e88,
    roughness: 0.18,
    metalness: 0.15,
    transparent: true,
    opacity: 0.9,
  });
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = SEA_LEVEL;
  oceanMesh.name = 'ocean';
  scene.add(oceanMesh);

  // Subtle foaming shoreline ring visual (gentle tint below sea level)
  const shallowGeo = new THREE.RingGeometry(425, 520, 72);
  shallowGeo.rotateX(-Math.PI / 2);
  const shallowMat = new THREE.MeshBasicMaterial({
    color: 0x39a4b8,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const shallowMesh = new THREE.Mesh(shallowGeo, shallowMat);
  shallowMesh.position.y = SEA_LEVEL + 0.06;
  scene.add(shallowMesh);

  // ------------------------------------------------------------------
  // Curving Animated River Ribbon (with procedural flow texture)
  // ------------------------------------------------------------------
  const riverCanvas = document.createElement('canvas');
  riverCanvas.width = 128;
  riverCanvas.height = 256;
  const rctx = riverCanvas.getContext('2d');
  rctx.fillStyle = '#1b7db3';
  rctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 65; i++) {
    const rx = Math.random() * 128;
    const ry = Math.random() * 256;
    const radX = 3 + Math.random() * 6;
    const radY = 18 + Math.random() * 40;
    const g = rctx.createRadialGradient(rx, ry, 0, rx, ry, radY);
    const alpha = Math.random() > 0.35 ? 0.28 : 0.38;
    g.addColorStop(0, `rgba(185, 238, 255, ${alpha})`);
    g.addColorStop(1, 'rgba(27, 125, 179, 0)');
    rctx.save();
    rctx.translate(rx, ry);
    rctx.scale(radX / radY, 1);
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(0, 0, radY, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();
  }
  const riverTex = new THREE.CanvasTexture(riverCanvas);
  riverTex.wrapS = THREE.RepeatWrapping;
  riverTex.wrapT = THREE.RepeatWrapping;
  riverTex.repeat.set(1, 24);

  const { geo: riverMeshGeo, upperLipY, plungePoolY } = buildRiverGeometry(riverSamplePts);
  const riverMat = new THREE.MeshStandardMaterial({
    map: riverTex,
    color: 0x3db7f0,
    emissive: 0x0a3c58,
    emissiveIntensity: 0.22,
    roughness: 0.14,
    metalness: 0.14,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
  });
  const riverMesh = new THREE.Mesh(riverMeshGeo, riverMat);
  riverMesh.name = 'curving_river';
  scene.add(riverMesh);

  // ------------------------------------------------------------------
  // Waterfall Cascade Sheet & Foam Splash Particles
  // ------------------------------------------------------------------
  const wfCanvas = document.createElement('canvas');
  wfCanvas.width = 128;
  wfCanvas.height = 256;
  const wctx = wfCanvas.getContext('2d');
  const grad = wctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#c8f2ff');
  grad.addColorStop(0.5, '#59b9e6');
  grad.addColorStop(1, '#e8fbff');
  wctx.fillStyle = grad;
  wctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 65; i++) {
    wctx.fillStyle = 'rgba(255,255,255,0.48)';
    wctx.fillRect(Math.random() * 128, Math.random() * 256, 3 + Math.random() * 7, 25 + Math.random() * 55);
  }
  const wfTex = new THREE.CanvasTexture(wfCanvas);
  wfTex.wrapS = THREE.RepeatWrapping;
  wfTex.wrapT = THREE.RepeatWrapping;
  wfTex.repeat.set(1, 2);

  const wfFaultZ = getFaultZ(0);
  const wfTopY = Math.max(plungePoolY + 3.0, upperLipY + 0.05);
  const wfBottomY = Math.max(SEA_LEVEL + 0.1, plungePoolY - 0.35);
  const wfHeight = wfTopY - wfBottomY;
  const wfGeo = new THREE.PlaneGeometry(28, wfHeight, 12, 12);
  // Subtle outward curve so the waterfall arches naturally off the cliff
  const wfPos = wfGeo.attributes.position;
  for (let i = 0; i < wfPos.count; i++) {
    const py = wfPos.getY(i);
    const norm = (wfHeight * 0.5 - py) / wfHeight; // 0 top, 1 bottom
    wfPos.setZ(i, Math.sin(norm * Math.PI * 0.5) * 4.5 + norm * 2.2);
  }
  wfGeo.computeVertexNormals();

  const wfMat = new THREE.MeshStandardMaterial({
    map: wfTex,
    emissive: 0x76c7eb,
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 0.86,
    roughness: 0.2,
    side: THREE.DoubleSide,
  });
  const waterfallMesh = new THREE.Mesh(wfGeo, wfMat);
  waterfallMesh.position.set(0, (wfTopY + wfBottomY) * 0.5, wfFaultZ - 4.2);
  waterfallMesh.name = 'waterfall';
  scene.add(waterfallMesh);

  // Waterfall splash / mist particles
  const splashCount = 140;
  const splashPositions = new Float32Array(splashCount * 3);
  const splashVelocities = new Float32Array(splashCount * 3);
  for (let i = 0; i < splashCount; i++) {
    resetSplashParticle(i, splashPositions, splashVelocities, wfFaultZ + 5.5);
  }
  // Soft circular sprite texture so waterfall mist & volcano vapor never look like squares
  const puffCanvas = document.createElement('canvas');
  puffCanvas.width = 64;
  puffCanvas.height = 64;
  const pctx = puffCanvas.getContext('2d');
  const pg = pctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  pg.addColorStop(0, 'rgba(255,255,255,0.95)');
  pg.addColorStop(0.5, 'rgba(255,255,255,0.45)');
  pg.addColorStop(1, 'rgba(255,255,255,0.0)');
  pctx.fillStyle = pg;
  pctx.fillRect(0, 0, 64, 64);
  const puffTex = new THREE.CanvasTexture(puffCanvas);

  const splashGeo = new THREE.BufferGeometry();
  splashGeo.setAttribute('position', new THREE.BufferAttribute(splashPositions, 3));
  const splashMat = new THREE.PointsMaterial({
    map: puffTex,
    color: 0xe6f9ff,
    size: 4.5,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const splashPoints = new THREE.Points(splashGeo, splashMat);
  splashPoints.name = 'waterfall_splash';
  scene.add(splashPoints);

  // ------------------------------------------------------------------
  // Volcano Lava Crater Pool + Warm Glow + Thermal Vapor Wisps
  // ------------------------------------------------------------------
  const lavaGeo = new THREE.CircleGeometry(24, 24);
  lavaGeo.rotateX(-Math.PI / 2);
  const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f });
  const lavaPool = new THREE.Mesh(lavaGeo, lavaMat);
  lavaPool.position.set(VOLCANO_POS.x, getTerrainHeight(VOLCANO_POS.x, VOLCANO_POS.z) + 1.8, VOLCANO_POS.z);
  scene.add(lavaPool);

  const volcanoLight = new THREE.PointLight(0xff5511, 28, 240, 1.4);
  volcanoLight.position.set(VOLCANO_POS.x, lavaPool.position.y + 18, VOLCANO_POS.z);
  scene.add(volcanoLight);

  const vaporCount = 65;
  const vaporPos = new Float32Array(vaporCount * 3);
  const vaporSpeed = new Float32Array(vaporCount);
  for (let i = 0; i < vaporCount; i++) {
    resetVaporParticle(i, vaporPos, vaporSpeed, lavaPool.position.y);
    vaporPos[i * 3 + 1] += Math.random() * 90;
  }
  const vaporGeo = new THREE.BufferGeometry();
  vaporGeo.setAttribute('position', new THREE.BufferAttribute(vaporPos, 3));
  const vaporMat = new THREE.PointsMaterial({
    map: puffTex,
    color: 0xd9cfc9,
    size: 22,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const vaporPoints = new THREE.Points(vaporGeo, vaporMat);
  vaporPoints.name = 'volcano_vapor';
  scene.add(vaporPoints);

  // Return update hook for animated water, waterfall, splash & volcano vapor
  function update(dt, elapsed) {
    // Scroll river current downstream
    riverTex.offset.y -= dt * 0.42;

    // Scroll waterfall sheet downward
    wfTex.offset.y += dt * 1.15;

    // Animate waterfall splash mist
    const sp = splashGeo.attributes.position.array;
    for (let i = 0; i < splashCount; i++) {
      const i3 = i * 3;
      sp[i3] += splashVelocities[i3] * dt;
      sp[i3 + 1] += splashVelocities[i3 + 1] * dt;
      sp[i3 + 2] += splashVelocities[i3 + 2] * dt;
      splashVelocities[i3 + 1] -= 9.5 * dt; // gentle gravity
      if (sp[i3 + 1] < 2.2) {
        resetSplashParticle(i, sp, splashVelocities, wfFaultZ + 5.5);
      }
    }
    splashGeo.attributes.position.needsUpdate = true;

    // Subtle ocean bob
    oceanMesh.position.y = SEA_LEVEL + Math.sin(elapsed * 0.6) * 0.14;

    // Subtle volcano light flicker & rising vapor wisps
    volcanoLight.intensity = 24 + Math.sin(elapsed * 2.7) * 5 + Math.sin(elapsed * 6.1) * 2.5;
    const vp = vaporGeo.attributes.position.array;
    for (let i = 0; i < vaporCount; i++) {
      const i3 = i * 3;
      vp[i3 + 1] += vaporSpeed[i] * dt;
      vp[i3] += Math.sin(elapsed * 0.4 + i) * 1.8 * dt;
      vp[i3 + 2] += Math.cos(elapsed * 0.35 + i) * 1.2 * dt;
      if (vp[i3 + 1] > lavaPool.position.y + 115) {
        resetVaporParticle(i, vp, vaporSpeed, lavaPool.position.y);
      }
    }
    vaporGeo.attributes.position.needsUpdate = true;
  }

  return {
    terrainMesh,
    oceanMesh,
    riverMesh,
    waterfallMesh,
    update,
  };
}

function buildRiverGeometry(pts) {
  const count = pts.length;
  const positions = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const indices = [];

  let upperLipIdx = 0;
  let plungeIdx = count - 1;
  let upperLipY = 18.2;
  let plungePoolY = 4.8;

  for (let i = 0; i < count; i++) {
    const p = pts[i];
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(count - 1, i + 1)];
    const tx = next.x - prev.x;
    const tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;

    const t = i / (count - 1);
    const channelW = 19.0 + t * 14.0;
    // Match halfW strictly to the rising bank zone (0.60 * width < 0.68 rim) so water edges bury into solid ground
    let halfW = channelW * 0.60;
    const poolDist = Math.hypot(p.x, p.z - 10);
    if (poolDist < 40) {
      halfW += (1 - poolDist / 40) * 9.0;
    }

    const wy = getRiverWaterHeight(t);
    const df = p.z - getFaultZ(p.x);
    if (df < -2) {
      upperLipIdx = i;
      upperLipY = wy;
    }
    if (df > 8 && plungeIdx === count - 1) {
      plungeIdx = i;
      plungePoolY = wy;
    }

    const vIdx = i * 2;
    positions[vIdx * 3] = p.x - nx * halfW;
    positions[vIdx * 3 + 1] = wy;
    positions[vIdx * 3 + 2] = p.z - nz * halfW;

    positions[(vIdx + 1) * 3] = p.x + nx * halfW;
    positions[(vIdx + 1) * 3 + 1] = wy;
    positions[(vIdx + 1) * 3 + 2] = p.z + nz * halfW;

    uvs[vIdx * 2] = 0;
    uvs[vIdx * 2 + 1] = t;
    uvs[(vIdx + 1) * 2] = 1;
    uvs[(vIdx + 1) * 2 + 1] = t;

    if (i < count - 1) {
      const a = vIdx;
      const b = vIdx + 1;
      const c = vIdx + 2;
      const d = vIdx + 3;
      // Counter-clockwise winding when viewed from above (+Y normal)
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, upperLipY, plungePoolY };
}

function resetSplashParticle(i, pos, vel, baseZ) {
  const i3 = i * 3;
  pos[i3] = (Math.random() - 0.5) * 20;
  pos[i3 + 1] = 3.2 + Math.random() * 2.5;
  pos[i3 + 2] = baseZ + (Math.random() - 0.5) * 9;
  vel[i3] = (Math.random() - 0.5) * 6.5;
  vel[i3 + 1] = 4.0 + Math.random() * 7.5;
  vel[i3 + 2] = 2.0 + Math.random() * 5.5;
}

function resetVaporParticle(i, pos, speed, baseY) {
  const i3 = i * 3;
  pos[i3] = VOLCANO_POS.x + (Math.random() - 0.5) * 28;
  pos[i3 + 1] = baseY + 2 + Math.random() * 10;
  pos[i3 + 2] = VOLCANO_POS.z + (Math.random() - 0.5) * 28;
  speed[i] = 5.5 + Math.random() * 7.0;
}
