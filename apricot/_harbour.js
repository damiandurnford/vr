import * as THREE from 'three';
import {
  getTerrainHeight,
  getRenderedTerrainHeight,
  queryRiver,
  HARBOR_POS,
  SEA_LEVEL,
} from './_terrain.js?v=18';

/**
 * Helper to create a clean box-like collider { minX, maxX, minZ, maxZ, minY, maxY }
 */
function makeBoxCollider(cx, cz, halfW, halfD) {
  return { type: 'box', minX: cx - halfW, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz + halfD };
}

/**
 * Build Stage 3 harbour structures:
 * - Stone breakwaters framing the sheltered cove
 * - Tall striped Lighthouse with rotating light beam
 * - Walkable wooden Jetty / Pier extending into the calm bay
 * - Moored low-poly Sailboat gently bobbing beside the jetty
 * - Walkable arched Wooden Bridge spanning the river near the harbour
 */
export function buildHarbour(scene) {
  const group = new THREE.Group();
  group.name = 'stage3_harbour';

  const colliders = [];
  const floorZones = []; // walkable elevated surfaces (jetty, ramp, bridge)

  // Shared low-poly materials
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6f7378, roughness: 0.94, flatShading: true });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x4d5157, roughness: 0.96, flatShading: true });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c5737, roughness: 0.9, flatShading: true });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x523722, roughness: 0.92, flatShading: true });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f3f5, roughness: 0.78, flatShading: true });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb8382e, roughness: 0.78, flatShading: true });
  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: 0xfff3b0,
    emissive: 0xffd166,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    transparent: true,
    opacity: 0.85,
  });

  // ------------------------------------------------------------------
  // 1. Stone Breakwaters framing the Harbor Bay mouth
  // ------------------------------------------------------------------
  function addBreakwater(points) {
    for (let i = 0; i < points.length - 1; i++) {
      const [x1, z1] = points[i];
      const [x2, z2] = points[i + 1];
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const len = Math.hypot(x2 - x1, z2 - z1) + 2.5;
      const ang = Math.atan2(z2 - z1, x2 - x1);

      const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 5.8, 7.2), stoneMat);
      seg.position.set(cx, SEA_LEVEL + 0.5, cz);
      seg.rotation.y = -ang;
      seg.castShadow = true;
      seg.receiveShadow = true;
      group.add(seg);

      // Rough stone cap blocks
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len * 0.92, 0.9, 5.2), darkStoneMat);
      cap.position.set(cx, SEA_LEVEL + 3.55, cz);
      cap.rotation.y = -ang;
      cap.receiveShadow = true;
      group.add(cap);
    }
  }

  addBreakwater([
    [-62, 412],
    [-42, 438],
    [-22, 462],
    [-4, 474],
  ]);
  addBreakwater([
    [124, 412],
    [104, 438],
    [84, 462],
    [66, 474],
  ]);

  // ------------------------------------------------------------------
  // 2. Lighthouse on the East Rocky Headland overlooking the bay
  // ------------------------------------------------------------------
  const lhX = 118;
  const lhZ = 382;
  const lhBaseY = Math.max(SEA_LEVEL + 1.5, getRenderedTerrainHeight(lhX, lhZ));
  const lhGroup = new THREE.Group();
  lhGroup.position.set(lhX, lhBaseY - 0.8, lhZ);

  // Stone foundation plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.4, 3.2, 10), darkStoneMat);
  plinth.position.y = 1.6;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  lhGroup.add(plinth);

  // Alternating white & red tapered tower bands
  const bandSpecs = [
    { rBot: 4.5, rTop: 4.1, h: 4.5, y: 5.45, mat: whiteMat },
    { rBot: 4.1, rTop: 3.7, h: 4.2, y: 9.8, mat: redMat },
    { rBot: 3.7, rTop: 3.3, h: 4.2, y: 14.0, mat: whiteMat },
    { rBot: 3.3, rTop: 2.95, h: 4.2, y: 18.2, mat: redMat },
    { rBot: 2.95, rTop: 2.65, h: 3.8, y: 22.2, mat: whiteMat },
  ];
  for (const b of bandSpecs) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(b.rTop, b.rBot, b.h, 12), b.mat);
    seg.position.y = b.y;
    seg.castShadow = true;
    seg.receiveShadow = true;
    lhGroup.add(seg);
  }

  // Balcony deck + iron rail ring
  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.5, 0.7, 12), darkStoneMat);
  balcony.position.y = 24.3;
  balcony.castShadow = true;
  lhGroup.add(balcony);

  const rail = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.14, 6, 16), darkWoodMat);
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 25.4;
  lhGroup.add(rail);

  // Glowing lantern room & red dome cap
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 3.2, 10), lanternGlassMat);
  lantern.position.y = 26.2;
  lhGroup.add(lantern);

  const roofCap = new THREE.Mesh(new THREE.ConeGeometry(2.85, 3.2, 10), redMat);
  roofCap.position.y = 29.4;
  roofCap.castShadow = true;
  lhGroup.add(roofCap);

  // Warm rotating light beam
  const beamPivot = new THREE.Group();
  beamPivot.position.y = 26.2;
  const beamGeo = new THREE.ConeGeometry(9.5, 78, 12, 1, true);
  beamGeo.translate(0, -39, 0);
  beamGeo.rotateX(Math.PI / 2);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffeaa0,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam1 = new THREE.Mesh(beamGeo, beamMat);
  beamPivot.add(beam1);
  const beam2 = new THREE.Mesh(beamGeo, beamMat);
  beam2.rotation.y = Math.PI;
  beamPivot.add(beam2);
  lhGroup.add(beamPivot);

  const lhPointLight = new THREE.PointLight(0xffe099, 18, 95, 1.5);
  lhPointLight.position.y = 26.2;
  lhGroup.add(lhPointLight);

  group.add(lhGroup);
  colliders.push({ type: 'circle', x: lhX, z: lhZ, r: 5.8 });

  // ------------------------------------------------------------------
  // 3. Walkable Wooden Jetty / Pier extending into calm harbor bay
  // ------------------------------------------------------------------
  const jettyX = HARBOR_POS.x; // 32
  const jettyStartZ = 354;
  const jettyEndZ = 428;
  const jettyW = 5.0;
  const jettyDeckY = 1.65;
  const jettyLen = jettyEndZ - jettyStartZ;
  const jettyCenterZ = (jettyStartZ + jettyEndZ) * 0.5;

  // Main wooden deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(jettyW, 0.36, jettyLen), woodMat);
  deck.position.set(jettyX, jettyDeckY - 0.18, jettyCenterZ);
  deck.receiveShadow = true;
  deck.castShadow = true;
  group.add(deck);

  // Side curb rails
  for (const side of [-1, 1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, jettyLen), darkWoodMat);
    curb.position.set(jettyX + side * (jettyW * 0.5 - 0.18), jettyDeckY + 0.12, jettyCenterZ);
    group.add(curb);
  }

  // Sturdy pilings every 7.5m + bollards + occasional glowing lanterns
  for (let z = jettyStartZ + 4; z <= jettyEndZ; z += 7.5) {
    for (const side of [-1, 1]) {
      const px = jettyX + side * (jettyW * 0.5 - 0.35);
      const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 9.2, 7), darkWoodMat);
      piling.position.set(px, jettyDeckY - 3.6, z);
      piling.castShadow = true;
      group.add(piling);
    }
    if (Math.abs((z - jettyStartZ) % 22.5) < 2) {
      const postX = jettyX - (jettyW * 0.5 - 0.35);
      const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 6), darkWoodMat);
      lampPost.position.set(postX, jettyDeckY + 1.1, z);
      group.add(lampPost);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.32), lanternGlassMat);
      bulb.position.set(postX, jettyDeckY + 2.25, z);
      group.add(bulb);
    }
  }

  // Approach ramp sloping cleanly from dry beach into jetty deck
  const rampStartZ = 342;
  const rampStartY = Math.max(SEA_LEVEL + 0.4, getRenderedTerrainHeight(jettyX, rampStartZ));
  const rampLen = Math.hypot(jettyStartZ - rampStartZ, jettyDeckY - rampStartY);
  const rampMesh = new THREE.Mesh(new THREE.BoxGeometry(jettyW, 0.34, rampLen), woodMat);
  rampMesh.position.set(jettyX, (rampStartY + jettyDeckY) * 0.5 - 0.16, (rampStartZ + jettyStartZ) * 0.5);
  rampMesh.rotation.x = -Math.atan2(jettyDeckY - rampStartY, jettyStartZ - rampStartZ);
  rampMesh.receiveShadow = true;
  group.add(rampMesh);

  // Register walkable floor zones for jetty & ramp
  floorZones.push({
    minX: jettyX - jettyW * 0.5,
    maxX: jettyX + jettyW * 0.5,
    minZ: jettyStartZ,
    maxZ: jettyEndZ,
    getY: () => jettyDeckY,
  });
  floorZones.push({
    minX: jettyX - jettyW * 0.5,
    maxX: jettyX + jettyW * 0.5,
    minZ: rampStartZ,
    maxZ: jettyStartZ,
    getY: (_x, z) => {
      const u = THREE.MathUtils.clamp((z - rampStartZ) / (jettyStartZ - rampStartZ), 0, 1);
      return rampStartY * (1 - u) + jettyDeckY * u;
    },
  });

  // ------------------------------------------------------------------
  // 4. Moored Low-Poly Sailboat bobbing beside the jetty
  // ------------------------------------------------------------------
  const boatGroup = new THREE.Group();
  boatGroup.position.set(jettyX + 7.2, SEA_LEVEL + 0.15, jettyEndZ - 10);
  boatGroup.rotation.y = 0.25;

  // Hull
  const hullGeo = new THREE.BoxGeometry(3.4, 1.35, 9.2);
  const hPos = hullGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    const z = hPos.getZ(i);
    const y = hPos.getY(i);
    // Taper bow & stern slightly and narrow keel underneath
    if (z > 2.2) hPos.setX(i, hPos.getX(i) * (1 - (z - 2.2) / 3.4));
    if (z < -2.2) hPos.setX(i, hPos.getX(i) * (1 - (-z - 2.2) / 5.5));
    if (y < 0) hPos.setX(i, hPos.getX(i) * 0.72);
  }
  hullGeo.computeVertexNormals();
  const hull = new THREE.Mesh(hullGeo, woodMat);
  hull.position.y = 0.45;
  hull.castShadow = true;
  boatGroup.add(hull);

  // Dark trim gunwale
  const innerDeck = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.2, 7.6), darkWoodMat);
  innerDeck.position.y = 0.85;
  boatGroup.add(innerDeck);

  // Bench thwarts
  for (const bz of [-1.4, 1.2]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.65), darkWoodMat);
    bench.position.set(0, 1.05, bz);
    boatGroup.add(bench);
  }

  // Mast, boom & billowed canvas sail
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 9.6, 7), darkWoodMat);
  mast.position.set(0, 5.4, 0.6);
  mast.castShadow = true;
  boatGroup.add(mast);

  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 5.0, 6), darkWoodMat);
  boom.rotation.x = Math.PI / 2;
  boom.position.set(0, 2.5, -1.9);
  boatGroup.add(boom);

  const sailGeo = new THREE.BufferGeometry();
  const sailVerts = new Float32Array([
    0, 9.5, 0.45,
    0, 2.6, 0.45,
    0.65, 2.6, -4.1,
  ]);
  sailGeo.setAttribute('position', new THREE.BufferAttribute(sailVerts, 3));
  sailGeo.computeVertexNormals();
  const sailMat = new THREE.MeshStandardMaterial({
    color: 0xf8f4e8,
    roughness: 0.8,
    side: THREE.DoubleSide,
  });
  const sail = new THREE.Mesh(sailGeo, sailMat);
  sail.castShadow = true;
  boatGroup.add(sail);

  group.add(boatGroup);

  // ------------------------------------------------------------------
  // 5. Walkable Arched Wooden Bridge spanning the river near harbor
  // ------------------------------------------------------------------
  const brCenterZ = 278;
  const rqBridge = queryRiver(14, brCenterZ);
  const brCenterX = rqBridge.point.x;
  const brSpan = Math.max(46, rqBridge.width * 1.65);
  const brHalfSpan = brSpan * 0.5;
  const brWidth = 5.4;
  const brBaseY = Math.max(
    getRenderedTerrainHeight(brCenterX - brHalfSpan, brCenterZ),
    getRenderedTerrainHeight(brCenterX + brHalfSpan, brCenterZ)
  ) + 0.15;
  const brArchH = 3.6;

  function getBridgeY(x) {
    const u = THREE.MathUtils.clamp((x - (brCenterX - brHalfSpan)) / brSpan, 0, 1);
    return brBaseY + Math.sin(u * Math.PI) * brArchH;
  }

  // Segmented arched wooden deck + side handrails
  const segCount = 12;
  for (let i = 0; i < segCount; i++) {
    const x1 = brCenterX - brHalfSpan + (i / segCount) * brSpan;
    const x2 = brCenterX - brHalfSpan + ((i + 1) / segCount) * brSpan;
    const y1 = getBridgeY(x1);
    const y2 = getBridgeY(x2);
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const segLen = Math.hypot(x2 - x1, y2 - y1) + 0.12;
    const slopeAng = Math.atan2(y2 - y1, x2 - x1);

    const plank = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.38, brWidth), woodMat);
    plank.position.set(mx, my - 0.18, brCenterZ);
    plank.rotation.z = slopeAng;
    plank.castShadow = true;
    plank.receiveShadow = true;
    group.add(plank);

    // Side rails & posts
    for (const side of [-1, 1]) {
      const rz = brCenterZ + side * (brWidth * 0.5 - 0.16);
      const railBar = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.16, 0.16), darkWoodMat);
      railBar.position.set(mx, my + 0.95, rz);
      railBar.rotation.z = slopeAng;
      group.add(railBar);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.15, 0.22), darkWoodMat);
      post.position.set(x1, y1 + 0.5, rz);
      group.add(post);
    }

    // Occasional support pilings down into the riverbed
    if (i > 0 && i < segCount && i % 3 === 0) {
      for (const side of [-1, 1]) {
        const support = new THREE.Mesh(
          new THREE.CylinderGeometry(0.26, 0.32, y1 + 6, 7),
          darkWoodMat
        );
        support.position.set(x1, y1 - (y1 + 6) * 0.5, brCenterZ + side * (brWidth * 0.5 - 0.4));
        group.add(support);
      }
    }
  }

  // Register walkable bridge surface
  floorZones.push({
    minX: brCenterX - brHalfSpan,
    maxX: brCenterX + brHalfSpan,
    minZ: brCenterZ - brWidth * 0.5,
    maxZ: brCenterZ + brWidth * 0.5,
    getY: (x) => getBridgeY(x),
  });

  // Side railing colliders so player doesn't accidentally walk off sides of the bridge
  colliders.push(makeBoxCollider(brCenterX, brCenterZ - brWidth * 0.5 - 0.15, brHalfSpan, 0.2));
  colliders.push(makeBoxCollider(brCenterX, brCenterZ + brWidth * 0.5 + 0.15, brHalfSpan, 0.2));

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

  function update(dt, elapsed) {
    // Rotate lighthouse beacon smoothly
    beamPivot.rotation.y += dt * 0.65;
    // Gentle moored sailboat bobbing
    boatGroup.position.y = SEA_LEVEL + 0.15 + Math.sin(elapsed * 1.1) * 0.18;
    boatGroup.rotation.z = Math.sin(elapsed * 0.85) * 0.04;
    boatGroup.rotation.x = Math.cos(elapsed * 0.7) * 0.025;
  }

  return {
    group,
    colliders,
    getFloorY,
    update,
  };
}
