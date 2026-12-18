import * as THREE from 'three';

// Triple-size walkable East Harbour Lighthouse (positioned at the end of the north breakwater hook)
export const LH_X = 367.5;
export const LH_Z = -18.5;
export const LH_APRON_R = 11.4; // Wide circular harbour-wall path all around the lighthouse
const OUTER_R = 6.2;            // Outer tower radius
const WALL_T = 0.65;            // Thick stone wall
const INNER_R = OUTER_R - WALL_T; // 5.55m spacious interior
const CORE_R = 1.15;            // Central stone core pillar
const TOWER_H = 33.0;           // ~3x the original 10.5m tower height
const GALLERY_OUTER_R = 9.0;    // Wide panoramic outside walkway at the top
const DOOR_ANG = -Math.PI / 2;  // Ground-floor circular door faces North (-Z) toward northHook walkway
const DOOR_HALF_ANG = 0.24;     // Wide comfortable walk-in opening (~2.9m arc)
const DOOR_H = 3.8;
const STAIR_START_ANG = DOOR_ANG + 0.36;
const STAIR_TURNS = 3.5;
const TOTAL_STAIR_ANG = STAIR_TURNS * Math.PI * 2;
const NUM_STEPS = 112;
const GALLERY_DOOR_ANG = STAIR_START_ANG + TOTAL_STAIR_ANG; // Top exit aligned with the top step

let lhFloorY = 2.54;
let galleryY = lhFloorY + TOWER_H;
let doorPivot = null;
let doorAngle = 0;
let beaconPivot = null;
let beamMats = [];
let lanternPointLight = null;
let lanternSpotLight = null;
let lanternSpotTarget = null;
let lanternCoreMat = null;

// Player climbing state
let playerMode = 'outside'; // 'outside' | 'inside' | 'gallery'
let currentStairT = 0;      // 0 (floor) .. 1 (top gallery)

function createBeamTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, 'rgba(255, 244, 195, 0.72)');
  g.addColorStop(0.18, 'rgba(255, 232, 160, 0.38)');
  g.addColorStop(0.55, 'rgba(255, 224, 140, 0.14)');
  g.addColorStop(1.0, 'rgba(255, 220, 120, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function createApronCobbleTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#92918b';
  ctx.fillRect(0, 0, 256, 256);
  const cols = ['#aba89f', '#9a9891', '#b4b1a7', '#8f8e88'];
  let s = 54321;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let row = 0; row < 12; row++) {
    const y = row * 22;
    const off = (row % 2) * 14;
    for (let col = -1; col < 10; col++) {
      ctx.fillStyle = cols[Math.floor(r() * cols.length)];
      ctx.fillRect(col * 30 + off + 2, y + 2, 26, 18);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function wrapAngleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function getLighthouseApronY(x, z) {
  const d = Math.hypot(x - LH_X, z - LH_Z);
  if (d <= LH_APRON_R + 0.15) return lhFloorY;
  return -Infinity;
}

export function buildLighthouse(scene, apronTopY) {
  lhFloorY = apronTopY;
  galleryY = lhFloorY + TOWER_H;

  const group = new THREE.Group();
  group.position.set(LH_X, 0, LH_Z);
  scene.add(group);

  // Shared materials
  const stoneWallMat = new THREE.MeshStandardMaterial({ color: 0x7c7d7a, roughness: 0.94, flatShading: true });
  const stoneCapMat = new THREE.MeshStandardMaterial({ color: 0xa6a39a, roughness: 0.88, flatShading: true });
  const apronCobbleMat = new THREE.MeshStandardMaterial({ map: createApronCobbleTexture(), roughness: 0.92 });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xeae3d6, roughness: 0.88, flatShading: true, side: THREE.DoubleSide });
  const trimRedMat = new THREE.MeshStandardMaterial({ color: 0xa83e32, roughness: 0.80, flatShading: true, side: THREE.DoubleSide });
  const innerStoneMat = new THREE.MeshStandardMaterial({ color: 0x8f8a81, roughness: 0.92, flatShading: true, side: THREE.DoubleSide });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6f4a2d, roughness: 0.88 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x452b18, roughness: 0.90 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x8f342d, roughness: 0.72 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.84, flatShading: true });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x24282e, roughness: 0.45, metalness: 0.70 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdff2ff, transparent: true, opacity: 0.28, depthWrite: false, roughness: 0.10, metalness: 0.20, side: THREE.DoubleSide
  });
  const sconceGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd58a });
  lanternCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff5c0 });

  // 1. Harbour-wall apron
  const drumH = (lhFloorY - 0.24) - (-3.6);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(LH_APRON_R - 0.1, LH_APRON_R + 0.5, drumH, 24), stoneWallMat);
  drum.position.y = -3.6 + drumH * 0.5;
  group.add(drum);

  const apronCap = new THREE.Mesh(new THREE.CylinderGeometry(LH_APRON_R, LH_APRON_R, 0.24, 24), apronCobbleMat);
  apronCap.position.y = lhFloorY - 0.12;
  group.add(apronCap);

  const rimSegs = 20;
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    if (Math.abs(wrapAngleDiff(a, DOOR_ANG)) < 0.48) continue;
    const rx = Math.cos(a) * (LH_APRON_R - 0.35);
    const rz = Math.sin(a) * (LH_APRON_R - 0.35);
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.85, 6), stoneCapMat);
    bollard.position.set(rx, lhFloorY + 0.425, rz);
    group.add(bollard);
  }

  // 2. Hollow cylindrical tower
  const groundArcStart = Math.PI + DOOR_HALF_ANG;
  const groundArcLen = Math.PI * 2 - DOOR_HALF_ANG * 2;

  const baseOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(OUTER_R, OUTER_R + 0.22, DOOR_H, 24, 1, true, groundArcStart, groundArcLen),
    creamStoneMat
  );
  baseOuter.position.y = lhFloorY + DOOR_H * 0.5;
  group.add(baseOuter);

  const baseInner = new THREE.Mesh(
    new THREE.CylinderGeometry(INNER_R, INNER_R, DOOR_H, 24, 1, true, groundArcStart, groundArcLen),
    innerStoneMat
  );
  baseInner.position.y = lhFloorY + DOOR_H * 0.5;
  group.add(baseInner);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(OUTER_R + 0.42, OUTER_R + 0.65, 1.3, 24, 1, true, groundArcStart, groundArcLen),
    stoneCapMat
  );
  plinth.position.y = lhFloorY + 0.65;
  group.add(plinth);

  const bands = [
    { y0: DOOR_H, y1: 11.0, mat: creamStoneMat },
    { y0: 11.0, y1: 17.0, mat: trimRedMat },
    { y0: 17.0, y1: 23.0, mat: creamStoneMat },
    { y0: 23.0, y1: 29.0, mat: trimRedMat },
    { y0: 29.0, y1: TOWER_H - 0.4, mat: creamStoneMat }
  ];
  for (let i = 0; i < bands.length; i++) {
    const b = bands[i];
    const bh = b.y1 - b.y0;
    const outerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(OUTER_R, OUTER_R, bh, 24, 1, true),
      b.mat
    );
    outerBand.position.y = lhFloorY + b.y0 + bh * 0.5;
    group.add(outerBand);

    const innerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(INNER_R, INNER_R, bh, 24, 1, true),
      innerStoneMat
    );
    innerBand.position.y = lhFloorY + b.y0 + bh * 0.5;
    group.add(innerBand);
  }

  const innerFloor = new THREE.Mesh(new THREE.CylinderGeometry(INNER_R + 0.05, INNER_R + 0.05, 0.16, 24), stoneCapMat);
  innerFloor.position.y = lhFloorY - 0.06;
  group.add(innerFloor);

  const pillarH = TOWER_H + 0.5;
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(CORE_R, CORE_R, pillarH, 14), stoneWallMat);
  pillar.position.y = lhFloorY + pillarH * 0.5;
  group.add(pillar);

  // 3. Door
  const doorFrameGroup = new THREE.Group();
  doorFrameGroup.position.set(0, lhFloorY, -OUTER_R);
  doorFrameGroup.rotation.y = Math.PI;
  group.add(doorFrameGroup);

  const doorRx = 1.15;
  const doorRy = 1.72;
  const doorArchOff = 1.15;
  const doorArcS = -Math.asin(doorArchOff / doorRy);
  const doorArcE = Math.PI - doorArcS;
  const doorHalfW = doorRx * Math.sqrt(1 - (doorArchOff / doorRy) * (doorArchOff / doorRy));

  const archPts = [];
  for (let k = 0; k <= 20; k++) {
    const a = doorArcS + (k / 20) * (doorArcE - doorArcS);
    archPts.push(new THREE.Vector3(Math.cos(a) * (doorRx + 0.10), doorArchOff + Math.sin(a) * (doorRy + 0.10), 0.15));
  }
  doorFrameGroup.add(new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 24, 0.18, 8, false),
    stoneCapMat
  ));
  for (const side of [-1, 1]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.32, DOOR_H, WALL_T + 0.25), stoneCapMat);
    jamb.position.set(side * (doorHalfW + 0.16), DOOR_H * 0.5, -WALL_T * 0.45);
    doorFrameGroup.add(jamb);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorHalfW * 2 + 1.2, 0.9, WALL_T + 0.4), stoneCapMat);
  lintel.position.set(0, DOOR_H - 0.45, -WALL_T * 0.35);
  doorFrameGroup.add(lintel);

  doorPivot = new THREE.Group();
  doorPivot.position.set(-doorHalfW, 0, -0.1);
  doorFrameGroup.add(doorPivot);

  const dpShape = new THREE.Shape();
  const rsX = doorHalfW + Math.cos(doorArcS) * doorRx;
  const reX = doorHalfW + Math.cos(doorArcE) * doorRx;
  dpShape.moveTo(reX, 0);
  dpShape.lineTo(rsX, 0);
  dpShape.absellipse(doorHalfW, doorArchOff, doorRx - 0.02, doorRy - 0.02, doorArcS, doorArcE, false, 0);
  dpShape.closePath();

  const pX = doorHalfW, pY = doorArchOff + 0.52, pR = 0.28;
  const portHole = new THREE.Path();
  portHole.absarc(pX, pY, pR, 0, Math.PI * 2, true);
  dpShape.holes.push(portHole);

  const dPanel = new THREE.Mesh(new THREE.ExtrudeGeometry(dpShape, { depth: 0.11, bevelEnabled: false }), doorMat);
  dPanel.position.z = -0.055;
  doorPivot.add(dPanel);

  const pGlass = new THREE.Mesh(new THREE.CircleGeometry(pR, 16), glassMat);
  pGlass.position.set(pX, pY, 0);
  doorPivot.add(pGlass);
  const pRim = new THREE.Mesh(new THREE.TorusGeometry(pR + 0.03, 0.04, 8, 20), darkWoodMat);
  pRim.position.set(pX, pY, 0.05);
  doorPivot.add(pRim);
  const pBarV = new THREE.Mesh(new THREE.BoxGeometry(0.04, pR * 2, 0.12), darkWoodMat);
  pBarV.position.set(pX, pY, 0);
  doorPivot.add(pBarV);
  const pBarH = new THREE.Mesh(new THREE.BoxGeometry(pR * 2, 0.04, 0.12), darkWoodMat);
  pBarH.position.set(pX, pY, 0);
  doorPivot.add(pBarH);

  const strap = new THREE.Mesh(new THREE.BoxGeometry(doorHalfW * 1.45, 0.13, 0.14), ironMat);
  strap.position.set(doorHalfW, 0.58, 0);
  doorPivot.add(strap);
  const knobOut = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), ironMat);
  knobOut.position.set(doorHalfW * 1.56, 1.05, 0.10);
  doorPivot.add(knobOut);
  const knobIn = knobOut.clone();
  knobIn.position.z = -0.10;
  doorPivot.add(knobIn);

  // 4. Spiral staircase
  const stepLen = INNER_R - CORE_R - 0.12;
  const stepH = TOWER_H / NUM_STEPS;
  const stepGeo = new THREE.BoxGeometry(stepLen, 0.16, 1.15);

  for (let i = 0; i < NUM_STEPS; i++) {
    const t = i / (NUM_STEPS - 1);
    const ang = STAIR_START_ANG + t * TOTAL_STAIR_ANG;
    const sy = lhFloorY + (i + 0.5) * stepH;
    const rMid = CORE_R + stepLen * 0.5;
    const sx = Math.cos(ang) * rMid;
    const sz = Math.sin(ang) * rMid;

    const step = new THREE.Mesh(stepGeo, i % 2 === 0 ? woodMat : darkWoodMat);
    step.position.set(sx, sy, sz);
    step.rotation.y = -ang;

    // Make the final 5 steps form a short curved landing that reaches further around
    if (i >= NUM_STEPS - 5) {
      const landProgress = (i - (NUM_STEPS - 5)) / 4;   // 0 → 1
      // gradually make the steps longer and a little higher
      step.scale.set(1.0 + landProgress * 0.35, 1.0 + landProgress * 0.5, 1.25);
      step.position.y += landProgress * 0.12;
    }

    group.add(step);

    if (i % 10 === 4) {
      const lx = Math.cos(ang) * (INNER_R - 0.35);
      const lz = Math.sin(ang) * (INNER_R - 0.35);
      const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.28), sconceGlowMat);
      sconce.position.set(lx, sy + 1.85, lz);
      group.add(sconce);
    }

    if (i % 18 === 8) {
      const wx = Math.cos(ang) * (OUTER_R + 0.04);
      const wz = Math.sin(ang) * (OUTER_R + 0.04);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.45, 0.72), sconceGlowMat);
      win.position.set(wx, sy + 1.2, wz);
      win.rotation.y = -ang;
      group.add(win);
    }
  }


  // -------------------------------------------------
  // Clean curved top landing (no flashing)
  // -------------------------------------------------
  const landingStartAng = GALLERY_DOOR_ANG + 0.1;   // starts a little after the last stair
  const landingEndAng = GALLERY_DOOR_ANG + 2.3;   // goes further around
  const landingInnerR = CORE_R + 0.35;
  const landingOuterR = INNER_R - 0.15;
  const landingY = galleryY + 0;           // slightly above the gallery deck → no z-fight

  const landingShape = new THREE.Shape();

  // outer arc
  const outerPts = [];
  const segments = 16;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const a = landingStartAng + t * (landingEndAng - landingStartAng);
    outerPts.push(new THREE.Vector2(Math.cos(a) * landingOuterR, Math.sin(a) * landingOuterR));
  }

  // inner arc (reverse)
  const innerPts = [];
  for (let i = segments; i >= 0; i--) {
    const t = i / segments;
    const a = landingStartAng + t * (landingEndAng - landingStartAng);
    innerPts.push(new THREE.Vector2(Math.cos(a) * landingInnerR, Math.sin(a) * landingInnerR));
  }

  landingShape.moveTo(outerPts[0].x, outerPts[0].y);
  for (let i = 1; i < outerPts.length; i++) landingShape.lineTo(outerPts[i].x, outerPts[i].y);
  for (let i = 0; i < innerPts.length; i++) landingShape.lineTo(innerPts[i].x, innerPts[i].y);
  landingShape.closePath();

  const landingGeo = new THREE.ExtrudeGeometry(landingShape, {
    depth: 0.20,
    bevelEnabled: false,
    curveSegments: 8
  });
  landingGeo.rotateX(-Math.PI / 2);          // lay it flat

  const landingMesh = new THREE.Mesh(landingGeo, woodMat);
  landingMesh.position.y = landingY;
  group.add(landingMesh);


  // 5. Gallery deck + railings
  const STAIRWELL_R = INNER_R - 0.20;

  const galleryDeckShape = new THREE.Shape();
  galleryDeckShape.absarc(0, 0, GALLERY_OUTER_R, 0, Math.PI * 2, false);
  const galleryHole = new THREE.Path();
  galleryHole.absarc(0, 0, STAIRWELL_R, 0, Math.PI * 2, true);
  galleryDeckShape.holes.push(galleryHole);

  const galleryDeckGeo = new THREE.ExtrudeGeometry(galleryDeckShape, {
    depth: 0.55,
    bevelEnabled: false,
    curveSegments: 32
  });
  galleryDeckGeo.rotateX(Math.PI / 2);
  const galleryDeck = new THREE.Mesh(galleryDeckGeo, stoneCapMat);
  galleryDeck.position.y = galleryY + 0.02;
  group.add(galleryDeck);

  // Outer balcony railing
  const railR = GALLERY_OUTER_R - 0.22;
  const topRail = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.11, 8, 40), ironMat);
  topRail.rotation.x = Math.PI / 2;
  topRail.position.y = galleryY + 1.28;
  group.add(topRail);

  const midRail = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.08, 8, 40), ironMat);
  midRail.rotation.x = Math.PI / 2;
  midRail.position.y = galleryY + 0.68;
  group.add(midRail);

  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 1.34, 6), ironMat);
    post.position.set(Math.cos(a) * railR, galleryY + 0.67, Math.sin(a) * railR);
    group.add(post);
  }

  // Inner stairwell railing with gap at exit
  const wellRailR = STAIRWELL_R + 0.10;
  const EXIT_GAP = 2;
  const exitCenter = GALLERY_DOOR_ANG;

  function makeRailArc(radius, tube, y, mat) {
    const start = exitCenter + EXIT_GAP * 0.5;
    const length = Math.PI * 2 - EXIT_GAP;
    const geo = new THREE.TorusGeometry(radius, tube, 8, 48, length);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.rotation.z = start;
    mesh.position.y = y;
    return mesh;
  }

  group.add(makeRailArc(wellRailR, 0.09, galleryY + 1.15, ironMat));
  group.add(makeRailArc(wellRailR, 0.07, galleryY + 0.65, ironMat));

  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    if (Math.abs(wrapAngleDiff(a, exitCenter)) < EXIT_GAP * 0.55) continue;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.20, 6), ironMat);
    post.position.set(Math.cos(a) * wellRailR, galleryY + 0.60, Math.sin(a) * wellRailR);
    group.add(post);
  }

  // End posts framing the gap
  for (const side of [-1, 1]) {
    const a = exitCenter + side * EXIT_GAP * 0.5;
    const endPost = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.11, 1.25, 8), ironMat);
    endPost.position.set(Math.cos(a) * wellRailR, galleryY + 0.62, Math.sin(a) * wellRailR);
    group.add(endPost);
  }

  // Corbels under gallery
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const corbel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 0.55), stoneWallMat);
    corbel.position.set(
      Math.cos(a) * (OUTER_R + 1.0),
      galleryY - 1.35,
      Math.sin(a) * (OUTER_R + 1.0)
    );
    corbel.rotation.y = -a;
    group.add(corbel);
  }

  // 6. Lantern – now only slightly larger than the central pillar
  const lanternR = 1.55;

  const lanternFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(lanternR + 0.08, lanternR + 0.15, 0.28, 16),
    stoneCapMat
  );
  lanternFloor.position.y = galleryY + 0.16;
  lanternFloor.material = lanternFloor.material.clone();
  lanternFloor.material.polygonOffset = true;
  lanternFloor.material.polygonOffsetFactor = -1;
  lanternFloor.material.polygonOffsetUnits = -1;
  group.add(lanternFloor);

  const lanternH = 5.6;
  const glassRoom = new THREE.Mesh(
    new THREE.CylinderGeometry(lanternR, lanternR, lanternH, 12),
    glassMat
  );
  glassRoom.position.y = galleryY + 0.30 + lanternH * 0.5;
  group.add(glassRoom);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.12, lanternH, 0.12), ironMat);
    mullion.position.set(
      Math.cos(a) * lanternR,
      galleryY + 0.30 + lanternH * 0.5,
      Math.sin(a) * lanternR
    );
    group.add(mullion);
  }

  const capBase = new THREE.Mesh(
    new THREE.CylinderGeometry(lanternR + 0.25, lanternR + 0.12, 0.45, 12),
    slateMat
  );
  capBase.position.y = galleryY + 0.30 + lanternH + 0.22;
  group.add(capBase);

  const roofH = 4.8;
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(lanternR + 0.55, roofH, 12),
    slateMat
  );
  roof.position.y = galleryY + 0.30 + lanternH + 0.45 + roofH * 0.5;
  group.add(roof);

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.8, 8), ironMat);
  finial.position.y = galleryY + 0.30 + lanternH + 0.45 + roofH + 0.9;
  group.add(finial);

  // 7. Spinning beacon
  beaconPivot = new THREE.Group();
  beaconPivot.position.set(0, galleryY + 0.30 + lanternH * 0.5, 0);
  group.add(beaconPivot);

  const lampHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.4, 10),
    ironMat
  );
  beaconPivot.add(lampHousing);

  const coreBulb = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 10), lanternCoreMat);
  beaconPivot.add(coreBulb);

  const beamTex = createBeamTexture();
  const beamLen = 280;
  const beamRadius = 26;
  beamMats = [];

  for (const dir of [1, -1]) {
    const bMat = new THREE.MeshBasicMaterial({
      map: beamTex,
      color: 0xfff0b3,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    beamMats.push(bMat);
    const beamGeo = new THREE.ConeGeometry(beamRadius, beamLen, 16, 1, true);
    beamGeo.translate(0, -beamLen * 0.5, 0);
    beamGeo.rotateX(dir === 1 ? -Math.PI / 2 : Math.PI / 2);
    const beamMesh = new THREE.Mesh(beamGeo, bMat);
    beamMesh.position.z = dir * 1.1;
    beamMesh.rotation.x = dir === 1 ? -0.05 : 0.05;
    beaconPivot.add(beamMesh);
  }

  lanternPointLight = new THREE.PointLight(0xffe699, 28, 95, 1.4);
  beaconPivot.add(lanternPointLight);

  lanternSpotLight = new THREE.SpotLight(0xfff0b8, 95, 340, Math.PI / 9, 0.55, 1.1);
  lanternSpotLight.position.set(0, 0, 0);
  lanternSpotTarget = new THREE.Object3D();
  lanternSpotTarget.position.set(0, -14, 140);
  beaconPivot.add(lanternSpotTarget);
  lanternSpotLight.target = lanternSpotTarget;
  beaconPivot.add(lanternSpotLight);
}

export function updateLighthouse(dt, playerRig, dayFactor = 1.0) {
  const nightFactor = 1 - THREE.MathUtils.clamp(dayFactor, 0, 1);

  if (beaconPivot) {
    beaconPivot.rotation.y += dt * 0.68;
  }
  const beamAlpha = THREE.MathUtils.lerp(0.10, 0.68, nightFactor);
  for (let i = 0; i < beamMats.length; i++) {
    beamMats[i].opacity = beamAlpha;
  }
  if (lanternPointLight) {
    lanternPointLight.intensity = THREE.MathUtils.lerp(8.0, 58.0, nightFactor);
  }
  if (lanternSpotLight) {
    lanternSpotLight.intensity = THREE.MathUtils.lerp(12.0, 190.0, nightFactor);
  }
  if (lanternCoreMat) {
    lanternCoreMat.color.setHex(0xffe5a8).lerp(new THREE.Color(0xffffe0), nightFactor);
  }

  if (doorPivot && playerRig) {
    const doorWorldX = LH_X;
    const doorWorldZ = LH_Z - OUTER_R;
    const dist = Math.hypot(playerRig.position.x - doorWorldX, playerRig.position.z - doorWorldZ);
    const target = dist < 4.5 ? 1.65 : 0.0;
    doorAngle += (target - doorAngle) * (1 - Math.exp(-6.5 * dt));
    doorPivot.rotation.y = doorAngle;
  }
}

export function applyLighthousePhysics(playerRig, playerRadius, vrSeatedOffset, walkY) {
  const px = playerRig.position.x;
  const pz = playerRig.position.z;
  const dx = px - LH_X;
  const dz = pz - LH_Z;
  const r = Math.hypot(dx, dz);

  if (r > LH_APRON_R + 3.0) {
    playerMode = 'outside';
    currentStairT = 0;
    return walkY;
  }

  const ang = Math.atan2(dz, dx);
  const inDoorAng = Math.abs(wrapAngleDiff(ang, DOOR_ANG)) < DOOR_HALF_ANG + 0.06;
  const wallPad = Math.min(playerRadius * 0.45, 0.25);

  // ---------- OUTSIDE ----------
  if (playerMode === 'outside') {
    if (inDoorAng && r <= OUTER_R + 0.5 && r >= INNER_R - 0.8) {
      if (r < OUTER_R - WALL_T * 0.5) {
        playerMode = 'inside';
        currentStairT = 0;
        return Math.max(walkY, lhFloorY);
      }
      return Math.max(walkY, lhFloorY);
    }

    if (r < OUTER_R + wallPad) {
      const pushR = OUTER_R + wallPad;
      const s = r > 1e-4 ? pushR / r : 1;
      playerRig.position.x = LH_X + dx * s;
      playerRig.position.z = LH_Z + dz * s;
    }
    return walkY;
  }

  // ---------- INSIDE (stairs) ----------
  if (playerMode === 'inside') {
    if (currentStairT < 0.06 && inDoorAng && r > INNER_R - 0.1) {
      if (r > OUTER_R + 0.1) {
        playerMode = 'outside';
        currentStairT = 0;
      }
      return Math.max(walkY, lhFloorY);
    }

    let clampedR = r;
    const minR = CORE_R + wallPad + 0.15;
    const maxR = INNER_R - wallPad;
    if (clampedR < minR) clampedR = minR;

    // Only allow exit onto the gallery when we are at the very top
    // AND standing in the railing gap
    const nearTopExit = Math.abs(wrapAngleDiff(ang, GALLERY_DOOR_ANG)) < 0.60;

    if (currentStairT > 0.975 && nearTopExit && r > INNER_R - 0.55) {
      playerMode = 'gallery';
      // gentle push just onto the gallery deck
      const targetR = Math.max(r, OUTER_R + 0.35);
      const s = targetR / Math.max(r, 1e-4);
      playerRig.position.x = LH_X + dx * s;
      playerRig.position.z = LH_Z + dz * s;
      return galleryY;
    }

    if (clampedR > maxR) clampedR = maxR;
    if (clampedR !== r && r > 1e-4) {
      const s = clampedR / r;
      playerRig.position.x = LH_X + dx * s;
      playerRig.position.z = LH_Z + dz * s;
    }

    const expectedAng = STAIR_START_ANG + currentStairT * TOTAL_STAIR_ANG;
    const deltaAng = wrapAngleDiff(ang, expectedAng);
    currentStairT = THREE.MathUtils.clamp(currentStairT + deltaAng / TOTAL_STAIR_ANG, 0, 1);

    return lhFloorY + currentStairT * TOWER_H;
  }

  // ---------- GALLERY ----------
  const STAIRWELL_R = INNER_R - 0.20;
  const EXIT_HALF = 1.70;
  const minGalR = OUTER_R + wallPad - 0.10;
  const maxGalR = GALLERY_OUTER_R - 0.55;

  const nearExit = Math.abs(wrapAngleDiff(ang, GALLERY_DOOR_ANG)) < EXIT_HALF;

  // Re-enter stairs
  if (nearExit && r < STAIRWELL_R + 0.45) {
    playerMode = 'inside';
    currentStairT = 0.97;

    // Stay on a normal stair radius – do NOT pull toward centre
    const targetR = THREE.MathUtils.clamp(r, CORE_R + 1.4, INNER_R - 0.4);
    const s = targetR / Math.max(r, 1e-4);
    playerRig.position.x = LH_X + dx * s;
    playerRig.position.z = LH_Z + dz * s;

    return lhFloorY + currentStairT * TOWER_H;
  }

  // Normal gallery limits
  let gr = r;

  if (nearExit) {
    // In the gap – allow free movement down to a safe stair radius
    if (gr < CORE_R + 1.6) gr = CORE_R + 1.6;
  } else {
    // Everywhere else keep them off the open stairwell
    if (gr < STAIRWELL_R + 0.35) gr = STAIRWELL_R + 0.35;
  }

  if (!nearExit && gr < minGalR) gr = minGalR;
  if (gr > maxGalR) gr = maxGalR;

  if (Math.abs(gr - r) > 1e-4 && r > 1e-4) {
    const s = gr / r;
    playerRig.position.x = LH_X + dx * s;
    playerRig.position.z = LH_Z + dz * s;
  }

  return galleryY;
}