import * as THREE from 'three';
import {
  getTerrainHeight,
  getTerrainNormal,
  queryRiver,
  VOLCANO_POS,
  VOLCANO_BASE_RADIUS,
  HARBOR_POS,
  SEA_LEVEL,
} from './_terrain.js?v=18';

/**
 * Simple deterministic PRNG (Mulberry32) so island flora stays consistent every reload
 */
function createRng(seed = 421337) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Build a fluted low-poly conifer tier matching the Stage 2 pine blueprint
 */
function createPineTierGeo(radius, height, radialSegments = 9, droop = 0.22) {
  const geo = new THREE.ConeGeometry(radius, height, radialSegments, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    // Flare every alternate vertex on the bottom skirt slightly outward/downward for scalloped boughs
    if (y < -height * 0.35 && r > 0.05) {
      const ang = Math.atan2(z, x);
      const wave = 1.0 + 0.16 * Math.sin(ang * radialSegments * 0.5);
      pos.setX(i, x * wave);
      pos.setZ(i, z * wave);
      pos.setY(i, y - droop * (wave - 1.0) * 3.0);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a faceted irregular low-poly rock geometry
 */
function createRockGeo(radius = 1, detail = 1, seedOffset = 0) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  const rng = createRng(991 + seedOffset * 137);
  // Subtle vertex jitter keyed by rounded position so shared vertices stay watertight
  const jitterMap = new Map();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const key = `${Math.round(x * 100)},${Math.round(y * 100)},${Math.round(z * 100)}`;
    let s = jitterMap.get(key);
    if (s === undefined) {
      s = 0.78 + rng() * 0.42;
      jitterMap.set(key, s);
    }
    // Slightly flatten bottom so rocks sit firmly in ground
    const yScale = y < 0 ? 0.62 : 0.88;
    pos.setXYZ(i, x * s, y * s * yScale, z * s);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to check if a spot is valid for natural placement
 */
function isNearRiver(x, z, padding = 10) {
  if (z > -275 && z < 465 && Math.abs(x) < 145) {
    const rq = queryRiver(x, z);
    if (rq.dist < rq.width * 0.82 + padding) return true;
  }
  return false;
}

function isNearHarbor(x, z, radius = 92) {
  return Math.hypot(x - HARBOR_POS.x, z - HARBOR_POS.z) < radius;
}

/**
 * Populate the 1km Apricot island with instanced low-poly pine trees,
 * broadleaf trees, bushes, and boulders/rocks (Quest 3 friendly draw call count).
 */
export function buildNature(scene, options = {}) {
  const spawnX = options.spawnX ?? 95;
  const spawnZ = options.spawnZ ?? 95;
  const rng = createRng(20261219);
  const tmpNormal = new THREE.Vector3();
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  const pineTransforms = [];
  const leafTransforms = [];
  const bushTransforms = [];
  const rockTransforms = [];

  const PINE_TARGET = 360;
  const LEAF_TARGET = 120;
  const BUSH_TARGET = 420;
  const ROCK_TARGET = 380;

  // ------------------------------------------------------------------
  // 1. Sample Pine Tree locations (meadows, lower hills, mountain foothills)
  // ------------------------------------------------------------------
  for (let attempt = 0; attempt < 4200 && pineTransforms.length < PINE_TARGET; attempt++) {
    const angle = rng() * Math.PI * 2;
    const rad = 28 + Math.sqrt(rng()) * 425;
    const x = Math.cos(angle) * rad;
    const z = Math.sin(angle) * rad;

    // Keep clear of spawn overlook sightline, river & harbor
    if (Math.hypot(x - spawnX, z - spawnZ) < 18) continue;
    if (isNearRiver(x, z, 12)) continue;
    if (isNearHarbor(x, z, 88)) continue;

    // Keep volcano cone free of trees
    const vd = Math.hypot(x - VOLCANO_POS.x, z - VOLCANO_POS.z);
    if (vd < VOLCANO_BASE_RADIUS - 12) continue;

    const y = getTerrainHeight(x, z);
    if (y < 3.8 || y > 72) continue; // above beach, below alpine snowline

    const ny = getTerrainNormal(x, z, tmpNormal).y;
    if (ny < 0.78) continue; // no trees on sheer cliffs

    // Natural clumping check (simple spacing so trunks don't fuse)
    const scale = 0.85 + rng() * 0.75;
    const rotY = rng() * Math.PI * 2;
    pineTransforms.push({ x, y: y - 0.35, z, scale, rotY, tiltX: (rng() - 0.5) * 0.05, tiltZ: (rng() - 0.5) * 0.05 });
  }

  // ------------------------------------------------------------------
  // 2. Sample Broadleaf / Oak Trees (lower sunny meadows & near valley)
  // ------------------------------------------------------------------
  for (let attempt = 0; attempt < 2400 && leafTransforms.length < LEAF_TARGET; attempt++) {
    const angle = rng() * Math.PI * 2;
    const rad = 25 + Math.sqrt(rng()) * 390;
    const x = Math.cos(angle) * rad;
    const z = Math.sin(angle) * rad;

    if (Math.hypot(x - spawnX, z - spawnZ) < 18) continue;
    if (isNearRiver(x, z, 13)) continue;
    if (isNearHarbor(x, z, 90)) continue;
    if (Math.hypot(x - VOLCANO_POS.x, z - VOLCANO_POS.z) < VOLCANO_BASE_RADIUS) continue;

    const y = getTerrainHeight(x, z);
    if (y < 4.0 || y > 34) continue; // prefer lush lower & mid meadows

    const ny = getTerrainNormal(x, z, tmpNormal).y;
    if (ny < 0.82) continue;

    const scale = 0.85 + rng() * 0.65;
    leafTransforms.push({ x, y: y - 0.3, z, scale, rotY: rng() * Math.PI * 2 });
  }

  // ------------------------------------------------------------------
  // 3. Sample Bushes (meadows, riverbanks, hillsides, near trees)
  // ------------------------------------------------------------------
  for (let attempt = 0; attempt < 3600 && bushTransforms.length < BUSH_TARGET; attempt++) {
    let x, z;
    // Cluster ~40% of bushes near existing trees for natural woodland undergrowth
    if (rng() < 0.42 && pineTransforms.length > 0) {
      const host = pineTransforms[Math.floor(rng() * pineTransforms.length)];
      const a = rng() * Math.PI * 2;
      const d = 2.8 + rng() * 6.5;
      x = host.x + Math.cos(a) * d;
      z = host.z + Math.sin(a) * d;
    } else {
      const angle = rng() * Math.PI * 2;
      const rad = 22 + Math.sqrt(rng()) * 425;
      x = Math.cos(angle) * rad;
      z = Math.sin(angle) * rad;
    }

    if (Math.hypot(x - spawnX, z - spawnZ) < 8) continue;
    if (isNearRiver(x, z, 3.5)) continue;
    if (isNearHarbor(x, z, 72)) continue;
    if (Math.hypot(x - VOLCANO_POS.x, z - VOLCANO_POS.z) < VOLCANO_BASE_RADIUS - 28) continue;

    const y = getTerrainHeight(x, z);
    if (y < 3.2 || y > 58) continue;
    if (getTerrainNormal(x, z, tmpNormal).y < 0.74) continue;

    const scale = 0.65 + rng() * 0.95;
    bushTransforms.push({
      x,
      y: y - 0.18,
      z,
      scaleX: scale * (0.9 + rng() * 0.35),
      scaleY: scale * (0.7 + rng() * 0.35),
      scaleZ: scale * (0.9 + rng() * 0.35),
      rotY: rng() * Math.PI * 2,
    });
  }

  // ------------------------------------------------------------------
  // 4. Sample Rocks & Boulders (riverbanks, cliffs, volcano flanks, base of trees, beach edges)
  // ------------------------------------------------------------------
  for (let attempt = 0; attempt < 3400 && rockTransforms.length < ROCK_TARGET; attempt++) {
    let x, z;
    const roll = rng();
    if (roll < 0.28 && pineTransforms.length > 0) {
      // Decorative base rocks like in the pine tree blueprint
      const host = pineTransforms[Math.floor(rng() * pineTransforms.length)];
      const a = rng() * Math.PI * 2;
      const d = 1.4 + rng() * 2.4;
      x = host.x + Math.cos(a) * d;
      z = host.z + Math.sin(a) * d;
    } else if (roll < 0.45) {
      // Volcanic basalt boulders around the volcano base
      const a = rng() * Math.PI * 2;
      const d = 78 + rng() * 92;
      x = VOLCANO_POS.x + Math.cos(a) * d;
      z = VOLCANO_POS.z + Math.sin(a) * d;
    } else {
      const a = rng() * Math.PI * 2;
      const d = 18 + Math.sqrt(rng()) * 448;
      x = Math.cos(a) * d;
      z = Math.sin(a) * d;
    }

    if (Math.hypot(x - spawnX, z - spawnZ) < 6) continue;
    // Allow rocks near riverbanks, just keep center channel clear
    if (z > -275 && z < 465 && Math.abs(x) < 140) {
      const rq = queryRiver(x, z);
      if (rq.dist < rq.width * 0.56) continue;
    }
    if (isNearHarbor(x, z, 55)) continue;

    const y = getTerrainHeight(x, z);
    if (y < SEA_LEVEL + 0.35 || y > 135) continue;
    if (getTerrainNormal(x, z, tmpNormal).y < 0.52) continue;

    const vd = Math.hypot(x - VOLCANO_POS.x, z - VOLCANO_POS.z);
    const isVolcanic = vd < VOLCANO_BASE_RADIUS + 10;
    const isSmall = roll < 0.28;
    const baseS = isSmall ? 0.4 + rng() * 0.55 : 0.75 + rng() * 2.1;

    rockTransforms.push({
      x,
      y: y - baseS * 0.25,
      z,
      scaleX: baseS * (0.85 + rng() * 0.5),
      scaleY: baseS * (0.65 + rng() * 0.55),
      scaleZ: baseS * (0.85 + rng() * 0.5),
      rotX: rng() * 0.4,
      rotY: rng() * Math.PI * 2,
      rotZ: rng() * 0.4,
      isVolcanic,
      isSnowy: !isVolcanic && y > 76,
    });
  }

  // ------------------------------------------------------------------
  // Build InstancedMeshes (minimal draw calls for locked 90 FPS on Quest 3)
  // ------------------------------------------------------------------
  const natureGroup = new THREE.Group();
  natureGroup.name = 'stage2_nature';

  // --- PINE TREES (flared trunk + 5 tiered low-poly conifer skirts) ---
  if (pineTransforms.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.32, 0.78, 3.6, 7);
    trunkGeo.translate(0, 1.8, 0);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x6b4b32,
      roughness: 0.95,
      flatShading: true,
    });
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, pineTransforms.length);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;

    const tierConfigs = [
      { r: 3.1, h: 2.8, y: 3.4, col: 0x3b6630 },
      { r: 2.65, h: 2.7, y: 4.9, col: 0x457335 },
      { r: 2.15, h: 2.6, y: 6.3, col: 0x4f803c },
      { r: 1.65, h: 2.5, y: 7.7, col: 0x588c42 },
      { r: 1.1, h: 2.3, y: 9.0, col: 0x64994a },
    ];

    const tierMeshes = tierConfigs.map((cfg, idx) => {
      const geo = createPineTierGeo(cfg.r, cfg.h, 9, 0.24);
      geo.translate(0, cfg.y, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.88,
        flatShading: true,
      });
      const im = new THREE.InstancedMesh(geo, mat, pineTransforms.length);
      im.castShadow = idx < 3;
      im.receiveShadow = true;
      im.userData.baseColor = cfg.col;
      return im;
    });

    pineTransforms.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.tiltX, p.rotY, p.tiltZ);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix);

      const hueShift = (rng() - 0.5) * 0.04;
      const litShift = (rng() - 0.5) * 0.08;
      tierMeshes.forEach((im, tIdx) => {
        dummy.rotation.set(p.tiltX, p.rotY + tIdx * 0.35, p.tiltZ);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        color.setHex(im.userData.baseColor).offsetHSL(hueShift, 0, litShift);
        im.setColorAt(i, color);
      });
    });

    trunkMesh.instanceMatrix.needsUpdate = true;
    natureGroup.add(trunkMesh);
    tierMeshes.forEach((im) => {
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      natureGroup.add(im);
    });
  }

  // --- BROADLEAF / OAK TREES (trunk + 2 layered low-poly canopy puffs) ---
  if (leafTransforms.length > 0) {
    const lTrunkGeo = new THREE.CylinderGeometry(0.28, 0.62, 4.2, 6);
    lTrunkGeo.translate(0, 2.1, 0);
    const lTrunkMat = new THREE.MeshStandardMaterial({
      color: 0x62442e,
      roughness: 0.95,
      flatShading: true,
    });
    const lTrunkMesh = new THREE.InstancedMesh(lTrunkGeo, lTrunkMat, leafTransforms.length);
    lTrunkMesh.castShadow = true;
    lTrunkMesh.receiveShadow = true;

    const canopyGeo1 = new THREE.IcosahedronGeometry(2.6, 1);
    canopyGeo1.scale(1.15, 0.85, 1.1);
    canopyGeo1.translate(0, 5.1, 0);

    const canopyGeo2 = new THREE.IcosahedronGeometry(1.75, 1);
    canopyGeo2.scale(1.05, 0.9, 1.0);
    canopyGeo2.translate(1.3, 4.5, 0.7);

    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      flatShading: true,
    });
    const canopy1 = new THREE.InstancedMesh(canopyGeo1, canopyMat, leafTransforms.length);
    const canopy2 = new THREE.InstancedMesh(canopyGeo2, canopyMat, leafTransforms.length);
    canopy1.castShadow = true;
    canopy1.receiveShadow = true;

    const palette = [0x4c8236, 0x5c913b, 0x6d9941, 0x417031];
    leafTransforms.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      lTrunkMesh.setMatrixAt(i, dummy.matrix);
      canopy1.setMatrixAt(i, dummy.matrix);
      canopy2.setMatrixAt(i, dummy.matrix);

      const baseHex = palette[Math.floor(rng() * palette.length)];
      color.setHex(baseHex).offsetHSL((rng() - 0.5) * 0.04, 0, (rng() - 0.5) * 0.06);
      canopy1.setColorAt(i, color);
      color.offsetHSL(0.01, 0, 0.06);
      canopy2.setColorAt(i, color);
    });

    lTrunkMesh.instanceMatrix.needsUpdate = true;
    canopy1.instanceMatrix.needsUpdate = true;
    canopy2.instanceMatrix.needsUpdate = true;
    canopy1.instanceColor.needsUpdate = true;
    canopy2.instanceColor.needsUpdate = true;
    natureGroup.add(lTrunkMesh, canopy1, canopy2);
  }

  // --- BUSHES & SHRUBS (faceted low-poly clusters) ---
  if (bushTransforms.length > 0) {
    const bushGeo = new THREE.IcosahedronGeometry(1.05, 1);
    bushGeo.scale(1.2, 0.72, 1.05);
    bushGeo.translate(0, 0.45, 0);
    const bushMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      flatShading: true,
    });
    const bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, bushTransforms.length);
    bushMesh.receiveShadow = true;

    const bPalette = [0x3d6e2e, 0x4b7f36, 0x588a3b, 0x628037];
    bushTransforms.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(0, b.rotY, 0);
      dummy.scale.set(b.scaleX, b.scaleY, b.scaleZ);
      dummy.updateMatrix();
      bushMesh.setMatrixAt(i, dummy.matrix);

      color.setHex(bPalette[Math.floor(rng() * bPalette.length)]).offsetHSL(0, 0, (rng() - 0.5) * 0.08);
      bushMesh.setColorAt(i, color);
    });

    bushMesh.instanceMatrix.needsUpdate = true;
    bushMesh.instanceColor.needsUpdate = true;
    natureGroup.add(bushMesh);
  }

  // --- ROCKS & BOULDERS (faceted granite, volcanic basalt & alpine snow-dusted) ---
  if (rockTransforms.length > 0) {
    const rockGeo = createRockGeo(1.0, 1, 1);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0.03,
      flatShading: true,
    });
    const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rockTransforms.length);
    rockMesh.castShadow = true;
    rockMesh.receiveShadow = true;

    rockTransforms.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(r.rotX, r.rotY, r.rotZ);
      dummy.scale.set(r.scaleX, r.scaleY, r.scaleZ);
      dummy.updateMatrix();
      rockMesh.setMatrixAt(i, dummy.matrix);

      if (r.isVolcanic) {
        color.setHex(0x3a3435).offsetHSL(0, 0, (rng() - 0.5) * 0.08);
      } else if (r.isSnowy) {
        color.setHex(0xadb5bd).offsetHSL(0, 0, (rng() - 0.5) * 0.08);
      } else {
        color.setHex(0x7c7a74).offsetHSL(0.02, -0.02, (rng() - 0.5) * 0.14);
      }
      rockMesh.setColorAt(i, color);
    });

    rockMesh.instanceMatrix.needsUpdate = true;
    rockMesh.instanceColor.needsUpdate = true;
    natureGroup.add(rockMesh);
  }

  scene.add(natureGroup);

  // Build lightweight 2D circular colliders for tree trunks & larger boulders
  const colliders = [];
  for (const p of pineTransforms) {
    colliders.push({ x: p.x, z: p.z, r: 0.72 * p.scale });
  }
  for (const l of leafTransforms) {
    colliders.push({ x: l.x, z: l.z, r: 0.58 * l.scale });
  }
  for (const r of rockTransforms) {
    const rad = Math.max(r.scaleX, r.scaleZ) * 0.78;
    if (rad >= 0.65) {
      colliders.push({ x: r.x, z: r.z, r: rad });
    }
  }

  return {
    natureGroup,
    colliders,
    counts: {
      pines: pineTransforms.length,
      broadleaf: leafTransforms.length,
      bushes: bushTransforms.length,
      rocks: rockTransforms.length,
    },
  };
}
