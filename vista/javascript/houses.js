import * as THREE from 'three';

// Distinctive door colors cycling across all 26 houses (inspired by cottage.js teal door)
const DOOR_COLORS = [
  0x4f7f83, // teal
  0x8f342d, // crimson
  0x2f5380, // cobalt blue
  0x467346, // sage green
  0xb57c2a, // honey ochre
  0x6b3e6e, // plum
  0xb05336, // terracotta
  0x2c4257, // slate navy
  0x3b7a68, // emerald
  0x7a4f31, // chestnut
  0x9a4b5a, // rosewood
  0x4d6b8a  // dusty blue
];

const REGION_WALL_PALETTES = {
  walled_town: [0xe6dfd3, 0xd8cfc0, 0xddd6c9, 0xcfc6b6],
  harbour_village: [0xc7a37a, 0xd2c4ae, 0x9fb0bd, 0xbfa07e],
  tree_village: [0x9b704a, 0x87603e, 0xa8825a, 0x7d5d3f],
  snowy_village: [0xd9d2c7, 0xc9c2b8, 0xbec7d1, 0xe2dcd2],
  volcano: [0x6e625c, 0x5c524d, 0x7a685c, 0x544b47]
};

const REGION_ROOF_PALETTES = {
  walled_town: [0x8c3b2b, 0x733226, 0x5a4c42, 0x9a4b32],
  harbour_village: [0x355c7d, 0x2c4866, 0x455f73, 0x6b4b3e],
  tree_village: [0x355e3b, 0x2f4d31, 0x49663c, 0x524231],
  snowy_village: [0xf1f5f9, 0xe2e8f0, 0xcbd5e1, 0xf8fafc],
  volcano: [0x3b2f2c, 0x2e2624, 0x4a352f, 0x332d2b]
};

// Track all interactive houses for O(1) door animation & walk-in collision
const houseRecords = [];

// Shared materials
const glassMat = new THREE.MeshStandardMaterial({
  color: 0xdff2ff,
  transparent: true,
  opacity: 0.28,
  depthWrite: false,
  roughness: 0.12,
  metalness: 0.15,
  side: THREE.DoubleSide
});
const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x452b18, roughness: 0.88 });
const ironMat = new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: 0.50, metalness: 0.72 });
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7b7e82, roughness: 0.94, flatShading: true });
const chimneyMat = new THREE.MeshStandardMaterial({ color: 0x6e594f, roughness: 0.95, flatShading: true });
const floorWoodMat = new THREE.MeshStandardMaterial({ color: 0x7a5436, roughness: 0.88 });
const interiorWarmMat = new THREE.MeshBasicMaterial({ color: 0xffd28a });

// Helper: arched cutout hole path centered at (cx, bottomY) with width winW and height winH
function makeArchHole(cx, bottomY, winW, winH) {
  const r = winW * 0.5;
  const straightH = Math.max(0.18, winH - r);
  const hole = new THREE.Path();
  hole.moveTo(cx - r, bottomY);
  hole.lineTo(cx + r, bottomY);
  hole.lineTo(cx + r, bottomY + straightH);
  hole.absarc(cx, bottomY + straightH, r, 0, Math.PI, false);
  hole.closePath();
  return hole;
}

// Helper: builds a see-through 6-pane (2 cols × 3 rows) arched window matching cottage.js
function createArchedWindow6Pane(winW, winH, wallT) {
  const wg = new THREE.Group();
  const r = winW * 0.5;
  const bodyH = Math.max(0.18, winH - r);

  // Glass pane shape
  const shape = new THREE.Shape();
  shape.moveTo(-r, -bodyH * 0.5);
  shape.lineTo(r, -bodyH * 0.5);
  shape.lineTo(r, bodyH * 0.5);
  shape.absarc(0, bodyH * 0.5, r, 0, Math.PI, false);
  shape.closePath();

  const pane = new THREE.Mesh(new THREE.ShapeGeometry(shape, 12), glassMat);
  pane.position.z = wallT * 0.5;
  wg.add(pane);

  // Outer arched dark-wood frame
  const fr = r + 0.08;
  const fb = bodyH + 0.08;
  const frameShape = new THREE.Shape();
  frameShape.moveTo(-fr, -fb * 0.5);
  frameShape.lineTo(fr, -fb * 0.5);
  frameShape.lineTo(fr, fb * 0.5);
  frameShape.absarc(0, fb * 0.5, fr, 0, Math.PI, false);
  frameShape.closePath();
  const fHole = new THREE.Path();
  fHole.moveTo(-r, -bodyH * 0.5);
  fHole.lineTo(r, -bodyH * 0.5);
  fHole.lineTo(r, bodyH * 0.5);
  fHole.absarc(0, bodyH * 0.5, r, 0, Math.PI, false);
  fHole.closePath();
  frameShape.holes.push(fHole);

  const frame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(frameShape, { depth: wallT + 0.14, bevelEnabled: false }),
    darkWoodMat
  );
  frame.position.z = -0.07;
  wg.add(frame);

  // 2 cols × 3 rows = 6 panes (1 vertical mullion + 2 horizontal mullions)
  const totalGlassH = bodyH + r;
  const glassBottom = -bodyH * 0.5;
  const vMullion = new THREE.Mesh(new THREE.BoxGeometry(0.05, totalGlassH - 0.02, 0.07), darkWoodMat);
  vMullion.position.set(0, glassBottom + totalGlassH * 0.5, wallT * 0.5);
  wg.add(vMullion);

  for (let rr = 1; rr < 3; rr++) {
    const my = glassBottom + (rr / 3) * totalGlassH;
    const hMullion = new THREE.Mesh(new THREE.BoxGeometry(winW - 0.02, 0.05, 0.07), darkWoodMat);
    hMullion.position.set(0, my, wallT * 0.5);
    wg.add(hMullion);
  }

  // Exterior stone/wood sill
  const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.28, 0.10, wallT + 0.28), darkWoodMat);
  sill.position.set(0, -bodyH * 0.5 - 0.05, wallT * 0.5);
  wg.add(sill);

  return wg;
}

// Helper: builds a decorative hollow walk-in house with arched door & 6-pane arched windows
export function buildDecorativeHouses(scene, housesList) {
  houseRecords.length = 0;

  for (let i = 0; i < housesList.length; i++) {
    const c = housesList[i];
    const g = new THREE.Group();
    const baseY = c.padY - 0.10;
    g.position.set(c.x, baseY, c.z);
    g.rotation.y = c.rotY;

    // Slight generous scaling so players can comfortably walk through the round arched doors
    const w = c.w * 1.12;
    const d = c.d * 1.12;
    const h = Math.max(3.6, c.h * 1.16);
    const halfW = w * 0.5;
    const halfD = d * 0.5;
    const wallT = 0.20;
    const floorY = 0.34;
    const gableH = 2.0 + (i % 3) * 0.45;
    const apexY = floorY + h + gableH;

    // Pick distinctive per-house colors
    const wallPalette = REGION_WALL_PALETTES[c.style] || REGION_WALL_PALETTES.walled_town;
    const roofPalette = REGION_ROOF_PALETTES[c.style] || REGION_ROOF_PALETTES.walled_town;
    const wallColor = wallPalette[i % wallPalette.length];
    const roofColor = roofPalette[(i + Math.floor(i / 3)) % roofPalette.length];
    const doorColor = DOOR_COLORS[i % DOOR_COLORS.length];

    const wallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.90, side: THREE.DoubleSide });
    const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.86, flatShading: true, side: THREE.DoubleSide });
    const doorMat = new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.72 });

    // Stone foundation plinth + wooden interior floor
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, floorY, d + 0.35), stoneMat);
    plinth.position.y = floorY * 0.5;
    g.add(plinth);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, 0.08, d - 0.08), floorWoodMat);
    floor.position.y = floorY + 0.02;
    g.add(floor);

    // Big round/arched front door dimensions (scaled nicely like cottage.js)
    const doorX = (i % 3 === 0) ? 0 : ((i % 2 === 0 ? -1 : 1) * (w * 0.14));
    const doorRx = 0.96;
    const doorRy = 1.48;
    const doorArchOffset = 0.82;
    const doorArcStart = -Math.asin(doorArchOffset / doorRy);
    const doorArcEnd = Math.PI - doorArcStart;
    const doorFloorHalfW = doorRx * Math.sqrt(1 - (doorArchOffset / doorRy) * (doorArchOffset / doorRy));

    // Vary window shapes & placements around each house so no two look identical
    const fwSide = doorX >= 0 ? -1 : 1;
    const fwX = doorX === 0 ? (i % 2 === 0 ? -w * 0.30 : w * 0.30) : fwSide * (w * 0.28);
    const fwW = 0.78 + (i % 3) * 0.14;
    const fwH = 1.05 + ((i + 1) % 3) * 0.18;
    const fwBottomY = floorY + 1.05 + (i % 2) * 0.16;

    // 1. FRONT WALL (+Z) with arched door cutout + front 6-pane arched window (+ gable window on taller houses)
    const frontShape = new THREE.Shape();
    frontShape.moveTo(-halfW, floorY);
    frontShape.lineTo(halfW, floorY);
    frontShape.lineTo(halfW, floorY + h);
    frontShape.lineTo(0, apexY);
    frontShape.lineTo(-halfW, floorY + h);
    frontShape.closePath();

    const dHole = new THREE.Path();
    const dStartX = doorX + Math.cos(doorArcStart) * doorRx;
    const dEndX = doorX + Math.cos(doorArcEnd) * doorRx;
    dHole.moveTo(dEndX, floorY);
    dHole.lineTo(dStartX, floorY);
    dHole.absellipse(doorX, floorY + doorArchOffset, doorRx, doorRy, doorArcStart, doorArcEnd, false, 0);
    dHole.closePath();
    frontShape.holes.push(dHole);

    if (Math.abs(fwX - doorX) > doorRx + fwW * 0.55) {
      frontShape.holes.push(makeArchHole(fwX, fwBottomY, fwW, fwH));
    }

    const hasGableWin = (i % 2 === 0);
    const gWinW = 0.76, gWinH = 0.72, gWinBottomY = floorY + h + 0.28;
    if (hasGableWin) {
      frontShape.holes.push(makeArchHole(0, gWinBottomY, gWinW, gWinH));
    }

    const frontWall = new THREE.Mesh(
      new THREE.ExtrudeGeometry(frontShape, { depth: wallT, bevelEnabled: false }),
      wallMat
    );
    frontWall.position.z = halfD - wallT;
    g.add(frontWall);

    if (Math.abs(fwX - doorX) > doorRx + fwW * 0.55) {
      const fWin = createArchedWindow6Pane(fwW, fwH, wallT);
      fWin.position.set(fwX, fwBottomY + (fwH - fwW * 0.5) * 0.5, halfD - wallT);
      g.add(fWin);
    }
    if (hasGableWin) {
      const gw = createArchedWindow6Pane(gWinW, gWinH, wallT);
      gw.position.set(0, gWinBottomY + (gWinH - gWinW * 0.5) * 0.5, halfD - wallT);
      g.add(gw);
    }

    // 2. Arched stone/timber door frame + big colorful round-arched door that opens on approach!
    const archPts = [];
    for (let k = 0; k <= 20; k++) {
      const a = doorArcStart + (k / 20) * (doorArcEnd - doorArcStart);
      archPts.push(new THREE.Vector3(
        doorX + Math.cos(a) * (doorRx + 0.04),
        floorY + doorArchOffset + Math.sin(a) * (doorRy + 0.04),
        halfD - wallT * 0.5
      ));
    }
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 24, 0.09, 8, false),
      darkWoodMat
    ));

    // Door threshold step
    const step = new THREE.Mesh(new THREE.BoxGeometry(doorFloorHalfW * 2 + 0.55, 0.22, 0.72), stoneMat);
    step.position.set(doorX, 0.11, halfD + 0.26);
    g.add(step);

    // Hinged door panel on left jamb (-X) swinging outward (+Z)
    const hingeX = doorX - doorFloorHalfW;
    const doorPivot = new THREE.Group();
    doorPivot.position.set(hingeX, floorY, halfD - wallT * 0.5);

    const dpShape = new THREE.Shape();
    const rsX = doorFloorHalfW + Math.cos(doorArcStart) * doorRx;
    const reX = doorFloorHalfW + Math.cos(doorArcEnd) * doorRx;
    dpShape.moveTo(reX, 0);
    dpShape.lineTo(rsX, 0);
    dpShape.absellipse(doorFloorHalfW, doorArchOffset, doorRx - 0.02, doorRy - 0.02, doorArcStart, doorArcEnd, false, 0);
    dpShape.closePath();

    // Small round porthole window inside the door upper half
    const pX = doorFloorHalfW, pY = doorArchOffset + 0.44, pR = 0.24;
    const portHole = new THREE.Path();
    portHole.absarc(pX, pY, pR, 0, Math.PI * 2, true);
    dpShape.holes.push(portHole);

    const doorPanel = new THREE.Mesh(
      new THREE.ExtrudeGeometry(dpShape, { depth: 0.09, bevelEnabled: false }),
      doorMat
    );
    doorPanel.position.z = -0.045;
    doorPivot.add(doorPanel);

    const portGlass = new THREE.Mesh(new THREE.CircleGeometry(pR, 16), glassMat);
    portGlass.position.set(pX, pY, 0);
    doorPivot.add(portGlass);
    const pBarV = new THREE.Mesh(new THREE.BoxGeometry(0.04, pR * 2, 0.11), darkWoodMat);
    pBarV.position.set(pX, pY, 0);
    doorPivot.add(pBarV);
    const pBarH = new THREE.Mesh(new THREE.BoxGeometry(pR * 2, 0.04, 0.11), darkWoodMat);
    pBarH.position.set(pX, pY, 0);
    doorPivot.add(pBarH);
    const pRim = new THREE.Mesh(new THREE.TorusGeometry(pR + 0.025, 0.035, 8, 20), darkWoodMat);
    pRim.position.set(pX, pY, 0.045);
    doorPivot.add(pRim);

    // Forged iron strap + round handle knob (both sides)
    const strap = new THREE.Mesh(new THREE.BoxGeometry(doorFloorHalfW * 1.4, 0.11, 0.12), ironMat);
    strap.position.set(doorFloorHalfW * 1.0, 0.48, 0);
    doorPivot.add(strap);
    const knobOut = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), ironMat);
    knobOut.position.set(doorFloorHalfW * 1.56, 0.88, 0.09);
    doorPivot.add(knobOut);
    const knobIn = knobOut.clone();
    knobIn.position.z = -0.09;
    doorPivot.add(knobIn);

    g.add(doorPivot);

    // 3. BACK WALL (-Z) with gable & offset 6-pane arched window
    const bwX = (i % 2 === 0 ? 1 : -1) * (w * 0.18);
    const bwW = 0.84 + ((i + 2) % 3) * 0.14;
    const bwH = 1.02 + (i % 3) * 0.16;
    const bwBottomY = floorY + 1.15;
    const backShape = new THREE.Shape();
    backShape.moveTo(-halfW, floorY);
    backShape.lineTo(halfW, floorY);
    backShape.lineTo(halfW, floorY + h);
    backShape.lineTo(0, apexY);
    backShape.lineTo(-halfW, floorY + h);
    backShape.closePath();
    backShape.holes.push(makeArchHole(bwX, bwBottomY, bwW, bwH));

    const backWall = new THREE.Mesh(
      new THREE.ExtrudeGeometry(backShape, { depth: wallT, bevelEnabled: false }),
      wallMat
    );
    backWall.position.z = -halfD;
    g.add(backWall);

    const bWin = createArchedWindow6Pane(bwW, bwH, wallT);
    bWin.rotation.y = Math.PI;
    bWin.position.set(bwX, bwBottomY + (bwH - bwW * 0.5) * 0.5, -halfD + wallT);
    g.add(bWin);

    // 4. LEFT (-X) and RIGHT (+X) walls with staggered see-through 6-pane arched windows
    const swZ = (i % 2 === 0 ? -1 : 1) * (d * 0.14);
    const swW = 0.82 + (i % 2) * 0.18;
    const swH = 1.08 + ((i + 1) % 2) * 0.22;
    const swBottomY = floorY + 1.10 + (i % 3) * 0.12;

    for (const side of [-1, 1]) {
      const sShape = new THREE.Shape();
      sShape.moveTo(-halfD, floorY);
      sShape.lineTo(halfD, floorY);
      sShape.lineTo(halfD, floorY + h);
      sShape.lineTo(-halfD, floorY + h);
      sShape.closePath();
      const holeZ = side === 1 ? -swZ : swZ;
      sShape.holes.push(makeArchHole(holeZ, swBottomY, swW, swH));

      const sWall = new THREE.Mesh(
        new THREE.ExtrudeGeometry(sShape, { depth: wallT, bevelEnabled: false }),
        wallMat
      );
      sWall.rotation.y = side === 1 ? Math.PI / 2 : -Math.PI / 2;
      sWall.position.x = side === 1 ? (halfW - wallT) : (-halfW + wallT);
      g.add(sWall);

      const sWin = createArchedWindow6Pane(swW, swH, wallT);
      sWin.rotation.y = side === 1 ? Math.PI / 2 : -Math.PI / 2;
      sWin.position.set(side === 1 ? (halfW - wallT) : (-halfW + wallT), swBottomY + (swH - swW * 0.5) * 0.5, swZ);
      g.add(sWin);
    }

    // 5. Decorative corner timber posts & horizontal beam band
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, h + 0.1, 0.24), darkWoodMat);
        post.position.set(sx * (halfW - 0.02), floorY + h * 0.5, sz * (halfD - 0.02));
        g.add(post);
      }
    }
    const eaveBandF = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.22, 0.16), darkWoodMat);
    eaveBandF.position.set(0, floorY + h - 0.11, halfD + 0.02);
    g.add(eaveBandF);
    const eaveBandB = eaveBandF.clone();
    eaveBandB.position.z = -halfD - 0.02;
    g.add(eaveBandB);

    // 6. Pitched Gable Roof with overhanging eaves & ridge beam
    const overhangX = 0.55;
    const overhangZ = 0.55;
    const slopeLen = Math.hypot(halfW + overhangX, gableH + 0.35);
    const slopeAngle = Math.atan2(gableH, halfW);
    for (const side of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.24, d + overhangZ * 2), roofMat);
      panel.position.set(side * (halfW + overhangX) * 0.5, floorY + h + gableH * 0.5 - 0.1, 0);
      panel.rotation.z = -side * slopeAngle;
      g.add(panel);
    }
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, d + overhangZ * 2 + 0.1), darkWoodMat);
    ridge.position.set(0, apexY + 0.05, 0);
    g.add(ridge);

    // 7. Brick/stone chimney + chimney pot (varied left/right side)
    const chSide = i % 2 === 0 ? 1 : -1;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.76, gableH + 1.8, 0.76), chimneyMat);
    chimney.position.set(chSide * (halfW * 0.45), floorY + h + gableH * 0.55, -halfD * 0.35);
    g.add(chimney);
    const chPot = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.46, 8), chimneyMat);
    chPot.position.set(chSide * (halfW * 0.45), floorY + h + gableH * 0.55 + (gableH + 1.8) * 0.5 + 0.2, -halfD * 0.35);
    g.add(chPot);

    // 8. Simple cozy interior prop (warm lantern disc + floor rug) visible through the 6-pane arched windows!
    const rugMat = new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.96 });
    const rug = new THREE.Mesh(new THREE.CylinderGeometry(Math.min(w, d) * 0.24, Math.min(w, d) * 0.24, 0.03, 14), rugMat);
    rug.position.set(0, floorY + 0.06, 0);
    g.add(rug);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), interiorWarmMat);
    lantern.position.set(0, floorY + h - 0.55, 0);
    g.add(lantern);

    g.userData = { id: c.id, name: c.name, region: c.region, quest: c.quest };
    scene.add(g);

    houseRecords.push({
      cx: c.x,
      cz: c.z,
      baseY,
      floorY,
      rotY: c.rotY,
      cos: Math.cos(c.rotY),
      sin: Math.sin(c.rotY),
      halfW,
      halfD,
      wallT,
      doorX,
      doorWalkHalfW: Math.max(0.75, doorFloorHalfW - 0.05),
      doorPivot,
      doorAngle: 0,
      inside: false
    });
  }
}

// Smoothly open/close all house doors as player approaches or walks through
export function updateHouseDoors(dt, playerRig) {
  const px = playerRig.position.x;
  const pz = playerRig.position.z;
  const lerpK = 1 - Math.exp(-6.5 * dt);

  for (let i = 0; i < houseRecords.length; i++) {
    const hr = houseRecords[i];
    // Quick outer distance reject for Quest 3 speed
    if (Math.abs(px - hr.cx) > hr.halfW + 6.0 || Math.abs(pz - hr.cz) > hr.halfD + 6.0) {
      if (Math.abs(hr.doorAngle) > 0.01) {
        hr.doorAngle += (0 - hr.doorAngle) * lerpK;
        hr.doorPivot.rotation.y = hr.doorAngle;
      }
      continue;
    }

    const dx = px - hr.cx;
    const dz = pz - hr.cz;
    const lx = dx * hr.cos - dz * hr.sin;
    const lz = dx * hr.sin + dz * hr.cos;
    const distToDoor = Math.hypot(lx - hr.doorX, lz - hr.halfD);

    let target = 0.0;
    if (distToDoor < 3.6 && Math.abs(lx - hr.doorX) < hr.doorWalkHalfW + 1.25) {
      const pushFactor = THREE.MathUtils.clamp((3.6 - distToDoor) / 2.0, 0, 1);
      target = -1.72 * pushFactor; // swings outward (+Z) like cottage.js
    }
    hr.doorAngle += (target - hr.doorAngle) * lerpK;
    hr.doorPivot.rotation.y = hr.doorAngle;
  }
}

// Fast O(1) walk-in collision & raised floor height for all 26 decorative houses
export function applyHousesPhysics(playerRig, playerRadius, vrSeatedOffset, walkY) {
  const px = playerRig.position.x;
  const pz = playerRig.position.z;
  const wallPad = Math.min(playerRadius * 0.42, 0.20);

  for (let i = 0; i < houseRecords.length; i++) {
    const hr = houseRecords[i];
    if (Math.abs(px - hr.cx) > hr.halfW + 2.5 || Math.abs(pz - hr.cz) > hr.halfD + 2.5) {
      hr.inside = false;
      continue;
    }

    const dx = px - hr.cx;
    const dz = pz - hr.cz;
    let lx = dx * hr.cos - dz * hr.sin;
    let lz = dx * hr.sin + dz * hr.cos;

    const inDoorX = Math.abs(lx - hr.doorX) < hr.doorWalkHalfW;
    const inDoorCorridor = inDoorX && lz >= hr.halfD - 1.1 && lz <= hr.halfD + 1.2;

    if (inDoorCorridor) {
      if (lz < hr.halfD - 0.12) hr.inside = true;
      else if (lz > hr.halfD + 0.18) hr.inside = false;
    }

    const innerX = hr.halfW - hr.wallT - wallPad;
    const innerZ = hr.halfD - hr.wallT - wallPad;
    const outerX = hr.halfW + wallPad;
    const outerZ = hr.halfD + wallPad;

    if (hr.inside) {
      if (lx > innerX) lx = innerX;
      if (lx < -innerX) lx = -innerX;
      if (lz < -innerZ) lz = -innerZ;
      if (lz > innerZ && !inDoorCorridor) lz = innerZ;
      playerRig.position.x = hr.cx + (lx * hr.cos + lz * hr.sin);
      playerRig.position.z = hr.cz + (-lx * hr.sin + lz * hr.cos);
      return Math.max(walkY, hr.baseY + hr.floorY);
    }

    if (!inDoorCorridor && Math.abs(lx) < outerX && Math.abs(lz) < outerZ) {
      const penX = outerX - Math.abs(lx);
      const penZ = outerZ - Math.abs(lz);
      if (penX < penZ) lx = lx >= 0 ? outerX : -outerX;
      else lz = lz >= 0 ? outerZ : -outerZ;
      playerRig.position.x = hr.cx + (lx * hr.cos + lz * hr.sin);
      playerRig.position.z = hr.cz + (-lx * hr.sin + lz * hr.cos);
    } else if (inDoorCorridor && lz < hr.halfD + 0.15) {
      return Math.max(walkY, hr.baseY + hr.floorY);
    }
  }

  return walkY;
}
