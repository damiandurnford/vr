// Uploaded as part of v0.09
import * as THREE from 'three';

export function buildCastle({
  scene,
  castleX = 0,
  castleZ = -33,
  registerWallSegment = () => {}
} = {}) {
  const group = new THREE.Group();
  scene.add(group);

  const stoneLightMat = new THREE.MeshStandardMaterial({
    color: '#c9beac',
    roughness: 0.85,
    flatShading: true
  });
  const stoneMidMat = new THREE.MeshStandardMaterial({
    color: '#b3a692',
    roughness: 0.88,
    flatShading: true
  });
  const stoneDarkMat = new THREE.MeshStandardMaterial({
    color: '#8f8372',
    roughness: 0.9,
    flatShading: true
  });
  const roofSlateMat = new THREE.MeshStandardMaterial({
    color: '#6b7280',
    roughness: 0.78,
    flatShading: true
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: '#3f4652',
    roughness: 0.5,
    metalness: 0.6,
    flatShading: true
  });
  const bannerGoldMat = new THREE.MeshStandardMaterial({
    color: '#d99b26',
    roughness: 0.6,
    flatShading: true
  });
  const bannerRedMat = new THREE.MeshStandardMaterial({
    color: '#b84a39',
    roughness: 0.75,
    flatShading: true
  });
  const squareStoneMat = new THREE.MeshStandardMaterial({
    color: '#a89f91',
    roughness: 0.86,
    flatShading: true
  });
  const walkwayMat = new THREE.MeshStandardMaterial({
    color: '#b8ad9b',
    roughness: 0.84,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    flatShading: true
  });
  const flameMat = new THREE.MeshBasicMaterial({ color: '#fbbf24' });

  const halfW = 12.5;
  const halfD = 11.5;
  const wallH = 5.4;
  const wallHalfThick = 0.55;
  const gateHalfWidth = 2.1;
  const gateArchHeight = 4.2;

  const groundY = 0.12;
  const walkwayY = wallH;

  const frontZ = castleZ + halfD;
  const backZ = castleZ - halfD;
  const leftX = castleX - halfW;
  const rightX = castleX + halfW;

  // =========================================================================
  // COURTYARD / VILLAGE SQUARE & CONTINUOUS INNER BATTLEMENT WALKWAY
  // =========================================================================
  const courtyardFloor = new THREE.Mesh(
    new THREE.BoxGeometry(halfW * 2 + 0.4, 0.24, halfD * 2 + 0.4),
    squareStoneMat
  );
  courtyardFloor.position.set(castleX, groundY - 0.12, castleZ);
  courtyardFloor.receiveShadow = true;
  group.add(courtyardFloor);

  const cobbleRing = new THREE.Mesh(
    new THREE.CylinderGeometry(4.8, 5.0, 0.04, 12),
    stoneLightMat
  );
  cobbleRing.position.set(castleX, groundY + 0.01, castleZ - 0.5);
  cobbleRing.receiveShadow = true;
  group.add(cobbleRing);

  const catwalkWidth = 1.5;
  const innerInset = wallHalfThick + 0.06;
  const walkCenterOffset = innerInset + catwalkWidth * 0.5;
  const walkThickness = 0.22;

  const leftWalkX = leftX + walkCenterOffset;
  const rightWalkX = rightX - walkCenterOffset;
  const backWalkZ = backZ + walkCenterOffset;
  const frontWalkZ = frontZ - walkCenterOffset;

  const spanX = (rightWalkX - leftWalkX) + catwalkWidth;
  const spanZ = (frontWalkZ - backWalkZ) + catwalkWidth;

  function addWalkwayBeam(cx, cz, w, d) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(w, walkThickness, d),
      walkwayMat
    );
    beam.position.set(cx, walkwayY - walkThickness * 0.5, cz);
    beam.castShadow = true;
    beam.receiveShadow = true;
    group.add(beam);
  }

  addWalkwayBeam(leftWalkX, castleZ, catwalkWidth, spanZ);
  addWalkwayBeam(rightWalkX, castleZ, catwalkWidth, spanZ);

  const crossLen = Math.max(0.5, spanX - catwalkWidth * 2);
  addWalkwayBeam(castleX, backWalkZ, crossLen, catwalkWidth);
  addWalkwayBeam(castleX, frontWalkZ, crossLen, catwalkWidth);

  // =========================================================================
  // 1 STAIR ON LEFT & 1 STAIR ON RIGHT (WALKABLE UNDERNEATH + TOP PLATFORMS)
  // =========================================================================
  const stairZones = [];
  const stairWidth = 1.25;
  const stairRunZ = 5.4;
  const landingLenZ = 1.4;
  const wallGapOffset = 1.55;

  function createStairWithPlatform({ stairX, walkX, zFoot, zTop, label }) {
    const dz = zTop - zFoot;
    const rise = walkwayY - groundY;
    const slopeLen = Math.hypot(Math.abs(dz), rise);
    const slopeAngle = Math.atan2(rise, Math.abs(dz));
    const zMid = (zFoot + zTop) * 0.5;
    const rampThickness = 0.24;

    const stairGroup = new THREE.Group();
    stairGroup.position.set(stairX, 0, zMid);

    const rampMesh = new THREE.Mesh(
      new THREE.BoxGeometry(stairWidth, rampThickness, slopeLen),
      stoneLightMat
    );
    rampMesh.position.set(0, groundY + rise * 0.5 - 0.01, 0);
    rampMesh.rotation.x = dz > 0 ? -slopeAngle : slopeAngle;
    rampMesh.castShadow = true;
    rampMesh.receiveShadow = true;
    stairGroup.add(rampMesh);

    const footThreshold = new THREE.Mesh(
      new THREE.BoxGeometry(stairWidth, 0.08, 0.28),
      stoneDarkMat
    );
    footThreshold.position.set(0, groundY + 0.01, zFoot - zMid);
    footThreshold.receiveShadow = true;
    stairGroup.add(footThreshold);

    const dirSign = Math.sign(dz || 1);
    const topPlatformZ = zTop + dirSign * (landingLenZ * 0.5);
    const topPlatform = new THREE.Mesh(
      new THREE.BoxGeometry(stairWidth + 0.12, walkThickness, landingLenZ),
      walkwayMat
    );
    topPlatform.position.set(0, walkwayY - walkThickness * 0.5, topPlatformZ - zMid);
    topPlatform.castShadow = true;
    topPlatform.receiveShadow = true;
    stairGroup.add(topPlatform);

    const bridgeSpanX = Math.abs(walkX - stairX) + catwalkWidth * 0.5;
    const bridgeCenterX = (stairX + walkX) * 0.5 + (walkX > stairX ? catwalkWidth * 0.25 : -catwalkWidth * 0.25);
    const bridgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bridgeSpanX, walkThickness, landingLenZ * 0.85),
      walkwayMat
    );
    bridgeMesh.position.set(bridgeCenterX - stairX, walkwayY - walkThickness * 0.5, topPlatformZ - zMid);
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    stairGroup.add(bridgeMesh);

    group.add(stairGroup);

    const zMin = Math.min(zFoot, zTop, topPlatformZ - landingLenZ * 0.5) - 0.25;
    const zMax = Math.max(zFoot, zTop, topPlatformZ + landingLenZ * 0.5) + 0.25;

    stairZones.push({
      label,
      stairX,
      halfWidth: stairWidth * 0.5 + 0.16,
      zFoot,
      zTop,
      zMin,
      zMax,
      topPlatformZ,
      topPlatformHalfLen: landingLenZ * 0.5 + 0.15,
      bridgeMinX: Math.min(stairX, walkX) - stairWidth * 0.5,
      bridgeMaxX: Math.max(stairX, walkX) + stairWidth * 0.5,
      walkX,
      groundY,
      walkwayY
    });
  }

  createStairWithPlatform({
    stairX: leftWalkX + wallGapOffset,
    walkX: leftWalkX,
    zFoot: castleZ + 2.7,
    zTop: castleZ + 2.7 - stairRunZ,
    label: 'Left Stair'
  });

  createStairWithPlatform({
    stairX: rightWalkX - wallGapOffset,
    walkX: rightWalkX,
    zFoot: castleZ - 2.7,
    zTop: castleZ - 2.7 + stairRunZ,
    label: 'Right Stair'
  });

  // =========================================================================
  // CURTAIN WALLS & FRONT GATEHOUSE ARCHWAY (WOODEN DOORS REMOVED)
  // =========================================================================
  function addCurtainWall(x1, z1, x2, z2, yBottom, yTop, halfThick, mat, addMerlons = true, collide = true) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.05) return;

    const h = Math.max(0.1, yTop - yBottom);
    const yaw = Math.atan2(dx, dz);
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(halfThick * 2, h, len),
      mat
    );
    body.position.set(cx, yBottom + h * 0.5, cz);
    body.rotation.y = yaw;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const blockCount = Math.max(2, Math.floor(len / 2.4));
    for (let b = 0; b < blockCount; b++) {
      const t = (b + 0.5) / blockCount;
      const bx = THREE.MathUtils.lerp(x1, x2, t);
      const bz = THREE.MathUtils.lerp(z1, z2, t);
      const by = yBottom + h * (0.28 + ((b * 19) % 5) * 0.13);
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(halfThick * 2 + 0.1, 0.4, 0.75),
        b % 2 === 0 ? stoneMidMat : stoneDarkMat
      );
      block.position.set(bx, by, bz);
      block.rotation.y = yaw;
      block.castShadow = true;
      group.add(block);
    }

    if (addMerlons && len > 1.2) {
      const merlonSpan = 1.15;
      const count = Math.floor(len / merlonSpan);
      for (let i = 0; i < count; i++) {
        if (i % 2 === 1) continue;
        const t = (i + 0.5) / count;
        const mx = THREE.MathUtils.lerp(x1, x2, t);
        const mz = THREE.MathUtils.lerp(z1, z2, t);
        const merlon = new THREE.Mesh(
          new THREE.BoxGeometry(halfThick * 1.9, 0.78, 0.56),
          stoneLightMat
        );
        merlon.position.set(mx, yTop + 0.39, mz);
        merlon.rotation.y = yaw;
        merlon.castShadow = true;
        merlon.receiveShadow = true;
        group.add(merlon);
      }
    }

    if (collide) {
      registerWallSegment(x1, z1, x2, z2, halfThick, yBottom, yTop);
    }
  }

  addCurtainWall(leftX, frontZ, castleX - gateHalfWidth, frontZ, 0, wallH, wallHalfThick, stoneLightMat, true, true);
  addCurtainWall(castleX + gateHalfWidth, frontZ, rightX, frontZ, 0, wallH, wallHalfThick, stoneLightMat, true, true);
  addCurtainWall(castleX - gateHalfWidth, frontZ, castleX + gateHalfWidth, frontZ, gateArchHeight, wallH, wallHalfThick, stoneLightMat, true, true);

  for (const px of [castleX - gateHalfWidth, castleX + gateHalfWidth]) {
    const pier = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.7, gateArchHeight, 8),
      stoneMidMat
    );
    pier.position.set(px, gateArchHeight * 0.5, frontZ);
    pier.castShadow = true;
    pier.receiveShadow = true;
    group.add(pier);
  }

  const gateArch = new THREE.Mesh(
    new THREE.TorusGeometry(gateHalfWidth, 0.24, 6, 14, Math.PI),
    stoneMidMat
  );
  gateArch.position.set(castleX, gateArchHeight - 0.15, frontZ);
  gateArch.castShadow = true;
  group.add(gateArch);

  addCurtainWall(leftX, backZ, rightX, backZ, 0, wallH, wallHalfThick, stoneLightMat, true, true);
  addCurtainWall(leftX, backZ, leftX, frontZ, 0, wallH, wallHalfThick, stoneLightMat, true, true);
  addCurtainWall(rightX, backZ, rightX, frontZ, 0, wallH, wallHalfThick, stoneLightMat, true, true);

  // =========================================================================
  // TOWERS, ROOFS & PENNANTS
  // =========================================================================
  const towers = [];
  const towerPositions = [
    { x: leftX, z: frontZ, r: 2.2, h: 8.6, hasPennant: true },
    { x: rightX, z: frontZ, r: 2.2, h: 8.6, hasPennant: true },
    { x: leftX, z: backZ, r: 2.0, h: 7.8, hasPennant: false },
    { x: rightX, z: backZ, r: 2.0, h: 7.8, hasPennant: false },
    { x: castleX - 5.5, z: backZ - 1.2, r: 1.85, h: 9.8, hasPennant: true }
  ];

  towerPositions.forEach((t, idx) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(t.x, -0.05, t.z);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(t.r, t.r * 1.06, t.h, 10),
      idx % 2 === 0 ? stoneLightMat : stoneMidMat
    );
    shaft.position.y = t.h * 0.5;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    tGroup.add(shaft);

    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(t.r * 1.14, t.r * 1.08, 0.75, 10),
      stoneDarkMat
    );
    crown.position.y = t.h + 0.25;
    crown.castShadow = true;
    tGroup.add(crown);

    const roofH = 2.6;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(t.r * 1.18, roofH, 8),
      roofSlateMat
    );
    roof.position.y = t.h + 0.62 + roofH * 0.5;
    roof.castShadow = true;
    tGroup.add(roof);

    const poleTopY = t.h + 0.62 + roofH;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.5, 6),
      ironMat
    );
    pole.position.y = poleTopY + 0.65;
    tGroup.add(pole);

    let pennant = null;
    if (t.hasPennant) {
      pennant = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 1.15, 4),
        idx % 2 === 0 ? bannerGoldMat : bannerRedMat
      );
      pennant.rotation.z = -Math.PI * 0.5;
      pennant.position.set(0.58, poleTopY + 1.15, 0);
      tGroup.add(pennant);
    }

    group.add(tGroup);
    towers.push({ pennant, phase: idx * 1.3 });

    const colSegs = 8;
    for (let s = 0; s < colSegs; s++) {
      const a0 = (s / colSegs) * Math.PI * 2;
      const a1 = ((s + 1) / colSegs) * Math.PI * 2;
      const x0 = t.x + Math.sin(a0) * t.r;
      const z0 = t.z + Math.cos(a0) * t.r;
      const x1 = t.x + Math.sin(a1) * t.r;
      const z1 = t.z + Math.cos(a1) * t.r;
      registerWallSegment(x0, z0, x1, z1, 0.18, 0, t.h + 0.8);
    }
  });

  // =========================================================================
  // COURTYARD TORCHES
  // =========================================================================
  const flames = [];
  const torchSpots = [
    { x: castleX - gateHalfWidth - 1.1, y: 2.3, z: frontZ - 0.9 },
    { x: castleX + gateHalfWidth + 1.1, y: 2.3, z: frontZ - 0.9 },
    { x: castleX - 5.5, y: 2.3, z: backZ + 0.9 },
    { x: castleX + 5.5, y: 2.3, z: backZ + 0.9 }
  ];

  torchSpots.forEach((spot, i) => {
    const bracket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.11, 0.75, 6),
      ironMat
    );
    bracket.position.set(spot.x, spot.y, spot.z);
    group.add(bracket);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 6), flameMat);
    flame.position.set(spot.x, spot.y + 0.48, spot.z);
    group.add(flame);

    const light = new THREE.PointLight('#fb923c', 4.5, 11);
    light.position.set(spot.x, spot.y + 0.65, spot.z);
    group.add(light);

    flames.push({ flame, light, baseY: spot.y + 0.48, phase: i * 1.7 });
  });

  // =========================================================================
  // ELEVATION & SURFACE SAMPLING (FIXED WALKING UNDER STAIRS & FALL EXCEPTIONS)
  // =========================================================================
  function sampleCastleSurface(x, z, currentY = groundY) {
    for (const st of stairZones) {
      const inPlatformZ = Math.abs(z - st.topPlatformZ) <= st.topPlatformHalfLen;
      const inBridgeX = x >= st.bridgeMinX && x <= st.bridgeMaxX;
      if (inPlatformZ && inBridgeX && currentY >= walkwayY - 1.35) {
        return { y: walkwayY, surface: 'walkway' };
      }

      const inStairX = Math.abs(x - st.stairX) <= st.halfWidth;
      const inStairZ = z >= st.zMin && z <= st.zMax;
      if (inStairX && inStairZ) {
        const span = st.zTop - st.zFoot;
        const u = Math.abs(span) > 1e-4
          ? THREE.MathUtils.clamp((z - st.zFoot) / span, 0, 1)
          : 0;
        const stairY = THREE.MathUtils.lerp(groundY, walkwayY, u);
        if (Math.abs(currentY - stairY) <= 0.95) {
          return { y: stairY, surface: 'stair' };
        }
      }
    }

    const onLeftWalk =
      Math.abs(x - leftWalkX) <= catwalkWidth * 0.5 + 0.08 &&
      z >= backWalkZ - catwalkWidth * 0.5 &&
      z <= frontWalkZ + catwalkWidth * 0.5;
    const onRightWalk =
      Math.abs(x - rightWalkX) <= catwalkWidth * 0.5 + 0.08 &&
      z >= backWalkZ - catwalkWidth * 0.5 &&
      z <= frontWalkZ + catwalkWidth * 0.5;
    const onBackWalk =
      Math.abs(z - backWalkZ) <= catwalkWidth * 0.5 + 0.08 &&
      x >= leftWalkX - catwalkWidth * 0.5 &&
      x <= rightWalkX + catwalkWidth * 0.5;
    const onFrontWalk =
      Math.abs(z - frontWalkZ) <= catwalkWidth * 0.5 + 0.08 &&
      x >= leftWalkX - catwalkWidth * 0.5 &&
      x <= rightWalkX + catwalkWidth * 0.5;

    if ((onLeftWalk || onRightWalk || onBackWalk || onFrontWalk) && currentY >= walkwayY - 1.35) {
      return { y: walkwayY, surface: 'walkway' };
    }

    if (x >= leftX && x <= rightX && z >= backZ && z <= frontZ) {
      return { y: groundY, surface: 'courtyard' };
    }

    return null;
  }

  function getCastleGroundHeight(x, z, currentY = groundY) {
    const info = sampleCastleSurface(x, z, currentY);
    return info ? info.y : null;
  }

  function update(dt, elapsed) {
    for (const f of flames) {
      f.flame.scale.setScalar(0.9 + Math.sin(elapsed * 16 + f.phase) * 0.14);
      f.flame.position.y = f.baseY + Math.sin(elapsed * 19 + f.phase) * 0.03;
      f.light.intensity = 4.2 + Math.sin(elapsed * 21 + f.phase) * 0.8;
    }

    for (const t of towers) {
      if (t.pennant) {
        t.pennant.rotation.y = Math.sin(elapsed * 3.2 + t.phase) * 0.22;
      }
    }
  }

  return {
    group,
    castleX,
    castleZ,
    frontZ,
    gateHalfWidth,
    walkwayY,
    groundY,
    sampleCastleSurface,
    getCastleGroundHeight,
    update
  };
}
