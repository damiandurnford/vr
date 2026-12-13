// Uploaded as part of v0.19b
import * as THREE from 'three';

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

export function buildOldManWithStick({
  scene,
  position = new THREE.Vector3(-2.6, 0.12, -26.8),
  rotationY = 0.35,
  scale = 1.02
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const coatMat = new THREE.MeshStandardMaterial({
    color: '#7c5538',
    roughness: 0.84,
    flatShading: true
  });
  const waistcoatMat = new THREE.MeshStandardMaterial({
    color: '#5c402b',
    roughness: 0.85,
    flatShading: true
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: '#c9bc9f',
    roughness: 0.82,
    flatShading: true
  });
  const hatMat = new THREE.MeshStandardMaterial({
    color: '#8f6746',
    roughness: 0.85,
    flatShading: true
  });
  const hatBandMat = new THREE.MeshStandardMaterial({
    color: '#4b3422',
    roughness: 0.8,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#d9a482',
    roughness: 0.72,
    flatShading: true
  });
  const whiteHairMat = new THREE.MeshStandardMaterial({
    color: '#e5e7eb',
    roughness: 0.78,
    flatShading: true
  });
  const trousersMat = new THREE.MeshStandardMaterial({
    color: '#5d634b',
    roughness: 0.86,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#4c523d',
    roughness: 0.88,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#5e3d26',
    roughness: 0.78,
    flatShading: true
  });
  const stickMat = new THREE.MeshStandardMaterial({
    color: '#784c29',
    roughness: 0.88,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#b58938',
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2b211b',
    roughness: 0.4,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.854 - 0.02 (hip) - 0.39 (knee) - 0.444 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.854;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.02);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.07, 0);
  torsoPivot.rotation.x = 0.24;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.44, 0.04);
  headPivot.rotation.x = -0.06;
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.04, rx: 0.145, rz: 0.115 },
      { y: 0.05, rx: 0.155, rz: 0.125 },
      { y: 0.10, rx: 0.15, rz: 0.12 }
    ], 8),
    trousersMat,
    pelvisPivot
  );

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.315, 0.042, 0.255), hatBandMat);
  belt.position.set(0, 0.072, 0.005);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.048, 0.02), buckleMat);
  buckle.position.set(0, 0.072, 0.132);
  pelvisPivot.add(buckle);

  for (const side of [-1, 1]) {
    const coatFlap = makeMesh(
      createFacetedHull([
        { y: -0.34, rx: 0.075, rz: 0.115, xOff: side * 0.115, zOff: -0.015 },
        { y: -0.15, rx: 0.065, rz: 0.12, xOff: side * 0.11, zOff: -0.01 },
        { y: 0.04, rx: 0.055, rz: 0.115, xOff: side * 0.105, zOff: -0.005 }
      ], 6),
      coatMat,
      pelvisPivot
    );
    coatFlap.rotation.z = side * -0.09;
    coatFlap.rotation.x = 0.08;
  }

  const backCoatTail = makeMesh(
    createFacetedHull([
      { y: -0.34, rx: 0.135, rz: 0.03, zOff: -0.125 },
      { y: -0.14, rx: 0.145, rz: 0.035, zOff: -0.12 },
      { y: 0.04, rx: 0.145, rz: 0.04, zOff: -0.115 }
    ], 6),
    coatMat,
    pelvisPivot
  );
  backCoatTail.rotation.x = 0.08;

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.148, rz: 0.118 },
      { y: 0.22, rx: 0.172, rz: 0.132 },
      { y: 0.42, rx: 0.165, rz: 0.122 }
    ], 8),
    shirtMat,
    torsoPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.01, rx: 0.154, rz: 0.124, zOff: 0.005 },
      { y: 0.22, rx: 0.178, rz: 0.136, zOff: 0.005 },
      { y: 0.41, rx: 0.162, rz: 0.118, zOff: 0.0 }
    ], 8),
    waistcoatMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    makeMesh(
      createFacetedHull([
        { y: 0.0, rx: 0.082, rz: 0.132, xOff: side * 0.112, zOff: -0.005 },
        { y: 0.22, rx: 0.098, rz: 0.146, xOff: side * 0.122, zOff: -0.005 },
        { y: 0.41, rx: 0.085, rz: 0.134, xOff: side * 0.11, zOff: -0.005 }
      ], 6),
      coatMat,
      torsoPivot
    );

    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.24, 0.032), coatMat);
    lapel.position.set(side * 0.072, 0.28, 0.118);
    lapel.rotation.z = side * 0.22;
    lapel.rotation.x = -0.18;
    lapel.castShadow = true;
    torsoPivot.add(lapel);
  }

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.155, rz: 0.045, zOff: -0.115 },
      { y: 0.22, rx: 0.182, rz: 0.052, zOff: -0.115 },
      { y: 0.41, rx: 0.168, rz: 0.048, zOff: -0.11 }
    ], 6),
    coatMat,
    torsoPivot
  );

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.08, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.03, rx: 0.062, rz: 0.075, zOff: 0.025 },
      { y: 0.10, rx: 0.092, rz: 0.105, zOff: 0.015 },
      { y: 0.175, rx: 0.095, rz: 0.108, zOff: 0.005 },
      { y: 0.22, rx: 0.072, rz: 0.085, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.09, rx: 0.096, rz: 0.065, zOff: -0.045 },
      { y: 0.165, rx: 0.098, rz: 0.068, zOff: -0.042 },
      { y: 0.195, rx: 0.078, rz: 0.055, zOff: -0.035 }
    ], 6),
    whiteHairMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.014, 0.022), whiteHairMat);
    brow.position.set(side * 0.032, 0.132, 0.112);
    brow.rotation.z = side * -0.08;
    headPivot.add(brow);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.012), eyeMat);
    eye.position.set(side * 0.032, 0.116, 0.114);
    headPivot.add(eye);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.046, 5), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, 0.105, 0.125);
  nose.castShadow = true;
  headPivot.add(nose);

  makeMesh(
    createFacetedHull([
      { y: -0.055, rx: 0.032, rz: 0.035, zOff: 0.055, pinchFront: 0.5 },
      { y: 0.01, rx: 0.078, rz: 0.072, zOff: 0.058, pinchFront: 0.4 },
      { y: 0.068, rx: 0.092, rz: 0.078, zOff: 0.052, pinchFront: 0.3 },
      { y: 0.095, rx: 0.084, rz: 0.062, zOff: 0.048 }
    ], 8),
    whiteHairMat,
    headPivot
  );

  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.195, 0.018, 12), hatMat);
  hatBrim.position.set(0, 0.195, 0.008);
  hatBrim.rotation.x = 0.06;
  hatBrim.castShadow = true;
  headPivot.add(hatBrim);

  makeMesh(
    createFacetedHull([
      { y: 0.20, rx: 0.108, rz: 0.118, zOff: 0.008 },
      { y: 0.255, rx: 0.096, rz: 0.106, zOff: 0.005, pinchFront: 0.22 },
      { y: 0.295, rx: 0.072, rz: 0.082, zOff: 0.0, pinchFront: 0.35 }
    ], 8),
    hatMat,
    headPivot
  );

  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.111, 0.024, 10), hatBandMat);
  hatBand.position.set(0, 0.212, 0.007);
  headPivot.add(hatBand);

  function buildArm(xPos, isRightHand) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.37, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.056, rz: 0.058 },
        { y: -0.09, rx: 0.068, rz: 0.072 },
        { y: 0.02, rx: 0.078, rz: 0.082 }
      ], 7),
      coatMat,
      shoulder
    );

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.23, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.20, rx: 0.046, rz: 0.048 },
        { y: -0.09, rx: 0.056, rz: 0.060 },
        { y: 0.01, rx: 0.058, rz: 0.062 }
      ], 7),
      coatMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.20, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.078, 0.072), skinMat);
    hand.position.set(0, -0.036, 0.012);
    hand.castShadow = true;
    wrist.add(hand);

    let stickGroup = null;
    if (isRightHand) {
      stickGroup = new THREE.Group();
      root.add(stickGroup);

      const topKnob = new THREE.Mesh(new THREE.DodecahedronGeometry(0.028, 0), stickMat);
      topKnob.position.set(0, 0.045, 0);
      topKnob.castShadow = true;
      stickGroup.add(topKnob);

      const shaftLen = 0.86;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.021, shaftLen, 7),
        stickMat
      );
      shaft.position.set(0, 0.045 - shaftLen * 0.5, 0);
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      stickGroup.add(shaft);

      const crookBulb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.022, 0), stickMat);
      crookBulb.position.set(0.008, -0.34, 0.005);
      crookBulb.castShadow = true;
      stickGroup.add(crookBulb);
    }

    return { shoulder, elbow, wrist, stickGroup };
  }

  const rightArm = buildArm(0.195, true);
  const leftArm = buildArm(-0.195, false);

  rightArm.shoulder.rotation.x = -0.44;
  rightArm.shoulder.rotation.z = 0.06;
  rightArm.elbow.rotation.x = -0.52;

  leftArm.shoulder.rotation.x = -0.12;
  leftArm.shoulder.rotation.z = -0.08;
  leftArm.elbow.rotation.x = -0.24;

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.02, 0);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.38, rx: 0.068, rz: 0.074 },
        { y: -0.19, rx: 0.082, rz: 0.088 },
        { y: 0.01, rx: 0.086, rz: 0.092 }
      ], 7),
      trousersMat,
      hip
    );

    const knee = new THREE.Group();
    knee.position.set(0, -0.39, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.33, rx: 0.056, rz: 0.062 },
        { y: -0.16, rx: 0.064, rz: 0.070 },
        { y: 0.01, rx: 0.066, rz: 0.072 }
      ], 7),
      trousersMat,
      knee
    );

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.066, 0.065, 7), cuffMat);
    cuff.position.set(0, -0.31, 0);
    cuff.castShadow = true;
    knee.add(cuff);

    const bootUpper = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.085, 0.13), bootMat);
    bootUpper.position.set(0, -0.385, 0.005);
    bootUpper.castShadow = true;
    knee.add(bootUpper);

    const bootToe = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.055, 0.115), bootMat);
    bootToe.position.set(0, -0.40, 0.085);
    bootToe.castShadow = true;
    knee.add(bootToe);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.024, 0.235), hatBandMat);
    bootSole.position.set(0, -0.432, 0.042);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.095);
  const leftLeg = buildLeg(-0.095);

  const stickTopWorld = new THREE.Vector3();
  const stickTipWorld = new THREE.Vector3();
  const stickAxis = new THREE.Vector3();
  const downAxis = new THREE.Vector3(0, -1, 0);
  const rootInvQuat = new THREE.Quaternion();

  function alignStickToHandAndGround() {
    if (!rightArm.stickGroup) return;
    root.updateMatrixWorld(true);

    rightArm.wrist.updateMatrixWorld(true);
    stickTopWorld.set(0, -0.02, 0.024);
    rightArm.wrist.localToWorld(stickTopWorld);

    root.getWorldQuaternion(rootInvQuat).invert();
    stickTipWorld.set(0.24, 0.0, 0.34);
    root.localToWorld(stickTipWorld);

    stickAxis.subVectors(stickTipWorld, stickTopWorld);
    const len = stickAxis.length();
    if (len > 0.05) {
      rightArm.stickGroup.position.copy(stickTopWorld);
      root.worldToLocal(rightArm.stickGroup.position);
      stickAxis.normalize().applyQuaternion(rootInvQuat);
      rightArm.stickGroup.quaternion.setFromUnitVectors(downAxis, stickAxis);
      const shaftScale = len / 0.815;
      rightArm.stickGroup.scale.set(1, shaftScale, 1);
    }
  }

  alignStickToHandAndGround();

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 3.6;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.018 * blend + Math.sin(elapsed * 1.8) * 0.004;
    torsoPivot.rotation.x = 0.24 + Math.sin(elapsed * 1.8) * 0.015 + Math.abs(c) * 0.02 * blend;

    rightLeg.hip.rotation.x = -s * 0.28 * blend;
    leftLeg.hip.rotation.x = s * 0.28 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.34 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.34 * blend;

    rightArm.shoulder.rotation.x = -0.44 + s * 0.14 * blend;
    leftArm.shoulder.rotation.x = -0.12 - s * 0.22 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.55) * 0.16;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 8.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.5));

    alignStickToHandAndGround();
  }

  return {
    root,
    radius: 0.42,
    update
  };
}

export function buildSlingshotBoy({
  scene,
  position = new THREE.Vector3(2.8, 0.12, -26.2),
  rotationY = -0.45,
  scale = 0.96
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#7a4d2c',
    roughness: 0.78,
    flatShading: true
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: '#d8ccb2',
    roughness: 0.82,
    flatShading: true
  });
  const shortsMat = new THREE.MeshStandardMaterial({
    color: '#63684c',
    roughness: 0.85,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#52573e',
    roughness: 0.88,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#68442a',
    roughness: 0.78,
    flatShading: true
  });
  const bootTrimMat = new THREE.MeshStandardMaterial({
    color: '#533520',
    roughness: 0.82,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e5b18c',
    roughness: 0.7,
    flatShading: true
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#7c4d29',
    roughness: 0.84,
    flatShading: true
  });
  const strapMat = new THREE.MeshStandardMaterial({
    color: '#c78a35',
    roughness: 0.65,
    flatShading: true
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#5b3c24',
    roughness: 0.75,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#b88b3a',
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2a1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.723 - 0.12 (hip) - 0.23 (knee) - 0.373 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.723;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.05, 0);
  torsoPivot.rotation.x = 0.04;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.36, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.14, rx: 0.145, rz: 0.11 },
      { y: -0.02, rx: 0.135, rz: 0.105 },
      { y: 0.07, rx: 0.125, rz: 0.098 }
    ], 8),
    shortsMat,
    pelvisPivot
  );

  for (const side of [-1, 1]) {
    const legShort = makeMesh(
      createFacetedHull([
        { y: -0.15, rx: 0.064, rz: 0.066, xOff: side * 0.072, zOff: 0.005 },
        { y: -0.03, rx: 0.072, rz: 0.074, xOff: side * 0.074, zOff: 0.005 }
      ], 7),
      shortsMat,
      pelvisPivot
    );
    legShort.rotation.z = side * -0.06;

    const shortCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.069, 0.045, 7),
      cuffMat
    );
    shortCuff.position.set(side * 0.076, -0.155, 0.006);
    shortCuff.rotation.z = side * -0.06;
    shortCuff.castShadow = true;
    pelvisPivot.add(shortCuff);
  }

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.262, 0.036, 0.212), leatherMat);
  belt.position.set(0, 0.056, 0.004);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.04, 0.018), buckleMat);
  buckle.position.set(0, 0.056, 0.11);
  pelvisPivot.add(buckle);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.122, rz: 0.095 },
      { y: 0.17, rx: 0.142, rz: 0.106 },
      { y: 0.34, rx: 0.138, rz: 0.102 }
    ], 8),
    shirtMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.065), shirtMat);
    collar.position.set(side * 0.045, 0.345, 0.045);
    collar.rotation.z = side * -0.28;
    collar.rotation.x = 0.25;
    torsoPivot.add(collar);

    const lace1 = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.032, 0.012), leatherMat);
    lace1.position.set(0, 0.265 - (side > 0 ? 0.018 : 0), 0.105);
    lace1.rotation.z = side * 0.55;
    torsoPivot.add(lace1);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 0.07, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.052, rz: 0.062, zOff: 0.018, pinchFront: 0.25 },
      { y: 0.095, rx: 0.086, rz: 0.095, zOff: 0.012, pinchFront: 0.12 },
      { y: 0.165, rx: 0.092, rz: 0.098, zOff: 0.005 },
      { y: 0.215, rx: 0.074, rz: 0.082, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.042, 0.032), skinMat);
    ear.position.set(side * 0.092, 0.115, 0.004);
    ear.rotation.z = side * -0.15;
    headPivot.add(ear);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.014), eyeMat);
    eye.position.set(side * 0.034, 0.112, 0.096);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.011, 0.016), hairMat);
    brow.position.set(side * 0.034, 0.132, 0.096);
    brow.rotation.z = side * -0.06;
    headPivot.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.032, 5), skinMat);
  nose.rotation.x = Math.PI * 0.45;
  nose.position.set(0, 0.098, 0.106);
  headPivot.add(nose);

  makeMesh(
    createFacetedHull([
      { y: 0.11, rx: 0.096, rz: 0.102, zOff: -0.012 },
      { y: 0.185, rx: 0.102, rz: 0.108, zOff: -0.008 },
      { y: 0.245, rx: 0.082, rz: 0.088, zOff: -0.005 }
    ], 8),
    hairMat,
    headPivot
  );

  const tuftSpecs = [
    { x: -0.045, y: 0.245, z: 0.045, rx: 0.45, rz: -0.35, s: 1.0 },
    { x: 0.015, y: 0.258, z: 0.052, rx: 0.55, rz: 0.15, s: 1.1 },
    { x: 0.058, y: 0.238, z: 0.028, rx: 0.35, rz: 0.48, s: 0.95 },
    { x: -0.065, y: 0.215, z: -0.015, rx: 0.15, rz: -0.52, s: 0.9 },
    { x: 0.0, y: 0.225, z: -0.065, rx: -0.45, rz: 0.0, s: 1.0 }
  ];
  for (const t of tuftSpecs) {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.034 * t.s, 0.072 * t.s, 5), hairMat);
    tuft.position.set(t.x, t.y, t.z);
    tuft.rotation.set(t.rx, 0, t.rz);
    tuft.castShadow = true;
    headPivot.add(tuft);
  }

  function buildArm(xPos, hasSlingshot) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.30, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.14, rx: 0.054, rz: 0.056 },
        { y: -0.05, rx: 0.062, rz: 0.064 },
        { y: 0.02, rx: 0.066, rz: 0.068 }
      ], 7),
      shirtMat,
      shoulder
    );

    const sleeveCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.058, 0.028, 7),
      cuffMat
    );
    sleeveCuff.position.set(0, -0.145, 0);
    sleeveCuff.castShadow = true;
    shoulder.add(sleeveCuff);

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.05, -0.155, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.16, rx: 0.038, rz: 0.040 },
        { y: -0.07, rx: 0.044, rz: 0.046 },
        { y: 0.01, rx: 0.048, rz: 0.050 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.165, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.066, 0.058), skinMat);
    hand.position.set(0, -0.032, 0.008);
    hand.castShadow = true;
    wrist.add(hand);

    if (hasSlingshot) {
      const sling = new THREE.Group();
      sling.position.set(0.01, -0.025, 0.042);
      sling.rotation.x = -0.35;
      wrist.add(sling);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.095, 6), woodMat);
      handle.position.set(0, -0.035, 0);
      handle.castShadow = true;
      sling.add(handle);

      for (const side of [-1, 1]) {
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.085, 6), woodMat);
        fork.position.set(side * 0.026, 0.045, 0);
        fork.rotation.z = side * -0.45;
        fork.castShadow = true;
        sling.add(fork);

        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.095, 5), strapMat);
        band.position.set(side * 0.036, 0.035, -0.035);
        band.rotation.x = 0.55;
        sling.add(band);
      }

      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.032, 0.012), leatherMat);
      pouch.position.set(0, 0.01, -0.068);
      sling.add(pouch);
    }

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.162, true);
  const leftArm = buildArm(-0.162, false);

  rightArm.shoulder.rotation.x = -0.32;
  rightArm.shoulder.rotation.z = 0.12;
  rightArm.elbow.rotation.x = -0.38;

  leftArm.shoulder.rotation.x = -0.08;
  leftArm.shoulder.rotation.z = -0.14;
  leftArm.elbow.rotation.x = -0.22;

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.12, 0.005);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.046, rz: 0.048 },
        { y: -0.11, rx: 0.054, rz: 0.056 },
        { y: 0.02, rx: 0.062, rz: 0.064 }
      ], 7),
      skinMat,
      hip
    );

    const knee = new THREE.Group();
    knee.position.set(0, -0.23, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.24, rx: 0.042, rz: 0.045 },
        { y: -0.12, rx: 0.048, rz: 0.052 },
        { y: 0.01, rx: 0.050, rz: 0.054 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.058, 0.12, 7), bootMat);
    bootShaft.position.set(0, -0.27, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.062, 0.045, 7), bootTrimMat);
    bootCuff.position.set(0, -0.215, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.068, 0.185), bootMat);
    bootFoot.position.set(0, -0.325, 0.032);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.022, 0.198), bootTrimMat);
    bootSole.position.set(0, -0.362, 0.034);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.072);
  const leftLeg = buildLeg(-0.072);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 5.2;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.024 * blend + Math.sin(elapsed * 2.4) * 0.005;
    torsoPivot.rotation.z = s * 0.04 * blend;

    rightLeg.hip.rotation.x = -s * 0.42 * blend;
    leftLeg.hip.rotation.x = s * 0.42 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.48 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.48 * blend;

    rightArm.shoulder.rotation.x = -0.32 + s * 0.25 * blend;
    leftArm.shoulder.rotation.x = -0.08 - s * 0.36 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.75) * 0.22;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.55, 0.55);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 3.0));
  }

  return {
    root,
    radius: 0.38,
    update
  };
}

export function buildBaker({
  scene,
  position = new THREE.Vector3(0.0, 0.12, -28.4),
  rotationY = 0.12,
  scale = 0.98
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const dressMat = new THREE.MeshStandardMaterial({
    color: '#3e6966',
    roughness: 0.84,
    flatShading: true
  });
  const rustTrimMat = new THREE.MeshStandardMaterial({
    color: '#9a5638',
    roughness: 0.82,
    flatShading: true
  });
  const apronMat = new THREE.MeshStandardMaterial({
    color: '#e5dec9',
    roughness: 0.86,
    flatShading: true
  });
  const apronFlourMat = new THREE.MeshStandardMaterial({
    color: '#f5f2e8',
    roughness: 0.9,
    flatShading: true
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#6b4228',
    roughness: 0.78,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e6b28e',
    roughness: 0.72,
    flatShading: true
  });
  const rollingPinMat = new THREE.MeshStandardMaterial({
    color: '#b98552',
    roughness: 0.76,
    flatShading: true
  });
  const pinHandleMat = new THREE.MeshStandardMaterial({
    color: '#8c5c30',
    roughness: 0.8,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#6b472d',
    roughness: 0.78,
    flatShading: true
  });
  const bootCuffMat = new THREE.MeshStandardMaterial({
    color: '#553722',
    roughness: 0.84,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2b1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.801 - 0.24 (hip) - 0.23 (knee) - 0.331 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.801;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.04, 0);
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.36, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.46, rx: 0.255, rz: 0.215, zOff: -0.01 },
      { y: -0.24, rx: 0.205, rz: 0.175, zOff: -0.005 },
      { y: -0.04, rx: 0.155, rz: 0.132 },
      { y: 0.05, rx: 0.145, rz: 0.122 }
    ], 10),
    dressMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.475, rx: 0.262, rz: 0.222, zOff: -0.01 },
      { y: -0.425, rx: 0.248, rz: 0.208, zOff: -0.01 }
    ], 10),
    rustTrimMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.42, rx: 0.175, rz: 0.032, zOff: 0.148, pinchFront: 0.12 },
      { y: -0.20, rx: 0.145, rz: 0.028, zOff: 0.135, pinchFront: 0.1 },
      { y: 0.05, rx: 0.115, rz: 0.024, zOff: 0.118 }
    ], 7),
    apronMat,
    pelvisPivot
  );

  const apronPocket = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.115, 0.022), apronFlourMat);
  apronPocket.position.set(0, -0.24, 0.154);
  apronPocket.rotation.x = -0.08;
  apronPocket.castShadow = true;
  pelvisPivot.add(apronPocket);

  const apronTie = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.032, 0.255), apronMat);
  apronTie.position.set(0, 0.045, -0.005);
  apronTie.castShadow = true;
  pelvisPivot.add(apronTie);

  for (const side of [-1, 1]) {
    const bowLoop = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.042, 0.026), apronMat);
    bowLoop.position.set(side * 0.048, 0.048, -0.142);
    bowLoop.rotation.z = side * 0.28;
    bowLoop.castShadow = true;
    pelvisPivot.add(bowLoop);

    const bowTail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.105, 0.016), apronMat);
    bowTail.position.set(side * 0.036, -0.015, -0.146);
    bowTail.rotation.z = side * -0.16;
    bowTail.castShadow = true;
    pelvisPivot.add(bowTail);
  }

  const bowKnot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.038, 0.032), apronFlourMat);
  bowKnot.position.set(0, 0.048, -0.144);
  pelvisPivot.add(bowKnot);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.145, rz: 0.118 },
      { y: 0.18, rx: 0.168, rz: 0.134 },
      { y: 0.34, rx: 0.152, rz: 0.118 }
    ], 9),
    rustTrimMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, 0.022), dressMat);
    strap.position.set(side * 0.085, 0.175, 0.118);
    strap.rotation.x = 0.08;
    strap.castShadow = true;
    torsoPivot.add(strap);
  }

  const apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.24, 0.026), apronMat);
  apronBib.position.set(0, 0.145, 0.128);
  apronBib.rotation.x = 0.06;
  apronBib.castShadow = true;
  torsoPivot.add(apronBib);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.065, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.058, rz: 0.068, zOff: 0.015 },
      { y: 0.095, rx: 0.092, rz: 0.098, zOff: 0.01 },
      { y: 0.165, rx: 0.096, rz: 0.102, zOff: 0.004 },
      { y: 0.21, rx: 0.076, rz: 0.084, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.09, rx: 0.102, rz: 0.082, zOff: -0.022 },
      { y: 0.165, rx: 0.105, rz: 0.088, zOff: -0.018 },
      { y: 0.21, rx: 0.082, rz: 0.072, zOff: -0.012 }
    ], 8),
    hairMat,
    headPivot
  );

  const hairBun = new THREE.Mesh(new THREE.DodecahedronGeometry(0.056, 0), hairMat);
  hairBun.position.set(0, 0.135, -0.108);
  hairBun.castShadow = true;
  headPivot.add(hairBun);

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.019, 0.014), eyeMat);
    eye.position.set(side * 0.034, 0.115, 0.098);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.01, 0.014), hairMat);
    brow.position.set(side * 0.034, 0.134, 0.098);
    brow.rotation.z = side * -0.08;
    headPivot.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.028, 5), skinMat);
  nose.rotation.x = Math.PI * 0.45;
  nose.position.set(0, 0.102, 0.108);
  headPivot.add(nose);

  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.102, 0.068, 10), apronMat);
  hatBand.position.set(0, 0.215, 0.004);
  hatBand.castShadow = true;
  headPivot.add(hatBand);

  makeMesh(
    createFacetedHull([
      { y: 0.24, rx: 0.105, rz: 0.112, zOff: 0.004 },
      { y: 0.295, rx: 0.145, rz: 0.152, zOff: 0.004 },
      { y: 0.345, rx: 0.135, rz: 0.142, zOff: 0.004 },
      { y: 0.375, rx: 0.088, rz: 0.094, zOff: 0.004 }
    ], 10),
    apronFlourMat,
    headPivot
  );

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.30, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.13, rx: 0.056, rz: 0.058 },
        { y: -0.05, rx: 0.066, rz: 0.068 },
        { y: 0.02, rx: 0.072, rz: 0.074 }
      ], 7),
      rustTrimMat,
      shoulder
    );

    const sleeveCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.062, 0.032, 7),
      apronMat
    );
    sleeveCuff.position.set(0, -0.135, 0);
    sleeveCuff.castShadow = true;
    shoulder.add(sleeveCuff);

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.05, -0.145, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.15, rx: 0.042, rz: 0.044 },
        { y: -0.07, rx: 0.048, rz: 0.050 },
        { y: 0.01, rx: 0.052, rz: 0.054 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.155, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.064, 0.06), skinMat);
    hand.position.set(0, -0.03, 0.008);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.178);
  const leftArm = buildArm(-0.178);

  rightArm.shoulder.rotation.x = -0.68;
  rightArm.shoulder.rotation.z = 0.08;
  rightArm.elbow.rotation.x = -0.82;

  leftArm.shoulder.rotation.x = -0.62;
  leftArm.shoulder.rotation.z = -0.12;
  leftArm.elbow.rotation.x = -0.76;

  const rollingPin = new THREE.Group();
  rollingPin.position.set(0.0, 0.14, 0.245);
  rollingPin.rotation.z = 0.34;
  rollingPin.rotation.x = -0.18;
  torsoPivot.add(rollingPin);

  const pinBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.25, 10),
    rollingPinMat
  );
  pinBarrel.rotation.z = Math.PI * 0.5;
  pinBarrel.castShadow = true;
  rollingPin.add(pinBarrel);

  for (const side of [-1, 1]) {
    const pinHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.015, 0.075, 8),
      pinHandleMat
    );
    pinHandle.position.set(side * 0.158, 0, 0);
    pinHandle.rotation.z = Math.PI * 0.5;
    pinHandle.castShadow = true;
    rollingPin.add(pinHandle);
  }

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.24, 0.0);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.052, rz: 0.055 },
        { y: -0.11, rx: 0.062, rz: 0.065 },
        { y: 0.02, rx: 0.072, rz: 0.075 }
      ], 7),
      skinMat,
      hip
    );

    const knee = new THREE.Group();
    knee.position.set(0, -0.23, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.21, rx: 0.046, rz: 0.050 },
        { y: -0.11, rx: 0.052, rz: 0.056 },
        { y: 0.01, rx: 0.054, rz: 0.058 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.062, 0.10, 7), bootMat);
    bootShaft.position.set(0, -0.235, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.064, 0.04, 7), bootCuffMat);
    bootCuff.position.set(0, -0.185, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.066, 0.185), bootMat);
    bootFoot.position.set(0, -0.285, 0.032);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.022, 0.198), bootCuffMat);
    bootSole.position.set(0, -0.32, 0.034);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.085);
  const leftLeg = buildLeg(-0.085);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 4.2;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.02 * blend + Math.sin(elapsed * 2.0) * 0.004;
    torsoPivot.rotation.z = s * 0.03 * blend;
    rollingPin.rotation.z = 0.34 + Math.sin(elapsed * 2.0) * 0.025;

    rightLeg.hip.rotation.x = -s * 0.32 * blend;
    leftLeg.hip.rotation.x = s * 0.32 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.38 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.38 * blend;

    rightArm.shoulder.rotation.x = -0.68 + s * 0.12 * blend;
    leftArm.shoulder.rotation.x = -0.62 - s * 0.12 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.65) * 0.18;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.0) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.8));
  }

  return {
    root,
    radius: 0.42,
    update
  };
}

export function buildTavernMaid({
  scene,
  position = new THREE.Vector3(-4.2, 0.12, -29.0),
  rotationY = 0.55,
  scale = 1.01
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#6b4227',
    roughness: 0.78,
    flatShading: true
  });
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: '#5a3822',
    roughness: 0.8,
    flatShading: true
  });
  const blouseMat = new THREE.MeshStandardMaterial({
    color: '#dfd5be',
    roughness: 0.84,
    flatShading: true
  });
  const corsetMat = new THREE.MeshStandardMaterial({
    color: '#765136',
    roughness: 0.82,
    flatShading: true
  });
  const laceMat = new THREE.MeshStandardMaterial({
    color: '#583923',
    roughness: 0.85,
    flatShading: true
  });
  const sageSkirtMat = new THREE.MeshStandardMaterial({
    color: '#597553',
    roughness: 0.85,
    flatShading: true
  });
  const underSkirtMat = new THREE.MeshStandardMaterial({
    color: '#9e593a',
    roughness: 0.84,
    flatShading: true
  });
  const apronMat = new THREE.MeshStandardMaterial({
    color: '#e6dec8',
    roughness: 0.86,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e5b28e',
    roughness: 0.72,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#6b472d',
    roughness: 0.78,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#b88b3a',
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true
  });
  const tankardWoodMat = new THREE.MeshStandardMaterial({
    color: '#8a5832',
    roughness: 0.8,
    flatShading: true
  });
  const aleMat = new THREE.MeshStandardMaterial({
    color: '#d99626',
    roughness: 0.35,
    metalness: 0.1,
    flatShading: true
  });
  const foamMat = new THREE.MeshStandardMaterial({
    color: '#f8f5ec',
    roughness: 0.85,
    flatShading: true
  });
  const trayMat = new THREE.MeshStandardMaterial({
    color: '#734828',
    roughness: 0.82,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2b1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function makeTankard(scaleFactor = 1.0) {
    const mug = new THREE.Group();
    mug.scale.setScalar(scaleFactor);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.048, 0.115, 8),
      tankardWoodMat
    );
    body.position.y = 0.0575;
    body.castShadow = true;
    mug.add(body);

    const aleTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.015, 8),
      aleMat
    );
    aleTop.position.y = 0.112;
    mug.add(aleTop);

    const foam = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.048, 0),
      foamMat
    );
    foam.scale.set(1.05, 0.55, 1.05);
    foam.position.y = 0.125;
    foam.castShadow = true;
    mug.add(foam);

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.028, 0.008, 6, 10, Math.PI),
      tankardWoodMat
    );
    handle.rotation.z = -Math.PI * 0.5;
    handle.position.set(0.052, 0.058, 0);
    handle.castShadow = true;
    mug.add(handle);

    return mug;
  }

  // Sole bottom: 0.801 - 0.24 (hip) - 0.23 (knee) - 0.331 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.801;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.04, 0);
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.36, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.47, rx: 0.255, rz: 0.215, zOff: -0.01 },
      { y: -0.38, rx: 0.235, rz: 0.198, zOff: -0.008 }
    ], 10),
    underSkirtMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.40, rx: 0.242, rz: 0.205, zOff: -0.01 },
      { y: -0.22, rx: 0.195, rz: 0.165, zOff: -0.005 },
      { y: -0.04, rx: 0.145, rz: 0.122 },
      { y: 0.05, rx: 0.132, rz: 0.112 }
    ], 10),
    sageSkirtMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.39, rx: 0.158, rz: 0.028, zOff: 0.135, pinchFront: 0.1 },
      { y: -0.18, rx: 0.132, rz: 0.024, zOff: 0.125, pinchFront: 0.08 },
      { y: 0.05, rx: 0.105, rz: 0.022, zOff: 0.108 }
    ], 7),
    apronMat,
    pelvisPivot
  );

  const apronWaist = new THREE.Mesh(new THREE.BoxGeometry(0.268, 0.03, 0.232), apronMat);
  apronWaist.position.set(0, 0.045, -0.004);
  apronWaist.castShadow = true;
  pelvisPivot.add(apronWaist);

  for (const side of [-1, 1]) {
    const bowLoop = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.04, 0.024), apronMat);
    bowLoop.position.set(side * 0.046, 0.048, -0.128);
    bowLoop.rotation.z = side * 0.28;
    bowLoop.castShadow = true;
    pelvisPivot.add(bowLoop);

    const bowTail = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.105, 0.016), apronMat);
    bowTail.position.set(side * 0.036, -0.015, -0.132);
    bowTail.rotation.z = side * -0.18;
    bowTail.castShadow = true;
    pelvisPivot.add(bowTail);
  }

  const bowKnot = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.036, 0.028), apronMat);
  bowKnot.position.set(0, 0.048, -0.13);
  pelvisPivot.add(bowKnot);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.132, rz: 0.108 },
      { y: 0.18, rx: 0.152, rz: 0.122 },
      { y: 0.34, rx: 0.145, rz: 0.114 }
    ], 9),
    blouseMat,
    torsoPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.136, rz: 0.112, zOff: 0.004 },
      { y: 0.15, rx: 0.146, rz: 0.118, zOff: 0.004 },
      { y: 0.24, rx: 0.134, rz: 0.108, zOff: 0.002 }
    ], 8),
    corsetMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.14, 0.022), corsetMat);
    strap.position.set(side * 0.076, 0.285, 0.102);
    strap.rotation.x = 0.08;
    strap.castShadow = true;
    torsoPivot.add(strap);

    for (let l = 0; l < 3; l++) {
      const lace = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.008, 0.012), laceMat);
      lace.position.set(0, 0.07 + l * 0.042, 0.116);
      lace.rotation.z = side * (l % 2 === 0 ? 0.35 : -0.35);
      torsoPivot.add(lace);
    }
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.065, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.054, rz: 0.064, zOff: 0.015 },
      { y: 0.095, rx: 0.086, rz: 0.094, zOff: 0.01 },
      { y: 0.165, rx: 0.09, rz: 0.098, zOff: 0.004 },
      { y: 0.21, rx: 0.072, rz: 0.08, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.14, rx: 0.115, rz: 0.075, zOff: -0.055 },
      { y: 0.02, rx: 0.118, rz: 0.088, zOff: -0.038 },
      { y: 0.14, rx: 0.102, rz: 0.095, zOff: -0.018 },
      { y: 0.225, rx: 0.085, rz: 0.088, zOff: -0.008 }
    ], 8),
    hairMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const wave = makeMesh(
      createFacetedHull([
        { y: -0.12, rx: 0.038, rz: 0.052, xOff: side * 0.088, zOff: -0.025 },
        { y: 0.04, rx: 0.042, rz: 0.062, xOff: side * 0.092, zOff: -0.012 },
        { y: 0.17, rx: 0.035, rz: 0.055, xOff: side * 0.085, zOff: 0.0 }
      ], 6),
      hairMat,
      headPivot
    );
    wave.rotation.z = side * -0.06;

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.02, 0.014), eyeMat);
    eye.position.set(side * 0.032, 0.115, 0.094);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.009, 0.014), hairMat);
    brow.position.set(side * 0.032, 0.134, 0.094);
    brow.rotation.z = side * -0.06;
    headPivot.add(brow);
  }

  const hairRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.026, 0.024), ribbonMat);
  hairRibbon.position.set(0, 0.155, -0.102);
  hairRibbon.castShadow = true;
  headPivot.add(hairRibbon);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.026, 5), skinMat);
  nose.rotation.x = Math.PI * 0.45;
  nose.position.set(0, 0.102, 0.104);
  headPivot.add(nose);

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.30, 0.0);
    torsoPivot.add(shoulder);

    const puffSleeve = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.068, 0),
      blouseMat
    );
    puffSleeve.scale.set(1.0, 0.88, 1.0);
    puffSleeve.position.set(0, -0.04, 0);
    puffSleeve.castShadow = true;
    shoulder.add(puffSleeve);

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.11, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.16, rx: 0.038, rz: 0.04 },
        { y: -0.08, rx: 0.044, rz: 0.046 },
        { y: 0.01, rx: 0.048, rz: 0.05 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.17, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.06, 0.056), skinMat);
    hand.position.set(0, -0.028, 0.008);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.165);
  const leftArm = buildArm(-0.165);

  rightArm.shoulder.rotation.x = -0.54;
  rightArm.shoulder.rotation.z = 0.08;
  rightArm.elbow.rotation.x = -0.68;

  leftArm.shoulder.rotation.x = -0.66;
  leftArm.shoulder.rotation.z = -0.26;
  leftArm.elbow.rotation.x = -0.78;

  const rightTankard = makeTankard(0.95);
  rightTankard.position.set(0.0, -0.01, 0.055);
  rightArm.wrist.add(rightTankard);

  const trayGroup = new THREE.Group();
  trayGroup.position.set(-0.02, -0.01, 0.065);
  leftArm.wrist.add(trayGroup);

  const trayDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.132, 0.018, 12),
    trayMat
  );
  trayDisc.castShadow = true;
  trayDisc.receiveShadow = true;
  trayGroup.add(trayDisc);

  const trayMug = makeTankard(1.0);
  trayMug.position.set(0.0, 0.009, 0.0);
  trayGroup.add(trayMug);

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.24, 0.0);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.048, rz: 0.052 },
        { y: -0.11, rx: 0.056, rz: 0.06 },
        { y: 0.02, rx: 0.066, rz: 0.07 }
      ], 7),
      skinMat,
      hip
    );

    const knee = new THREE.Group();
    knee.position.set(0, -0.23, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.21, rx: 0.042, rz: 0.046 },
        { y: -0.11, rx: 0.048, rz: 0.052 },
        { y: 0.01, rx: 0.05, rz: 0.054 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.058, 0.095, 7), bootMat);
    bootShaft.position.set(0, -0.235, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.028, 0.02), buckleMat);
    bootBuckle.position.set(xPos > 0 ? 0.052 : -0.052, -0.235, 0.01);
    knee.add(bootBuckle);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.064, 0.175), bootMat);
    bootFoot.position.set(0, -0.285, 0.03);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.022, 0.188), laceMat);
    bootSole.position.set(0, -0.32, 0.032);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.078);
  const leftLeg = buildLeg(-0.078);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 4.5;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.022 * blend + Math.sin(elapsed * 2.1) * 0.004;
    torsoPivot.rotation.z = s * 0.035 * blend;

    rightLeg.hip.rotation.x = -s * 0.34 * blend;
    leftLeg.hip.rotation.x = s * 0.34 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.4 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.4 * blend;

    rightArm.shoulder.rotation.x = -0.54 + s * 0.14 * blend;
    leftArm.shoulder.rotation.x = -0.66 - s * 0.08 * blend;
    trayGroup.rotation.z = Math.sin(elapsed * 2.1) * 0.03;

    let targetHeadYaw = Math.sin(elapsed * 0.7) * 0.2;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.0) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.8));
  }

  return {
    root,
    radius: 0.40,
    update
  };
}

export function buildArcherBoy({
  scene,
  position = new THREE.Vector3(4.4, 0.12, -28.8),
  rotationY = -0.55,
  scale = 1.14
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#7a4d2c',
    roughness: 0.78,
    flatShading: true
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: '#8f6946',
    roughness: 0.84,
    flatShading: true
  });
  const featherMat = new THREE.MeshStandardMaterial({
    color: '#e8e2d5',
    roughness: 0.8,
    flatShading: true
  });
  const tunicMat = new THREE.MeshStandardMaterial({
    color: '#678c49',
    roughness: 0.84,
    flatShading: true
  });
  const breechesMat = new THREE.MeshStandardMaterial({
    color: '#63684c',
    roughness: 0.86,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#52573e',
    roughness: 0.88,
    flatShading: true
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#5e3f27',
    roughness: 0.78,
    flatShading: true
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#7d4f2b',
    roughness: 0.82,
    flatShading: true
  });
  const stringMat = new THREE.MeshStandardMaterial({
    color: '#d6cbb8',
    roughness: 0.7,
    flatShading: true
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: '#9aa2ab',
    metalness: 0.75,
    roughness: 0.32,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#b88b3a',
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e5b18c',
    roughness: 0.7,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#68442a',
    roughness: 0.78,
    flatShading: true
  });
  const bootTrimMat = new THREE.MeshStandardMaterial({
    color: '#533520',
    roughness: 0.82,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2a1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function makeArrow() {
    const arrow = new THREE.Group();

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.006, 0.28, 5),
      woodMat
    );
    shaft.castShadow = true;
    arrow.add(shaft);

    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.015, 0.036, 4),
      metalMat
    );
    tip.position.y = 0.152;
    tip.castShadow = true;
    arrow.add(tip);

    for (const side of [-1, 1]) {
      const fletch = new THREE.Mesh(
        new THREE.BoxGeometry(0.004, 0.042, 0.022),
        featherMat
      );
      fletch.position.set(side * 0.007, -0.115, 0);
      fletch.rotation.z = side * -0.25;
      arrow.add(fletch);
    }

    return arrow;
  }

  // Sole bottom: 0.591 - 0.12 (hip) - 0.15 (knee) - 0.321 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.591;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.05, 0);
  torsoPivot.rotation.x = 0.03;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.36, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.15, rx: 0.142, rz: 0.108 },
      { y: -0.02, rx: 0.132, rz: 0.102 },
      { y: 0.07, rx: 0.124, rz: 0.096 }
    ], 8),
    breechesMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.06, rx: 0.148, rz: 0.114 },
      { y: 0.06, rx: 0.128, rz: 0.102 }
    ], 8),
    tunicMat,
    pelvisPivot
  );

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.265, 0.036, 0.214), leatherMat);
  belt.position.set(0, 0.035, 0.004);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.04, 0.018), buckleMat);
  buckle.position.set(0, 0.035, 0.112);
  pelvisPivot.add(buckle);

  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.076, 0.042), leatherMat);
  pouch.position.set(-0.125, -0.025, 0.068);
  pouch.rotation.y = 0.35;
  pouch.castShadow = true;
  pelvisPivot.add(pouch);

  const pouchFlap = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.034, 0.046), bootTrimMat);
  pouchFlap.position.set(-0.125, 0.002, 0.069);
  pouchFlap.rotation.y = 0.35;
  pelvisPivot.add(pouchFlap);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.122, rz: 0.095 },
      { y: 0.17, rx: 0.142, rz: 0.106 },
      { y: 0.34, rx: 0.136, rz: 0.10 }
    ], 8),
    tunicMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.02, 0.058), tunicMat);
    collar.position.set(side * 0.042, 0.342, 0.042);
    collar.rotation.z = side * -0.28;
    collar.rotation.x = 0.25;
    torsoPivot.add(collar);

    const lace = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.028, 0.012), leatherMat);
    lace.position.set(0, 0.268 - (side > 0 ? 0.016 : 0), 0.102);
    lace.rotation.z = side * 0.55;
    torsoPivot.add(lace);
  }

  const quiverStrap = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.44, 0.23), leatherMat);
  quiverStrap.position.set(0, 0.16, 0);
  quiverStrap.rotation.z = 0.68;
  quiverStrap.castShadow = true;
  torsoPivot.add(quiverStrap);

  const quiverGroup = new THREE.Group();
  quiverGroup.position.set(-0.085, 0.16, -0.115);
  quiverGroup.rotation.z = -0.32;
  quiverGroup.rotation.x = -0.18;
  torsoPivot.add(quiverGroup);

  const quiverBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.03, 0.28, 8),
    leatherMat
  );
  quiverBody.castShadow = true;
  quiverGroup.add(quiverBody);

  const quiverCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.039, 0.032, 8),
    bootTrimMat
  );
  quiverCollar.position.y = 0.125;
  quiverGroup.add(quiverCollar);

  for (let a = 0; a < 3; a++) {
    const qArrow = makeArrow();
    qArrow.scale.setScalar(0.85);
    qArrow.position.set((a - 1) * 0.012, 0.165, (a % 2 === 0 ? 0.008 : -0.008));
    qArrow.rotation.z = (a - 1) * 0.14;
    quiverGroup.add(qArrow);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.068, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.052, rz: 0.062, zOff: 0.018, pinchFront: 0.22 },
      { y: 0.095, rx: 0.085, rz: 0.094, zOff: 0.012, pinchFront: 0.1 },
      { y: 0.165, rx: 0.09, rz: 0.096, zOff: 0.005 },
      { y: 0.21, rx: 0.072, rz: 0.08, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.03), skinMat);
    ear.position.set(side * 0.09, 0.115, 0.004);
    ear.rotation.z = side * -0.15;
    headPivot.add(ear);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.014), eyeMat);
    eye.position.set(side * 0.033, 0.112, 0.095);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.027, 0.01, 0.014), hairMat);
    brow.position.set(side * 0.033, 0.132, 0.095);
    brow.rotation.z = side * -0.06;
    headPivot.add(brow);

    const sideHair = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.055, 0.065), hairMat);
    sideHair.position.set(side * 0.086, 0.155, -0.015);
    sideHair.castShadow = true;
    headPivot.add(sideHair);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.03, 5), skinMat);
  nose.rotation.x = Math.PI * 0.45;
  nose.position.set(0, 0.098, 0.105);
  headPivot.add(nose);

  makeMesh(
    createFacetedHull([
      { y: 0.165, rx: 0.098, rz: 0.105, zOff: -0.004 },
      { y: 0.225, rx: 0.094, rz: 0.102, zOff: -0.008 },
      { y: 0.275, rx: 0.065, rz: 0.075, zOff: -0.012 }
    ], 8),
    capMat,
    headPivot
  );

  const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.016, 0.12), capMat);
  capBrim.position.set(0, 0.175, 0.075);
  capBrim.rotation.x = 0.18;
  capBrim.castShadow = true;
  headPivot.add(capBrim);

  const feather = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 5), featherMat);
  feather.scale.set(0.45, 1.0, 1.35);
  feather.position.set(-0.078, 0.255, 0.018);
  feather.rotation.set(0.32, 0.15, -0.52);
  feather.castShadow = true;
  headPivot.add(feather);

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.30, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.10, rx: 0.052, rz: 0.054 },
        { y: -0.04, rx: 0.058, rz: 0.06 },
        { y: 0.02, rx: 0.064, rz: 0.066 }
      ], 7),
      tunicMat,
      shoulder
    );

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.11, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.19, rx: 0.038, rz: 0.04 },
        { y: -0.09, rx: 0.044, rz: 0.046 },
        { y: 0.01, rx: 0.048, rz: 0.05 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.195, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.064, 0.056), skinMat);
    hand.position.set(0, -0.03, 0.008);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.162);
  const leftArm = buildArm(-0.162);

  leftArm.shoulder.rotation.x = -0.34;
  leftArm.shoulder.rotation.z = -0.16;
  leftArm.elbow.rotation.x = -0.36;

  rightArm.shoulder.rotation.x = -0.06;
  rightArm.shoulder.rotation.z = 0.14;
  rightArm.elbow.rotation.x = -0.18;

  const bowGroup = new THREE.Group();
  bowGroup.position.set(0.0, -0.03, 0.048);
  leftArm.wrist.add(bowGroup);

  const bowCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.24, -0.035),
    new THREE.Vector3(0, -0.12, 0.015),
    new THREE.Vector3(0, 0.0, 0.032),
    new THREE.Vector3(0, 0.12, 0.015),
    new THREE.Vector3(0, 0.24, -0.035)
  ]);
  const bowGeo = new THREE.TubeGeometry(bowCurve, 14, 0.013, 6, false);
  const bowMesh = new THREE.Mesh(bowGeo, woodMat);
  bowMesh.castShadow = true;
  bowGroup.add(bowMesh);

  const bowString = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.003, 0.48, 4),
    stringMat
  );
  bowString.position.set(0, 0, -0.035);
  bowGroup.add(bowString);

  const heldArrow = makeArrow();
  heldArrow.position.set(0.005, -0.11, 0.015);
  heldArrow.rotation.x = 0.12;
  rightArm.wrist.add(heldArrow);

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.12, 0.005);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.13, rx: 0.056, rz: 0.058 },
        { y: -0.06, rx: 0.064, rz: 0.066 },
        { y: 0.02, rx: 0.068, rz: 0.07 }
      ], 7),
      breechesMat,
      hip
    );

    const kneeCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.06, 0.034, 7),
      cuffMat
    );
    kneeCuff.position.set(0, -0.135, 0);
    kneeCuff.castShadow = true;
    hip.add(kneeCuff);

    const knee = new THREE.Group();
    knee.position.set(0, -0.15, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.19, rx: 0.04, rz: 0.043 },
        { y: -0.09, rx: 0.045, rz: 0.048 },
        { y: 0.01, rx: 0.048, rz: 0.052 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.058, 0.11, 7), bootMat);
    bootShaft.position.set(0, -0.225, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.062, 0.042, 7), bootTrimMat);
    bootCuff.position.set(0, -0.175, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.066, 0.18), bootMat);
    bootFoot.position.set(0, -0.275, 0.03);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.022, 0.194), bootTrimMat);
    bootSole.position.set(0, -0.31, 0.032);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.072);
  const leftLeg = buildLeg(-0.072);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 5.2;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.024 * blend + Math.sin(elapsed * 2.3) * 0.005;
    torsoPivot.rotation.z = s * 0.04 * blend;

    rightLeg.hip.rotation.x = -s * 0.42 * blend;
    leftLeg.hip.rotation.x = s * 0.42 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.48 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.48 * blend;

    leftArm.shoulder.rotation.x = -0.34 + s * 0.2 * blend;
    rightArm.shoulder.rotation.x = -0.06 - s * 0.28 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.75) * 0.22;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.55, 0.55);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 3.0));
  }

  return {
    root,
    radius: 0.40,
    update
  };
}

export function buildBeardedWarrior({
  scene,
  position = new THREE.Vector3(-5.2, 0.12, -25.8),
  rotationY = 0.65,
  scale = 1.11
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#7c4d2c',
    roughness: 0.78,
    flatShading: true
  });
  const beardMat = new THREE.MeshStandardMaterial({
    color: '#6e4325',
    roughness: 0.84,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#dfa67f',
    roughness: 0.72,
    flatShading: true
  });
  const tunicMat = new THREE.MeshStandardMaterial({
    color: '#676d4b',
    roughness: 0.86,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#52573c',
    roughness: 0.88,
    flatShading: true
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#5d3e26',
    roughness: 0.78,
    flatShading: true
  });
  const shieldWoodMat = new THREE.MeshStandardMaterial({
    color: '#82522d',
    roughness: 0.82,
    flatShading: true
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: '#9aa3ad',
    metalness: 0.76,
    roughness: 0.3,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#b88b3a',
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#69442a',
    roughness: 0.78,
    flatShading: true
  });
  const bootTrimMat = new THREE.MeshStandardMaterial({
    color: '#52341f',
    roughness: 0.82,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2a1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.662 - 0.13 (hip) - 0.17 (knee) - 0.362 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.662;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.06, 0);
  torsoPivot.rotation.x = 0.02;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.42, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.14, rx: 0.155, rz: 0.118 },
      { y: -0.02, rx: 0.148, rz: 0.114 },
      { y: 0.07, rx: 0.142, rz: 0.108 }
    ], 8),
    tunicMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.11, rx: 0.172, rz: 0.135 },
      { y: -0.02, rx: 0.155, rz: 0.122 },
      { y: 0.06, rx: 0.144, rz: 0.112 }
    ], 9),
    tunicMat,
    pelvisPivot
  );

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.305, 0.04, 0.245), leatherMat);
  belt.position.set(0, 0.048, 0.004);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.044, 0.02), buckleMat);
  buckle.position.set(0, 0.048, 0.128);
  pelvisPivot.add(buckle);

  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.082, 0.046), leatherMat);
  pouch.position.set(-0.145, -0.015, 0.072);
  pouch.rotation.y = 0.35;
  pouch.castShadow = true;
  pelvisPivot.add(pouch);

  const pouchFlap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.036, 0.05), bootTrimMat);
  pouchFlap.position.set(-0.145, 0.014, 0.073);
  pouchFlap.rotation.y = 0.35;
  pelvisPivot.add(pouchFlap);

  const scabbard = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.44, 0.024), leatherMat);
  scabbard.position.set(0.145, -0.14, -0.045);
  scabbard.rotation.z = 0.58;
  scabbard.rotation.x = 0.22;
  scabbard.castShadow = true;
  pelvisPivot.add(scabbard);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.142, rz: 0.108, pinchFront: 0.12 },
      { y: 0.14, rx: 0.156, rz: 0.118, pinchFront: 0.15 },
      { y: 0.28, rx: 0.184, rz: 0.128, pinchFront: 0.08 },
      { y: 0.40, rx: 0.165, rz: 0.112 }
    ], 9),
    skinMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const pec = makeMesh(
      createFacetedHull([
        { y: 0.25, rx: 0.068, rz: 0.048, xOff: side * 0.068, zOff: 0.082 },
        { y: 0.32, rx: 0.074, rz: 0.054, xOff: side * 0.072, zOff: 0.086 }
      ], 6),
      skinMat,
      torsoPivot
    );
    pec.rotation.y = side * 0.22;
  }

  const chestStrap = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.52, 0.255), leatherMat);
  chestStrap.position.set(0, 0.19, 0);
  chestStrap.rotation.z = -0.66;
  chestStrap.castShadow = true;
  torsoPivot.add(chestStrap);

  const strapBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.056, 0.024), buckleMat);
  strapBuckle.position.set(-0.072, 0.265, 0.126);
  strapBuckle.rotation.z = -0.66;
  torsoPivot.add(strapBuckle);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.075, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.062, rz: 0.072, zOff: 0.018 },
      { y: 0.095, rx: 0.095, rz: 0.105, zOff: 0.012 },
      { y: 0.165, rx: 0.098, rz: 0.108, zOff: 0.005 },
      { y: 0.215, rx: 0.078, rz: 0.088, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.044, 0.034), skinMat);
    ear.position.set(side * 0.098, 0.115, 0.004);
    ear.rotation.z = side * -0.14;
    headPivot.add(ear);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.02, 0.014), eyeMat);
    eye.position.set(side * 0.036, 0.115, 0.104);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.014, 0.02), beardMat);
    brow.position.set(side * 0.036, 0.138, 0.106);
    brow.rotation.z = side * -0.08;
    headPivot.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.036, 5), skinMat);
  nose.rotation.x = Math.PI * 0.44;
  nose.position.set(0, 0.102, 0.116);
  headPivot.add(nose);

  makeMesh(
    createFacetedHull([
      { y: -0.035, rx: 0.052, rz: 0.048, zOff: 0.052, pinchFront: 0.45 },
      { y: 0.025, rx: 0.092, rz: 0.082, zOff: 0.054, pinchFront: 0.32 },
      { y: 0.078, rx: 0.102, rz: 0.088, zOff: 0.045, pinchFront: 0.22 }
    ], 8),
    beardMat,
    headPivot
  );

  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.022, 0.034), beardMat);
  mustache.position.set(0, 0.076, 0.108);
  mustache.rotation.x = -0.15;
  mustache.castShadow = true;
  headPivot.add(mustache);

  makeMesh(
    createFacetedHull([
      { y: 0.115, rx: 0.104, rz: 0.112, zOff: -0.012 },
      { y: 0.188, rx: 0.112, rz: 0.12, zOff: -0.008 },
      { y: 0.248, rx: 0.088, rz: 0.096, zOff: -0.006 }
    ], 8),
    hairMat,
    headPivot
  );

  const sweepSpecs = [
    { x: -0.042, y: 0.248, z: 0.032, rx: 0.58, rz: -0.25, s: 1.05 },
    { x: 0.018, y: 0.256, z: 0.038, rx: 0.62, rz: 0.18, s: 1.12 },
    { x: 0.062, y: 0.232, z: 0.015, rx: 0.42, rz: 0.45, s: 0.95 },
    { x: -0.068, y: 0.205, z: -0.025, rx: 0.18, rz: -0.48, s: 0.92 },
    { x: 0.0, y: 0.215, z: -0.078, rx: -0.52, rz: 0.0, s: 1.02 }
  ];
  for (const sp of sweepSpecs) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.038 * sp.s, 0.082 * sp.s, 5), hairMat);
    lock.position.set(sp.x, sp.y, sp.z);
    lock.rotation.set(sp.rx, 0, sp.rz);
    lock.castShadow = true;
    headPivot.add(lock);
  }

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.35, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.19, rx: 0.064, rz: 0.066 },
        { y: -0.09, rx: 0.076, rz: 0.078 },
        { y: 0.02, rx: 0.086, rz: 0.088 }
      ], 7),
      skinMat,
      shoulder
    );

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.20, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.20, rx: 0.048, rz: 0.05 },
        { y: -0.09, rx: 0.058, rz: 0.06 },
        { y: 0.01, rx: 0.062, rz: 0.064 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.205, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.076, 0.068), skinMat);
    hand.position.set(0, -0.036, 0.01);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.208);
  const leftArm = buildArm(-0.208);

  rightArm.shoulder.rotation.x = -0.18;
  rightArm.shoulder.rotation.z = 0.14;
  rightArm.elbow.rotation.x = -0.24;

  leftArm.shoulder.rotation.x = -0.38;
  leftArm.shoulder.rotation.z = -0.18;
  leftArm.elbow.rotation.x = -0.46;

  const bracer = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.13, 8), leatherMat);
  bracer.position.set(0, -0.11, 0.004);
  bracer.castShadow = true;
  leftArm.elbow.add(bracer);

  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.0, -0.045, 0.032);
  swordGroup.rotation.x = 0.62;
  rightArm.wrist.add(swordGroup);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.11, 6), leatherMat);
  grip.castShadow = true;
  swordGroup.add(grip);

  const pommel = new THREE.Mesh(new THREE.DodecahedronGeometry(0.022, 0), buckleMat);
  pommel.position.y = -0.065;
  swordGroup.add(pommel);

  const crossguard = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.024, 0.036), buckleMat);
  crossguard.position.y = 0.062;
  crossguard.castShadow = true;
  swordGroup.add(crossguard);

  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.44, 0.011), metalMat);
  blade.position.y = 0.292;
  blade.castShadow = true;
  swordGroup.add(blade);

  const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.029, 0.075, 4), metalMat);
  bladeTip.rotation.y = Math.PI * 0.25;
  bladeTip.position.y = 0.548;
  bladeTip.castShadow = true;
  swordGroup.add(bladeTip);

  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(-0.045, -0.11, -0.078);
  shieldGroup.rotation.y = -Math.PI * 0.5;
  shieldGroup.rotation.x = 0.12;
  leftArm.elbow.add(shieldGroup);

  const shieldDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245, 0.245, 0.026, 16),
    shieldWoodMat
  );
  shieldDisc.rotation.x = Math.PI * 0.5;
  shieldDisc.castShadow = true;
  shieldDisc.receiveShadow = true;
  shieldGroup.add(shieldDisc);

  const shieldRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.242, 0.018, 6, 18),
    metalMat
  );
  shieldRim.castShadow = true;
  shieldGroup.add(shieldRim);

  const shieldBoss = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.056, 0),
    metalMat
  );
  shieldBoss.scale.set(1.0, 1.0, 0.65);
  shieldBoss.position.z = 0.022;
  shieldBoss.castShadow = true;
  shieldGroup.add(shieldBoss);

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.13, 0.005);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.15, rx: 0.066, rz: 0.068 },
        { y: -0.07, rx: 0.074, rz: 0.076 },
        { y: 0.02, rx: 0.078, rz: 0.08 }
      ], 7),
      tunicMat,
      hip
    );

    const kneeCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.07, 0.038, 7),
      cuffMat
    );
    kneeCuff.position.set(0, -0.155, 0);
    kneeCuff.castShadow = true;
    hip.add(kneeCuff);

    const knee = new THREE.Group();
    knee.position.set(0, -0.17, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.046, rz: 0.05 },
        { y: -0.11, rx: 0.052, rz: 0.056 },
        { y: 0.01, rx: 0.055, rz: 0.058 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.064, 0.125, 7), bootMat);
    bootShaft.position.set(0, -0.255, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.07, 0.048, 7), bootTrimMat);
    bootCuff.position.set(0, -0.198, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.106, 0.072, 0.195), bootMat);
    bootFoot.position.set(0, -0.312, 0.034);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.024, 0.21), bootTrimMat);
    bootSole.position.set(0, -0.35, 0.036);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.085);
  const leftLeg = buildLeg(-0.085);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 4.6;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.022 * blend + Math.sin(elapsed * 2.1) * 0.004;
    torsoPivot.rotation.z = s * 0.035 * blend;

    rightLeg.hip.rotation.x = -s * 0.38 * blend;
    leftLeg.hip.rotation.x = s * 0.38 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.44 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.44 * blend;

    rightArm.shoulder.rotation.x = -0.18 + s * 0.22 * blend;
    leftArm.shoulder.rotation.x = -0.38 - s * 0.18 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.65) * 0.2;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.8));
  }

  return {
    root,
    radius: 0.44,
    update
  };
}

export function buildBlacksmith({
  scene,
  position = new THREE.Vector3(5.2, 0.12, -26.2),
  rotationY = -0.65,
  scale = 1.11
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#7c4d2c',
    roughness: 0.78,
    flatShading: true
  });
  const beardMat = new THREE.MeshStandardMaterial({
    color: '#6e4325',
    roughness: 0.84,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#dfa67f',
    roughness: 0.72,
    flatShading: true
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: '#dfd5be',
    roughness: 0.84,
    flatShading: true
  });
  const apronMat = new THREE.MeshStandardMaterial({
    color: '#7a5236',
    roughness: 0.82,
    flatShading: true
  });
  const strapMat = new THREE.MeshStandardMaterial({
    color: '#5a3a23',
    roughness: 0.8,
    flatShading: true
  });
  const breechesMat = new THREE.MeshStandardMaterial({
    color: '#63684c',
    roughness: 0.86,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#52573c',
    roughness: 0.88,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#69442a',
    roughness: 0.78,
    flatShading: true
  });
  const bootTrimMat = new THREE.MeshStandardMaterial({
    color: '#52341f',
    roughness: 0.82,
    flatShading: true
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: '#8f97a1',
    metalness: 0.76,
    roughness: 0.32,
    flatShading: true
  });
  const darkIronMat = new THREE.MeshStandardMaterial({
    color: '#464b52',
    metalness: 0.74,
    roughness: 0.4,
    flatShading: true
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#82522d',
    roughness: 0.82,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#a3aab3',
    metalness: 0.75,
    roughness: 0.32,
    flatShading: true
  });
  const emberMat = new THREE.MeshStandardMaterial({
    color: '#ff6a1a',
    emissive: '#ff4500',
    emissiveIntensity: 1.45,
    roughness: 0.35,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2a1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.662 - 0.13 (hip) - 0.17 (knee) - 0.362 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.662;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.06, 0);
  torsoPivot.rotation.x = 0.02;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.42, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.14, rx: 0.155, rz: 0.118 },
      { y: -0.02, rx: 0.148, rz: 0.114 },
      { y: 0.07, rx: 0.142, rz: 0.108 }
    ], 8),
    breechesMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.10, rx: 0.165, rz: 0.128 },
      { y: 0.05, rx: 0.148, rz: 0.114 }
    ], 8),
    shirtMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.32, rx: 0.185, rz: 0.065, zOff: 0.095, pinchFront: 0.08 },
      { y: -0.14, rx: 0.168, rz: 0.078, zOff: 0.082 },
      { y: 0.05, rx: 0.152, rz: 0.095, zOff: 0.055 }
    ], 8),
    apronMat,
    pelvisPivot
  );

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.315, 0.042, 0.255), strapMat);
  belt.position.set(0, 0.048, 0.004);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.046, 0.02), buckleMat);
  buckle.position.set(0, 0.048, 0.132);
  pelvisPivot.add(buckle);

  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.084, 0.048), strapMat);
  pouch.position.set(-0.152, -0.015, 0.074);
  pouch.rotation.y = 0.35;
  pouch.castShadow = true;
  pelvisPivot.add(pouch);

  const pouchFlap = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.036, 0.052), bootTrimMat);
  pouchFlap.position.set(-0.152, 0.015, 0.075);
  pouchFlap.rotation.y = 0.35;
  pelvisPivot.add(pouchFlap);

  const toolLoop = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.045, 0.075), strapMat);
  toolLoop.position.set(0.155, 0.025, 0.045);
  pelvisPivot.add(toolLoop);

  const hipWrench = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.145, 0.024), metalMat);
  hipWrench.position.set(0.165, -0.035, 0.052);
  hipWrench.rotation.z = -0.08;
  hipWrench.castShadow = true;
  pelvisPivot.add(hipWrench);

  const hipChisel = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.13, 0.018), metalMat);
  hipChisel.position.set(0.165, -0.03, 0.022);
  hipChisel.rotation.z = -0.06;
  hipChisel.castShadow = true;
  pelvisPivot.add(hipChisel);

  for (const side of [-1, 1]) {
    const bowLoop = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.042, 0.024), strapMat);
    bowLoop.position.set(side * 0.048, 0.048, -0.138);
    bowLoop.rotation.z = side * 0.28;
    bowLoop.castShadow = true;
    pelvisPivot.add(bowLoop);

    const bowTail = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.115, 0.016), strapMat);
    bowTail.position.set(side * 0.036, -0.018, -0.142);
    bowTail.rotation.z = side * -0.18;
    bowTail.castShadow = true;
    pelvisPivot.add(bowTail);
  }

  const bowKnot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.038, 0.028), strapMat);
  bowKnot.position.set(0, 0.048, -0.14);
  pelvisPivot.add(bowKnot);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.145, rz: 0.112 },
      { y: 0.16, rx: 0.164, rz: 0.124 },
      { y: 0.30, rx: 0.186, rz: 0.132 },
      { y: 0.40, rx: 0.165, rz: 0.114 }
    ], 9),
    shirtMat,
    torsoPivot
  );

  const apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.30, 0.032), apronMat);
  apronBib.position.set(0, 0.165, 0.122);
  apronBib.rotation.x = -0.04;
  apronBib.castShadow = true;
  torsoPivot.add(apronBib);

  for (const side of [-1, 1]) {
    const frontStrap = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.12, 0.026), strapMat);
    frontStrap.position.set(side * 0.088, 0.345, 0.106);
    frontStrap.rotation.x = 0.22;
    frontStrap.rotation.z = side * -0.08;
    frontStrap.castShadow = true;
    torsoPivot.add(frontStrap);

    const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.014, 6), buckleMat);
    rivet.rotation.x = Math.PI * 0.5;
    rivet.position.set(side * 0.088, 0.30, 0.126);
    torsoPivot.add(rivet);

    const backStrap = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.44, 0.022), strapMat);
    backStrap.position.set(0, 0.20, -0.125);
    backStrap.rotation.z = side * 0.54;
    backStrap.castShadow = true;
    torsoPivot.add(backStrap);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.075, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.062, rz: 0.072, zOff: 0.018 },
      { y: 0.095, rx: 0.095, rz: 0.105, zOff: 0.012 },
      { y: 0.165, rx: 0.098, rz: 0.108, zOff: 0.005 },
      { y: 0.215, rx: 0.078, rz: 0.088, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.044, 0.034), skinMat);
    ear.position.set(side * 0.098, 0.115, 0.004);
    ear.rotation.z = side * -0.14;
    headPivot.add(ear);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.02, 0.014), eyeMat);
    eye.position.set(side * 0.036, 0.115, 0.104);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.014, 0.02), beardMat);
    brow.position.set(side * 0.036, 0.138, 0.106);
    brow.rotation.z = side * -0.08;
    headPivot.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.036, 5), skinMat);
  nose.rotation.x = Math.PI * 0.44;
  nose.position.set(0, 0.102, 0.116);
  headPivot.add(nose);

  makeMesh(
    createFacetedHull([
      { y: -0.035, rx: 0.052, rz: 0.048, zOff: 0.052, pinchFront: 0.45 },
      { y: 0.025, rx: 0.092, rz: 0.082, zOff: 0.054, pinchFront: 0.32 },
      { y: 0.078, rx: 0.102, rz: 0.088, zOff: 0.045, pinchFront: 0.22 }
    ], 8),
    beardMat,
    headPivot
  );

  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.022, 0.034), beardMat);
  mustache.position.set(0, 0.076, 0.108);
  mustache.rotation.x = -0.15;
  mustache.castShadow = true;
  headPivot.add(mustache);

  makeMesh(
    createFacetedHull([
      { y: 0.115, rx: 0.104, rz: 0.112, zOff: -0.012 },
      { y: 0.188, rx: 0.112, rz: 0.12, zOff: -0.008 },
      { y: 0.248, rx: 0.088, rz: 0.096, zOff: -0.006 }
    ], 8),
    hairMat,
    headPivot
  );

  const sweepSpecs = [
    { x: -0.042, y: 0.248, z: 0.032, rx: 0.58, rz: -0.25, s: 1.05 },
    { x: 0.018, y: 0.256, z: 0.038, rx: 0.62, rz: 0.18, s: 1.12 },
    { x: 0.062, y: 0.232, z: 0.015, rx: 0.42, rz: 0.45, s: 0.95 },
    { x: -0.068, y: 0.205, z: -0.025, rx: 0.18, rz: -0.48, s: 0.92 },
    { x: 0.0, y: 0.215, z: -0.078, rx: -0.52, rz: 0.0, s: 1.02 }
  ];
  for (const sp of sweepSpecs) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.038 * sp.s, 0.082 * sp.s, 5), hairMat);
    lock.position.set(sp.x, sp.y, sp.z);
    lock.rotation.set(sp.rx, 0, sp.rz);
    lock.castShadow = true;
    headPivot.add(lock);
  }

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.35, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.15, rx: 0.068, rz: 0.07 },
        { y: -0.06, rx: 0.078, rz: 0.08 },
        { y: 0.02, rx: 0.088, rz: 0.09 }
      ], 7),
      shirtMat,
      shoulder
    );

    const rolledCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.074, 0.038, 7),
      shirtMat
    );
    rolledCuff.position.set(0, -0.155, 0);
    rolledCuff.castShadow = true;
    shoulder.add(rolledCuff);

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.17, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.21, rx: 0.048, rz: 0.05 },
        { y: -0.10, rx: 0.058, rz: 0.06 },
        { y: 0.01, rx: 0.062, rz: 0.064 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.215, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.076, 0.068), skinMat);
    hand.position.set(0, -0.036, 0.01);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.208);
  const leftArm = buildArm(-0.208);

  rightArm.shoulder.rotation.x = -0.16;
  rightArm.shoulder.rotation.z = 0.14;
  rightArm.elbow.rotation.x = -0.26;

  leftArm.shoulder.rotation.x = -0.18;
  leftArm.shoulder.rotation.z = -0.14;
  leftArm.elbow.rotation.x = -0.28;

  const tongsGroup = new THREE.Group();
  tongsGroup.position.set(0.0, -0.042, 0.035);
  tongsGroup.rotation.x = 0.85;
  rightArm.wrist.add(tongsGroup);

  for (const side of [-1, 1]) {
    const rein = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.22, 0.012), darkIronMat);
    rein.position.set(side * 0.016, -0.04, 0);
    rein.rotation.z = side * 0.08;
    rein.castShadow = true;
    tongsGroup.add(rein);

    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.11, 0.018), darkIronMat);
    jaw.position.set(side * 0.012, 0.125, 0);
    jaw.rotation.z = side * -0.18;
    jaw.castShadow = true;
    tongsGroup.add(jaw);
  }

  const pivotRivet = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 6), metalMat);
  pivotRivet.rotation.z = Math.PI * 0.5;
  pivotRivet.position.set(0, 0.07, 0);
  tongsGroup.add(pivotRivet);

  const hotBillet = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.085, 5), emberMat);
  hotBillet.position.set(0, 0.185, 0);
  tongsGroup.add(hotBillet);

  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(0.0, -0.042, 0.035);
  hammerGroup.rotation.x = 1.05;
  leftArm.wrist.add(hammerGroup);

  const hammerHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.34, 6), woodMat);
  hammerHandle.position.y = 0.05;
  hammerHandle.castShadow = true;
  hammerGroup.add(hammerHandle);

  const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.155), metalMat);
  hammerHead.position.set(0, 0.195, 0.015);
  hammerHead.castShadow = true;
  hammerGroup.add(hammerHead);

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.13, 0.005);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.15, rx: 0.066, rz: 0.068 },
        { y: -0.07, rx: 0.074, rz: 0.076 },
        { y: 0.02, rx: 0.078, rz: 0.08 }
      ], 7),
      breechesMat,
      hip
    );

    const kneeCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.07, 0.038, 7),
      cuffMat
    );
    kneeCuff.position.set(0, -0.155, 0);
    kneeCuff.castShadow = true;
    hip.add(kneeCuff);

    const knee = new THREE.Group();
    knee.position.set(0, -0.17, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.22, rx: 0.046, rz: 0.05 },
        { y: -0.11, rx: 0.052, rz: 0.056 },
        { y: 0.01, rx: 0.055, rz: 0.058 }
      ], 7),
      skinMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.064, 0.125, 7), bootMat);
    bootShaft.position.set(0, -0.255, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.07, 0.048, 7), bootTrimMat);
    bootCuff.position.set(0, -0.198, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.106, 0.072, 0.195), bootMat);
    bootFoot.position.set(0, -0.312, 0.034);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.024, 0.21), bootTrimMat);
    bootSole.position.set(0, -0.35, 0.036);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.085);
  const leftLeg = buildLeg(-0.085);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 4.4;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.022 * blend + Math.sin(elapsed * 2.0) * 0.004;
    torsoPivot.rotation.z = s * 0.035 * blend;
    emberMat.emissiveIntensity = 1.25 + Math.sin(elapsed * 4.5) * 0.35;

    rightLeg.hip.rotation.x = -s * 0.36 * blend;
    leftLeg.hip.rotation.x = s * 0.36 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.42 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.42 * blend;

    rightArm.shoulder.rotation.x = -0.16 + s * 0.2 * blend;
    leftArm.shoulder.rotation.x = -0.18 - s * 0.2 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.65) * 0.2;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.8));
  }

  return {
    root,
    radius: 0.44,
    update
  };
}

export function buildFarmer({
  scene,
  position = new THREE.Vector3(-1.8, 0.12, -25.2),
  rotationY = 0.28,
  scale = 1.12
} = {}) {
  const root = new THREE.Group();
  root.position.copy(position);
  root.rotation.y = rotationY;
  root.scale.setScalar(scale);
  scene.add(root);

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#784b2b',
    roughness: 0.78,
    flatShading: true
  });
  const mustacheMat = new THREE.MeshStandardMaterial({
    color: '#6b4124',
    roughness: 0.84,
    flatShading: true
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e1ab86',
    roughness: 0.72,
    flatShading: true
  });
  const strawMat = new THREE.MeshStandardMaterial({
    color: '#c7a46c',
    roughness: 0.88,
    flatShading: true
  });
  const strawBandMat = new THREE.MeshStandardMaterial({
    color: '#9e7d4b',
    roughness: 0.86,
    flatShading: true
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: '#d4c5a5',
    roughness: 0.85,
    flatShading: true
  });
  const buttonMat = new THREE.MeshStandardMaterial({
    color: '#5a432e',
    roughness: 0.75,
    flatShading: true
  });
  const beltMat = new THREE.MeshStandardMaterial({
    color: '#5a3b24',
    roughness: 0.8,
    flatShading: true
  });
  const buckleMat = new THREE.MeshStandardMaterial({
    color: '#9ca3ac',
    metalness: 0.74,
    roughness: 0.34,
    flatShading: true
  });
  const trousersMat = new THREE.MeshStandardMaterial({
    color: '#6c734b',
    roughness: 0.86,
    flatShading: true
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: '#69442a',
    roughness: 0.78,
    flatShading: true
  });
  const bootTrimMat = new THREE.MeshStandardMaterial({
    color: '#52341f',
    roughness: 0.82,
    flatShading: true
  });
  const forkWoodMat = new THREE.MeshStandardMaterial({
    color: '#8c5c34',
    roughness: 0.84,
    flatShading: true
  });
  const forkMetalMat = new THREE.MeshStandardMaterial({
    color: '#98a0a9',
    metalness: 0.75,
    roughness: 0.34,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#2a1d15',
    roughness: 0.35,
    flatShading: true
  });

  function makeMesh(geo, mat, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Sole bottom: 0.617 - 0.12 (hip) - 0.15 (knee) - 0.347 (sole bottom) = 0.000
  const PELVIS_BASE_Y = 0.617;
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, PELVIS_BASE_Y, 0.01);
  root.add(pelvisPivot);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.05, 0);
  torsoPivot.rotation.x = 0.02;
  pelvisPivot.add(torsoPivot);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.39, 0.02);
  torsoPivot.add(headPivot);

  makeMesh(
    createFacetedHull([
      { y: -0.14, rx: 0.148, rz: 0.112 },
      { y: -0.02, rx: 0.142, rz: 0.108 },
      { y: 0.07, rx: 0.136, rz: 0.104 }
    ], 8),
    trousersMat,
    pelvisPivot
  );

  makeMesh(
    createFacetedHull([
      { y: -0.08, rx: 0.154, rz: 0.118 },
      { y: 0.05, rx: 0.142, rz: 0.108 }
    ], 8),
    shirtMat,
    pelvisPivot
  );

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.038, 0.236), beltMat);
  belt.position.set(0, 0.042, 0.004);
  belt.castShadow = true;
  pelvisPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.044, 0.018), buckleMat);
  buckle.position.set(0, 0.042, 0.122);
  pelvisPivot.add(buckle);

  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.078, 0.044), beltMat);
  pouch.position.set(-0.142, -0.015, 0.068);
  pouch.rotation.y = 0.35;
  pouch.castShadow = true;
  pelvisPivot.add(pouch);

  const pouchFlap = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.034, 0.048), bootTrimMat);
  pouchFlap.position.set(-0.142, 0.012, 0.069);
  pouchFlap.rotation.y = 0.35;
  pelvisPivot.add(pouchFlap);

  makeMesh(
    createFacetedHull([
      { y: 0.0, rx: 0.138, rz: 0.106 },
      { y: 0.15, rx: 0.152, rz: 0.116 },
      { y: 0.28, rx: 0.172, rz: 0.124 },
      { y: 0.37, rx: 0.152, rz: 0.108 }
    ], 9),
    shirtMat,
    torsoPivot
  );

  for (const side of [-1, 1]) {
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.062), shirtMat);
    collar.position.set(side * 0.044, 0.375, 0.046);
    collar.rotation.z = side * -0.28;
    collar.rotation.x = 0.25;
    torsoPivot.add(collar);
  }

  for (let b = 0; b < 4; b++) {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 6), buttonMat);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(0, 0.11 + b * 0.062, 0.118);
    torsoPivot.add(btn);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.068, 7), skinMat);
  neck.position.set(0, 0.01, 0);
  headPivot.add(neck);

  makeMesh(
    createFacetedHull([
      { y: 0.025, rx: 0.056, rz: 0.066, zOff: 0.018 },
      { y: 0.095, rx: 0.088, rz: 0.098, zOff: 0.012 },
      { y: 0.165, rx: 0.092, rz: 0.102, zOff: 0.005 },
      { y: 0.21, rx: 0.074, rz: 0.084, zOff: 0.0 }
    ], 8),
    skinMat,
    headPivot
  );

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.042, 0.032), skinMat);
    ear.position.set(side * 0.092, 0.115, 0.004);
    ear.rotation.z = side * -0.14;
    headPivot.add(ear);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.019, 0.014), eyeMat);
    eye.position.set(side * 0.034, 0.115, 0.098);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, 0.016), hairMat);
    brow.position.set(side * 0.034, 0.136, 0.10);
    brow.rotation.z = side * -0.06;
    headPivot.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.034, 5), skinMat);
  nose.rotation.x = Math.PI * 0.45;
  nose.position.set(0, 0.102, 0.11);
  headPivot.add(nose);

  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.02, 0.03), mustacheMat);
  mustache.position.set(0, 0.078, 0.102);
  mustache.rotation.x = -0.12;
  mustache.castShadow = true;
  headPivot.add(mustache);

  makeMesh(
    createFacetedHull([
      { y: 0.105, rx: 0.096, rz: 0.104, zOff: -0.014 },
      { y: 0.175, rx: 0.102, rz: 0.11, zOff: -0.01 },
      { y: 0.215, rx: 0.084, rz: 0.092, zOff: -0.006 }
    ], 8),
    hairMat,
    headPivot
  );

  makeMesh(
    createFacetedHull([
      { y: 0.198, rx: 0.215, rz: 0.215, zOff: 0.004 },
      { y: 0.214, rx: 0.165, rz: 0.165, zOff: 0.004 }
    ], 12),
    strawMat,
    headPivot
  );

  const strawBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.104, 0.109, 0.024, 10),
    strawBandMat
  );
  strawBand.position.set(0, 0.222, 0.004);
  headPivot.add(strawBand);

  makeMesh(
    createFacetedHull([
      { y: 0.215, rx: 0.106, rz: 0.114, zOff: 0.004 },
      { y: 0.275, rx: 0.092, rz: 0.102, zOff: 0.002, pinchFront: 0.15 },
      { y: 0.315, rx: 0.068, rz: 0.078, zOff: 0.0, pinchFront: 0.25 }
    ], 9),
    strawMat,
    headPivot
  );

  function buildArm(xPos) {
    const shoulder = new THREE.Group();
    shoulder.position.set(xPos, 0.32, 0.0);
    torsoPivot.add(shoulder);

    makeMesh(
      createFacetedHull([
        { y: -0.14, rx: 0.06, rz: 0.062 },
        { y: -0.06, rx: 0.068, rz: 0.07 },
        { y: 0.02, rx: 0.076, rz: 0.078 }
      ], 7),
      shirtMat,
      shoulder
    );

    const rolledCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.063, 0.065, 0.032, 7),
      shirtMat
    );
    rolledCuff.position.set(0, -0.145, 0);
    rolledCuff.castShadow = true;
    shoulder.add(rolledCuff);

    const elbow = new THREE.Group();
    elbow.position.set(xPos * 0.04, -0.158, 0.0);
    shoulder.add(elbow);

    makeMesh(
      createFacetedHull([
        { y: -0.19, rx: 0.042, rz: 0.044 },
        { y: -0.09, rx: 0.05, rz: 0.052 },
        { y: 0.01, rx: 0.054, rz: 0.056 }
      ], 7),
      skinMat,
      elbow
    );

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.195, 0.0);
    elbow.add(wrist);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.068, 0.062), skinMat);
    hand.position.set(0, -0.032, 0.008);
    hand.castShadow = true;
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(0.188);
  const leftArm = buildArm(-0.188);

  rightArm.shoulder.rotation.x = -0.34;
  rightArm.shoulder.rotation.z = 0.12;
  rightArm.elbow.rotation.x = -0.38;

  leftArm.shoulder.rotation.x = -0.12;
  leftArm.shoulder.rotation.z = -0.18;
  leftArm.elbow.rotation.x = -0.32;

  const forkGroup = new THREE.Group();
  forkGroup.position.set(0.0, -0.035, 0.032);
  forkGroup.rotation.x = 0.16;
  forkGroup.rotation.z = -0.04;
  rightArm.wrist.add(forkGroup);

  const forkShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.018, 0.88, 7),
    forkWoodMat
  );
  forkShaft.position.set(0, -0.135, 0);
  forkShaft.castShadow = true;
  forkShaft.receiveShadow = true;
  forkGroup.add(forkShaft);

  const forkSocket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.018, 0.075, 7),
    forkMetalMat
  );
  forkSocket.position.set(0, 0.32, 0);
  forkSocket.castShadow = true;
  forkGroup.add(forkSocket);

  const forkYoke = new THREE.Mesh(
    new THREE.BoxGeometry(0.145, 0.018, 0.022),
    forkMetalMat
  );
  forkYoke.position.set(0, 0.36, 0);
  forkYoke.castShadow = true;
  forkGroup.add(forkYoke);

  for (let t = 0; t < 4; t++) {
    const tx = -0.063 + t * 0.042;
    const tine = new THREE.Mesh(
      new THREE.ConeGeometry(0.0085, 0.19, 5),
      forkMetalMat
    );
    tine.position.set(tx, 0.455, 0);
    tine.castShadow = true;
    forkGroup.add(tine);
  }

  function buildLeg(xPos) {
    const hip = new THREE.Group();
    hip.position.set(xPos, -0.12, 0.005);
    pelvisPivot.add(hip);

    makeMesh(
      createFacetedHull([
        { y: -0.14, rx: 0.06, rz: 0.062 },
        { y: -0.06, rx: 0.068, rz: 0.07 },
        { y: 0.02, rx: 0.072, rz: 0.074 }
      ], 7),
      trousersMat,
      hip
    );

    const knee = new THREE.Group();
    knee.position.set(0, -0.15, 0);
    hip.add(knee);

    makeMesh(
      createFacetedHull([
        { y: -0.21, rx: 0.044, rz: 0.048 },
        { y: -0.10, rx: 0.05, rz: 0.054 },
        { y: 0.01, rx: 0.052, rz: 0.056 }
      ], 7),
      trousersMat,
      knee
    );

    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.06, 0.12, 7), bootMat);
    bootShaft.position.set(0, -0.245, 0.005);
    bootShaft.castShadow = true;
    knee.add(bootShaft);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.066, 0.046, 7), bootTrimMat);
    bootCuff.position.set(0, -0.19, 0.006);
    bootCuff.castShadow = true;
    knee.add(bootCuff);

    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.068, 0.188), bootMat);
    bootFoot.position.set(0, -0.30, 0.032);
    bootFoot.castShadow = true;
    knee.add(bootFoot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.022, 0.202), bootTrimMat);
    bootSole.position.set(0, -0.336, 0.034);
    knee.add(bootSole);

    return { hip, knee };
  }

  const rightLeg = buildLeg(0.078);
  const leftLeg = buildLeg(-0.078);

  function update(dt, elapsed, { playerPos = null, moveSpeed = 0 } = {}) {
    const walking = moveSpeed > 0.05;
    const phase = elapsed * 4.3;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const blend = walking ? 1.0 : 0.0;

    pelvisPivot.position.y = PELVIS_BASE_Y + Math.abs(s) * 0.022 * blend + Math.sin(elapsed * 2.0) * 0.004;
    torsoPivot.rotation.z = s * 0.035 * blend;

    rightLeg.hip.rotation.x = -s * 0.36 * blend;
    leftLeg.hip.rotation.x = s * 0.36 * blend;
    rightLeg.knee.rotation.x = Math.max(0, c) * 0.42 * blend;
    leftLeg.knee.rotation.x = Math.max(0, -c) * 0.42 * blend;

    rightArm.shoulder.rotation.x = -0.34 + s * 0.18 * blend;
    leftArm.shoulder.rotation.x = -0.12 - s * 0.22 * blend;

    let targetHeadYaw = Math.sin(elapsed * 0.65) * 0.2;
    if (playerPos) {
      const dx = playerPos.x - root.position.x;
      const dz = playerPos.z - root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3 && dist < 9.5) {
        const worldYaw = Math.atan2(dx, dz);
        let rel = worldYaw - root.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        targetHeadYaw = THREE.MathUtils.clamp(rel, -0.5, 0.5);
      }
    }
    headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetHeadYaw, Math.min(1, dt * 2.8));
  }

  return {
    root,
    radius: 0.42,
    update
  };
}
