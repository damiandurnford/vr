import * as THREE from 'three';
import { getRenderedTerrainHeight, SEA_LEVEL } from './_terrain.js?v=18';

/**
 * Axis-aligned box collider helper (matches _core.js push-out resolver)
 */
function makeBoxCollider(cx, cz, halfW, halfD) {
  return {
    type: 'box',
    minX: cx - halfW,
    maxX: cx + halfW,
    minZ: cz - halfD,
    maxZ: cz + halfD,
  };
}

/**
 * Helper to create a wall segment with an optional window cutout.
 * Coordinates are local to the building (origin at floor center).
 * axis = 'x' means wall runs along X (thickness along Z)
 * axis = 'z' means wall runs along Z (thickness along X)
 */
function addSolidWall(parent, mat, cx, cy, cz, w, h, d, castShadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(cx, cy, cz);
  m.castShadow = castShadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Build a framed see-through window pane spanning a wall opening
 */
function addWindowPane(parent, frameMat, glassMat, cx, cy, cz, w, h, alongX = true) {
  const t = 0.08;
  const gW = alongX ? w : 0.05;
  const gD = alongX ? 0.05 : w;
  const pane = new THREE.Mesh(new THREE.BoxGeometry(gW, h, gD), glassMat);
  pane.position.set(cx, cy, cz);
  parent.add(pane);

  // Outer trim rails
  if (alongX) {
    addSolidWall(parent, frameMat, cx, cy + h * 0.5, cz, w + 0.16, t, 0.24, false);
    addSolidWall(parent, frameMat, cx, cy - h * 0.5, cz, w + 0.16, t, 0.24, false);
    addSolidWall(parent, frameMat, cx - w * 0.5, cy, cz, t, h, 0.22, false);
    addSolidWall(parent, frameMat, cx + w * 0.5, cy, cz, t, h, 0.22, false);
    // Center mullion cross
    addSolidWall(parent, frameMat, cx, cy, cz, 0.05, h, 0.14, false);
    addSolidWall(parent, frameMat, cx, cy, cz, w, 0.05, 0.14, false);
  } else {
    addSolidWall(parent, frameMat, cx, cy + h * 0.5, cz, 0.24, t, w + 0.16, false);
    addSolidWall(parent, frameMat, cx, cy - h * 0.5, cz, 0.24, t, w + 0.16, false);
    addSolidWall(parent, frameMat, cx, cy, cz - w * 0.5, 0.22, h, t, false);
    addSolidWall(parent, frameMat, cx, cy, cz + w * 0.5, 0.22, h, t, false);
    addSolidWall(parent, frameMat, cx, cy, cz, 0.14, h, 0.05, false);
    addSolidWall(parent, frameMat, cx, cy, cz, 0.14, 0.05, w, false);
  }
}

/**
 * Build a gabled pitched roof over a building centered at (0, wallH, 0)
 */
function addPitchedRoof(parent, roofMat, gableMat, width, depth, wallH, ridgeH, overhang = 0.65) {
  const halfW = width * 0.5 + overhang;
  const halfD = depth * 0.5 + overhang;
  const slopeLen = Math.hypot(halfW, ridgeH);
  const slopeAng = Math.atan2(ridgeH, halfW);

  // Two sloped roof planes
  const leftSlope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.24, halfD * 2), roofMat);
  leftSlope.position.set(-halfW * 0.5, wallH + ridgeH * 0.5, 0);
  leftSlope.rotation.z = slopeAng;
  leftSlope.castShadow = true;
  leftSlope.receiveShadow = true;
  parent.add(leftSlope);

  const rightSlope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.24, halfD * 2), roofMat);
  rightSlope.position.set(halfW * 0.5, wallH + ridgeH * 0.5, 0);
  rightSlope.rotation.z = -slopeAng;
  rightSlope.castShadow = true;
  rightSlope.receiveShadow = true;
  parent.add(rightSlope);

  // Front & back gable triangles
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-width * 0.5, 0);
  gableShape.lineTo(width * 0.5, 0);
  gableShape.lineTo(0, ridgeH);
  gableShape.closePath();

  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.28, bevelEnabled: false });
  const frontGable = new THREE.Mesh(gableGeo, gableMat);
  frontGable.position.set(0, wallH, depth * 0.5 - 0.28);
  frontGable.castShadow = true;
  frontGable.receiveShadow = true;
  parent.add(frontGable);

  const backGable = new THREE.Mesh(gableGeo, gableMat);
  backGable.position.set(0, wallH, -depth * 0.5);
  backGable.castShadow = true;
  backGable.receiveShadow = true;
  parent.add(backGable);
}

/**
 * Shared low-poly building constructor with real doorway & window openings,
 * transparent glass panes, swinging hinged door, stone foundation, and colliders.
 */
function createBuildingShell(cfg, mats) {
  const {
    name,
    x,
    z,
    width,
    depth,
    wallH = 3.4,
    ridgeH = 2.4,
    wallMat,
    roofMat,
    floorMat,
    doorSide = 'south', // 'south' (+Z) or 'north' (-Z)
  } = cfg;

  // Sample terrain around footprint corners so foundation sinks cleanly into any slope
  const hw = width * 0.5;
  const hd = depth * 0.5;
  const heights = [
    getRenderedTerrainHeight(x, z),
    getRenderedTerrainHeight(x - hw, z - hd),
    getRenderedTerrainHeight(x + hw, z - hd),
    getRenderedTerrainHeight(x - hw, z + hd),
    getRenderedTerrainHeight(x + hw, z + hd),
  ];
  const maxGround = Math.max(...heights);
  const floorY = Math.max(SEA_LEVEL + 1.8, maxGround + 0.18);

  const bGroup = new THREE.Group();
  bGroup.name = name;
  bGroup.position.set(x, floorY, z);

  // Sunk stone foundation plinth so no corner ever floats on coastal slopes
  const plinthH = 3.4;
  const foundation = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.35, plinthH, depth + 0.35),
    mats.stone
  );
  foundation.position.y = -plinthH * 0.5 - 0.04;
  foundation.receiveShadow = true;
  bGroup.add(foundation);

  // Interior floor slab
  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.08, 0.16, depth - 0.08),
    floorMat
  );
  floorMesh.position.y = -0.06;
  floorMesh.receiveShadow = true;
  bGroup.add(floorMesh);

  // Wooden front step right outside doorway
  const doorZSign = doorSide === 'north' ? -1 : 1;
  const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.28, 1.0), mats.darkWood);
  step.position.set(0, -0.18, doorZSign * (hd + 0.5));
  step.receiveShadow = true;
  bGroup.add(step);

  const wt = 0.28; // wall thickness
  const doorW = 1.45;
  const doorH = 2.25;
  const winW = 1.5;
  const winH = 1.25;
  const winBottom = 1.15;
  const winCenterY = winBottom + winH * 0.5;

  const colliders = [];

  // --- Front wall (with real doorway cutout) ---
  const frontZ = doorZSign * (hd - wt * 0.5);
  const sideSegW = (width - doorW) * 0.5;
  // Left & right of door
  addSolidWall(bGroup, wallMat, -(doorW * 0.5 + sideSegW * 0.5), wallH * 0.5, frontZ, sideSegW, wallH, wt);
  addSolidWall(bGroup, wallMat, +(doorW * 0.5 + sideSegW * 0.5), wallH * 0.5, frontZ, sideSegW, wallH, wt);
  // Header above door
  addSolidWall(bGroup, wallMat, 0, doorH + (wallH - doorH) * 0.5, frontZ, doorW, wallH - doorH, wt);
  // Door frame trim
  addSolidWall(bGroup, mats.darkWood, -doorW * 0.5, doorH * 0.5, frontZ, 0.14, doorH, wt + 0.08, false);
  addSolidWall(bGroup, mats.darkWood, +doorW * 0.5, doorH * 0.5, frontZ, 0.14, doorH, wt + 0.08, false);
  addSolidWall(bGroup, mats.darkWood, 0, doorH, frontZ, doorW + 0.22, 0.14, wt + 0.08, false);

  // Wall box colliders for left & right front wall (leaving doorway clear!)
  colliders.push(makeBoxCollider(x - (doorW * 0.5 + sideSegW * 0.5), z + frontZ, sideSegW * 0.5, wt * 0.5 + 0.05));
  colliders.push(makeBoxCollider(x + (doorW * 0.5 + sideSegW * 0.5), z + frontZ, sideSegW * 0.5, wt * 0.5 + 0.05));

  // --- Back wall (with centered see-through window) ---
  const backZ = -frontZ;
  const backSideW = (width - winW) * 0.5;
  addSolidWall(bGroup, wallMat, -(winW * 0.5 + backSideW * 0.5), wallH * 0.5, backZ, backSideW, wallH, wt);
  addSolidWall(bGroup, wallMat, +(winW * 0.5 + backSideW * 0.5), wallH * 0.5, backZ, backSideW, wallH, wt);
  addSolidWall(bGroup, wallMat, 0, winBottom * 0.5, backZ, winW, winBottom, wt);
  addSolidWall(bGroup, wallMat, 0, winBottom + winH + (wallH - winBottom - winH) * 0.5, backZ, winW, wallH - winBottom - winH, wt);
  addWindowPane(bGroup, mats.darkWood, mats.glass, 0, winCenterY, backZ, winW, winH, true);
  colliders.push(makeBoxCollider(x, z + backZ, hw, wt * 0.5 + 0.05));

  // --- Left & Right side walls (each with a see-through window) ---
  for (const side of [-1, 1]) {
    const wx = side * (hw - wt * 0.5);
    const sideBackLen = (depth - winW) * 0.5;
    addSolidWall(bGroup, wallMat, wx, wallH * 0.5, -(winW * 0.5 + sideBackLen * 0.5), wt, wallH, sideBackLen);
    addSolidWall(bGroup, wallMat, wx, wallH * 0.5, +(winW * 0.5 + sideBackLen * 0.5), wt, wallH, sideBackLen);
    addSolidWall(bGroup, wallMat, wx, winBottom * 0.5, 0, wt, winBottom, winW);
    addSolidWall(bGroup, wallMat, wx, winBottom + winH + (wallH - winBottom - winH) * 0.5, 0, wt, wallH - winBottom - winH, winW);
    addWindowPane(bGroup, mats.darkWood, mats.glass, wx, winCenterY, 0, winW, winH, false);
    colliders.push(makeBoxCollider(x + wx, z, wt * 0.5 + 0.05, hd));
  }

  // Timber corner beams for classic coastal RPG charm
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, wallH + 0.1, 0.32), mats.darkWood);
      post.position.set(sx * (hw - 0.1), wallH * 0.5, sz * (hd - 0.1));
      post.castShadow = true;
      bGroup.add(post);
    }
  }

  // Pitched roof
  addPitchedRoof(bGroup, roofMat, wallMat, width, depth, wallH, ridgeH, 0.7);

  // Hinged swinging wooden door
  const hingePivot = new THREE.Group();
  hingePivot.position.set(-doorW * 0.5 + 0.04, 0, frontZ);
  const doorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(doorW - 0.08, doorH - 0.06, 0.1),
    mats.doorWood
  );
  doorMesh.position.set((doorW - 0.08) * 0.5, (doorH - 0.06) * 0.5 + 0.02, 0);
  doorMesh.castShadow = true;
  hingePivot.add(doorMesh);

  // Iron door handle knob
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), mats.iron);
  handle.position.set(doorW - 0.28, 1.05, doorZSign * 0.08);
  hingePivot.add(handle);
  bGroup.add(hingePivot);

  const doorObj = {
    name,
    pivot: hingePivot,
    worldX: x,
    worldZ: z + frontZ,
    openAngle: doorZSign > 0 ? -Math.PI * 0.58 : Math.PI * 0.58,
    currentAngle: 0,
    isOpen: false,
    manualLock: null, // null = proximity auto, true/false = user pressed E
  };

  // Walkable interior floor zone (including wooden front step transition)
  const floorZone = {
    minX: x - hw - 0.15,
    maxX: x + hw + 0.15,
    minZ: z - hd - 0.15,
    maxZ: z + hd + 0.15,
    getY: () => floorY,
  };

  // Front approach step zone so stepping inside feels effortless
  const stepZone = {
    minX: x - 1.15,
    maxX: x + 1.15,
    minZ: doorZSign > 0 ? z + hd : z - hd - 1.0,
    maxZ: doorZSign > 0 ? z + hd + 1.0 : z - hd,
    getY: () => floorY - 0.08,
  };

  return { group: bGroup, colliders, door: doorObj, floorZones: [floorZone, stepZone], floorY };
}

/**
 * Simple cozy table helper
 */
function addTable(parent, mat, x, z, w = 1.6, d = 1.0, h = 0.78) {
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), mat);
  top.position.set(x, h, z);
  top.castShadow = true;
  top.receiveShadow = true;
  parent.add(top);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.1), mat);
      leg.position.set(x + sx * (w * 0.5 - 0.12), h * 0.5, z + sz * (d * 0.5 - 0.12));
      parent.add(leg);
    }
  }
}

/**
 * Build all Stage 3 Harbour Village buildings:
 * - Blacksmith (6, 336): forge hearth, glowing embers, anvil, chimney
 * - Tavern (68, 322): larger hall, bar counter, tables & stools, hanging sign
 * - Fishing Hut (48, 355): weathered coastal shack beside jetty entrance
 * - House 1 (92, 336): cottage along east cove path toward lighthouse
 * - House 2 (-18, 342): cottage on west side of the cove
 */
export function buildBuildings(scene) {
  const group = new THREE.Group();
  group.name = 'stage3_buildings';

  const colliders = [];
  const floorZones = [];
  const doors = [];
  const flickerLights = [];

  const mats = {
    stone: new THREE.MeshStandardMaterial({ color: 0x6b6f75, roughness: 0.95, flatShading: true }),
    darkStone: new THREE.MeshStandardMaterial({ color: 0x45484d, roughness: 0.96, flatShading: true }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.9, flatShading: true }),
    timberWall: new THREE.MeshStandardMaterial({ color: 0x9b744f, roughness: 0.9, flatShading: true }),
    darkWood: new THREE.MeshStandardMaterial({ color: 0x4f3520, roughness: 0.92, flatShading: true }),
    doorWood: new THREE.MeshStandardMaterial({ color: 0x6e4726, roughness: 0.85, flatShading: true }),
    woodFloor: new THREE.MeshStandardMaterial({ color: 0x7a593b, roughness: 0.88, flatShading: true }),
    slateRoof: new THREE.MeshStandardMaterial({ color: 0x3b4856, roughness: 0.86, flatShading: true }),
    terracottaRoof: new THREE.MeshStandardMaterial({ color: 0x9e4b34, roughness: 0.88, flatShading: true }),
    thatchRoof: new THREE.MeshStandardMaterial({ color: 0xa89254, roughness: 0.94, flatShading: true }),
    iron: new THREE.MeshStandardMaterial({ color: 0x2a2d32, roughness: 0.45, metalness: 0.72, flatShading: true }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xbce6ff,
      transparent: true,
      opacity: 0.3,
      roughness: 0.12,
      metalness: 0.1,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    ember: new THREE.MeshStandardMaterial({
      color: 0xff6b1a,
      emissive: 0xff4500,
      emissiveIntensity: 2.0,
      roughness: 0.35,
    }),
    lantern: new THREE.MeshStandardMaterial({
      color: 0xfff0a8,
      emissive: 0xffb84d,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    rugRed: new THREE.MeshStandardMaterial({ color: 0x8f2d26, roughness: 0.95, flatShading: true }),
    rugBlue: new THREE.MeshStandardMaterial({ color: 0x2c5678, roughness: 0.95, flatShading: true }),
    linen: new THREE.MeshStandardMaterial({ color: 0xf2ece1, roughness: 0.92, flatShading: true }),
  };

  function registerShell(b) {
    group.add(b.group);
    colliders.push(...b.colliders);
    floorZones.push(...b.floorZones);
    doors.push(b.door);
  }

  // ------------------------------------------------------------------
  // 1. Blacksmith (-24, 306) — on dry west bank overlooking the bridge
  // ------------------------------------------------------------------
  const smith = createBuildingShell(
    {
      name: 'blacksmith',
      x: -24,
      z: 306,
      width: 9.2,
      depth: 7.4,
      wallH: 3.5,
      ridgeH: 2.5,
      wallMat: mats.stone,
      roofMat: mats.slateRoof,
      floorMat: mats.darkStone,
      doorSide: 'south',
    },
    mats
  );
  // Stone chimney poking through roof
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.5, 6.4, 1.5), mats.darkStone);
  chimney.position.set(-2.9, 3.2, -1.9);
  chimney.castShadow = true;
  smith.group.add(chimney);

  // Forge hearth & glowing fire
  const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.05, 1.7), mats.darkStone);
  hearth.position.set(-2.7, 0.52, -1.8);
  smith.group.add(hearth);
  const coals = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.22, 0.95), mats.ember);
  coals.position.set(-2.7, 1.1, -1.8);
  smith.group.add(coals);

  const forgeLight = new THREE.PointLight(0xff7722, 9.5, 18, 1.6);
  forgeLight.position.set(-2.4, 1.9, -1.5);
  smith.group.add(forgeLight);
  flickerLights.push({ light: forgeLight, base: 9.5, speed: 7.5, amp: 1.8 });

  // Iron anvil on a wooden stump
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.65, 8), mats.darkWood);
  stump.position.set(-0.6, 0.32, -0.5);
  smith.group.add(stump);
  const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.34), mats.iron);
  anvil.position.set(-0.6, 0.8, -0.5);
  smith.group.add(anvil);

  // Workbench along east wall
  addTable(smith.group, mats.darkWood, 2.8, -1.8, 2.4, 1.0, 0.85);
  registerShell(smith);

  // ------------------------------------------------------------------
  // 2. Tavern (68, 322) — larger timber-framed hall overlooking harbor
  // ------------------------------------------------------------------
  const tavern = createBuildingShell(
    {
      name: 'tavern',
      x: 68,
      z: 322,
      width: 12.6,
      depth: 8.8,
      wallH: 3.9,
      ridgeH: 3.0,
      wallMat: mats.plaster,
      roofMat: mats.terracottaRoof,
      floorMat: mats.woodFloor,
      doorSide: 'south',
    },
    mats
  );
  // Long bar counter
  const bar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.1, 0.85), mats.darkWood);
  bar.position.set(-2.6, 0.55, -2.1);
  bar.castShadow = true;
  tavern.group.add(bar);

  // Hanging lantern & warm interior glow
  const tLantern = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.36), mats.lantern);
  tLantern.position.set(0, 3.05, 0);
  tavern.group.add(tLantern);
  const tavernLight = new THREE.PointLight(0xffcf77, 10.5, 22, 1.5);
  tavernLight.position.set(0, 2.8, 0);
  tavern.group.add(tavernLight);
  flickerLights.push({ light: tavernLight, base: 10.5, speed: 3.2, amp: 0.9 });

  // Dining tables & stools
  addTable(tavern.group, mats.darkWood, 2.8, -1.5, 1.9, 1.1, 0.78);
  addTable(tavern.group, mats.darkWood, 2.8, 1.6, 1.9, 1.1, 0.78);
  addTable(tavern.group, mats.darkWood, -2.8, 1.6, 1.9, 1.1, 0.78);

  // Wooden tavern sign hanging beside front door
  const signArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 1.05), mats.darkWood);
  signArm.position.set(2.2, 2.75, 4.9);
  tavern.group.add(signArm);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.65, 0.85), mats.doorWood);
  signBoard.position.set(2.2, 2.35, 5.1);
  tavern.group.add(signBoard);
  registerShell(tavern);

  // ------------------------------------------------------------------
  // 3. Fishing Hut (48, 355) — weathered coastal shack right beside jetty
  // ------------------------------------------------------------------
  const hut = createBuildingShell(
    {
      name: 'fishing_hut',
      x: 48,
      z: 355,
      width: 7.0,
      depth: 5.8,
      wallH: 3.1,
      ridgeH: 2.0,
      wallMat: mats.timberWall,
      roofMat: mats.thatchRoof,
      floorMat: mats.woodFloor,
      doorSide: 'south',
    },
    mats
  );
  // Workbench, barrel & crate inside
  addTable(hut.group, mats.darkWood, 1.8, -1.4, 1.8, 0.9, 0.82);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.92, 8), mats.darkWood);
  barrel.position.set(-2.1, 0.46, -1.4);
  hut.group.add(barrel);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.7, 0.75), mats.timberWall);
  crate.position.set(-1.1, 0.35, -1.5);
  hut.group.add(crate);

  const hutLight = new THREE.PointLight(0xffd280, 6.5, 14, 1.6);
  hutLight.position.set(0, 2.35, 0);
  hut.group.add(hutLight);
  registerShell(hut);

  // ------------------------------------------------------------------
  // 4. House 1 (92, 336) — East cove cottage toward Lighthouse
  // ------------------------------------------------------------------
  function buildCottageInterior(cottage, rugMat) {
    const rug = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 2.2), rugMat);
    rug.position.set(0, 0.02, 0.2);
    cottage.group.add(rug);

    // Bed frame + linen blanket
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 2.2), mats.darkWood);
    bedFrame.position.set(-2.6, 0.22, -1.5);
    cottage.group.add(bedFrame);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.22, 2.02), mats.linen);
    mattress.position.set(-2.6, 0.54, -1.5);
    cottage.group.add(mattress);

    addTable(cottage.group, mats.darkWood, 2.1, -1.3, 1.5, 1.0, 0.76);
    const lamp = new THREE.PointLight(0xffd699, 6.8, 15, 1.6);
    lamp.position.set(0.2, 2.45, 0);
    cottage.group.add(lamp);
  }

  const house1 = createBuildingShell(
    {
      name: 'house_east',
      x: 92,
      z: 336,
      width: 8.4,
      depth: 6.8,
      wallH: 3.3,
      ridgeH: 2.3,
      wallMat: mats.plaster,
      roofMat: mats.terracottaRoof,
      floorMat: mats.woodFloor,
      doorSide: 'south',
    },
    mats
  );
  buildCottageInterior(house1, mats.rugRed);
  registerShell(house1);

  // ------------------------------------------------------------------
  // 5. House 2 (-18, 342) — West cove cottage
  // ------------------------------------------------------------------
  const house2 = createBuildingShell(
    {
      name: 'house_west',
      x: -18,
      z: 342,
      width: 8.4,
      depth: 6.8,
      wallH: 3.3,
      ridgeH: 2.3,
      wallMat: mats.plaster,
      roofMat: mats.slateRoof,
      floorMat: mats.woodFloor,
      doorSide: 'south',
    },
    mats
  );
  buildCottageInterior(house2, mats.rugBlue);
  registerShell(house2);

  scene.add(group);

  function getFloorY(x, z) {
    let bestY = null;
    for (let i = 0; i < floorZones.length; i++) {
      const f = floorZones[i];
      if (x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ) {
        const y = f.getY(x, z);
        if (bestY === null || y > bestY) bestY = y;
      }
    }
    return bestY;
  }

  function toggleNearbyDoor(playerPos) {
    let closest = null;
    let bestDist = 4.8;
    for (let i = 0; i < doors.length; i++) {
      const d = doors[i];
      const dist = Math.hypot(playerPos.x - d.worldX, playerPos.z - d.worldZ);
      if (dist < bestDist) {
        bestDist = dist;
        closest = d;
      }
    }
    if (closest) {
      closest.isOpen = !closest.isOpen;
      closest.manualLock = closest.isOpen;
      return closest.name;
    }
    return null;
  }

  function update(dt, elapsed, playerPos) {
    // Animate swinging doors (auto-open smoothly when walking close in VR/desktop)
    for (let i = 0; i < doors.length; i++) {
      const d = doors[i];
      if (playerPos) {
        const dist = Math.hypot(playerPos.x - d.worldX, playerPos.z - d.worldZ);
        if (d.manualLock === null) {
          d.isOpen = dist < 3.6;
        } else if (dist > 6.5) {
          // Reset manual override once player walks away
          d.manualLock = null;
        }
      }
      const targetAngle = d.isOpen ? d.openAngle : 0;
      d.currentAngle = THREE.MathUtils.lerp(d.currentAngle, targetAngle, Math.min(1, dt * 6.5));
      d.pivot.rotation.y = d.currentAngle;
    }

    // Subtle warm flicker on forge & tavern lantern lights
    for (let i = 0; i < flickerLights.length; i++) {
      const fl = flickerLights[i];
      fl.light.intensity = fl.base + Math.sin(elapsed * fl.speed) * fl.amp;
    }
  }

  return {
    group,
    colliders,
    doors,
    getFloorY,
    toggleNearbyDoor,
    update,
  };
}
