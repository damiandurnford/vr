import * as THREE from 'three';
import { getRenderedTerrainHeight, SEA_LEVEL } from './_terrain.js?v=18';

/**
 * Stylized low-poly cottage (enlarged, hollow, furnished).
 *
 * Exterior: cream plaster walls with stone quoins, stepped terracotta hipped roof,
 * timber gabled porch with lanterns, stone chimney, blue-glass windows, bushes & fences.
 *
 * NEW:
 *  - Bigger footprint (11.6 x 8.4 local units, then scaled by options.scale, default 1.2)
 *  - Real hollow walls with true openings for the door and every window
 *  - Hinged front door that stands open (options.doorOpen 0..1, default 1)
 *  - Interior: entrance hall, open living / dining / kitchen with fireplace,
 *    a study and a bedroom, plus warm interior lighting.
 *
 * Options: x, z, rotY, scale, doorOpen (0..1), interiorLights (bool)
 *
 * Returns { group, colliders, door, setDoorOpen, update, floorY }
 *  - door.setOpen(true/false or 0..1), door.toggle()
 *  - update(timeSeconds): call each frame for door easing + fireplace flicker (optional)
 *  - floorY: world-space Y of the interior floor (walk at this height inside the house)
 */
export function buildHouse1(scene, options = {}) {
  const x = options.x ?? 52;
  const z = options.z ?? 294;
  const rotY = options.rotY ?? 0;
  const S = options.scale ?? 1.2;
  const interiorLights = options.interiorLights ?? true;
  let doorTarget = THREE.MathUtils.clamp(options.doorOpen ?? 1, 0, 1);

  // ---- Dimensions (local units, front faces -Z) ----
  const W = 11.6;
  const D = 8.4;
  const wallH = 3.1;
  const T = 0.3; // outer wall thickness
  const hw = W * 0.5;
  const hd = D * 0.5;
  const baseH = 0.65;
  const wallBaseY = baseH - 0.15;
  const eaveY = wallBaseY + wallH;
  const floorTop = wallBaseY + 0.06;

  const cosR = Math.cos(rotY);
  const sinR = Math.sin(rotY);
  const toWorld = (lx, lz) => ({
    x: x + (lx * cosR + lz * sinR) * S,
    z: z + (-lx * sinR + lz * cosR) * S,
  });

  // Sample terrain around footprint so the stone foundation sits firmly
  const samplePts = [[0, 0], [-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd], [0, -hd - 3]];
  const heights = samplePts.map(([lx, lz]) => {
    const p = toWorld(lx, lz);
    return getRenderedTerrainHeight(p.x, p.z);
  });
  const groundY = Math.max(SEA_LEVEL + 1.5, ...heights);

  const group = new THREE.Group();
  group.name = 'house1';
  group.position.set(x, groundY, z);
  group.rotation.y = rotY;
  group.scale.setScalar(S);

  // ---- Materials ----
  const std = (color, rough = 0.9, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, flatShading: true, ...extra });

  const plasterMat = std(0xe8d9be);
  const wallInMat = std(0xf2e6cc, 0.95);
  const ceilMat = std(0xe9dcc0, 0.95);
  const roofMat = std(0xc94228, 0.78);
  const roofDarkMat = std(0xab321c, 0.82);
  const woodMat = std(0x7d4c27, 0.86);
  const darkWoodMat = std(0x573319);
  const doorMat = std(0x6f401f, 0.84);
  const stoneMat = std(0x8e8374, 0.94);
  const stoneAltMat = std(0x9f9484, 0.94);
  const stoneDarkMat = std(0x6d6458, 0.96);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x2a78b5,
    emissive: 0x0b2a47,
    emissiveIntensity: 0.25,
    roughness: 0.16,
    metalness: 0.18,
    transparent: true,
    opacity: 0.55,
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a843, roughness: 0.35, metalness: 0.75 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff0a0, emissive: 0xffb326, emissiveIntensity: 2.2, roughness: 0.2,
  });
  const bushMatA = std(0x4f912e, 0.92);
  const bushMatB = std(0x63a637, 0.92);

  // Interior palette
  const floorMats = [std(0xa8743f, 0.8), std(0x99673a, 0.8), std(0xb2804a, 0.8)];
  const rugMat = std(0x8c2f39, 1);
  const rugInnerMat = std(0xa63f48, 1);
  const rugTrimMat = std(0xd9b36a, 1);
  const rugBlueMat = std(0x3b5a7a, 1);
  const sofaMat = std(0x4a6a8a, 0.95);
  const cushMat = std(0x6a8db3, 0.95);
  const chairMat = std(0xb5653a, 0.95);
  const chairCushMat = std(0xcf7e4e, 0.95);
  const cabMat = std(0x6e8a6a, 0.85);
  const counterTopMat = std(0xd8cfc0, 0.6);
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.4, metalness: 0.7, flatShading: true });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: 0.5, metalness: 0.5, flatShading: true });
  const whiteMat = std(0xf2ede2, 0.9);
  const blanketMat = std(0x3f6f8f, 0.95);
  const pillowMat = std(0xe9dcc0, 0.95);
  const sootMat = std(0x16110e, 1);
  const flameMat = new THREE.MeshStandardMaterial({ color: 0xff7a22, emissive: 0xff5a10, emissiveIntensity: 2.6, flatShading: true });
  const flameYellowMat = new THREE.MeshStandardMaterial({ color: 0xffd04a, emissive: 0xffb020, emissiveIntensity: 2.8, flatShading: true });
  const lampShadeMat = new THREE.MeshStandardMaterial({
    color: 0xf6dfae, emissive: 0xffb85a, emissiveIntensity: 0.9, roughness: 0.6, flatShading: true, side: THREE.DoubleSide,
  });
  const potMat = std(0xb36a45, 0.9);
  const leafMat = std(0x3f8a3a, 0.9);
  const coatMat = std(0x7a2f2f, 1);
  const coatAltMat = std(0x2f4a5a, 1);
  const bookMats = [0x8a2f2f, 0x2f5a8a, 0x3f7a4a, 0xc79a3a, 0x6a3f7a, 0x2f2f3a, 0xb5653a].map((c) => std(c, 0.9));

  // ---- Helpers ----
  function box(w, h, d, mat, px, py, pz, parent = group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  // Furniture box: receives shadows but doesn't cast (keeps the shadow map cheap)
  function fb(w, h, d, mat, px, py, pz, parent = group) {
    const m = box(w, h, d, mat, px, py, pz, parent);
    m.castShadow = false;
    return m;
  }
  function cyl(rTop, rBot, h, mat, px, py, pz, parent = group, seg = 10) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
    m.position.set(px, py, pz);
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function ball(r, mat, px, py, pz, parent = group, detail = 1) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), mat);
    m.position.set(px, py, pz);
    parent.add(m);
    return m;
  }
  // Furniture group standing on the floor
  function fg(px, pz, rot = 0) {
    const g = new THREE.Group();
    g.position.set(px, floorTop, pz);
    g.rotation.y = rot;
    group.add(g);
    return g;
  }
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  // Split a wall of length `len` into solid pieces around openings.
  // cb(uCenter, yCenter, uSize, ySize) with y relative to the wall base.
  function wallSegments(len, openings, cb, h = wallH) {
    const ops = [...openings].sort((a, b) => a.c - b.c);
    let cur = -len / 2;
    const strip = (u0, u1) => {
      if (u1 - u0 > 0.001) cb((u0 + u1) / 2, h / 2, u1 - u0, h);
    };
    for (const o of ops) {
      const u0 = o.c - o.w / 2;
      const u1 = o.c + o.w / 2;
      strip(cur, u0);
      if (o.y0 > 0.001) cb(o.c, o.y0 / 2, o.w, o.y0);
      if (o.y1 < h - 0.001) cb(o.c, (o.y1 + h) / 2, o.w, h - o.y1);
      cur = u1;
    }
    strip(cur, len / 2);
  }

  // Colliders (local rects -> world AABB; correct for rotations in 90° steps)
  const colliders = [];
  function addCol(lx0, lx1, lz0, lz1) {
    const pts = [toWorld(lx0, lz0), toWorld(lx1, lz0), toWorld(lx0, lz1), toWorld(lx1, lz1)];
    const c = {
      type: 'box',
      minX: Math.min(...pts.map((p) => p.x)),
      maxX: Math.max(...pts.map((p) => p.x)),
      minZ: Math.min(...pts.map((p) => p.z)),
      maxZ: Math.max(...pts.map((p) => p.z)),
    };
    colliders.push(c);
    return c;
  }

  // ------------------------------------------------------------------
  // 1. Stone foundation plinth + deep skirt
  // ------------------------------------------------------------------
  box(W + 0.36, baseH, D + 0.36, stoneMat, 0, baseH * 0.5 - 0.15, 0);
  box(W + 0.38, 2.4, D + 0.38, stoneDarkMat, 0, -1.35, 0);
  for (let i = -5; i <= 5; i++) {
    box(0.82, 0.24, 0.12, i % 2 === 0 ? stoneAltMat : stoneMat, i * 1.0, baseH * 0.45 - 0.12, -hd - 0.21);
    box(0.82, 0.24, 0.12, i % 2 === 0 ? stoneMat : stoneAltMat, i * 1.0, baseH * 0.45 - 0.12, hd + 0.21);
  }

  // ------------------------------------------------------------------
  // 2. Hollow walls with real openings (plaster outside, painted inside)
  // ------------------------------------------------------------------
  const wm = (innerIdx) => {
    const a = Array(6).fill(plasterMat);
    a[innerIdx] = wallInMat;
    return a;
  };
  const winW = 1.35;
  const winH = 1.25;
  const winCY = 1.48; // window centre above wall base
  const winOpen = (c) => ({ c, w: winW, y0: winCY - winH / 2, y1: winCY + winH / 2 });
  const DOOR_W = 1.5;
  const DOOR_H = 2.3;

  const frontOpenings = [{ c: 0, w: DOOR_W, y0: 0, y1: DOOR_H }, winOpen(-4.0), winOpen(4.0)];
  const backOpenings = [winOpen(-3.85), winOpen(0.2)];
  const leftOpenings = [winOpen(-1.8)];
  const rightOpenings = [winOpen(1.8)];

  // Front (-Z): outer face is -Z, inner face +Z (index 4)
  wallSegments(W, frontOpenings, (u, y, us, ys) =>
    box(us, ys, T, wm(4), u, wallBaseY + y, -(hd - T / 2)));
  // Back (+Z): inner face -Z (index 5)
  wallSegments(W, backOpenings, (u, y, us, ys) =>
    box(us, ys, T, wm(5), u, wallBaseY + y, hd - T / 2));
  // Left (-X): inner face +X (index 0)
  wallSegments(D - 2 * T, leftOpenings, (u, y, us, ys) =>
    box(T, ys, us, wm(0), -(hw - T / 2), wallBaseY + y, u));
  // Right (+X): inner face -X (index 1)
  wallSegments(D - 2 * T, rightOpenings, (u, y, us, ys) =>
    box(T, ys, us, wm(1), hw - T / 2, wallBaseY + y, u));

  // Outer wall colliders (gap left for the doorway)
  addCol(-hw - 0.1, -DOOR_W / 2, -hd - 0.1, -hd + T);
  addCol(DOOR_W / 2, hw + 0.1, -hd - 0.1, -hd + T);
  addCol(-hw - 0.1, hw + 0.1, hd - T, hd + 0.1);
  addCol(-hw - 0.1, -hw + T, -hd, hd);
  addCol(hw - T, hw + 0.1, -hd, hd);

  // Corner stone quoins
  const quoinRows = 7;
  const qH = wallH / quoinRows;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let r = 0; r < quoinRows; r++) {
        const longX = r % 2 === 0;
        const qw = longX ? 0.62 : 0.42;
        const qd = longX ? 0.42 : 0.62;
        box(qw, qH * 0.88, qd, r % 2 === 0 ? stoneAltMat : stoneMat,
          sx * (hw - qw * 0.5 + 0.12), wallBaseY + (r + 0.5) * qH, sz * (hd - qd * 0.5 + 0.12));
      }
    }
  }

  // ------------------------------------------------------------------
  // 3. Interior shell: floor, ceiling, beams, partitions
  // ------------------------------------------------------------------
  const inW = W - 2 * T; // 11.0
  const inD = D - 2 * T; // 7.8
  const nPlanks = 24;
  const planW = inW / nPlanks;
  for (let i = 0; i < nPlanks; i++) {
    fb(planW - 0.012, 0.06, inD, floorMats[i % 3], -inW / 2 + planW * (i + 0.5), wallBaseY + 0.03, 0);
  }
  // Ceiling + exposed timber beams
  fb(inW, 0.1, inD, ceilMat, 0, eaveY - 0.11, 0);
  for (const bz of [-3.0, -1.0, 1.0, 3.0]) {
    fb(inW, 0.2, 0.22, darkWoodMat, 0, eaveY - 0.26, bz);
  }
  fb(0.24, 0.2, inD, darkWoodMat, 0, eaveY - 0.26, 0);

  // Partition between living area and the study / bedroom (x = -2.2)
  const PX = -2.2;
  const P = 0.18;
  const partOpenings = [
    { c: -1.8, w: 1.1, y0: 0, y1: 2.15 }, // study
    { c: 1.0, w: 1.1, y0: 0, y1: 2.15 },  // bedroom
  ];
  wallSegments(inD, partOpenings, (u, y, us, ys) =>
    box(P, ys, us, wallInMat, PX, wallBaseY + y, u));
  for (const o of partOpenings) {
    for (const s of [-1, 1]) box(P + 0.08, 2.15, 0.08, darkWoodMat, PX, wallBaseY + 1.075, o.c + s * 0.59);
    box(P + 0.08, 0.1, 1.26, darkWoodMat, PX, wallBaseY + 2.2, o.c);
  }
  // Divider between study (front) and bedroom (back) at z = 0.3
  const DZ = 0.3;
  const divLen = PX - P / 2 - (-hw + T);
  box(divLen, wallH, P, wallInMat, (-hw + T + PX - P / 2) / 2, wallBaseY + wallH / 2, DZ);
  // Partition colliders
  addCol(PX - P / 2, PX + P / 2, -inD / 2, -2.35);
  addCol(PX - P / 2, PX + P / 2, -1.25, 0.45);
  addCol(PX - P / 2, PX + P / 2, 1.55, inD / 2);
  addCol(-hw + T, PX, DZ - P / 2, DZ + P / 2);

  // ------------------------------------------------------------------
  // 4. Hipped terracotta roof
  // ------------------------------------------------------------------
  const roofH = 2.4;
  const rBottomX = hw + 0.72;
  const rBottomZ = hd + 0.72;
  const rRidgeX = hw - 1.55;
  const rRidgeZ = 0.22;
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers;
    const t1 = (i + 1) / tiers;
    const tMid = (t0 + t1) * 0.5;
    const tw = (rBottomX * (1 - tMid) + rRidgeX * tMid) * 2;
    const td = (rBottomZ * (1 - tMid) + rRidgeZ * tMid) * 2;
    const th = roofH / tiers + 0.08;
    const ty = eaveY + t0 * roofH + th * 0.42;
    box(tw, th, td, i % 2 === 0 ? roofMat : roofDarkMat, 0, ty, 0);
  }
  box(rRidgeX * 2 + 0.28, 0.26, 0.46, roofDarkMat, 0, eaveY + roofH + 0.08, 0);
  box(rBottomX * 2 - 0.1, 0.16, rBottomZ * 2 - 0.1, darkWoodMat, 0, eaveY + 0.02, 0);

  // ------------------------------------------------------------------
  // 5. Timber gabled porch + lanterns
  // ------------------------------------------------------------------
  const porchW = 4.4;
  const porchD = 2.0;
  const porchZ = -hd - porchD * 0.5;
  const porchDeckY = wallBaseY + 0.05;

  box(porchW, 0.24, porchD, woodMat, 0, porchDeckY, porchZ);
  box(porchW - 0.12, 0.55, porchD - 0.12, stoneMat, 0, porchDeckY - 0.38, porchZ);

  box(2.5, 0.2, 0.55, woodMat, 0, porchDeckY - 0.18, -hd - porchD - 0.26);
  box(2.6, 0.16, 0.55, woodMat, 0, porchDeckY - 0.34, -hd - porchD - 0.72);

  box(0.85, 0.08, 0.6, stoneAltMat, -0.55, 0.04, -hd - porchD - 1.45);
  box(0.75, 0.08, 0.55, stoneMat, 0.45, 0.04, -hd - porchD - 1.55);
  box(0.9, 0.08, 0.65, stoneAltMat, 0.05, 0.04, -hd - porchD - 2.2);

  const postH = 2.55;
  const postZ = -hd - porchD + 0.28;
  for (const sx of [-1, 1]) {
    const px = sx * (porchW * 0.5 - 0.28);
    box(0.46, 0.55, 0.46, stoneAltMat, px, porchDeckY + 0.32, postZ);
    box(0.28, postH - 0.35, 0.28, woodMat, px, porchDeckY + 0.55 + (postH - 0.35) * 0.5, postZ);
    const brace = box(0.16, 0.65, 0.18, darkWoodMat, px - sx * 0.28, porchDeckY + postH - 0.15, postZ);
    brace.rotation.z = sx * -0.68;

    const lY = porchDeckY + 1.65;
    const lZ = postZ - 0.26;
    box(0.08, 0.08, 0.28, darkWoodMat, px, lY + 0.24, postZ - 0.12);
    box(0.32, 0.08, 0.32, darkWoodMat, px, lY + 0.2, lZ);
    box(0.26, 0.38, 0.26, lanternMat, px, lY, lZ);
    box(0.3, 0.08, 0.3, darkWoodMat, px, lY - 0.2, lZ);
  }

  const beamY = porchDeckY + postH + 0.12;
  box(porchW + 0.12, 0.26, 0.26, darkWoodMat, 0, beamY, postZ);
  for (const sx of [-1, 1]) {
    box(0.22, 0.24, porchD, darkWoodMat, sx * (porchW * 0.5 - 0.28), beamY, porchZ);
  }
  const gablePeakH = 1.48;
  box(0.24, gablePeakH - 0.15, 0.22, darkWoodMat, 0, beamY + gablePeakH * 0.5, postZ);
  for (const sx of [-1, 1]) {
    const strut = box(0.16, 0.95, 0.18, woodMat, sx * 0.55, beamY + 0.42, postZ);
    strut.rotation.z = sx * 0.72;
  }

  const pSlopeLen = Math.hypot(porchW * 0.5 + 0.55, gablePeakH + 0.15);
  const pSlopeAng = Math.atan2(gablePeakH + 0.15, porchW * 0.5 + 0.55);
  const pRoofDepth = porchD + 1.45;
  const pRoofZ = -hd - porchD * 0.5 + 0.45;
  const pLeft = box(pSlopeLen, 0.22, pRoofDepth, roofMat, -(porchW * 0.28 + 0.1), beamY + gablePeakH * 0.52 + 0.12, pRoofZ);
  pLeft.rotation.z = pSlopeAng;
  const pRight = box(pSlopeLen, 0.22, pRoofDepth, roofMat, +(porchW * 0.28 + 0.1), beamY + gablePeakH * 0.52 + 0.12, pRoofZ);
  pRight.rotation.z = -pSlopeAng;
  box(0.32, 0.22, pRoofDepth + 0.15, roofDarkMat, 0, beamY + gablePeakH + 0.16, pRoofZ);

  const porchLight = new THREE.PointLight(0xffbe55, 7.5, 11 * S, 1.8);
  porchLight.position.set(0, beamY - 0.75, -hd - 1.35);
  group.add(porchLight);

  // ------------------------------------------------------------------
  // 6. Hinged front door (stands open) + frame + threshold
  // ------------------------------------------------------------------
  const wallCZ = -(hd - T / 2);
  for (const s of [-1, 1]) {
    box(0.16, DOOR_H + 0.1, T + 0.08, darkWoodMat, s * (DOOR_W / 2 + 0.08), wallBaseY + DOOR_H / 2 + 0.05, wallCZ);
  }
  box(DOOR_W + 0.32, 0.16, T + 0.08, darkWoodMat, 0, wallBaseY + DOOR_H + 0.08, wallCZ);
  box(DOOR_W + 0.1, 0.08, T + 0.14, stoneAltMat, 0, wallBaseY + 0.03, wallCZ);

  const LEAF_W = 1.42;
  const LEAF_H = 2.22;
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.73, wallBaseY + 0.06, -hd + 0.12);
  group.add(doorPivot);
  const lcx = LEAF_W / 2;
  box(LEAF_W, LEAF_H, 0.1, doorMat, lcx, LEAF_H / 2, 0, doorPivot);
  for (const sz of [-1, 1]) {
    // raised lower panels (both faces)
    box(0.54, 0.8, 0.03, woodMat, lcx - 0.3, 0.55, sz * 0.065, doorPivot);
    box(0.54, 0.8, 0.03, woodMat, lcx + 0.3, 0.55, sz * 0.065, doorPivot);
    box(1.2, 0.32, 0.03, woodMat, lcx, 1.2, sz * 0.065, doorPivot);
    // brass knob + plate
    box(0.08, 0.26, 0.02, brassMat, LEAF_W - 0.14, 1.05, sz * 0.06, doorPivot);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), brassMat);
    knob.position.set(LEAF_W - 0.14, 1.05, sz * 0.12);
    doorPivot.add(knob);
  }
  // small 4-pane window in upper door
  box(0.56, 0.56, 0.12, darkWoodMat, lcx, 1.68, 0, doorPivot);
  box(0.42, 0.42, 0.06, glassMat, lcx, 1.68, 0, doorPivot);
  box(0.04, 0.44, 0.13, darkWoodMat, lcx, 1.68, 0, doorPivot);
  box(0.44, 0.04, 0.13, darkWoodMat, lcx, 1.68, 0, doorPivot);
  // hinges
  for (const hy of [0.3, 1.1, 1.9]) box(0.06, 0.16, 0.14, brassMat, 0.02, hy, 0, doorPivot);

  const DOOR_MAX_ANGLE = 1.75; // swings outward onto the porch
  let doorCurrent = doorTarget;
  doorPivot.rotation.y = doorCurrent * DOOR_MAX_ANGLE;
  const door = {
    pivot: doorPivot,
    setOpen(v) {
      doorTarget = typeof v === 'boolean' ? (v ? 1 : 0) : THREE.MathUtils.clamp(v, 0, 1);
    },
    toggle() {
      doorTarget = doorTarget > 0.5 ? 0 : 1;
    },
    get isOpen() {
      return doorTarget > 0.5;
    },
  };
  const doorCol = addCol(-DOOR_W / 2, DOOR_W / 2, -hd - 0.05, -hd + T);
  const doorColBounds = { minX: doorCol.minX, maxX: doorCol.maxX, minZ: doorCol.minZ, maxZ: doorCol.maxZ };
  function syncDoorCollider() {
    const blocked = doorCurrent < 0.35;
    const FAR = 1e9;
    doorCol.minX = blocked ? doorColBounds.minX : FAR;
    doorCol.maxX = blocked ? doorColBounds.maxX : FAR;
    doorCol.minZ = blocked ? doorColBounds.minZ : FAR;
    doorCol.maxZ = blocked ? doorColBounds.maxZ : FAR;
  }
  syncDoorCollider();

  // ------------------------------------------------------------------
  // 7. Windows (frames sit inside the real wall openings)
  // ------------------------------------------------------------------
  function addWindow(wx, wz, outX, outZ) {
    const wg = new THREE.Group();
    wg.position.set(wx, wallBaseY + winCY, wz);
    wg.rotation.y = Math.atan2(-outX, -outZ); // local -Z faces outward
    box(winW + 0.22, 0.14, 0.22, darkWoodMat, 0, winH * 0.5 + 0.02, 0, wg);
    box(winW + 0.34, 0.16, 0.3, woodMat, 0, -winH * 0.5 - 0.03, -0.04, wg);
    box(0.14, winH, 0.22, darkWoodMat, -winW * 0.5 - 0.04, 0, 0, wg);
    box(0.14, winH, 0.22, darkWoodMat, winW * 0.5 + 0.04, 0, 0, wg);
    box(winW, winH, 0.06, glassMat, 0, 0, 0, wg);
    box(0.07, winH, 0.14, darkWoodMat, 0, 0, -0.01, wg);
    box(winW, 0.07, 0.14, darkWoodMat, 0, 0, -0.01, wg);
    group.add(wg);
  }
  for (const o of frontOpenings.slice(1)) addWindow(o.c, wallCZ, 0, -1);
  for (const o of backOpenings) addWindow(o.c, hd - T / 2, 0, 1);
  for (const o of leftOpenings) addWindow(-(hw - T / 2), o.c, -1, 0);
  for (const o of rightOpenings) addWindow(hw - T / 2, o.c, 1, 0);

  // ------------------------------------------------------------------
  // 8. Chimney (stack rises from the interior fireplace)
  // ------------------------------------------------------------------
  const fx = 3.6; // fireplace centre x
  const chX = fx;
  const chZ = 3.55;
  box(1.18, 2.55, 1.18, stoneMat, chX, eaveY + 1.45, chZ);
  box(1.24, 0.28, 1.24, stoneAltMat, chX, eaveY + 1.05, chZ);
  box(1.24, 0.28, 1.24, stoneAltMat, chX, eaveY + 1.85, chZ);
  box(1.46, 0.28, 1.46, stoneAltMat, chX, eaveY + 2.82, chZ);
  box(1.32, 0.18, 1.32, stoneDarkMat, chX, eaveY + 3.02, chZ);

  // ------------------------------------------------------------------
  // 9. INTERIOR
  // ------------------------------------------------------------------
  const lights = {};
  const addLight = (color, intensity, dist, decay, lx, ly, lz) => {
    if (!interiorLights) return null;
    const l = new THREE.PointLight(color, intensity, dist * S, decay);
    l.position.set(lx, ly, lz);
    group.add(l);
    return l;
  };

  function rug(px, pz, w, d, main = rugMat, inner = rugInnerMat, rot = 0) {
    const g = fg(px, pz, rot);
    fb(w + 0.16, 0.02, d + 0.16, rugTrimMat, 0, 0.01, 0, g);
    fb(w, 0.03, d, main, 0, 0.02, 0, g);
    fb(w - 0.4, 0.035, d - 0.4, inner, 0, 0.02, 0, g);
  }

  function painting(px, py, pz, rot, w, h, sky, ground) {
    const g = new THREE.Group();
    g.position.set(px, floorTop + py, pz);
    g.rotation.y = rot;
    group.add(g);
    fb(w, h, 0.05, woodMat, 0, 0, 0, g);
    fb(w - 0.14, h - 0.14, 0.06, std(sky, 1), 0, 0, 0, g);
    fb(w - 0.14, (h - 0.14) * 0.38, 0.07, std(ground, 1), 0, -(h - 0.14) * 0.31, 0, g);
    ball(h * 0.09, std(0xffd86a, 1), w * 0.22, h * 0.16, 0.05, g, 0);
  }

  function plant(px, pz, s = 1) {
    const g = fg(px, pz);
    cyl(0.22 * s, 0.17 * s, 0.4 * s, potMat, 0, 0.2 * s, 0, g, 8);
    ball(0.38 * s, leafMat, 0, 0.7 * s, 0, g, 1);
    ball(0.26 * s, std(0x56a24a, 0.9), 0.14 * s, 1.0 * s, 0.05 * s, g, 1);
  }

  function diningChair(px, pz, rot) {
    const g = fg(px, pz, rot);
    fb(0.46, 0.06, 0.46, woodMat, 0, 0.45, 0, g);
    for (const lx of [-0.19, 0.19]) for (const lz of [-0.19, 0.19]) fb(0.05, 0.45, 0.05, darkWoodMat, lx, 0.225, lz, g);
    fb(0.46, 0.5, 0.05, woodMat, 0, 0.75, -0.2, g);
    fb(0.4, 0.04, 0.03, darkWoodMat, 0, 0.88, -0.2, g);
    return g;
  }

  function armchair(px, pz, rot, mat = chairMat, cush = chairCushMat) {
    const g = fg(px, pz, rot);
    fb(0.95, 0.4, 0.9, mat, 0, 0.2, 0, g);
    fb(0.75, 0.16, 0.7, cush, 0, 0.48, 0.05, g);
    fb(0.95, 0.75, 0.2, mat, 0, 0.62, -0.36, g);
    fb(0.7, 0.4, 0.12, cush, 0, 0.7, -0.24, g);
    for (const s of [-1, 1]) fb(0.18, 0.6, 0.9, mat, s * 0.5, 0.45, 0, g);
    return g;
  }

  function bookshelf(g, w = 1.3, h = 2.2, d = 0.34) {
    for (const s of [-1, 1]) fb(0.05, h, d, woodMat, s * (w / 2 - 0.025), h / 2, 0, g);
    fb(w, h, 0.03, darkWoodMat, 0, h / 2, -d / 2 + 0.015, g);
    const levels = [0.04, 0.46, 0.88, 1.3, 1.72];
    for (const ly of levels) fb(w, 0.04, d, woodMat, 0, ly, 0, g);
    fb(w + 0.06, 0.05, d + 0.04, woodMat, 0, h, 0, g);
    for (const ly of levels) {
      let bx = -w / 2 + 0.08;
      while (bx < w / 2 - 0.1) {
        if (rnd() < 0.07) { bx += 0.16; continue; }
        const bw = 0.05 + rnd() * 0.05;
        const bh = 0.24 + rnd() * 0.14;
        fb(bw, bh, 0.23, bookMats[Math.floor(rnd() * bookMats.length)], bx + bw / 2, ly + 0.02 + bh / 2, 0, g);
        bx += bw + 0.012;
      }
    }
  }

  function floorLamp(px, pz) {
    const g = fg(px, pz);
    cyl(0.14, 0.16, 0.05, darkWoodMat, 0, 0.025, 0, g, 8);
    cyl(0.025, 0.025, 1.5, darkWoodMat, 0, 0.78, 0, g, 6);
    const shade = cyl(0.14, 0.24, 0.3, lampShadeMat, 0, 1.6, 0, g, 8);
    shade.castShadow = false;
  }

  // ---- Entrance hall ----
  const bench = fg(-1.4, -3.55);
  fb(1.2, 0.08, 0.4, woodMat, 0, 0.45, 0, bench);
  for (const lx of [-0.5, 0.5]) fb(0.08, 0.42, 0.34, darkWoodMat, lx, 0.21, 0, bench);
  fb(1.1, 0.04, 0.36, darkWoodMat, 0, 0.12, 0, bench);
  fb(0.22, 0.12, 0.1, darkWoodMat, -0.3, 0.19, 0.05, bench);
  fb(0.22, 0.12, 0.1, darkWoodMat, 0.0, 0.19, 0.05, bench);
  // coat rack on the partition (front side)
  const rack = fg(PX + P / 2 + 0.04, -3.2);
  fb(0.05, 0.1, 0.9, darkWoodMat, 0, 1.75, 0, rack);
  for (const rz of [-0.3, 0, 0.3]) fb(0.1, 0.05, 0.05, brassMat, 0.04, 1.72, rz, rack);
  fb(0.1, 0.8, 0.3, coatMat, 0.08, 1.3, -0.3, rack);
  fb(0.1, 0.7, 0.28, coatAltMat, 0.08, 1.33, 0.0, rack);
  addCol(-2.05, -0.75, -3.8, -3.3);
  plant(1.45, -3.5, 1.1);
  painting(2.4, 1.8, -hd + T + 0.03, 0, 0.95, 0.7, 0x7ab6d8, 0x4f912e);

  // ---- Living room ----
  rug(3.0, 0.8, 3.4, 2.6);
  // sofa facing the fireplace
  const sofa = fg(3.0, -0.3);
  fb(2.1, 0.45, 0.95, sofaMat, 0, 0.225, 0, sofa);
  for (const s of [-1, 1]) {
    fb(1.0, 0.18, 0.8, cushMat, s * 0.52, 0.54, 0.06, sofa);
    fb(0.95, 0.46, 0.18, cushMat, s * 0.52, 0.76, -0.2, sofa);
    fb(0.25, 0.65, 0.95, sofaMat, s * 1.175, 0.33, 0, sofa);
  }
  fb(2.4, 0.62, 0.24, sofaMat, 0, 0.74, -0.36, sofa);
  const throwPillow = fb(0.34, 0.34, 0.12, chairCushMat, 0.75, 0.78, -0.02, sofa);
  throwPillow.rotation.z = 0.4;
  addCol(1.8, 4.2, -0.8, 0.2);
  // coffee table
  const ctable = fg(3.0, 1.2);
  fb(1.3, 0.07, 0.7, woodMat, 0, 0.42, 0, ctable);
  for (const lx of [-0.55, 0.55]) for (const lz of [-0.28, 0.28]) fb(0.07, 0.4, 0.07, darkWoodMat, lx, 0.2, lz, ctable);
  fb(0.5, 0.05, 0.35, std(0x2f5a8a, 0.9), -0.25, 0.48, 0, ctable);
  fb(0.42, 0.04, 0.3, std(0xb5653a, 0.9), -0.25, 0.525, 0.02, ctable);
  cyl(0.07, 0.06, 0.1, whiteMat, 0.35, 0.51, 0.05, ctable, 8);
  // armchairs
  armchair(1.55, 1.3, Math.PI / 2);
  armchair(4.85, 1.2, -Math.PI / 2);
  addCol(1.05, 2.05, 0.8, 1.8);
  addCol(4.35, 5.4, 0.7, 1.7);
  plant(5.1, 3.45, 1.2);
  painting(-1.3, 1.8, hd - T - 0.03, Math.PI, 1.0, 0.72, 0xe9b27a, 0x6a4f8a);

  // ---- Fireplace (back wall) ----
  const fbZ = hd - T; // inner face of back wall
  const breastD = 0.75;
  const breastH = wallH - 0.2;
  fb(2.0, breastH, breastD, stoneMat, fx, floorTop + breastH / 2, fbZ - breastD / 2);
  for (let i = 0; i < 6; i++) {
    fb(2.04, 0.05, breastD + 0.04, stoneAltMat, fx, floorTop + 0.5 + i * 0.5, fbZ - breastD / 2);
  }
  const faceZ = fbZ - breastD;
  fb(1.0, 1.0, 0.06, sootMat, fx, floorTop + 0.5, faceZ + 0.0);
  fb(1.44, 0.16, 0.14, stoneAltMat, fx, floorTop + 1.12, faceZ - 0.03);
  for (const s of [-1, 1]) fb(0.18, 1.1, 0.14, stoneAltMat, fx + s * 0.59, floorTop + 0.55, faceZ - 0.03);
  fb(2.5, 0.12, 0.75, stoneDarkMat, fx, floorTop + 0.06, faceZ - 0.3);
  fb(2.3, 0.12, 0.9, woodMat, fx, floorTop + 1.45, faceZ - 0.2); // mantel
  // logs + flames
  const log1 = cyl(0.09, 0.09, 0.9, darkWoodMat, fx, floorTop + 0.14, faceZ + 0.2, group, 7);
  log1.rotation.z = Math.PI / 2;
  const log2 = cyl(0.08, 0.08, 0.8, woodMat, fx, floorTop + 0.3, faceZ + 0.3, group, 7);
  log2.rotation.z = Math.PI / 2;
  const flames = [];
  const flameDefs = [
    [-0.22, 0.52, flameMat, 0.2, 0.55],
    [0.0, 0.58, flameYellowMat, 0.22, 0.7],
    [0.22, 0.5, flameMat, 0.18, 0.5],
  ];
  for (const [fxo, fy, mat, fw, fh] of flameDefs) {
    const fl = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.12), mat);
    fl.position.set(fx + fxo, floorTop + fy, faceZ + 0.22);
    fl.rotation.z = (rnd() - 0.5) * 0.3;
    group.add(fl);
    flames.push(fl);
  }
  // mantel decor + painting above
  for (const s of [-1, 1]) {
    cyl(0.04, 0.05, 0.28, brassMat, fx + s * 0.85, floorTop + 1.65, faceZ - 0.2, group, 6);
    ball(0.035, lanternMat, fx + s * 0.85, floorTop + 1.84, faceZ - 0.2, group, 0);
  }
  cyl(0.12, 0.1, 0.22, whiteMat, fx, floorTop + 1.62, faceZ - 0.2, group, 8);
  painting(fx, 2.2, faceZ - 0.04, Math.PI, 1.0, 0.7, 0x9ec8e0, 0x3f7a4a);
  addCol(fx - 1.25, fx + 1.25, faceZ - 0.6, fbZ);

  // ---- Dining area ----
  const dtable = fg(0.2, 2.5);
  fb(2.0, 0.08, 1.0, woodMat, 0, 0.76, 0, dtable);
  for (const lx of [-0.9, 0.9]) for (const lz of [-0.4, 0.4]) fb(0.1, 0.72, 0.1, darkWoodMat, lx, 0.36, lz, dtable);
  fb(1.7, 0.04, 0.06, darkWoodMat, 0, 0.55, 0, dtable);
  cyl(0.09, 0.07, 0.22, std(0x4a7aa0, 0.6), 0, 0.91, 0, dtable, 8);
  ball(0.12, std(0xe04a5a, 0.9), 0, 1.08, 0, dtable, 0);
  for (const sx of [-0.6, 0.6]) for (const sz of [-0.3, 0.3]) cyl(0.17, 0.17, 0.02, whiteMat, sx, 0.81, sz, dtable, 10);
  diningChair(-0.2, 1.65, 0);
  diningChair(0.6, 1.65, 0);
  diningChair(-0.2, 3.35, Math.PI);
  diningChair(0.6, 3.35, Math.PI);
  diningChair(-1.25, 2.5, Math.PI / 2);
  diningChair(1.65, 2.5, -Math.PI / 2);
  addCol(-0.8, 1.2, 2.0, 3.0);
  // pendant lamp
  cyl(0.012, 0.012, 0.8, darkWoodMat, 0.2, eaveY - 0.5, 2.5, group, 4);
  const pend = cyl(0.14, 0.34, 0.26, lampShadeMat, 0.2, eaveY - 1.0, 2.5, group, 8);
  ball(0.07, lanternMat, 0.2, eaveY - 1.04, 2.5, group, 0);
  pend.castShadow = false;

  // ---- Kitchen (right wall) ----
  const kx = hw - T - 0.33;
  fb(0.65, 0.85, 2.6, cabMat, kx, floorTop + 0.425, -1.6);
  fb(0.74, 0.06, 2.68, counterTopMat, kx - 0.02, floorTop + 0.88, -1.6);
  for (const kz of [-2.55, -1.9, -1.25, -0.6]) {
    fb(0.03, 0.7, 0.58, std(0x5d7a59, 0.85), kx - 0.33, floorTop + 0.42, kz);
    fb(0.04, 0.04, 0.16, brassMat, kx - 0.36, floorTop + 0.7, kz);
  }
  // sink + tap
  fb(0.5, 0.04, 0.7, steelMat, kx - 0.02, floorTop + 0.915, -2.2);
  cyl(0.025, 0.025, 0.32, steelMat, kx + 0.2, floorTop + 1.06, -2.2, group, 6);
  const spout = fb(0.2, 0.03, 0.03, steelMat, kx + 0.1, floorTop + 1.2, -2.2);
  spout.rotation.z = 0;
  // stove + burners + hood
  fb(0.62, 0.05, 0.7, darkSteelMat, kx - 0.02, floorTop + 0.915, -0.95);
  for (const bz of [-1.12, -0.78]) for (const bx of [kx - 0.14, kx + 0.1]) {
    cyl(0.075, 0.075, 0.02, sootMat, bx, floorTop + 0.95, bz, group, 8);
  }
  fb(0.5, 0.4, 0.85, steelMat, hw - T - 0.28, floorTop + 2.0, -0.95);
  fb(0.28, wallH - 2.25, 0.28, steelMat, hw - T - 0.16, floorTop + 2.2 + (wallH - 2.25) / 2 - 0.05, -0.95);
  // upper cabinets
  fb(0.38, 0.7, 1.5, cabMat, hw - T - 0.19, floorTop + 1.8, -3.0);
  fb(0.38, 0.7, 0.85, cabMat, hw - T - 0.19, floorTop + 1.8, -1.9 + 0.35);
  // pots on counter
  cyl(0.11, 0.11, 0.14, steelMat, kx, floorTop + 0.99, -0.8, group, 8);
  fb(0.14, 0.1, 0.22, std(0xc79a3a, 0.7), kx - 0.05, floorTop + 0.96, -2.9);
  // fridge
  const fridge = fg(hw - T - 0.4, -3.5);
  fb(0.75, 1.85, 0.75, whiteMat, 0, 0.925, 0, fridge);
  fb(0.76, 0.03, 0.76, stoneDarkMat, 0, 1.2, 0, fridge);
  fb(0.04, 0.5, 0.05, steelMat, -0.38, 1.5, 0.28, fridge);
  fb(0.04, 0.6, 0.05, steelMat, -0.38, 0.8, 0.28, fridge);
  addCol(hw - T - 0.75, hw - T, -hd + T, -0.3);

  // ---- Study (front-left) ----
  rug(-4.0, -1.3, 2.0, 1.6, rugBlueMat, std(0x4d6f93, 1));
  // desk under the front window
  const desk = fg(-4.0, -3.45);
  fb(1.6, 0.06, 0.7, woodMat, 0, 0.75, 0, desk);
  fb(0.45, 0.7, 0.62, darkWoodMat, 0.55, 0.35, 0, desk);
  for (const dy of [0.2, 0.5]) fb(0.4, 0.04, 0.02, brassMat, 0.55, dy, 0.32, desk);
  fb(0.06, 0.7, 0.62, darkWoodMat, -0.75, 0.35, 0, desk);
  ball(0.17, std(0x2f6a8a, 0.6), -0.45, 1.0, 0.0, desk, 1);
  cyl(0.02, 0.05, 0.14, brassMat, -0.45, 0.83, 0, desk, 6);
  fb(0.3, 0.05, 0.22, std(0x8a2f2f, 0.9), 0.1, 0.8, 0.05, desk);
  fb(0.28, 0.05, 0.2, std(0x3f7a4a, 0.9), 0.1, 0.85, 0.05, desk);
  cyl(0.06, 0.05, 0.1, whiteMat, -0.1, 0.83, -0.2, desk, 8);
  const dlamp = cyl(0.1, 0.14, 0.18, lampShadeMat, 0.2, 1.05, -0.2, desk, 8);
  dlamp.castShadow = false;
  cyl(0.015, 0.015, 0.3, darkWoodMat, 0.2, 0.9, -0.2, desk, 4);
  diningChair(-4.0, -2.65, Math.PI);
  addCol(-4.8, -3.2, -3.8, -3.1);
  // bookshelf on left wall + armchair + floor lamp
  const shelf = fg(-hw + T + 0.2, -0.55, Math.PI / 2);
  bookshelf(shelf);
  addCol(-hw + T, -hw + T + 0.4, -1.2, 0.1);
  armchair(-3.9, -1.0, -Math.PI / 2, std(0x6a3f4a, 0.95), std(0x8a5560, 0.95));
  floorLamp(-3.2, -0.1);
  painting(-3.0, 1.8, -hd + T + 0.03, 0, 0.8, 0.6, 0x9a8ac8, 0x3f6f8f);

  // ---- Bedroom (back-left) ----
  const bed = fg(-4.4, 2.3, Math.PI / 2); // head toward -X (left wall)
  fb(1.6, 0.3, 2.1, woodMat, 0, 0.3, 0, bed);
  fb(1.5, 0.22, 2.0, whiteMat, 0, 0.56, 0, bed);
  fb(1.54, 0.1, 1.2, blanketMat, 0, 0.72, 0.38, bed);
  fb(1.56, 0.04, 0.14, std(0xd9b36a, 1), 0, 0.78, -0.22, bed);
  for (const s of [-1, 1]) fb(0.56, 0.14, 0.36, pillowMat, s * 0.38, 0.74, -0.75, bed);
  fb(1.7, 1.0, 0.1, darkWoodMat, 0, 0.8, -1.08, bed);
  fb(1.6, 0.4, 0.1, woodMat, 0, 0.35, 1.08, bed);
  addCol(-hw + T, -3.35, 1.5, 3.1);
  rug(-2.95, 2.3, 1.0, 2.0, std(0x5a7a4f, 1), std(0x73976a, 1));
  // bedside tables + lamp
  for (const bz of [3.5, 1.0]) {
    const bt = fg(-5.2, bz);
    fb(0.5, 0.5, 0.45, woodMat, 0, 0.25, 0, bt);
    fb(0.42, 0.04, 0.02, brassMat, 0, 0.35, 0.23, bt);
  }
  const bLamp = fg(-5.2, 3.5);
  cyl(0.05, 0.07, 0.18, whiteMat, 0, 0.59, 0, bLamp, 8);
  const bShade = cyl(0.1, 0.17, 0.2, lampShadeMat, 0, 0.78, 0, bLamp, 8);
  bShade.castShadow = false;
  // wardrobe + chest
  const ward = fg(-4.35, 0.72);
  fb(1.5, 2.2, 0.6, woodMat, 0, 1.1, 0, ward);
  fb(0.02, 2.0, 0.02, darkWoodMat, 0, 1.1, 0.31, ward);
  for (const s of [-1, 1]) fb(0.05, 0.2, 0.04, brassMat, s * 0.1, 1.1, 0.32, ward);
  fb(1.56, 0.1, 0.64, darkWoodMat, 0, 2.22, 0, ward);
  addCol(-5.1, -3.6, 0.4, 1.05);
  const chest = fg(-2.9, 3.4, 0);
  fb(0.9, 0.45, 0.45, darkWoodMat, 0, 0.225, 0, chest);
  fb(0.92, 0.06, 0.47, woodMat, 0, 0.48, 0, chest);
  fb(0.1, 0.12, 0.03, brassMat, 0, 0.35, 0.24, chest);
  painting(-5.5 + 0.03, 1.9, 2.3, Math.PI / 2, 0.9, 0.65, 0xf0b27a, 0x5a7a4f);

  // ---- Interior lighting ----
  lights.main = addLight(0xffd9a0, 8, 12, 1.6, 1.0, eaveY - 0.9, 0.8);
  lights.dining = addLight(0xffcf8a, 5, 8, 1.8, 0.2, eaveY - 1.1, 2.5);
  lights.fire = addLight(0xff7a2a, 6, 9, 1.8, fx, floorTop + 0.7, faceZ - 0.2);
  lights.study = addLight(0xffd9a0, 4.5, 7, 1.8, -3.2, floorTop + 1.5, -0.1);
  lights.bedroom = addLight(0xffcf8a, 3.5, 6, 1.8, -5.2, floorTop + 0.9, 3.5);

  // ------------------------------------------------------------------
  // 10. Bushes & rustic fences
  // ------------------------------------------------------------------
  function addBush(bx, bz, s, mat) {
    const geo = new THREE.IcosahedronGeometry(0.68, 1);
    geo.scale(1.18, 0.86, 1.05);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(bx, 0.36 * s, bz);
    m.scale.setScalar(s);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  addBush(-4.0, -hd - 0.85, 1.05, bushMatA);
  addBush(4.0, -hd - 0.9, 1.0, bushMatB);
  addBush(5.05, -hd - 0.72, 0.72, bushMatA);
  addBush(-2.9, -hd - 0.8, 0.8, bushMatB);
  addBush(-hw - 0.65, -1.8, 0.88, bushMatB);
  addBush(-hw - 0.55, 2.4, 0.95, bushMatA);
  addBush(hw + 0.65, 1.8, 0.92, bushMatB);
  addBush(hw + 0.6, -2.2, 0.85, bushMatA);
  addBush(-3.85, hd + 0.75, 0.95, bushMatA);
  addBush(0.2, hd + 0.72, 0.9, bushMatB);
  addBush(5.0, hd + 0.7, 0.98, bushMatA);

  function addFenceRun(fx2, fz2, dirX = 1) {
    const fGroup = new THREE.Group();
    fGroup.position.set(fx2, 0, fz2);
    for (let i = 0; i < 3; i++) box(0.22, 1.15, 0.22, woodMat, i * 1.1 * dirX, 0.55, 0, fGroup);
    box(2.55, 0.14, 0.1, darkWoodMat, 1.1 * dirX, 0.85, 0, fGroup);
    box(2.55, 0.14, 0.1, darkWoodMat, 1.1 * dirX, 0.42, 0, fGroup);
    group.add(fGroup);
  }
  addFenceRun(-hw - 0.6, 3.2, -1);
  addFenceRun(hw + 0.6, 3.2, 1);

  scene.add(group);

  // ------------------------------------------------------------------
  // Per-frame update: door easing + fireplace flicker (optional to call)
  // ------------------------------------------------------------------
  let lastT = null;
  function update(t = performance.now() / 1000) {
    const dt = lastT === null ? 0 : Math.min(t - lastT, 0.1);
    lastT = t;
    if (Math.abs(doorCurrent - doorTarget) > 0.001) {
      const step = dt * 1.6;
      doorCurrent += THREE.MathUtils.clamp(doorTarget - doorCurrent, -step, step);
      doorPivot.rotation.y = doorCurrent * DOOR_MAX_ANGLE;
    }
    const f = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 7.3) + 0.08 * Math.sin(t * 23);
    if (lights.fire) lights.fire.intensity = 6 * f;
    flames.forEach((fl, i) => {
      fl.scale.y = 0.85 + 0.3 * Math.abs(Math.sin(t * (8 + i * 3) + i));
      fl.position.y = floorTop + flameDefs[i][1] - (1 - fl.scale.y) * flameDefs[i][4] * 0.5;
    });
  }

  const PORCH_H = 0.62;
  function getFloorY(wx, wz) {
    const dx = wx - x, dz = wz - z;
    const lx = (dx * cosR - dz * sinR) / S;
    const lz = (dx * sinR + dz * cosR) / S;
    // interior floor
    if (Math.abs(lx) < hw && Math.abs(lz) < hd) return groundY + floorTop * S;
    // porch deck
    if (Math.abs(lx) < porchW * 0.5 && lz <= -hd && lz > -hd - porchD) return groundY + PORCH_H * S;
    // ramp standing in for the front steps
    const rampLen = 1.4;
    const rampStart = -hd - porchD - rampLen;
    if (Math.abs(lx) < 1.25 && lz <= -hd - porchD && lz > rampStart) {
      return groundY + PORCH_H * ((lz - rampStart) / rampLen) * S;
    }
    return null;
  }

  function toggleNearbyDoor(playerPos, range = 3.5) {
    const p = toWorld(0, -hd);
    if (Math.hypot(playerPos.x - p.x, playerPos.z - p.z) < range * S) {
      door.toggle();
      return true;
    }
    return false;
  }

  return {
    group, colliders, door, setDoorOpen: door.setOpen, update, floorY: groundY + floorTop * S,
    getFloorY, toggleNearbyDoor
  };

}
