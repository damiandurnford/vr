// Uploaded as part of v0.11
import * as THREE from 'three';

/**
 * Builds a multi-slice faceted low-poly hull from cross-section rings.
 * Each slice: { y, rx, rz, zOff = 0, xOff = 0, pinchFront = 0, pinchBack = 0 }
 * Produces crisp flat-shaded triangular facets matching the 4-view turnaround.
 */
function createFacetedHull(slices, radialSegs = 8) {
  const ringVerts = [];

  for (let s = 0; s < slices.length; s++) {
    const sl = slices[s];
    const ring = [];
    const rx = Math.max(0.0005, sl.rx);
    const rz = Math.max(0.0005, sl.rz);
    const zOff = sl.zOff || 0;
    const xOff = sl.xOff || 0;
    const pinchF = sl.pinchFront || 0;
    const pinchB = sl.pinchBack || 0;

    for (let i = 0; i < radialSegs; i++) {
      const a = (i / radialSegs) * Math.PI * 2;
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);

      let xScale = 1.0;
      let zBoost = 0.0;
      if (cosA > 0 && pinchF > 0) {
        xScale -= pinchF * Math.pow(cosA, 2);
        zBoost += pinchF * rz * 0.28 * Math.pow(cosA, 2);
      } else if (cosA < 0 && pinchB > 0) {
        xScale -= pinchB * Math.pow(-cosA, 2);
        zBoost -= pinchB * rz * 0.25 * Math.pow(-cosA, 2);
      }

      const x = xOff + sinA * rx * xScale;
      const z = zOff + cosA * rz + zBoost;
      ring.push(new THREE.Vector3(x, sl.y, z));
    }
    ringVerts.push(ring);
  }

  const positions = [];
  function pushTri(a, b, c) {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }

  for (let s = 0; s < ringVerts.length - 1; s++) {
    const r0 = ringVerts[s];
    const r1 = ringVerts[s + 1];
    for (let i = 0; i < radialSegs; i++) {
      const next = (i + 1) % radialSegs;
      const v00 = r0[i];
      const v10 = r0[next];
      const v11 = r1[next];
      const v01 = r1[i];
      if ((s + i) % 2 === 0) {
        pushTri(v00, v10, v11);
        pushTri(v00, v11, v01);
      } else {
        pushTri(v00, v10, v01);
        pushTri(v10, v11, v01);
      }
    }
  }

  const bottomRing = ringVerts[0];
  const bottomCenter = new THREE.Vector3(
    slices[0].xOff || 0,
    slices[0].y,
    slices[0].zOff || 0
  );
  for (let i = 0; i < radialSegs; i++) {
    const next = (i + 1) % radialSegs;
    pushTri(bottomCenter, bottomRing[next], bottomRing[i]);
  }

  const topIdx = ringVerts.length - 1;
  const topRing = ringVerts[topIdx];
  const topCenter = new THREE.Vector3(
    slices[topIdx].xOff || 0,
    slices[topIdx].y,
    slices[topIdx].zOff || 0
  );
  for (let i = 0; i < radialSegs; i++) {
    const next = (i + 1) % radialSegs;
    pushTri(topCenter, topRing[i], topRing[next]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

export function buildStormKnight({
  scene,
  position = new THREE.Vector3(0, 0.12, -26.5),
  rotationY = Math.PI,
  scale = 1.04
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const armorLightMat = new THREE.MeshStandardMaterial({
    color: '#c4cad2',
    metalness: 0.62,
    roughness: 0.34,
    flatShading: true
  });
  const armorMidMat = new THREE.MeshStandardMaterial({
    color: '#9aa3af',
    metalness: 0.65,
    roughness: 0.38,
    flatShading: true
  });
  const armorTrimMat = new THREE.MeshStandardMaterial({
    color: '#dce2e9',
    metalness: 0.7,
    roughness: 0.28,
    flatShading: true
  });
  const underSuitMat = new THREE.MeshStandardMaterial({
    color: '#232830',
    metalness: 0.35,
    roughness: 0.72,
    flatShading: true
  });
  const jointDarkMat = new THREE.MeshStandardMaterial({
    color: '#343b46',
    metalness: 0.78,
    roughness: 0.32,
    flatShading: true
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#7c5334',
    metalness: 0.08,
    roughness: 0.78,
    flatShading: true
  });
  const buckleGoldMat = new THREE.MeshStandardMaterial({
    color: '#d4a34b',
    metalness: 0.82,
    roughness: 0.25,
    flatShading: true
  });
  const eyeGlowMat = new THREE.MeshStandardMaterial({
    color: '#ff9d00',
    emissive: '#ff6a00',
    emissiveIntensity: 2.6,
    roughness: 0.15,
    flatShading: true
  });
  const visorVoidMat = new THREE.MeshStandardMaterial({
    color: '#111419',
    metalness: 0.2,
    roughness: 0.9,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function createJointHub(radius, width, axis = 'x') {
    const hub = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, width, 10),
      armorMidMat
    );
    const inner = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.016, 10),
      jointDarkMat
    );
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, width + 0.028, 8),
      armorTrimMat
    );
    if (axis === 'x') {
      outer.rotation.z = Math.PI * 0.5;
      inner.rotation.z = Math.PI * 0.5;
      cap.rotation.z = Math.PI * 0.5;
    } else if (axis === 'z') {
      outer.rotation.x = Math.PI * 0.5;
      inner.rotation.x = Math.PI * 0.5;
      cap.rotation.x = Math.PI * 0.5;
    }
    outer.castShadow = true;
    hub.add(outer, inner, cap);
    return hub;
  }

  // =========================================================================
  // HIERARCHICAL SKELETON RIG (TOTAL HEIGHT ~1.88m)
  // =========================================================================
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, 0.96, 0);
  root.add(pelvisPivot);

  const spinePivot = new THREE.Group();
  spinePivot.position.set(0, 0.08, 0);
  pelvisPivot.add(spinePivot);

  const chestPivot = new THREE.Group();
  chestPivot.position.set(0, 0.22, 0);
  spinePivot.add(chestPivot);

  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.36, 0.01);
  chestPivot.add(neckPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.08, 0);
  neckPivot.add(headPivot);

  // =========================================================================
  // 1. PELVIS, CODPIECE, HIP PLATES & BELT WITH LEATHER/BRASS BUCKLES
  // =========================================================================
  makeMesh(
    createFacetedHull([
      { y: -0.10, rx: 0.11, rz: 0.09 },
      { y: 0.0, rx: 0.16, rz: 0.12 },
      { y: 0.09, rx: 0.15, rz: 0.11 }
    ], 8),
    underSuitMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.11, rx: 0.035, rz: 0.06, zOff: 0.03, pinchFront: 0.7 },
      { y: -0.04, rx: 0.105, rz: 0.115, zOff: 0.025, pinchFront: 0.65, pinchBack: 0.45 },
      { y: 0.05, rx: 0.165, rz: 0.135, zOff: 0.01, pinchFront: 0.5, pinchBack: 0.35 },
      { y: 0.09, rx: 0.16, rz: 0.125, zOff: 0.005 }
    ], 8),
    armorLightMat,
    pelvisPivot
  );

  for (const side of [-1, 1]) {
    const hipPlate = makeMesh(
      createFacetedHull([
        { y: -0.07, rx: 0.04, rz: 0.085, xOff: side * 0.165, zOff: 0.0 },
        { y: 0.01, rx: 0.055, rz: 0.12, xOff: side * 0.18, zOff: 0.0 },
        { y: 0.085, rx: 0.045, rz: 0.11, xOff: side * 0.165, zOff: 0.0 }
      ], 6),
      armorMidMat,
      pelvisPivot
    );
    hipPlate.rotation.z = side * -0.14;

    for (const zDir of [1, -1]) {
      const strap = new THREE.Mesh(
        new THREE.BoxGeometry(0.042, 0.095, 0.022),
        leatherMat
      );
      strap.position.set(side * 0.095, 0.065, zDir * 0.125);
      strap.rotation.z = side * zDir * -0.34;
      strap.rotation.y = side * zDir * 0.25;
      pelvisPivot.add(strap);

      const buckle = new THREE.Mesh(
        new THREE.BoxGeometry(0.048, 0.026, 0.028),
        buckleGoldMat
      );
      buckle.position.set(side * 0.092, 0.055, zDir * 0.128);
      buckle.rotation.z = strap.rotation.z;
      buckle.rotation.y = strap.rotation.y;
      pelvisPivot.add(buckle);
    }
  }

  // =========================================================================
  // 2. SEGMENTED ABDOMEN
  // =========================================================================
  makeMesh(
    createFacetedHull([
      { y: -0.02, rx: 0.135, rz: 0.105 },
      { y: 0.12, rx: 0.145, rz: 0.112 },
      { y: 0.24, rx: 0.16, rz: 0.12 }
    ], 10),
    underSuitMat,
    spinePivot
  );

  const abLames = [
    { y: 0.025, rx: 0.148, rz: 0.118, h: 0.052 },
    { y: 0.082, rx: 0.156, rz: 0.124, h: 0.054 },
    { y: 0.140, rx: 0.165, rz: 0.130, h: 0.054 },
    { y: 0.196, rx: 0.174, rz: 0.136, h: 0.052 }
  ];
  abLames.forEach((lame, idx) => {
    makeMesh(
      createFacetedHull([
        { y: lame.y - lame.h * 0.5, rx: lame.rx * 0.94, rz: lame.rz * 0.94, zOff: 0.008, pinchFront: 0.42, pinchBack: 0.35 },
        { y: lame.y, rx: lame.rx, rz: lame.rz, zOff: 0.012, pinchFront: 0.48, pinchBack: 0.4 },
        { y: lame.y + lame.h * 0.5, rx: lame.rx * 0.96, rz: lame.rz * 0.96, zOff: 0.008, pinchFront: 0.42, pinchBack: 0.35 }
      ], 8),
      idx % 2 === 0 ? armorLightMat : armorMidMat,
      spinePivot
    );
  });

  // =========================================================================
  // 3. FACETED CUIRASS
  // =========================================================================
  makeMesh(
    createFacetedHull([
      { y: -0.02, rx: 0.185, rz: 0.14, zOff: 0.01, pinchFront: 0.45, pinchBack: 0.38 },
      { y: 0.08, rx: 0.235, rz: 0.175, zOff: 0.025, pinchFront: 0.55, pinchBack: 0.45 },
      { y: 0.21, rx: 0.255, rz: 0.185, zOff: 0.03, pinchFront: 0.58, pinchBack: 0.48 },
      { y: 0.31, rx: 0.225, rz: 0.155, zOff: 0.015, pinchFront: 0.35, pinchBack: 0.35 },
      { y: 0.36, rx: 0.135, rz: 0.115, zOff: 0.0 }
    ], 10),
    armorLightMat,
    chestPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.29, rx: 0.15, rz: 0.135, zOff: 0.01 },
      { y: 0.355, rx: 0.125, rz: 0.115, zOff: 0.005 },
      { y: 0.385, rx: 0.115, rz: 0.105, zOff: 0.005 }
    ], 10),
    armorTrimMat,
    chestPivot
  );

  for (let b = 0; b < 3; b++) {
    const by = 0.06 + b * 0.085;
    const spinePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.075 - b * 0.006, 0.068, 0.045),
      armorMidMat
    );
    spinePlate.position.set(0, by, -0.165 + b * 0.008);
    spinePlate.rotation.x = -0.15;
    spinePlate.castShadow = true;
    chestPivot.add(spinePlate);
  }

  for (const side of [-1, 1]) {
    const chestStrap = new THREE.Mesh(
      new THREE.BoxGeometry(0.044, 0.12, 0.19),
      leatherMat
    );
    chestStrap.position.set(side * 0.155, 0.305, 0.015);
    chestStrap.rotation.z = side * -0.32;
    chestStrap.rotation.x = 0.22;
    chestPivot.add(chestStrap);

    const frontBuckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.028, 0.028),
      buckleGoldMat
    );
    frontBuckle.position.set(side * 0.145, 0.255, 0.115);
    frontBuckle.rotation.z = side * -0.25;
    chestPivot.add(frontBuckle);
  }

  // =========================================================================
  // 4. HELMET
  // =========================================================================
  makeMesh(
    createFacetedHull([
      { y: -0.02, rx: 0.085, rz: 0.085 },
      { y: 0.05, rx: 0.076, rz: 0.078 },
      { y: 0.11, rx: 0.078, rz: 0.08 }
    ], 8),
    underSuitMat,
    neckPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.02, rx: 0.105, rz: 0.12, zOff: 0.005 },
      { y: 0.09, rx: 0.122, rz: 0.14, zOff: 0.01, pinchFront: 0.25 },
      { y: 0.165, rx: 0.126, rz: 0.145, zOff: 0.005, pinchFront: 0.3 },
      { y: 0.225, rx: 0.105, rz: 0.125, zOff: -0.005, pinchFront: 0.35, pinchBack: 0.35 },
      { y: 0.26, rx: 0.055, rz: 0.075, zOff: -0.01, pinchFront: 0.4, pinchBack: 0.4 }
    ], 10),
    armorLightMat,
    headPivot
  );

  const crestShape = new THREE.Shape();
  crestShape.moveTo(0.11, 0.155);
  crestShape.lineTo(0.135, 0.195);
  crestShape.lineTo(0.06, 0.275);
  crestShape.lineTo(-0.04, 0.295);
  crestShape.lineTo(-0.125, 0.24);
  crestShape.lineTo(-0.145, 0.145);
  crestShape.lineTo(-0.08, 0.16);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008
  });
  crestGeo.rotateY(-Math.PI * 0.5);
  crestGeo.translate(0.013, 0, 0);
  makeMesh(crestGeo, armorTrimMat, headPivot);

  makeMesh(
    createFacetedHull([
      { y: 0.115, rx: 0.112, rz: 0.135, zOff: 0.022, pinchFront: 0.55 },
      { y: 0.145, rx: 0.126, rz: 0.148, zOff: 0.025, pinchFront: 0.5 },
      { y: 0.165, rx: 0.122, rz: 0.142, zOff: 0.018, pinchFront: 0.4 }
    ], 8),
    armorTrimMat,
    headPivot
  );

  const eyeBackdrop = new THREE.Mesh(
    new THREE.BoxGeometry(0.165, 0.036, 0.06),
    visorVoidMat
  );
  eyeBackdrop.position.set(0, 0.105, 0.122);
  headPivot.add(eyeBackdrop);

  for (const side of [-1, 1]) {
    const eyeSlit = new THREE.Mesh(
      new THREE.BoxGeometry(0.052, 0.017, 0.022),
      eyeGlowMat
    );
    eyeSlit.position.set(side * 0.042, 0.104, 0.146);
    eyeSlit.rotation.y = side * 0.28;
    eyeSlit.rotation.z = side * -0.14;
    headPivot.add(eyeSlit);
  }

  makeMesh(
    createFacetedHull([
      { y: -0.015, rx: 0.035, rz: 0.065, zOff: 0.065, pinchFront: 0.75 },
      { y: 0.035, rx: 0.095, rz: 0.118, zOff: 0.032, pinchFront: 0.6 },
      { y: 0.092, rx: 0.116, rz: 0.134, zOff: 0.02, pinchFront: 0.52 }
    ], 8),
    armorLightMat,
    headPivot
  );

  const mouthCavity = new THREE.Mesh(
    new THREE.BoxGeometry(0.145, 0.034, 0.045),
    visorVoidMat
  );
  mouthCavity.position.set(0, 0.056, 0.128);
  headPivot.add(mouthCavity);

  const toothOffsets = [-0.052, -0.026, 0, 0.026, 0.052];
  toothOffsets.forEach((tx, idx) => {
    const zCurve = 0.152 - Math.abs(tx) * 0.34;
    const yawAngle = tx * 3.6;

    const topTooth = new THREE.Mesh(
      new THREE.ConeGeometry(0.013, 0.024, 3),
      armorTrimMat
    );
    topTooth.rotation.x = Math.PI;
    topTooth.rotation.y = yawAngle;
    topTooth.position.set(tx, 0.065, zCurve);
    headPivot.add(topTooth);

    if (idx < toothOffsets.length - 1) {
      const bx = tx + 0.013;
      const bz = 0.152 - Math.abs(bx) * 0.34;
      const botTooth = new THREE.Mesh(
        new THREE.ConeGeometry(0.013, 0.024, 3),
        armorLightMat
      );
      botTooth.rotation.y = bx * 3.6;
      botTooth.position.set(bx, 0.046, bz);
      headPivot.add(botTooth);
    }
  });

  for (const side of [-1, 1]) {
    const earHub = createJointHub(0.032, 0.028, 'x');
    earHub.position.set(side * 0.118, 0.105, -0.005);
    headPivot.add(earHub);
  }

  // =========================================================================
  // 5. ARMS
  // =========================================================================
  const leftShoulderPivot = new THREE.Group();
  leftShoulderPivot.position.set(-0.275, 0.275, 0.0);
  chestPivot.add(leftShoulderPivot);

  const rightShoulderPivot = new THREE.Group();
  rightShoulderPivot.position.set(0.275, 0.275, 0.0);
  chestPivot.add(rightShoulderPivot);

  function buildArm(shoulderPivot, sideSign) {
    const frontHub = createJointHub(0.044, 0.036, 'z');
    frontHub.position.set(-sideSign * 0.03, 0.01, 0.105);
    shoulderPivot.add(frontHub);

    const rearHub = createJointHub(0.042, 0.034, 'z');
    rearHub.position.set(-sideSign * 0.03, 0.01, -0.105);
    shoulderPivot.add(rearHub);

    const upperPauldron = makeMesh(
      createFacetedHull([
        { y: -0.06, rx: 0.115, rz: 0.125, xOff: sideSign * 0.035 },
        { y: 0.02, rx: 0.125, rz: 0.135, xOff: sideSign * 0.028 },
        { y: 0.095, rx: 0.095, rz: 0.105, xOff: sideSign * 0.01 },
        { y: 0.135, rx: 0.045, rz: 0.055, xOff: -sideSign * 0.01 }
      ], 8),
      armorLightMat,
      shoulderPivot
    );
    upperPauldron.rotation.z = sideSign * -0.12;

    const midPauldron = makeMesh(
      createFacetedHull([
        { y: -0.105, rx: 0.108, rz: 0.118, xOff: sideSign * 0.042 },
        { y: -0.055, rx: 0.114, rz: 0.124, xOff: sideSign * 0.038 }
      ], 8),
      armorMidMat,
      shoulderPivot
    );
    midPauldron.rotation.z = sideSign * -0.14;

    const lowerPauldron = makeMesh(
      createFacetedHull([
        { y: -0.145, rx: 0.098, rz: 0.108, xOff: sideSign * 0.046 },
        { y: -0.10, rx: 0.104, rz: 0.114, xOff: sideSign * 0.042 }
      ], 8),
      armorTrimMat,
      shoulderPivot
    );
    lowerPauldron.rotation.z = sideSign * -0.15;

    makeMesh(
      createFacetedHull([
        { y: -0.27, rx: 0.056, rz: 0.058, xOff: sideSign * 0.03 },
        { y: -0.12, rx: 0.068, rz: 0.072, xOff: sideSign * 0.025 }
      ], 8),
      jointDarkMat,
      shoulderPivot
    );

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(sideSign * 0.032, -0.29, 0.0);
    shoulderPivot.add(elbowPivot);

    const elbowHub = createJointHub(0.044, 0.095, 'x');
    elbowPivot.add(elbowHub);

    makeMesh(
      createFacetedHull([
        { y: -0.045, rx: 0.042, rz: 0.045, xOff: sideSign * 0.015, zOff: -0.035, pinchBack: 0.65 },
        { y: 0.0, rx: 0.056, rz: 0.058, xOff: sideSign * 0.018, zOff: -0.042, pinchBack: 0.7 },
        { y: 0.045, rx: 0.042, rz: 0.045, xOff: sideSign * 0.015, zOff: -0.035, pinchBack: 0.65 }
      ], 6),
      armorTrimMat,
      elbowPivot
    );

    const wristPivot = new THREE.Group();
    wristPivot.position.set(sideSign * 0.012, -0.27, 0.015);
    elbowPivot.add(wristPivot);

    makeMesh(
      createFacetedHull([
        { y: 0.01, rx: 0.052, rz: 0.056, xOff: 0, zOff: 0 },
        { y: 0.11, rx: 0.068, rz: 0.074, xOff: sideSign * 0.005, zOff: -0.005, pinchFront: 0.35 },
        { y: 0.21, rx: 0.082, rz: 0.086, xOff: sideSign * 0.01, zOff: -0.01, pinchBack: 0.45 },
        { y: 0.255, rx: 0.074, rz: 0.078, xOff: sideSign * 0.006, zOff: -0.012 }
      ], 8),
      armorLightMat,
      wristPivot
    );

    const handGroup = new THREE.Group();
    wristPivot.add(handGroup);

    const gauntletBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.058, 0.085, 0.078),
      armorTrimMat
    );
    gauntletBack.position.set(sideSign * 0.006, -0.042, 0.004);
    gauntletBack.castShadow = true;
    handGroup.add(gauntletBack);

    const palmCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.046, 0.078, 0.068),
      jointDarkMat
    );
    palmCore.position.set(-sideSign * 0.004, -0.044, 0.004);
    handGroup.add(palmCore);

    for (let f = 0; f < 4; f++) {
      const fz = 0.028 - f * 0.018;
      const fingerGroup = new THREE.Group();
      fingerGroup.position.set(0, -0.085, fz);
      fingerGroup.rotation.z = sideSign * -0.26;

      const phalanx1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.036, 0.015),
        armorMidMat
      );
      phalanx1.position.y = -0.016;
      fingerGroup.add(phalanx1);

      const phalanx2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.030, 0.013),
        armorLightMat
      );
      phalanx2.position.set(-sideSign * 0.005, -0.042, 0);
      phalanx2.rotation.z = sideSign * -0.35;
      fingerGroup.add(phalanx2);

      handGroup.add(fingerGroup);
    }

    const thumbGroup = new THREE.Group();
    thumbGroup.position.set(-sideSign * 0.014, -0.055, 0.042);
    thumbGroup.rotation.x = 0.35;
    thumbGroup.rotation.z = sideSign * -0.28;
    const thumbSeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.018, 0.045, 0.018),
      armorMidMat
    );
    thumbSeg.position.y = -0.02;
    thumbGroup.add(thumbSeg);
    handGroup.add(thumbGroup);

    return { shoulderPivot, elbowPivot, wristPivot };
  }

  const leftArm = buildArm(leftShoulderPivot, -1);
  const rightArm = buildArm(rightShoulderPivot, 1);

  leftArm.shoulderPivot.rotation.z = -0.11;
  rightArm.shoulderPivot.rotation.z = 0.11;
  leftArm.elbowPivot.rotation.x = -0.16;
  rightArm.elbowPivot.rotation.x = -0.16;

  // =========================================================================
  // 6. LEGS
  // =========================================================================
  const leftHipPivot = new THREE.Group();
  leftHipPivot.position.set(-0.115, -0.03, 0.0);
  pelvisPivot.add(leftHipPivot);

  const rightHipPivot = new THREE.Group();
  rightHipPivot.position.set(0.115, -0.03, 0.0);
  pelvisPivot.add(rightHipPivot);

  function buildLeg(hipPivot, sideSign) {
    makeMesh(
      createFacetedHull([
        { y: -0.40, rx: 0.068, rz: 0.072 },
        { y: -0.18, rx: 0.084, rz: 0.088 },
        { y: 0.02, rx: 0.078, rz: 0.082 }
      ], 8),
      underSuitMat,
      hipPivot
    );

    makeMesh(
      createFacetedHull([
        { y: -0.37, rx: 0.074, rz: 0.082, xOff: sideSign * 0.005, zOff: 0.006, pinchFront: 0.42 },
        { y: -0.22, rx: 0.094, rz: 0.104, xOff: sideSign * 0.008, zOff: 0.008, pinchFront: 0.48 },
        { y: -0.07, rx: 0.098, rz: 0.106, xOff: sideSign * 0.006, zOff: 0.006, pinchFront: 0.42 },
        { y: -0.02, rx: 0.082, rz: 0.088, xOff: sideSign * 0.004, zOff: 0.004 }
      ], 8),
      armorLightMat,
      hipPivot
    );

    const kneePivot = new THREE.Group();
    kneePivot.position.set(sideSign * 0.006, -0.42, 0.008);
    hipPivot.add(kneePivot);

    const kneeHub = createJointHub(0.056, 0.132, 'x');
    kneePivot.add(kneeHub);

    makeMesh(
      createFacetedHull([
        { y: -0.055, rx: 0.044, rz: 0.042, zOff: 0.052, pinchFront: 0.65 },
        { y: 0.005, rx: 0.062, rz: 0.052, zOff: 0.062, pinchFront: 0.7 },
        { y: 0.058, rx: 0.048, rz: 0.042, zOff: 0.052, pinchFront: 0.6 }
      ], 6),
      armorTrimMat,
      kneePivot
    );

    makeMesh(
      createFacetedHull([
        { y: -0.40, rx: 0.058, rz: 0.066, xOff: 0, zOff: -0.004, pinchFront: 0.45 },
        { y: -0.26, rx: 0.078, rz: 0.092, xOff: sideSign * 0.004, zOff: -0.006, pinchFront: 0.52 },
        { y: -0.12, rx: 0.086, rz: 0.098, xOff: sideSign * 0.005, zOff: -0.004, pinchFront: 0.55 },
        { y: -0.04, rx: 0.072, rz: 0.080, xOff: sideSign * 0.003, zOff: 0.002, pinchFront: 0.45 }
      ], 8),
      armorLightMat,
      kneePivot
    );

    const anklePivot = new THREE.Group();
    anklePivot.position.set(0, -0.42, -0.005);
    kneePivot.add(anklePivot);

    const ankleHub = createJointHub(0.042, 0.106, 'x');
    anklePivot.add(ankleHub);

    const bootSole = new THREE.Mesh(
      new THREE.BoxGeometry(0.112, 0.032, 0.255),
      jointDarkMat
    );
    bootSole.position.set(0, -0.074, 0.045);
    bootSole.castShadow = true;
    anklePivot.add(bootSole);

    makeMesh(
      createFacetedHull([
        { y: -0.068, rx: 0.056, rz: 0.058, zOff: -0.035 },
        { y: -0.015, rx: 0.054, rz: 0.054, zOff: -0.032 },
        { y: 0.025, rx: 0.050, rz: 0.050, zOff: -0.025 }
      ], 6),
      armorMidMat,
      anklePivot
    );

    const sabatonLames = [
      { z: 0.035, y: -0.024, rx: 0.058, len: 0.075, pitch: 0.34, mat: armorTrimMat },
      { z: 0.092, y: -0.042, rx: 0.056, len: 0.075, pitch: 0.24, mat: armorLightMat },
      { z: 0.145, y: -0.054, rx: 0.048, len: 0.070, pitch: 0.10, mat: armorTrimMat }
    ];
    for (const sl of sabatonLames) {
      const lameMesh = makeMesh(
        createFacetedHull([
          { y: -0.018, rx: sl.rx, rz: sl.len * 0.5, pinchFront: 0.5 },
          { y: 0.016, rx: sl.rx * 0.86, rz: sl.len * 0.44, pinchFront: 0.55 }
        ], 6),
        sl.mat,
        anklePivot
      );
      lameMesh.position.set(0, sl.y, sl.z);
      lameMesh.rotation.x = sl.pitch;
    }

    return { hipPivot, kneePivot, anklePivot };
  }

  const leftLeg = buildLeg(leftHipPivot, -1);
  const rightLeg = buildLeg(rightHipPivot, 1);

  leftHipPivot.rotation.z = -0.035;
  rightHipPivot.rotation.z = 0.035;
  leftHipPivot.rotation.y = 0.08;
  rightHipPivot.rotation.y = -0.08;

  // =========================================================================
  // ANIMATION: WALK CYCLE + BREATHING + HEAD SCANNING
  // =========================================================================
  const basePelvisY = pelvisPivot.position.y;
  let walkCyclePhase = 0;

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const isWalking = moveSpeed > 0.08;
    const speedRatio = THREE.MathUtils.clamp(moveSpeed / 1.5, 0, 1.5);

    if (isWalking) {
      walkCyclePhase += dt * (4.4 + speedRatio * 2.2);
    }

    const walkBlend = isWalking ? Math.min(1, speedRatio * 1.1) : 0;
    const s = Math.sin(walkCyclePhase);
    const c = Math.cos(walkCyclePhase);

    const breath = Math.sin(elapsed * 2.1);
    const walkBob = Math.abs(s) * 0.028 * walkBlend;
    pelvisPivot.position.y = basePelvisY + breath * 0.005 + walkBob;
    pelvisPivot.rotation.y = s * 0.07 * walkBlend;

    spinePivot.rotation.y = -s * 0.05 * walkBlend;
    chestPivot.rotation.x = -0.02 + breath * 0.014 + Math.abs(c) * 0.025 * walkBlend;
    chestPivot.rotation.y = -s * 0.06 * walkBlend;

    // Legs swing opposite to each other with knee bend on forward swing
    const lHipPitch = -s * 0.46 * walkBlend;
    const rHipPitch = s * 0.46 * walkBlend;
    const lKneeBend = Math.max(0, c) * 0.58 * walkBlend + 0.06 * walkBlend;
    const rKneeBend = Math.max(0, -c) * 0.58 * walkBlend + 0.06 * walkBlend;

    leftLeg.hipPivot.rotation.x = lHipPitch;
    rightLeg.hipPivot.rotation.x = rHipPitch;
    leftLeg.kneePivot.rotation.x = lKneeBend;
    rightLeg.kneePivot.rotation.x = rKneeBend;
    leftLeg.anklePivot.rotation.x = -lHipPitch * 0.55 - lKneeBend * 0.35;
    rightLeg.anklePivot.rotation.x = -rHipPitch * 0.55 - rKneeBend * 0.35;

    // Arms swing in opposition to legs (unarmed, peaceful wander)
    leftArm.shoulderPivot.rotation.x = s * 0.34 * walkBlend;
    rightArm.shoulderPivot.rotation.x = -s * 0.34 * walkBlend;
    leftArm.shoulderPivot.rotation.z = -0.11 - breath * 0.012;
    rightArm.shoulderPivot.rotation.z = 0.11 + breath * 0.012;
    leftArm.elbowPivot.rotation.x = -0.16 - breath * 0.02 - Math.max(0, -s) * 0.28 * walkBlend;
    rightArm.elbowPivot.rotation.x = -0.16 - breath * 0.02 - Math.max(0, s) * 0.28 * walkBlend;

    eyeGlowMat.emissiveIntensity = 2.45 + Math.sin(elapsed * 3.8) * 0.35;

    let targetHeadYaw = Math.sin(elapsed * 0.65) * 0.18;
    let targetHeadPitch = 0.02;

    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.4 && dist < 10.0) {
        const worldYawToPlayer = Math.atan2(dx, dz);
        let relYaw = worldYawToPlayer - root.rotation.y;
        while (relYaw > Math.PI) relYaw -= Math.PI * 2;
        while (relYaw < -Math.PI) relYaw += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(relYaw, -0.55, 0.55);
        targetHeadPitch = -0.03;
      }
    }

    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 3.0));
    headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, targetHeadPitch, Math.min(1, dt * 3.0));
  }

  return {
    root,
    radius: 0.46,
    update
  };
}
