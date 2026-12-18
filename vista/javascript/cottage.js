import * as THREE from 'three';

export const cottagePos = { x: 8.5, z: -7.5 };

let cottageWrapper = null;
let cottageInteriorBounds = null;
let fireplaceLight = null;
let fpEmberPoints = null;
let fpEmberData = [];
let doorPivot = null;
let doorAngle = 0;
let wasInsideCottage = false;
let chestLidPivot = null;
let chestLidAngle = 0;
let chestLocalPos = null;
let chestGlowLight = null;
let ottomanLidPivot = null;
let ottomanLidAngle = 0;
const ottomanLocalPos = { x: -0.22, z: 0.85 };

export function updateCottageChest(dt, playerRig) {
  if (!cottageInteriorBounds) return;
  const sb = cottageInteriorBounds;
  const dx = playerRig.position.x - sb.cx;
  const dz = playerRig.position.z - sb.cz;
  const lx = dx * sb.cos - dz * sb.sin;
  const lz = dx * sb.sin + dz * sb.cos;
  const currentFeetY = playerRig.position.y;
  const downstairs = currentFeetY < sb.baseY + sb.upperY - 0.65;

  if (chestLidPivot && chestLocalPos) {
    const dist = Math.hypot(lx - chestLocalPos.x, lz - chestLocalPos.z);
    const open = downstairs && dist < 2.6;
    const target = open ? -1.85 : 0.0; // swing lid backward on rear hinge (~106 deg)
    chestLidAngle += (target - chestLidAngle) * (1 - Math.exp(-5.5 * dt));
    chestLidPivot.rotation.x = chestLidAngle;
    if (chestGlowLight) {
      const openFrac = THREE.MathUtils.clamp(-chestLidAngle / 1.85, 0, 1);
      chestGlowLight.intensity = 2.6 * openFrac;
    }
  }

  if (ottomanLidPivot) {
    const oDist = Math.hypot(lx - ottomanLocalPos.x, lz - ottomanLocalPos.z);
    const oOpen = !downstairs && oDist < 2.35;
    const oTarget = oOpen ? -1.75 : 0.0; // swing ottoman lid open backward
    ottomanLidAngle += (oTarget - ottomanLidAngle) * (1 - Math.exp(-5.5 * dt));
    ottomanLidPivot.rotation.x = ottomanLidAngle;
  }
}

export function setCottageInside(val) {
  wasInsideCottage = Boolean(val);
}

export function getCottageBedroomSpawn() {
  if (!cottageInteriorBounds) return null;
  const sb = cottageInteriorBounds;
  // Spawn standing on the woven rug on the upstairs floor, facing the cozy Hobbit bedroom
  const lx = 0.25;
  const lz = 0.65;
  const wx = sb.cx + (lx * sb.cos + lz * sb.sin);
  const wz = sb.cz + (-lx * sb.sin + lz * sb.cos);
  return { x: wx, y: sb.baseY + sb.upperY, z: wz, yaw: sb.rotY + Math.PI };
}

export function updateCottageDoor(dt, playerRig) {
  if (!doorPivot || !cottageInteriorBounds) return;
  const sb = cottageInteriorBounds;
  const dx = playerRig.position.x - sb.cx;
  const dz = playerRig.position.z - sb.cz;
  const lx = dx * sb.cos - dz * sb.sin;
  const lz = dx * sb.sin + dz * sb.cos;
  const dist = Math.hypot(lx - sb.doorX, lz - sb.halfD);

  // Player-pushed outward swing: negative Y rotation swings (+X panel) strictly OUTWARD (+Z)
  let target = 0.0;
  if (dist < 3.9 && Math.abs(lx - sb.doorX) < sb.doorWalkHalfW + 1.4) {
    const pushFactor = THREE.MathUtils.clamp((3.9 - dist) / 2.2, 0, 1);
    target = -1.72 * pushFactor; // max ~98 deg outward, never swings inward
  }
  doorAngle += (target - doorAngle) * (1 - Math.exp(-6.5 * dt));
  doorPivot.rotation.y = doorAngle;
}

export function updateCottageFireplace(elapsedSec) {
  if (fireplaceLight) {
    fireplaceLight.intensity = 6.8 + Math.sin(elapsedSec * 11.7) * 1.1 + Math.cos(elapsedSec * 19.3) * 0.7;
  }
  if (fpEmberPoints && fpEmberData.length > 0) {
    const pos = fpEmberPoints.geometry.attributes.position;
    for (let i = 0; i < fpEmberData.length; i++) {
      const e = fpEmberData[i];
      const life = (elapsedSec * e.speed + e.phase) % 1.0;
      const y = 0.22 + life * 1.18; // stay cleanly inside firebox below the mantel
      const wobble = Math.sin(elapsedSec * 3.8 + e.phase * 14.0) * 0.08 * life;
      pos.setXYZ(i, e.baseX + wobble, y, e.baseZ + Math.cos(elapsedSec * 2.9 + e.phase * 11.0) * 0.14 * life);
    }
    pos.needsUpdate = true;
  }
}

function buildCottageInterior(scene, getTerrainHeight, cW, cD, cH, rotY, cottageMesh, gltfLoader, reportAssetError) {
  const group = new THREE.Group();
  // Small forward shift (+Z local) aligns cleanly behind cottage.glb's front arch without clipping pots
  const zOffset = cD * 0.02;
  const posX = cottagePos.x + Math.sin(rotY) * zOffset;
  const posZ = cottagePos.z + Math.cos(rotY) * zOffset;
  const groundY = getTerrainHeight(cottagePos.x, cottagePos.z);

  group.position.set(posX, groundY, posZ);
  group.rotation.y = rotY;

  // Paper-thin walls (4cm); compact depth keeps back wall safely inside cottage.glb's curved rear
  const inW = cW * 0.66;
  const inD = cD * 0.43; // slightly shallower front-to-back
  const halfW = inW * 0.5;
  const halfD = inD * 0.5;
  const wallT = 0.04; // paper-thin walls
  const floorY = 0.94; // raised slightly
  const upperY = floorY + 3.85; // raised downstairs ceiling for generous headroom
  const wallH = upperY + 0.85; // extra knee-wall height so upstairs feels roomy
  const gableH = 3.75; // taller pitched apex roof so you never bang your head climbing up
  const apexY = wallH + gableH;

  // Oval front doorway: fractionally bigger, shifted slightly up & right from inside (-X)
  const doorX = inW * 0.105;
  const doorRx = 1.56;
  const doorRy = 1.98;
  const doorArchOffset = 1.02; // ellipse center height above floorY
  const doorArcStart = -Math.asin(doorArchOffset / doorRy);
  const doorArcEnd = Math.PI - doorArcStart;
  const doorFloorHalfW = doorRx * Math.sqrt(1 - (doorArchOffset / doorRy) * (doorArchOffset / doorRy));

  // Textures loaded from ./assets/
  const texLoader = new THREE.TextureLoader();
  function loadRepeatTex(url, rx, ry) {
    const t = texLoader.load(url);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const brickTex = loadRepeatTex('./assets/brickwall.jpg', 2.0, 2.0);
  const brickWallBump = loadRepeatTex('./assets/brickwall.jpg', 0.35, 0.35);
  const pineTex = loadRepeatTex('./assets/pinegrain.jpeg', 2.0, 2.0);
  const darkWoodTex = loadRepeatTex('./assets/woodgrain.jpg', 1.5, 1.5);

  // Materials
  const plasterMat = new THREE.MeshStandardMaterial({
    color: 0xf0e8dc,
    bumpMap: brickWallBump,
    bumpScale: 0.045,
    roughness: 0.93,
    side: THREE.DoubleSide
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xa09c96, map: brickTex, bumpMap: brickTex, bumpScale: 0.05, roughness: 0.90 });
  const hearthStoneMat = new THREE.MeshStandardMaterial({ color: 0x77736e, map: brickTex, bumpMap: brickTex, bumpScale: 0.06, roughness: 0.94 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb9926d, map: pineTex, roughness: 0.82 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x7a563b, map: darkWoodTex, roughness: 0.86 });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff6b1a,
    emissive: 0xff4500,
    emissiveIntensity: 1.5,
    roughness: 0.6
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b5,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    roughness: 0.15,
    side: THREE.DoubleSide
  });

  function makeArchHole(cx, bottomY, winW, winH) {
    const r = winW * 0.5;
    const straightH = Math.max(0.20, winH - r);
    const hole = new THREE.Path();
    hole.moveTo(cx - r, bottomY);
    hole.lineTo(cx + r, bottomY);
    hole.lineTo(cx + r, bottomY + straightH);
    hole.absarc(cx, bottomY + straightH, r, 0, Math.PI, false);
    hole.closePath();
    return hole;
  }

  function createIndoorArchedWindow(winW, winH, cols, rows) {
    const wg = new THREE.Group();
    const r = winW * 0.5;
    const bodyH = Math.max(0.20, winH - r);

    const shape = new THREE.Shape();
    shape.moveTo(-r, -bodyH * 0.5);
    shape.lineTo(r, -bodyH * 0.5);
    shape.lineTo(r, bodyH * 0.5);
    shape.absarc(0, bodyH * 0.5, r, 0, Math.PI, false);
    shape.closePath();

    const pane = new THREE.Mesh(new THREE.ShapeGeometry(shape, 16), glassMat);
    pane.position.z = wallT * 0.5;
    wg.add(pane);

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
      new THREE.ExtrudeGeometry(frameShape, { depth: wallT + 0.12, bevelEnabled: false }),
      darkWoodMat
    );
    frame.position.z = -0.06;
    wg.add(frame);

    const totalGlassH = bodyH + r;
    const glassBottom = -bodyH * 0.5;
    for (let c = 1; c < cols; c++) {
      const mx = -r + (c / cols) * winW;
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.045, totalGlassH - 0.04, 0.06), darkWoodMat);
      m.position.set(mx, glassBottom + totalGlassH * 0.5 - 0.02, wallT * 0.5);
      wg.add(m);
    }
    for (let rr = 1; rr < rows; rr++) {
      const my = glassBottom + (rr / rows) * totalGlassH;
      const m = new THREE.Mesh(new THREE.BoxGeometry(winW - 0.02, 0.045, 0.06), darkWoodMat);
      m.position.set(0, my, wallT * 0.5);
      wg.add(m);
    }

    const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.30, 0.09, 0.28), woodMat);
    sill.position.set(0, -bodyH * 0.5 - 0.045, wallT + 0.12);
    wg.add(sill);

    return wg;
  }

  // 1. Stone foundation plinth + Ground Floor Deck
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(inW + 0.04, floorY, inD + 0.04), stoneMat);
  plinth.position.y = floorY * 0.5;
  group.add(plinth);

  const groundFloor = new THREE.Mesh(new THREE.BoxGeometry(inW, 0.08, inD), woodMat);
  groundFloor.position.y = floorY + 0.01;
  group.add(groundFloor);

  // 2. Paper-thin Front wall (+Z) with rounded circular doorway + front window (up & right from inside)
  const frontWinX = -inW * 0.345;
  const frontWinW = 0.92;
  const frontWinH = 1.24;
  const winBottomY = floorY + 1.225;
  const frontWinBottomY = floorY + 1.545;
  const frontWinCenterY = frontWinBottomY + (frontWinH - frontWinW * 0.5) * 0.5;

  const frontWallShape = new THREE.Shape();
  frontWallShape.moveTo(-halfW, 0);
  frontWallShape.lineTo(halfW, 0);
  frontWallShape.lineTo(halfW, wallH);
  frontWallShape.lineTo(0, apexY);
  frontWallShape.lineTo(-halfW, wallH);
  frontWallShape.closePath();

  const doorHole = new THREE.Path();
  const dStartX = doorX + Math.cos(doorArcStart) * doorRx;
  const dEndX = doorX + Math.cos(doorArcEnd) * doorRx;
  doorHole.moveTo(dEndX, floorY);
  doorHole.lineTo(dStartX, floorY);
  doorHole.absellipse(doorX, floorY + doorArchOffset, doorRx, doorRy, doorArcStart, doorArcEnd, false, 0);
  doorHole.closePath();
  frontWallShape.holes.push(doorHole);

  // Upper dormer window dimensions (attached flush inside front +Z and back -Z apex gables)
  const dWinW = 1.18;
  const dWinH = 0.84;
  const dormerBottomY = upperY + 0.52;
  const dormerCenterY = dormerBottomY + (dWinH - dWinW * 0.5) * 0.5;

  frontWallShape.holes.push(makeArchHole(frontWinX, frontWinBottomY, frontWinW, frontWinH));
  frontWallShape.holes.push(makeArchHole(0, dormerBottomY, dWinW, dWinH));

  const frontWall = new THREE.Mesh(
    new THREE.ExtrudeGeometry(frontWallShape, { depth: wallT, bevelEnabled: false }),
    plasterMat
  );
  frontWall.position.set(0, 0, halfD - wallT);
  group.add(frontWall);

  const frontWin = createIndoorArchedWindow(frontWinW, frontWinH, 2, 3);
  frontWin.rotation.y = Math.PI;
  frontWin.position.set(frontWinX, frontWinCenterY, halfD);
  group.add(frontWin);

  // Tall oval interior door frame: stone voussoirs & uniform TubeGeometry dark-wood arch ring
  const archCount = 21;
  for (let i = 0; i < archCount; i++) {
    const a = doorArcStart + (i / (archCount - 1)) * (doorArcEnd - doorArcStart);
    const bx = doorX + Math.cos(a) * (doorRx + 0.10);
    const by = floorY + doorArchOffset + Math.sin(a) * (doorRy + 0.10);
    const tx = -doorRx * Math.sin(a);
    const ty = doorRy * Math.cos(a);
    const block = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, wallT + 0.12), stoneMat);
    block.position.set(bx, by, halfD - wallT * 0.5 - 0.01);
    block.rotation.z = Math.atan2(ty, tx);
    group.add(block);
  }
  const archPts = [];
  const archSegs = 40;
  for (let i = 0; i <= archSegs; i++) {
    const a = doorArcStart + (i / archSegs) * (doorArcEnd - doorArcStart);
    archPts.push(new THREE.Vector3(
      doorX + Math.cos(a) * (doorRx + 0.01),
      floorY + doorArchOffset + Math.sin(a) * (doorRy + 0.01),
      halfD - wallT * 0.5 - 0.01
    ));
  }
  const innerArchRing = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 44, 0.075, 10, false),
    darkWoodMat
  );
  group.add(innerArchRing);

  const threshold = new THREE.Mesh(new THREE.BoxGeometry(doorFloorHalfW * 2 + 0.20, 0.06, wallT + 0.16), stoneMat);
  threshold.position.set(doorX, floorY + 0.03, halfD - wallT * 0.5 - 0.01);
  group.add(threshold);

  // Replicated teal-blue cottage front door, hinged on the -X jamb, swings outwards (+Z)
  const hingeLocalX = doorX - doorFloorHalfW;
  doorPivot = new THREE.Group();
  doorPivot.position.set(hingeLocalX, floorY, halfD - wallT * 0.5);

  const doorTealMat = new THREE.MeshStandardMaterial({ color: 0x4f7f83, roughness: 0.78 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x262629, roughness: 0.48, metalness: 0.72 });
  const wreathMat = new THREE.MeshStandardMaterial({ color: 0xc27d32, roughness: 0.85 });

  const doorPanelShape = new THREE.Shape();
  const relStartX = doorFloorHalfW + Math.cos(doorArcStart) * doorRx;
  const relEndX = doorFloorHalfW + Math.cos(doorArcEnd) * doorRx;
  doorPanelShape.moveTo(relEndX, 0);
  doorPanelShape.lineTo(relStartX, 0);
  doorPanelShape.absellipse(doorFloorHalfW, doorArchOffset, doorRx - 0.02, doorRy - 0.02, doorArcStart, doorArcEnd, false, 0);
  doorPanelShape.closePath();

  // Small round porthole window cutout in the upper half of the door
  const pX = doorFloorHalfW;
  const pY = doorArchOffset + 0.62;
  const pR = 0.34;
  const portHole = new THREE.Path();
  portHole.absarc(pX, pY, pR, 0, Math.PI * 2, true);
  doorPanelShape.holes.push(portHole);

  const doorPanel = new THREE.Mesh(
    new THREE.ExtrudeGeometry(doorPanelShape, { depth: 0.08, bevelEnabled: false }),
    doorTealMat
  );
  doorPanel.position.z = -0.04;
  doorPivot.add(doorPanel);

  // See-through glass & crossbars in door porthole
  const portGlass = new THREE.Mesh(new THREE.CircleGeometry(pR, 20), glassMat);
  portGlass.position.set(pX, pY, 0);
  doorPivot.add(portGlass);
  const pBarV = new THREE.Mesh(new THREE.BoxGeometry(0.05, pR * 2, 0.11), darkWoodMat);
  pBarV.position.set(pX, pY, 0);
  doorPivot.add(pBarV);
  const pBarH = new THREE.Mesh(new THREE.BoxGeometry(pR * 2, 0.05, 0.11), darkWoodMat);
  pBarH.position.set(pX, pY, 0);
  doorPivot.add(pBarH);
  const pRim = new THREE.Mesh(new THREE.TorusGeometry(pR + 0.03, 0.045, 10, 28), darkWoodMat);
  pRim.position.set(pX, pY, 0.04);
  doorPivot.add(pRim);
  const pRimIn = pRim.clone();
  pRimIn.position.z = -0.04;
  doorPivot.add(pRimIn);

  // Subtle decorative vertical plank grooves
  for (let i = -2; i <= 2; i++) {
    const gx = doorFloorHalfW + i * 0.44;
    if (Math.abs(gx - doorFloorHalfW) > doorFloorHalfW - 0.15) continue;
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.85, 0.10), darkWoodMat);
    groove.position.set(gx, 0.95, 0);
    doorPivot.add(groove);
  }

  // Lower forged iron strap bar + round handle knob (both sides)
  const strap = new THREE.Mesh(new THREE.BoxGeometry(doorFloorHalfW * 1.45, 0.14, 0.13), ironMat);
  strap.position.set(doorFloorHalfW * 1.05, 0.58, 0);
  doorPivot.add(strap);
  const knobOut = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), ironMat);
  knobOut.position.set(doorFloorHalfW * 1.68, 1.02, 0.10);
  doorPivot.add(knobOut);
  const knobIn = knobOut.clone();
  knobIn.position.z = -0.10;
  doorPivot.add(knobIn);

  // Small harvest wreath below the porthole on the exterior face
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.075, 8, 22, Math.PI * 1.15), wreathMat);
  wreath.position.set(pX, pY - 0.02, 0.06);
  wreath.rotation.z = Math.PI * 0.92;
  doorPivot.add(wreath);

  group.add(doorPivot);

  // 3. Paper-thin Right wall (+X) with front-right 2x3 window cutout
  const rightWinZ = inD * 0.22 + 0.32; // shifted a foot to the right
  const rightWinW = 0.94;
  const rightWinH = 1.24;
  const rightWinCenterY = winBottomY + (rightWinH - rightWinW * 0.5) * 0.5;

  const rightWallShape = new THREE.Shape();
  rightWallShape.moveTo(-halfD, 0);
  rightWallShape.lineTo(halfD, 0);
  rightWallShape.lineTo(halfD, wallH);
  rightWallShape.lineTo(-halfD, wallH);
  rightWallShape.closePath();
  rightWallShape.holes.push(makeArchHole(-rightWinZ, winBottomY, rightWinW, rightWinH));

  const rightWall = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rightWallShape, { depth: wallT, bevelEnabled: false }),
    plasterMat
  );
  rightWall.rotation.y = Math.PI / 2;
  rightWall.position.set(halfW - wallT, 0, 0);
  group.add(rightWall);

  const rightWin = createIndoorArchedWindow(rightWinW, rightWinH, 2, 3);
  rightWin.rotation.y = -Math.PI / 2;
  rightWin.position.set(halfW, rightWinCenterY, rightWinZ);
  group.add(rightWin);

  // 4. Paper-thin Back wall (-Z) with apex gable & cutout for upstairs dormer window
  const backWallShape = new THREE.Shape();
  backWallShape.moveTo(-halfW, 0);
  backWallShape.lineTo(halfW, 0);
  backWallShape.lineTo(halfW, wallH);
  backWallShape.lineTo(0, apexY);
  backWallShape.lineTo(-halfW, wallH);
  backWallShape.closePath();
  backWallShape.holes.push(makeArchHole(0, dormerBottomY, dWinW, dWinH));

  const backWall = new THREE.Mesh(
    new THREE.ExtrudeGeometry(backWallShape, { depth: wallT, bevelEnabled: false }),
    plasterMat
  );
  backWall.position.set(0, 0, -halfD);
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, inD), plasterMat);
  leftWall.position.set(-halfW + wallT * 0.5, wallH * 0.5, 0);
  group.add(leftWall);

  // Slim indoor corner timber posts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallH, 0.14), darkWoodMat);
      post.position.set(sx * (halfW - 0.07), wallH * 0.5, sz * (halfD - 0.07));
      group.add(post);
    }
  }

  // 5. Three invisible front steps (aligned with cottage.glb's sculpted stone steps)
  const stepW = doorFloorHalfW * 2 + 0.65;
  const stepDepth = 0.52;
  const stepRise = floorY / 3;
  for (let i = 0; i < 3; i++) {
    const sh = (3 - i) * stepRise;
    const step = new THREE.Mesh(new THREE.BoxGeometry(stepW, sh, stepDepth), stoneMat);
    step.position.set(doorX, sh * 0.5, halfD + stepDepth * 0.5 + i * stepDepth);
    step.visible = false; // invisible collision guide so sculpted exterior steps show cleanly
    group.add(step);
  }

  // 6. Back-wall stairs — wider, even steeper, landing right under the tall center peak
  const stairDepth = 1.48;
  const stairMinZ = -halfD + wallT;
  const stairMaxZ = stairMinZ + stairDepth;
  const stairCenterZ = (stairMinZ + stairMaxZ) * 0.5;
  const stairStartX = -halfW + wallT + 2.15;
  const stairEndX = halfW - wallT - 2.05;
  const stairSpanX = stairEndX - stairStartX;

  // Upper floor deck covering room except the stairwell opening along the back wall
  const frontDeckD = inD - wallT * 2 - stairDepth - 0.04;
  const mainUpperDeck = new THREE.Mesh(new THREE.BoxGeometry(inW - wallT * 2, 0.16, frontDeckD), woodMat);
  mainUpperDeck.position.set(0, upperY - 0.08, halfD - wallT - frontDeckD * 0.5);
  group.add(mainUpperDeck);

  // Small landing at top-right of the back-wall stairs
  const landingW = Math.max(0.7, halfW - wallT - stairEndX + 0.10);
  const topLanding = new THREE.Mesh(new THREE.BoxGeometry(landingW, 0.16, stairDepth + 0.06), woodMat);
  topLanding.position.set(halfW - wallT - landingW * 0.5, upperY - 0.08, stairCenterZ);
  group.add(topLanding);

  // 16 solid wooden steps climbing left-to-right along the back wall (no banister)
  const numStairs = 14;
  const rise = (upperY - floorY) / numStairs;
  const treadW = stairSpanX / numStairs;
  for (let i = 0; i < numStairs; i++) {
    const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(treadW + 0.04, rise * 0.92, stairDepth), woodMat);
    stepMesh.position.set(
      stairStartX + (i + 0.5) * treadW,
      floorY + (i + 0.5) * rise,
      stairCenterZ
    );
    group.add(stepMesh);
  }

  // 7. Cozy Fireplace on the RIGHT (+X) side downstairs beneath exterior chimney
  const fpGroup = new THREE.Group();
  const fpX = halfW - wallT - 0.36;
  const fpZ = -inD * 0.06;
  fpGroup.position.set(fpX, floorY, fpZ);

  const hearth = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 1.65), hearthStoneMat);
  hearth.position.set(-0.06, 0.07, 0);
  fpGroup.add(hearth);

  const fpBack = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.45, 1.38), hearthStoneMat);
  fpBack.position.set(0.28, 0.80, 0);
  fpGroup.add(fpBack);

  for (const sz of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.45, 0.26), stoneMat);
    pier.position.set(0.04, 0.80, sz * 0.56);
    fpGroup.add(pier);
  }

  const mantel = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 1.62), darkWoodMat);
  mantel.position.set(0.0, 1.56, 0);
  fpGroup.add(mantel);

  const chimneyBreast = new THREE.Mesh(new THREE.BoxGeometry(0.50, wallH - floorY - 1.55, 1.18), stoneMat);
  chimneyBreast.position.set(0.16, 1.62 + (wallH - floorY - 1.55) * 0.5, 0);
  fpGroup.add(chimneyBreast);

  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.60, 8), darkWoodMat);
  log1.rotation.set(Math.PI / 2, 0, 0.25);
  log1.position.set(-0.02, 0.22, 0.02);
  fpGroup.add(log1);
  const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.55, 8), darkWoodMat);
  log2.rotation.set(Math.PI / 2, 0, -0.35);
  log2.position.set(-0.05, 0.28, -0.04);
  fpGroup.add(log2);
  const embers = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), emberMat);
  embers.scale.set(0.85, 0.45, 1.15);
  embers.position.set(-0.02, 0.20, 0);
  fpGroup.add(embers);

  fireplaceLight = new THREE.PointLight(0xff7b29, 7.5, 11, 1.6);
  fireplaceLight.position.set(-0.42, 0.65, 0);
  fpGroup.add(fireplaceLight);

  // Rising glowing embers drifting up the fireplace chimney
  const EMBER_COUNT = 22;
  const emberPositions = new Float32Array(EMBER_COUNT * 3);
  fpEmberData = [];
  for (let i = 0; i < EMBER_COUNT; i++) {
    const baseX = -0.08 + Math.random() * 0.16;
    const baseZ = (Math.random() - 0.5) * 0.55;
    fpEmberData.push({ baseX, baseZ, speed: 0.28 + Math.random() * 0.34, phase: Math.random() });
    emberPositions[i * 3] = baseX;
    emberPositions[i * 3 + 1] = 0.25 + Math.random() * 1.8;
    emberPositions[i * 3 + 2] = baseZ;
  }
  const fpEmberGeo = new THREE.BufferGeometry();
  fpEmberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
  const fpEmberMat = new THREE.PointsMaterial({
    color: 0xffaa33,
    size: 0.09,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });
  fpEmberPoints = new THREE.Points(fpEmberGeo, fpEmberMat);
  fpGroup.add(fpEmberPoints);

  group.add(fpGroup);

  // 8. Upstairs arched windows attached flush to front (+Z) and back (-Z) walls
  const frontDormerWin = createIndoorArchedWindow(dWinW, dWinH, 3, 2);
  frontDormerWin.rotation.y = Math.PI;
  frontDormerWin.position.set(0, dormerCenterY, halfD);
  group.add(frontDormerWin);

  const backDormerWin = createIndoorArchedWindow(dWinW, dWinH, 3, 2);
  backDormerWin.position.set(0, dormerCenterY, -halfD);
  group.add(backDormerWin);

  // Pitched apex roof panels meeting at the ridge (tapers cleanly inside cottage.glb's thatched roof)
  const slopeLen = Math.hypot(halfW, gableH) + 0.08;
  const slopeAngle = Math.atan2(gableH, halfW);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x4b311e, roughness: 0.90, side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.06, inD + 0.04), roofMat);
    panel.position.set(side * halfW * 0.5, wallH + gableH * 0.5, 0);
    panel.rotation.z = -side * slopeAngle;
    group.add(panel);
  }

  const interiorLight = new THREE.PointLight(0xffcf8b, 4.2, 12, 1.6);
  interiorLight.position.set(0, floorY + 2.85, 0);
  group.add(interiorLight);

  const upperLight = new THREE.PointLight(0xffdfad, 4.8, 13, 1.5);
  upperLight.position.set(0, upperY + 2.6, 0.35);
  group.add(upperLight);

  // =========================================================================
  // 9. INTRICATE HOBBIT BEDROOM (UPSTAIRS — STARTING LOCATION)
  // =========================================================================
  const bedRoom = new THREE.Group();
  bedRoom.position.set(0, upperY, 0);

  const oakMat = new THREE.MeshStandardMaterial({ color: 0xa67c56, map: pineTex, roughness: 0.78 });
  const quiltGreenMat = new THREE.MeshStandardMaterial({ color: 0x3f6b3c, roughness: 0.92 });
  const quiltGoldMat = new THREE.MeshStandardMaterial({ color: 0xc89d42, roughness: 0.88 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.95 });
  const rugBurgundyMat = new THREE.MeshStandardMaterial({ color: 0x7b3330, roughness: 0.96 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89d3c, roughness: 0.35, metalness: 0.78 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4b7d3b, roughness: 0.85 });
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffb84d,
    emissiveIntensity: 1.8,
    roughness: 0.4
  });

  // Exposed dark-oak ridge beam & rafters overhead
  const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, inD), darkWoodMat);
  ridgeBeam.position.set(0, apexY - upperY - 0.14, 0);
  bedRoom.add(ridgeBeam);
  for (const rz of [-inD * 0.28, 0.1, inD * 0.32]) {
    const collar = new THREE.Mesh(new THREE.BoxGeometry(inW * 0.56, 0.12, 0.12), darkWoodMat);
    collar.position.set(0, gableH * 0.58 + (wallH - upperY), rz);
    bedRoom.add(collar);
  }

  // Circular woven Shire rug centered on the upstairs floorboards
  const rugOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.025, 32), quiltGreenMat);
  rugOuter.position.set(0.05, 0.014, 0.55);
  bedRoom.add(rugOuter);
  const rugMid = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.028, 32), quiltGoldMat);
  rugMid.position.set(0.05, 0.016, 0.55);
  bedRoom.add(rugMid);
  const rugInner = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.031, 32), rugBurgundyMat);
  rugInner.position.set(0.05, 0.018, 0.55);
  bedRoom.add(rugInner);

  // Cozy carved Hobbit Oak Bed (left-front side of upstairs deck)
  const bed = new THREE.Group();
  bed.position.set(-1.55, 0, 0.85);
  bed.rotation.y = Math.PI * 0.5;
  // Bed frame base
  const bedBase = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.34, 2.08), oakMat);
  bedBase.position.y = 0.22;
  bed.add(bedBase);
  // Mattress
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.26, 1.94), creamMat);
  mattress.position.y = 0.48;
  bed.add(mattress);
  // Quilted forest-green duvet + golden folded throw
  const duvet = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 1.42), quiltGreenMat);
  duvet.position.set(0, 0.58, 0.26);
  bed.add(duvet);
  const throwBlanket = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.16, 0.46), quiltGoldMat);
  throwBlanket.position.set(0, 0.60, 0.72);
  bed.add(throwBlanket);
  // Two plump cream pillows
  for (const px of [-0.34, 0.34]) {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.38), creamMat);
    pillow.position.set(px, 0.66, -0.66);
    pillow.rotation.x = 0.18;
    bed.add(pillow);
  }
  // Arched headboard & footboard + turned corner posts
  const headBoard = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.92, 0.10), darkWoodMat);
  headBoard.position.set(0, 0.72, -1.04);
  bed.add(headBoard);
  const headArchShape = new THREE.Shape();
  headArchShape.moveTo(-0.76, 0);
  headArchShape.absarc(0, 0, 0.76, 0, Math.PI, false);
  headArchShape.closePath();
  const headArch = new THREE.Mesh(
    new THREE.ExtrudeGeometry(headArchShape, { depth: 0.10, bevelEnabled: false }),
    darkWoodMat
  );
  headArch.scale.set(1, 0.42, 1);
  headArch.position.set(0, 1.18, -1.09);
  bed.add(headArch);
  const footBoard = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.62, 0.09), darkWoodMat);
  footBoard.position.set(0, 0.50, 1.04);
  bed.add(footBoard);
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-1.04, 1.04]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, sz < 0 ? 1.32 : 0.90, 10), darkWoodMat);
      post.position.set(sx, sz < 0 ? 0.66 : 0.45, sz);
      bed.add(post);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), brassMat);
      finial.position.set(sx, sz < 0 ? 1.35 : 0.93, sz);
      bed.add(finial);
    }
  }
  bedRoom.add(bed);

  // Carved oak blanket chest / ottoman at foot of the bed (hinged opening lid!)
  const chest = new THREE.Group();
  chest.position.set(ottomanLocalPos.x, 0, ottomanLocalPos.z);
  chest.rotation.y = Math.PI * 0.5;
  const chestBody = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.48, 0.48), oakMat);
  chestBody.position.y = 0.24;
  chest.add(chestBody);
  // Inner folded green quilt revealed when lid swings open
  const insideBlanket = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.08, 0.36), quiltGreenMat);
  insideBlanket.position.y = 0.46;
  chest.add(insideBlanket);
  // Hinged lid pivoted at rear edge (-Z)
  ottomanLidPivot = new THREE.Group();
  ottomanLidPivot.position.set(0, 0.48, -0.24);
  const chestLid = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.10, 0.52), darkWoodMat);
  chestLid.position.set(0, 0.05, 0.24);
  ottomanLidPivot.add(chestLid);
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.12, 0.05), brassMat);
  clasp.position.set(0, 0.01, 0.50);
  ottomanLidPivot.add(clasp);
  chest.add(ottomanLidPivot);
  bedRoom.add(chest);

  // Bedside table with glowing brass lantern & small book stack
  const nightStand = new THREE.Group();
  nightStand.position.set(-2.22, 0, -0.22);
  const nsTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.50), oakMat);
  nsTop.position.y = 0.56;
  nightStand.add(nsTop);
  const nsBody = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.44), darkWoodMat);
  nsBody.position.y = 0.30;
  nightStand.add(nsBody);
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.06, 10), brassMat);
  lanternBase.position.set(-0.10, 0.62, 0);
  nightStand.add(lanternBase);
  const lanternCore = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 10), lampGlowMat);
  lanternCore.position.set(-0.10, 0.74, 0);
  nightStand.add(lanternCore);
  const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.09, 10), brassMat);
  lanternCap.position.set(-0.10, 0.86, 0);
  nightStand.add(lanternCap);
  const bStack1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.16), rugBurgundyMat);
  bStack1.position.set(0.12, 0.615, 0.05);
  bStack1.rotation.y = 0.22;
  nightStand.add(bStack1);
  const bStack2 = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.045, 0.14), quiltGreenMat);
  bStack2.position.set(0.12, 0.66, 0.04);
  bStack2.rotation.y = -0.15;
  nightStand.add(bStack2);
  bedRoom.add(nightStand);

  // Hobbit writing desk & round stool near the front dormer window
  const desk = new THREE.Group();
  desk.position.set(1.25, 0, halfD - 0.58);
  const dTop = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.07, 0.64), oakMat);
  dTop.position.y = 0.76;
  desk.add(dTop);
  for (const sx of [-0.60, 0.60]) {
    for (const sz of [-0.25, 0.25]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.76, 0.07), darkWoodMat);
      leg.position.set(sx, 0.38, sz);
      desk.add(leg);
    }
  }
  const parchment = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.015, 0.26), creamMat);
  parchment.position.set(-0.12, 0.805, 0);
  parchment.rotation.y = 0.14;
  desk.add(parchment);
  const candleStick = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.08, 8), brassMat);
  candleStick.position.set(0.42, 0.83, -0.08);
  desk.add(candleStick);
  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 8), lampGlowMat);
  candle.position.set(0.42, 0.94, -0.08);
  desk.add(candle);
  const stool = new THREE.Group();
  stool.position.set(0.0, 0, -0.62);
  const sSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.07, 16), oakMat);
  sSeat.position.y = 0.48;
  stool.add(sSeat);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.48, 8), darkWoodMat);
    sLeg.position.set(Math.cos(a) * 0.14, 0.24, Math.sin(a) * 0.14);
    stool.add(sLeg);
  }
  desk.add(stool);
  bedRoom.add(desk);



  // Potted Shire fern on the front-left corner
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0xa45736, roughness: 0.88 }));
  pot.position.set(-0.35, 0.14, halfD - 0.36);
  bedRoom.add(pot);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 6), leafMat);
    frond.position.set(-0.35 + Math.cos(a) * 0.10, 0.36, halfD - 0.36 + Math.sin(a) * 0.10);
    frond.rotation.set(Math.sin(a) * 0.65, 0, -Math.cos(a) * 0.65);
    bedRoom.add(frond);
  }

  group.add(bedRoom);

  // =========================================================================
  // 10. DOWNSTAIRS HOBBIT LIVING & KITCHEN (BOOKSHELF, KITCHEN, TABLE & CHAIRS)
  // =========================================================================
  const living = new THREE.Group();
  living.position.set(0, floorY, 0);

  // Moved bookshelf downstairs against the left wall (-X), facing inward (+X)
  const shelf = new THREE.Group();
  const shelfX = -halfW + wallT + 0.22;
  const shelfZ = -0.35;
  shelf.position.set(shelfX, 0, shelfZ);
  shelf.rotation.y = Math.PI * 0.5;
  const sBack = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.85, 0.06), darkWoodMat);
  sBack.position.set(0, 0.925, -0.14);
  shelf.add(sBack);
  for (const sx of [-0.60, 0.60]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.85, 0.30), darkWoodMat);
    side.position.set(sx, 0.925, 0);
    shelf.add(side);
  }
  const bookColors = [0x8b2e2e, 0x2e5b4f, 0x2f436e, 0xb88933, 0x5c3754, 0x4b6e35];
  for (let row = 0; row < 4; row++) {
    const ry = 0.22 + row * 0.44;
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.30), oakMat);
    board.position.set(0, ry, 0);
    shelf.add(board);
    for (let b = 0; b < 10; b++) {
      const bh = 0.22 + ((b * 7 + row * 3) % 5) * 0.025;
      const bMat = new THREE.MeshStandardMaterial({ color: bookColors[(b + row * 2) % bookColors.length], roughness: 0.85 });
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.085, bh, 0.20), bMat);
      book.position.set(-0.46 + b * 0.102, ry + 0.02 + bh * 0.5, 0);
      shelf.add(book);
    }
  }
  living.add(shelf);

  // Small Hobbit Kitchen tucked underneath the front window (to the right of the front door from inside -> -X)
  const kitchen = new THREE.Group();
  const kX = frontWinX;
  const kZ = halfD - wallT - 0.36;
  kitchen.position.set(kX, 0, kZ);
  const kWidth = 2.05;
  const kDepth = 0.66;
  const kCounter = new THREE.Mesh(new THREE.BoxGeometry(kWidth, 0.88, kDepth), oakMat);
  kCounter.position.y = 0.44;
  kitchen.add(kCounter);
  const kTop = new THREE.Mesh(new THREE.BoxGeometry(kWidth + 0.06, 0.07, kDepth + 0.06), stoneMat);
  kTop.position.y = 0.91;
  kitchen.add(kTop);
  // Recessed cabinet doors & brass knobs
  for (const dx of [-0.62, 0.0, 0.62]) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.04), darkWoodMat);
    cab.position.set(dx, 0.44, -kDepth * 0.5 - 0.01);
    kitchen.add(cab);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), brassMat);
    knob.position.set(dx + 0.16, 0.52, -kDepth * 0.5 - 0.045);
    kitchen.add(knob);
  }
  // Ceramic farmhouse sink + curved brass faucet directly under the window
  const sinkBasin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.42), creamMat);
  sinkBasin.position.set(0, 0.93, 0.02);
  kitchen.add(sinkBasin);
  const faucetPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 8), brassMat);
  faucetPipe.position.set(0, 1.09, 0.20);
  kitchen.add(faucetPipe);
  const faucetSpout = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.18), brassMat);
  faucetSpout.position.set(0, 1.22, 0.12);
  kitchen.add(faucetSpout);
  // Copper kettle & stoneware jug
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb8643a, roughness: 0.38, metalness: 0.72 });
  const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), copperMat);
  kettle.scale.set(1, 0.85, 1);
  kettle.position.set(0.62, 1.03, 0);
  kitchen.add(kettle);
  const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.24, 10), creamMat);
  jug.position.set(-0.62, 1.06, -0.02);
  kitchen.add(jug);
  // Cute wooden spice shelves beside the front window
  for (const sy of [1.45, 1.88]) {
    const kShelf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.22), oakMat);
    kShelf.position.set(0.88, sy, 0.18);
    kitchen.add(kShelf);
    for (let j = 0; j < 3; j++) {
      const jarMat = new THREE.MeshStandardMaterial({ color: bookColors[(j + Math.round(sy * 3)) % bookColors.length], roughness: 0.7 });
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 10), jarMat);
      jar.position.set(0.68 + j * 0.20, sy + 0.10, 0.18);
      kitchen.add(jar);
    }
  }
  living.add(kitchen);

  // Round oak cottage table + two chairs facing the fireplace (clear path from door to stairs)
  const tableX = -0.85;
  const tableZ = -0.45;
  const table = new THREE.Group();
  table.position.set(tableX, 0, tableZ);
  const tTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.66, 0.07, 24), oakMat);
  tTop.position.y = 0.76;
  table.add(tTop);
  const tStem = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.72, 12), darkWoodMat);
  tStem.position.y = 0.36;
  table.add(tStem);
  const tFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.08, 16), darkWoodMat);
  tFoot.position.y = 0.04;
  table.add(tFoot);
  // Teapot & two stoneware mugs on the table
  const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.10, 12, 10), quiltGreenMat);
  teapot.position.set(0.0, 0.87, 0.0);
  table.add(teapot);
  for (const mx of [-0.26, 0.28]) {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.042, 0.09, 10), creamMat);
    mug.position.set(mx, 0.84, mx > 0 ? 0.12 : -0.14);
    table.add(mug);
  }
  living.add(table);

  function addChair(cx, cz, ry) {
    const ch = new THREE.Group();
    ch.position.set(cx, 0, cz);
    ch.rotation.y = ry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.46), oakMat);
    seat.position.y = 0.46;
    ch.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.50, 0.05), darkWoodMat);
    back.position.set(0, 0.72, -0.205);
    ch.add(back);
    for (const sx of [-0.19, 0.19]) {
      for (const sz of [-0.19, 0.19]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.46, 0.045), darkWoodMat);
        leg.position.set(sx, 0.23, sz);
        ch.add(leg);
      }
    }
    living.add(ch);
  }
  addChair(tableX - 0.88, tableZ, Math.PI * 0.5);
  addChair(tableX + 0.88, tableZ, -Math.PI * 0.5);

  // Treasure chest (./chest.glb) tucked to the left of the fireplace, under the back-wall stairs
  const underStairChestX = halfW - wallT - 2.05; // shifted further left under the stairs
  const underStairChestZ = -halfD + wallT + 0.98; // clear of the back wall
  chestLocalPos = { x: underStairChestX, z: underStairChestZ };
  if (gltfLoader) {
    gltfLoader.load(
      './assets/chest.glb',
      (gltf) => {
        try {
          const chestModel = gltf.scene;
          chestModel.updateMatrixWorld(true);

          let srcMesh = null;
          chestModel.traverse((ch) => { if (!srcMesh && ch.isMesh) srcMesh = ch; });
          if (!srcMesh || !srcMesh.geometry) return;

          const geom = srcMesh.geometry;
          const posAttr = geom.attributes.position;
          const indexAttr = geom.index;
          const splitY = 0.495; // exact horizontal seam between chest base and domed lid

          const baseIndices = [];
          const lidIndices = [];
          const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;
          for (let t = 0; t < triCount; t++) {
            const a = indexAttr ? indexAttr.getX(t * 3) : t * 3;
            const b = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
            const c = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;
            const avgY = (posAttr.getY(a) + posAttr.getY(b) + posAttr.getY(c)) / 3;
            if (avgY >= splitY) {
              lidIndices.push(a, b, c);
            } else {
              baseIndices.push(a, b, c);
            }
          }

          const baseGeo = geom.clone();
          baseGeo.setIndex(baseIndices);
          const lidGeo = geom.clone();
          lidGeo.setIndex(lidIndices);

          const cMat = Array.isArray(srcMesh.material) ? srcMesh.material[0].clone() : srcMesh.material.clone();
          cMat.side = THREE.DoubleSide;

          const cBox = new THREE.Box3().setFromObject(chestModel);
          const cSize = new THREE.Vector3();
          const cCenter = new THREE.Vector3();
          cBox.getSize(cSize);
          cBox.getCenter(cCenter);
          const targetW = 1.15;
          const s = targetW / Math.max(cSize.x, cSize.z, 0.001);

          const chestWrap = new THREE.Group();
          chestWrap.position.set(underStairChestX, 0, underStairChestZ);

          const scaledGroup = new THREE.Group();
          scaledGroup.scale.setScalar(s);
          scaledGroup.position.set(-cCenter.x * s, -cBox.min.y * s, -cCenter.z * s);

          const baseMesh = new THREE.Mesh(baseGeo, cMat);
          scaledGroup.add(baseMesh);

          // Rear hinge pivot along the seam at the back edge of the chest (-Z)
          const hingeZ = cBox.min.z + 0.02;
          chestLidPivot = new THREE.Group();
          chestLidPivot.position.set(cCenter.x, splitY, hingeZ);
          const lidMesh = new THREE.Mesh(lidGeo, cMat);
          lidMesh.position.set(-cCenter.x, -splitY, -hingeZ);
          chestLidPivot.add(lidMesh);
          scaledGroup.add(chestLidPivot);

          // Dark-wood inner liner & warm gold coin treasure revealed when lid swings open
          const innerW = cSize.x * 0.86;
          const innerD = cSize.z * 0.80;
          const goldMat = new THREE.MeshStandardMaterial({
            color: 0xffc83b,
            emissive: 0x8a5800,
            emissiveIntensity: 0.45,
            roughness: 0.25,
            metalness: 0.90
          });
          const liner = new THREE.Mesh(
            new THREE.BoxGeometry(innerW, splitY * 0.78, innerD),
            new THREE.MeshStandardMaterial({ color: 0x26170c, roughness: 0.95 })
          );
          liner.position.set(cCenter.x, splitY * 0.40, cCenter.z);
          scaledGroup.add(liner);

          // Glittering coin mound inside the base
          const coinPile = new THREE.Mesh(
            new THREE.SphereGeometry(innerD * 0.52, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
            goldMat
          );
          coinPile.scale.set((innerW / innerD) * 0.92, 0.36, 0.92);
          coinPile.position.set(cCenter.x, splitY * 0.76, cCenter.z);
          scaledGroup.add(coinPile);

          chestGlowLight = new THREE.PointLight(0xffcb52, 0.0, 3.8, 1.8);
          chestGlowLight.position.set(cCenter.x, splitY + 0.32, cCenter.z);
          scaledGroup.add(chestGlowLight);

          chestWrap.add(scaledGroup);
          living.add(chestWrap);
        } catch (err) {
          if (reportAssetError) reportAssetError('chest.glb', err);
        }
      },
      undefined,
      (err) => { if (reportAssetError) reportAssetError('chest.glb', err); }
    );
  }

  group.add(living);

  scene.add(group);
  group.updateMatrixWorld(true);

  // Mask cottage.glb's baked-in front door inside our oval doorway cutout (zero CPU cost per frame)
  if (cottageMesh) {
    cottageMesh.updateMatrixWorld(true);
    const invGroup = new THREE.Matrix4().copy(group.matrixWorld).invert();
    const uDoorCenter = new THREE.Vector2(doorX, floorY + doorArchOffset);
    const uDoorRadii = new THREE.Vector2(doorRx * 1.06, doorRy * 1.06);
    const uDoorMinZ = halfD - 1.85;
    const uDoorMaxZ = halfD + 1.85;

    cottageMesh.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((mat) => {
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uDoorInvGroup = { value: invGroup };
          shader.uniforms.uDoorCenter = { value: uDoorCenter };
          shader.uniforms.uDoorRadii = { value: uDoorRadii };
          shader.uniforms.uDoorFloorY = { value: floorY - 0.04 };
          shader.uniforms.uDoorMinZ = { value: uDoorMinZ };
          shader.uniforms.uDoorMaxZ = { value: uDoorMaxZ };

          shader.vertexShader = shader.vertexShader
            .replace(
              '#include <common>',
              `#include <common>
              uniform mat4 uDoorInvGroup;
              varying vec3 vDoorSpacePos;`
            )
            .replace(
              '#include <begin_vertex>',
              `#include <begin_vertex>
              vec4 _dWorld = modelMatrix * vec4(transformed, 1.0);
              vDoorSpacePos = (uDoorInvGroup * _dWorld).xyz;`
            );

          shader.fragmentShader = shader.fragmentShader
            .replace(
              '#include <common>',
              `#include <common>
              uniform vec2 uDoorCenter;
              uniform vec2 uDoorRadii;
              uniform float uDoorFloorY;
              uniform float uDoorMinZ;
              uniform float uDoorMaxZ;
              varying vec3 vDoorSpacePos;`
            )
            .replace(
              'void main() {',
              `void main() {
                vec2 _dRel = (vDoorSpacePos.xy - uDoorCenter) / uDoorRadii;
                if (dot(_dRel, _dRel) < 1.0 && vDoorSpacePos.y > uDoorFloorY && vDoorSpacePos.z > uDoorMinZ && vDoorSpacePos.z < uDoorMaxZ) {
                  discard;
                }`
            );
        };
        mat.customProgramCacheKey = () => 'vista-cottage-door-mask-v21';
        mat.needsUpdate = true;
      });
    });
  }

  wasInsideCottage = false;

  // Cache fast O(1) collision & stair/floor data (zero per-frame raycasts)
  cottageInteriorBounds = {
    cx: posX,
    cz: posZ,
    baseY: groundY,
    rotY,
    cos: Math.cos(rotY),
    sin: Math.sin(rotY),
    halfW,
    halfD,
    wallT,
    floorY,
    upperY,
    doorX,
    doorR: doorRx,
    doorWalkHalfW: Math.max(0.95, doorFloorHalfW - 0.08),
    stepDepth,
    stepW,
    stairMinZ,
    stairMaxZ,
    stairStartX,
    stairEndX,
    eaveLimitX: Math.max(1.65, halfW * 0.72), // invisible upper-floor walls under the sloped eaves
    extHalfW: cW * 0.46, // outer collision reaching cottage.glb exterior edge
    extHalfD: cD * 0.40,
    furnitureBoxes: [
      // Upstairs bedroom (bed, chest, nightstand, writing desk + stool)
      { level: 'up', minX: -2.65, maxX: -0.45, minZ: 0.05, maxZ: 1.65 },
      { level: 'up', minX: -0.48, maxX: 0.04, minZ: 0.30, maxZ: 1.40 },
      { level: 'up', minX: -2.55, maxX: -1.88, minZ: -0.52, maxZ: 0.08 },
      { level: 'up', minX: 0.52, maxX: 1.98, minZ: halfD - 0.96, maxZ: halfD - 0.10 },
      // Downstairs (fireplace/mantel, bookshelf, kitchen counter, round table)
      { level: 'down', minX: fpX - 0.55, maxX: halfW, minZ: fpZ - 0.90, maxZ: fpZ + 0.90 },
      { level: 'down', minX: -halfW, maxX: shelfX + 0.25, minZ: shelfZ - 0.68, maxZ: shelfZ + 0.68 },
      { level: 'down', minX: kX - kWidth * 0.52, maxX: kX + kWidth * 0.52, minZ: kZ - kDepth * 0.56, maxZ: halfD },
      { level: 'down', minX: tableX - 0.72, maxX: tableX + 0.72, minZ: tableZ - 0.72, maxZ: tableZ + 0.72 },
      { level: 'down', minX: underStairChestX - 0.62, maxX: underStairChestX + 0.62, minZ: underStairChestZ - 0.45, maxZ: underStairChestZ + 0.45 }
    ]
  };
}

export function loadCottage(scene, gltfLoader, getTerrainHeight, PLAYER_HEIGHT, reportAssetError, onReady) {
  gltfLoader.load(
    './assets/cottage.glb',
    (gltf) => {
      try {
        const cottage = gltf.scene;
        cottage.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(cottage);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = PLAYER_HEIGHT * 8.0;
        const scale = targetHeight / Math.max(size.y, 0.001);

        const wrapper = new THREE.Group();
        cottage.scale.setScalar(scale);
        cottage.position.set(-center.x * scale, -box.min.y * scale - 0.16, -center.z * scale);
        wrapper.add(cottage);

        const groundY = getTerrainHeight(cottagePos.x, cottagePos.z);
        const rotY = Math.atan2(-cottagePos.x, -cottagePos.z);
        wrapper.position.set(cottagePos.x, groundY, cottagePos.z);
        wrapper.rotation.y = rotY;
        scene.add(wrapper);
        wrapper.updateMatrixWorld(true);
        cottageWrapper = wrapper;

        const cW = size.x * scale;
        const cD = size.z * scale;
        const cH = targetHeight;

        buildCottageInterior(scene, getTerrainHeight, cW, cD, cH, rotY, cottage, gltfLoader, reportAssetError);
        if (typeof onReady === 'function') onReady(getCottageBedroomSpawn());
      } catch (err) {
        reportAssetError('cottage.glb', err);
      }
    },
    undefined,
    (err) => reportAssetError('cottage.glb', err)
  );
}

// Fast O(1) paper-thin impenetrable perimeter walls + clean pass-through doorway + back-wall stairs
export function applyCottagePhysics(playerRig, getTerrainHeight, PLAYER_RADIUS, vrSeatedOffset, walkY) {
  if (!cottageInteriorBounds) return walkY;

  const sb = cottageInteriorBounds;
  const baseY = getTerrainHeight(sb.cx, sb.cz);
  const dx = playerRig.position.x - sb.cx;
  const dz = playerRig.position.z - sb.cz;
  let lx = dx * sb.cos - dz * sb.sin;
  let lz = dx * sb.sin + dz * sb.cos;

  const wallPad = Math.min(PLAYER_RADIUS * 0.42, 0.22);
  const currentFeetY = playerRig.position.y - vrSeatedOffset;
  const isUpstairs = currentFeetY >= baseY + sb.upperY - 0.65;

  const inDoorX = Math.abs(lx - sb.doorX) < sb.doorWalkHalfW;
  const maxDoorOutZ = Math.max(sb.halfD + sb.stepDepth * 3 + 0.6, sb.extHalfD + 0.8);
  const inDoorCorridor = !isUpstairs && inDoorX && lz >= sb.halfD - 1.35 && lz <= maxDoorOutZ;

  // Inner limit tightens under the sloped eaves on the top floor so head never pokes outside
  const innerX = isUpstairs ? sb.eaveLimitX : (sb.halfW - sb.wallT - wallPad);
  const innerZ = sb.halfD - sb.wallT - wallPad;
  // Exterior collision reaches out to cottage.glb's outer walls so head can't clip into them
  const outerX = sb.extHalfW + wallPad;
  const outerZ = sb.extHalfD + wallPad;
  // Latch inside/outside strictly through the open doorway corridor so players can NEVER clip out a wall
  if (inDoorCorridor) {
    if (lz < sb.halfD - 0.12) wasInsideCottage = true;
    else if (lz > sb.halfD + 0.18) wasInsideCottage = false;
  }

  if (wasInsideCottage) {
    if (lx > innerX) lx = innerX;
    if (lx < -innerX) lx = -innerX;
    if (lz < -innerZ) lz = -innerZ;
    if (lz > innerZ && !inDoorCorridor) lz = innerZ;
  } else if (!inDoorCorridor && Math.abs(lx) < outerX && Math.abs(lz) < outerZ) {
    const penX = outerX - Math.abs(lx);
    const penZ = outerZ - Math.abs(lz);
    if (penX < penZ) lx = lx >= 0 ? outerX : -outerX;
    else lz = lz >= 0 ? outerZ : -outerZ;
  }

  // Solid furniture collision (bed, chest, nightstand, desk, fireplace/mantel, bookshelf, kitchen, table)
  if (wasInsideCottage && sb.furnitureBoxes) {
    const fPad = Math.min(PLAYER_RADIUS * 0.45, 0.20);
    const activeLevel = isUpstairs ? 'up' : 'down';
    for (let i = 0; i < sb.furnitureBoxes.length; i++) {
      const b = sb.furnitureBoxes[i];
      if (b.level !== activeLevel) continue;
      const bMinX = b.minX - fPad;
      const bMaxX = b.maxX + fPad;
      const bMinZ = b.minZ - fPad;
      const bMaxZ = b.maxZ + fPad;
      if (lx > bMinX && lx < bMaxX && lz > bMinZ && lz < bMaxZ) {
        const dLeft = lx - bMinX;
        const dRight = bMaxX - lx;
        const dBack = lz - bMinZ;
        const dFront = bMaxZ - lz;
        const m = Math.min(dLeft, dRight, dBack, dFront);
        if (m === dLeft) lx = bMinX;
        else if (m === dRight) lx = bMaxX;
        else if (m === dBack) lz = bMinZ;
        else lz = bMaxZ;
      }
    }
  }

  playerRig.position.x = sb.cx + (lx * sb.cos + lz * sb.sin);
  playerRig.position.z = sb.cz + (-lx * sb.sin + lz * sb.cos);

  const insideNow = wasInsideCottage || (inDoorCorridor && lz < sb.halfD + 0.05);
  const inFrontSteps = Math.abs(lx - sb.doorX) < sb.stepW * 0.55 && lz >= sb.halfD - 0.25 && lz <= sb.halfD + sb.stepDepth * 3 + 0.25;

  if (inFrontSteps && !isUpstairs) {
    const stepDist = Math.max(0, (sb.halfD + sb.stepDepth * 3) - lz);
    const stepIdx = Math.min(3, Math.floor(stepDist / sb.stepDepth) + 1);
    return Math.max(walkY, baseY + (stepIdx / 3) * sb.floorY);
  }

  if (insideNow) {
    // Back-wall stairs: only engage when at matching height (never teleport when walking UNDER the stairs)
    const onStairZ = lz >= sb.stairMinZ - 0.25 && lz <= sb.stairMaxZ + 0.20;
    const onStairX = lx >= sb.stairStartX - 0.25 && lx <= sb.stairEndX + 0.25;
    if (onStairZ && onStairX) {
      const t = THREE.MathUtils.clamp((lx - sb.stairStartX) / (sb.stairEndX - sb.stairStartX), 0, 1);
      const stairY = baseY + THREE.MathUtils.lerp(sb.floorY, sb.upperY, t);
      if (stairY - currentFeetY <= 0.80 || t <= 0.22) {
        return stairY;
      }
      return baseY + sb.floorY;
    }
    if (isUpstairs) {
      return baseY + sb.upperY;
    }
    return baseY + sb.floorY;
  }

  return walkY;
}
