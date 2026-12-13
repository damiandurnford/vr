// Uploaded as part of v0.11
import * as THREE from 'three';

export function buildForest({
  scene,
  castleX = 0,
  castleZ = -33,
  moatRadius = 15.5,
  mapBoundaryRadius = 66,
  registerSolidCylinder = () => {}
} = {}) {
  const group = new THREE.Group();
  scene.add(group);

  const riverZ = castleZ + moatRadius + 6.5; // -11.0 when castleZ = -33 and moatRadius = 15.5
  const riverWidth = 7.2;
  const riverHalfWidth = riverWidth * 0.5;
  const riverLength = 280;
  const waterBaseY = -0.14;
  const trenchDepth = -0.68;

  const groundSize = 280;
  const groundSegs = 140;
  const groundGeo = new THREE.PlaneGeometry(groundSize, groundSize, groundSegs, groundSegs);
  groundGeo.rotateX(-Math.PI / 2);

  const gPos = groundGeo.attributes.position;
  for (let i = 0; i < gPos.count; i++) {
    const gx = gPos.getX(i);
    const gz = gPos.getZ(i);
    const distFromRiver = Math.abs(gz - riverZ);

    if (distFromRiver < riverHalfWidth + 2.4) {
      const bankSpan = riverHalfWidth + 2.4;
      const t = THREE.MathUtils.clamp(distFromRiver / bankSpan, 0, 1);
      const carve = 0.5 * (1 + Math.cos(Math.PI * t));
      const yVal = THREE.MathUtils.lerp(0.02, trenchDepth, Math.pow(carve, 0.72));
      gPos.setY(i, yVal);
    } else {
      gPos.setY(i, 0.02);
    }
  }
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    color: '#88a854',
    roughness: 0.86,
    flatShading: true
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  group.add(ground);

  const riverGeo = new THREE.PlaneGeometry(riverLength, riverWidth, 120, 10);
  riverGeo.rotateX(-Math.PI / 2);

  const rPos = riverGeo.attributes.position;
  const baseRiverX = new Float32Array(rPos.count);
  const baseRiverZ = new Float32Array(rPos.count);

  for (let i = 0; i < rPos.count; i++) {
    const vx = rPos.getX(i);
    const vz = rPos.getZ(i);
    const edgeFactor = 1 - Math.min(1, Math.abs(vz) / riverHalfWidth);
    const jitterX = Math.sin(vx * 1.65 + vz * 2.15) * 0.34 * edgeFactor;
    const jitterZ = Math.cos(vx * 1.25 - vz * 1.85) * 0.24 * edgeFactor;
    rPos.setX(i, vx + jitterX);
    rPos.setZ(i, vz + jitterZ);
    baseRiverX[i] = rPos.getX(i);
    baseRiverZ[i] = rPos.getZ(i);
  }
  riverGeo.computeVertexNormals();

  const riverMat = new THREE.MeshStandardMaterial({
    color: '#4e9fb8',
    roughness: 0.28,
    metalness: 0.16,
    flatShading: true
  });
  const river = new THREE.Mesh(riverGeo, riverMat);
  river.position.set(castleX, waterBaseY, riverZ);
  river.receiveShadow = true;
  group.add(river);

  const flowStreakMat = new THREE.MeshBasicMaterial({
    color: '#dff6ff',
    transparent: true,
    opacity: 0.55,
    flatShading: true
  });
  const flowStreaks = [];
  const streakCount = 36;
  const streakSpanX = 180;

  for (let i = 0; i < streakCount; i++) {
    const w = 0.65 + (i % 4) * 0.22;
    const d = 0.12 + (i % 3) * 0.04;
    const streak = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), flowStreakMat);
    const initX = -streakSpanX * 0.5 + (i / streakCount) * streakSpanX;
    const zOffset = (((i * 7) % 11) / 10 - 0.5) * (riverWidth - 1.4);
    streak.position.set(castleX + initX, waterBaseY + 0.08, riverZ + zOffset);
    streak.userData = {
      baseX: initX,
      zOffset,
      speedMult: 0.85 + (i % 5) * 0.12,
      phase: i * 0.9
    };
    group.add(streak);
    flowStreaks.push(streak);
  }

  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#6b442a',
    roughness: 0.85,
    flatShading: true
  });
  const pineMat = new THREE.MeshStandardMaterial({
    color: '#3f6f3e',
    roughness: 0.8,
    flatShading: true
  });
  const leafyMat = new THREE.MeshStandardMaterial({
    color: '#679942',
    roughness: 0.78,
    flatShading: true
  });
  const rockMat = new THREE.MeshStandardMaterial({
    color: '#9ca39b',
    roughness: 0.85,
    flatShading: true
  });
  const mountainMat = new THREE.MeshStandardMaterial({
    color: '#8da4b5',
    roughness: 0.95,
    metalness: 0.0,
    flatShading: true
  });
  const snowCapMat = new THREE.MeshStandardMaterial({
    color: '#e6eff5',
    roughness: 0.85,
    flatShading: true
  });

  const mountains = [];
  const mountainCount = 16;
  for (let i = 0; i < mountainCount; i++) {
    const angle = (i / mountainCount) * Math.PI * 2 + 0.16;
    const dist = 102 + (i % 3) * 11;
    const h = 22 + (i % 4) * 6.5;
    const r = 16 + (i % 3) * 4.5;
    const mx = castleX + Math.sin(angle) * dist;
    const mz = castleZ + Math.cos(angle) * dist;

    if (Math.abs(mz - riverZ) < r + riverHalfWidth + 2.0) continue;

    const peakGroup = new THREE.Group();
    peakGroup.position.set(mx, -0.2, mz);
    peakGroup.rotation.y = i * 0.55;

    const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), mountainMat);
    peak.position.y = h * 0.5;
    peak.receiveShadow = true;
    peakGroup.add(peak);

    if (h >= 26) {
      const capH = h * 0.25;
      const capR = r * 0.26;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(capR, capH, 7), snowCapMat);
      cap.position.y = h - capH * 0.5 + 0.04;
      peakGroup.add(cap);
    }

    group.add(peakGroup);
    mountains.push({ x: mx, z: mz, r });
    registerSolidCylinder(mx, mz, r * 0.92, -1, h);
  }

  const borderSegments = 48;
  const borderMat = new THREE.MeshStandardMaterial({
    color: '#78716c',
    roughness: 0.9,
    flatShading: true
  });
  for (let s = 0; s < borderSegments; s++) {
    const a = (s / borderSegments) * Math.PI * 2;
    const bx = castleX + Math.sin(a) * mapBoundaryRadius;
    const bz = castleZ + Math.cos(a) * mapBoundaryRadius;
    if (Math.abs(bz - riverZ) < riverHalfWidth + 0.7) continue;

    const post = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), borderMat);
    post.position.set(bx, 0.35, bz);
    post.rotation.set(s * 0.4, s * 0.7, 0);
    post.receiveShadow = true;
    group.add(post);
  }

  const placedProps = [];
  const wanderObstacles = [];

  function isBlockedLocation(x, z, clearanceRadius) {
    if (Math.abs(z - riverZ) < riverHalfWidth + clearanceRadius + 1.0) {
      return true;
    }
    for (const m of mountains) {
      if (Math.hypot(x - m.x, z - m.z) < m.r + clearanceRadius + 1.0) {
        return true;
      }
    }
    if (Math.hypot(x - castleX, z - castleZ) < moatRadius + clearanceRadius + 2.5) {
      return true;
    }
    if (Math.abs(x - castleX) < 5.5 + clearanceRadius && z > castleZ && z < castleZ + moatRadius + 18) {
      return true;
    }
    for (const p of placedProps) {
      if (Math.hypot(x - p.x, z - p.z) < p.r + clearanceRadius + 0.4) {
        return true;
      }
    }
    return false;
  }

  function makeFirTree(scale = 1) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18 * scale, 0.26 * scale, 1.15 * scale, 6),
      trunkMat
    );
    trunk.position.y = 0.575 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    const tiers = [
      { r: 1.2 * scale, h: 1.75 * scale, y: 1.55 * scale },
      { r: 0.92 * scale, h: 1.55 * scale, y: 2.45 * scale },
      { r: 0.64 * scale, h: 1.35 * scale, y: 3.25 * scale }
    ];
    for (const t of tiers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 7), pineMat);
      cone.position.y = t.y;
      cone.castShadow = true;
      tree.add(cone);
    }
    return tree;
  }

  function makeLeafyTree(scale = 1) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14 * scale, 0.2 * scale, 1.35 * scale, 6),
      trunkMat
    );
    trunk.position.y = 0.675 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05 * scale, 1), leafyMat);
    canopy.position.y = 2.05 * scale;
    canopy.scale.set(1.0, 0.88, 1.0);
    canopy.castShadow = true;
    tree.add(canopy);
    return tree;
  }

  let seed = 1337;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  let treesPlaced = 0;
  let attempts = 0;
  while (treesPlaced < 68 && attempts < 600) {
    attempts++;
    const angle = rand() * Math.PI * 2;
    const dist = moatRadius + 4.5 + rand() * (mapBoundaryRadius + 6 - moatRadius);
    const tx = castleX + Math.sin(angle) * dist;
    const tz = castleZ + Math.cos(angle) * dist;
    const scale = 0.75 + rand() * 0.75;
    const isFir = rand() > 0.45;
    const canopyClearance = (isFir ? 1.25 : 1.15) * scale;

    if (isBlockedLocation(tx, tz, canopyClearance)) continue;

    const tree = isFir ? makeFirTree(scale) : makeLeafyTree(scale);
    tree.position.set(tx, 0.02, tz);
    tree.rotation.y = rand() * Math.PI * 2;
    group.add(tree);

    const collisionRadius = isFir ? 0.82 * scale : 0.34 * scale;
    placedProps.push({ x: tx, z: tz, r: canopyClearance });
    wanderObstacles.push({ x: tx, z: tz, r: collisionRadius + 0.35 });
    registerSolidCylinder(tx, tz, collisionRadius, -1, 5.5 * scale);
    treesPlaced++;
  }

  let rocksPlaced = 0;
  attempts = 0;
  while (rocksPlaced < 34 && attempts < 400) {
    attempts++;
    const angle = rand() * Math.PI * 2;
    const dist = moatRadius + 2.0 + rand() * (mapBoundaryRadius - moatRadius - 2);
    const rx = castleX + Math.sin(angle) * dist;
    const rz = castleZ + Math.cos(angle) * dist;
    const rockRadius = 0.48 + rand() * 0.75;

    if (isBlockedLocation(rx, rz, rockRadius)) continue;

    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rockRadius, 0),
      rockMat
    );
    rock.position.set(rx, rockRadius * 0.38, rz);
    rock.rotation.set(rand(), rand(), rand());
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);

    placedProps.push({ x: rx, z: rz, r: rockRadius });
    wanderObstacles.push({ x: rx, z: rz, r: rockRadius * 0.85 + 0.35 });
    registerSolidCylinder(rx, rz, rockRadius * 0.85, -1, rockRadius * 1.5);
    rocksPlaced++;
  }

  for (const m of mountains) {
    wanderObstacles.push({ x: m.x, z: m.z, r: m.r * 0.95 + 1.0 });
  }

  function isForestWanderClear(x, z, agentRadius = 0.46) {
    // Keep wandering Rob in the forest zone outside the castle & beyond the river
    const dx = x - castleX;
    const dz = z - castleZ;
    const distFromCastle = Math.hypot(dx, dz);
    if (distFromCastle > mapBoundaryRadius - 3.5) return false;
    if (distFromCastle < moatRadius + 3.0) return false;
    if (Math.abs(z - riverZ) < riverHalfWidth + agentRadius + 1.4) return false;

    for (const obs of wanderObstacles) {
      if (Math.hypot(x - obs.x, z - obs.z) < obs.r + agentRadius) {
        return false;
      }
    }
    return true;
  }

  function pickForestWanderTarget(fromX, fromZ, agentRadius = 0.46) {
    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 5.5 + Math.random() * 11.0;
      const tx = fromX + Math.cos(angle) * dist;
      const tz = fromZ + Math.sin(angle) * dist;
      if (isForestWanderClear(tx, tz, agentRadius)) {
        return { x: tx, z: tz };
      }
    }
    return null;
  }

  function update(dt, elapsed) {
    const flowSpeed = 3.4;
    const pos = riverGeo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const bx = baseRiverX[i];
      const bz = baseRiverZ[i];
      const bankFade = Math.max(0, 1 - Math.pow(Math.abs(bz) / riverHalfWidth, 2));

      const wave1 = Math.sin((bx - elapsed * flowSpeed) * 0.9 + bz * 0.75) * 0.075;
      const wave2 = Math.cos((bx - elapsed * flowSpeed * 1.4) * 1.65 - bz * 1.25) * 0.038;
      pos.setY(i, (wave1 + wave2) * bankFade);
    }

    pos.needsUpdate = true;
    riverGeo.computeVertexNormals();

    const halfSpan = streakSpanX * 0.5;
    for (const streak of flowStreaks) {
      const ud = streak.userData;
      const rawX = ud.baseX + elapsed * flowSpeed * ud.speedMult;
      const wrappedX = ((((rawX + halfSpan) % streakSpanX) + streakSpanX) % streakSpanX) - halfSpan;
      streak.position.x = castleX + wrappedX;
      streak.position.y = waterBaseY + 0.065 + Math.sin(elapsed * 4.5 + ud.phase) * 0.02;
    }
  }

  return {
    group,
    riverZ,
    riverHalfWidth,
    isForestWanderClear,
    pickForestWanderTarget,
    update
  };
}
