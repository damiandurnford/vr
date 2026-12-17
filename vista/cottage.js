import * as THREE from 'three';

export const cottagePos = { x: 8.5, z: -7.5 };

let cottageWrapper = null;
let cottageInteriorBounds = null;
let fireplaceLight = null;

export function updateCottageFireplace(elapsedSec) {
  if (fireplaceLight) {
    fireplaceLight.intensity = 6.8 + Math.sin(elapsedSec * 11.7) * 1.1 + Math.cos(elapsedSec * 19.3) * 0.7;
  }
}

function buildCottageInterior(scene, getTerrainHeight, cW, cD, cH, rotY) {
  const group = new THREE.Group();
  const posX = cottagePos.x;
  const posZ = cottagePos.z;
  const groundY = getTerrainHeight(posX, posZ);

  group.position.set(posX, groundY, posZ);
  group.rotation.y = rotY;

  // Paper-thin walls (4cm); tighter front-to-back depth so nothing pokes out of cottage.glb
  const inW = cW * 0.66;
  const inD = cD * 0.44;
  const halfW = inW * 0.5;
  const halfD = inD * 0.5;
  const wallT = 0.04; // paper-thin walls
  const floorY = 0.94; // raised slightly
  const upperY = floorY + 3.85; // raised downstairs ceiling for generous headroom
  const wallH = upperY + 0.35; // lower vertical walls matching exterior eave line
  const gableH = 2.85; // pitched apex roof rising from wallH to ridge
  const apexY = wallH + gableH;

  // Taller oval front doorway (matches cottage.glb tall arched frame)
  const doorX = inW * 0.08;
  const doorRx = 1.48;
  const doorRy = 2.08;
  const doorArchOffset = 1.05; // ellipse center height above floorY
  const doorArcStart = -Math.asin(doorArchOffset / doorRy);
  const doorArcEnd = Math.PI - doorArcStart;
  const doorFloorHalfW = doorRx * Math.sqrt(1 - (doorArchOffset / doorRy) * (doorArchOffset / doorRy));

  // Materials
  const plasterMat = new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.92, side: THREE.DoubleSide });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8d8982, roughness: 0.90 });
  const hearthStoneMat = new THREE.MeshStandardMaterial({ color: 0x625f5a, roughness: 0.94 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.85 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2517, roughness: 0.88 });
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
  const winBottomY = floorY + 0.92;
  const frontWinBottomY = floorY + 1.24;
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

  // 3. Paper-thin Right wall (+X) with front-right 2x3 window cutout
  const rightWinZ = inD * 0.22;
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

  // 5. Three stone steps up to the front rounded doorway (aligned with doorX)
  const stepW = doorFloorHalfW * 2 + 0.65;
  const stepDepth = 0.44;
  const stepRise = floorY / 3;
  for (let i = 0; i < 3; i++) {
    const sh = (3 - i) * stepRise;
    const step = new THREE.Mesh(new THREE.BoxGeometry(stepW, sh, stepDepth), stoneMat);
    step.position.set(doorX, sh * 0.5, halfD + stepDepth * 0.5 + i * stepDepth);
    group.add(step);
  }

  // 6. Back-wall stairs (LEFT -X bottom -> RIGHT +X top, NO banister)
  const stairDepth = 1.05;
  const stairMinZ = -halfD + wallT;
  const stairMaxZ = stairMinZ + stairDepth;
  const stairCenterZ = (stairMinZ + stairMaxZ) * 0.5;
  const stairStartX = -halfW + wallT + 0.40;
  const stairEndX = halfW - wallT - 0.70;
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
  const numStairs = 16;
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

  const upperLight = new THREE.PointLight(0xffdfad, 3.0, 12, 1.6);
  upperLight.position.set(0, upperY + 2.0, 0);
  group.add(upperLight);

  scene.add(group);

  // Cache fast O(1) collision & stair/floor data (zero per-frame raycasts)
  cottageInteriorBounds = {
    cx: posX,
    cz: posZ,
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
    stairEndX
  };
}

export function loadCottage(scene, gltfLoader, getTerrainHeight, PLAYER_HEIGHT, reportAssetError) {
  gltfLoader.load(
    './cottage.glb',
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

        buildCottageInterior(scene, getTerrainHeight, cW, cD, cH, rotY);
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
  const inDoorX = Math.abs(lx - sb.doorX) < sb.doorWalkHalfW;
  const inDoorCorridor = inDoorX && lz >= sb.halfD - 1.35 && lz <= sb.halfD + sb.stepDepth * 3 + 0.5;

  const innerX = sb.halfW - sb.wallT - wallPad;
  const innerZ = sb.halfD - sb.wallT - wallPad;
  const outerX = sb.halfW + wallPad;
  const outerZ = sb.halfD + wallPad;
  const insideFootprint = Math.abs(lx) < sb.halfW && Math.abs(lz) < sb.halfD;

  // Paper-thin walls: impenetrable from both sides, completely open through the doorway corridor
  if (!inDoorCorridor) {
    if (insideFootprint) {
      if (lx > innerX) lx = innerX;
      if (lx < -innerX) lx = -innerX;
      if (lz < -innerZ) lz = -innerZ;
      if (lz > innerZ) lz = innerZ;
    } else if (Math.abs(lx) < outerX && Math.abs(lz) < outerZ) {
      const penX = outerX - Math.abs(lx);
      const penZ = outerZ - Math.abs(lz);
      if (penX < penZ) lx = lx >= 0 ? outerX : -outerX;
      else lz = lz >= 0 ? outerZ : -outerZ;
    }
  }

  playerRig.position.x = sb.cx + (lx * sb.cos + lz * sb.sin);
  playerRig.position.z = sb.cz + (-lx * sb.sin + lz * sb.cos);

  const insideNow = Math.abs(lx) < sb.halfW + 0.05 && Math.abs(lz) < sb.halfD + 0.05;
  const inFrontSteps = Math.abs(lx - sb.doorX) < sb.stepW * 0.55 && lz >= sb.halfD - 0.25 && lz <= sb.halfD + sb.stepDepth * 3 + 0.25;
  const currentFeetY = playerRig.position.y - vrSeatedOffset;

  if (inFrontSteps) {
    const stepDist = Math.max(0, (sb.halfD + sb.stepDepth * 3) - lz);
    const stepIdx = Math.min(3, Math.floor(stepDist / sb.stepDepth) + 1);
    return Math.max(walkY, baseY + (stepIdx / 3) * sb.floorY);
  }

  if (insideNow) {
    // Back-wall stairs: climb smoothly from left (stairStartX) up to right (stairEndX)
    const onStairZ = lz >= sb.stairMinZ - 0.25 && lz <= sb.stairMaxZ + 0.20;
    const onStairX = lx >= sb.stairStartX - 0.25 && lx <= sb.stairEndX + 0.25;
    if (onStairZ && onStairX) {
      const t = THREE.MathUtils.clamp((lx - sb.stairStartX) / (sb.stairEndX - sb.stairStartX), 0, 1);
      return baseY + THREE.MathUtils.lerp(sb.floorY, sb.upperY, t);
    }
    if (currentFeetY >= baseY + sb.upperY - 0.60) {
      return baseY + sb.upperY;
    }
    return baseY + sb.floorY;
  }

  return walkY;
}
