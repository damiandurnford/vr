import * as THREE from 'three';
import { getRenderedTerrainHeight, SEA_LEVEL } from './_terrain.js?v=18';

/**
 * Stylized low-poly cottage matching the turnaround reference sheet:
 * - Cream plaster walls with chunky alternating stone corner quoins
 * - Stepped red terracotta hipped roof (zero gaps!) + gabled timber porch roof
 * - Timber-framed front porch with truss beams, steps, stone pavers & two glowing lanterns
 * - Panelled wooden front door with small 4-pane window & brass knob
 * - Framed blue-glass cross-mullion windows on all 4 sides (2 front, 2 rear, 1 per side)
 * - Stacked stone chimney with stepped crown
 * - Low-poly bushes & rustic wooden side fences
 */
export function buildHouse1(scene, options = {}) {
  const x = options.x ?? 52;
  const z = options.z ?? 294;
  const rotY = options.rotY ?? 0;

  // Sample terrain around footprint so the stone foundation sits firmly without floating
  const heights = [
    getRenderedTerrainHeight(x, z),
    getRenderedTerrainHeight(x - 4.8, z - 3.6),
    getRenderedTerrainHeight(x + 4.8, z - 3.6),
    getRenderedTerrainHeight(x - 4.8, z + 3.6),
    getRenderedTerrainHeight(x + 4.8, z + 3.6),
  ];
  const groundY = Math.max(SEA_LEVEL + 1.5, ...heights);

  const group = new THREE.Group();
  group.name = 'house1';
  group.position.set(x, groundY, z);
  group.rotation.y = rotY;

  // Palette matching the reference turnaround
  const plasterMat = new THREE.MeshStandardMaterial({ color: 0xe8d9be, roughness: 0.9, flatShading: true });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xc94228, roughness: 0.78, flatShading: true });
  const roofDarkMat = new THREE.MeshStandardMaterial({ color: 0xab321c, roughness: 0.82, flatShading: true });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7d4c27, roughness: 0.86, flatShading: true });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x573319, roughness: 0.9, flatShading: true });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x6f401f, roughness: 0.84, flatShading: true });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8e8374, roughness: 0.94, flatShading: true });
  const stoneAltMat = new THREE.MeshStandardMaterial({ color: 0x9f9484, roughness: 0.94, flatShading: true });
  const stoneDarkMat = new THREE.MeshStandardMaterial({ color: 0x6d6458, roughness: 0.96, flatShading: true });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x2a78b5,
    emissive: 0x0b2a47,
    emissiveIntensity: 0.25,
    roughness: 0.16,
    metalness: 0.18,
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a843, roughness: 0.35, metalness: 0.75 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff0a0,
    emissive: 0xffb326,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const bushMatA = new THREE.MeshStandardMaterial({ color: 0x4f912e, roughness: 0.92, flatShading: true });
  const bushMatB = new THREE.MeshStandardMaterial({ color: 0x63a637, roughness: 0.92, flatShading: true });

  function box(w, h, d, mat, px, py, pz, parent = group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // Dimensions (front faces -Z to match your original house1 orientation)
  const W = 9.2;
  const D = 6.4;
  const wallH = 2.9;
  const hw = W * 0.5;
  const hd = D * 0.5;
  const baseH = 0.65;

  // ------------------------------------------------------------------
  // 1. Stone Foundation Plinth + deep slope skirt (never floats)
  // ------------------------------------------------------------------
  box(W + 0.36, baseH, D + 0.36, stoneMat, 0, baseH * 0.5 - 0.15, 0);
  box(W + 0.38, 2.4, D + 0.38, stoneDarkMat, 0, -1.35, 0);
  // Subtle protruding stone trim course blocks along front/back base
  for (let i = -4; i <= 4; i++) {
    box(0.82, 0.24, 0.12, i % 2 === 0 ? stoneAltMat : stoneMat, i * 1.0, baseH * 0.45 - 0.12, -hd - 0.21);
    box(0.82, 0.24, 0.12, i % 2 === 0 ? stoneMat : stoneAltMat, i * 1.0, baseH * 0.45 - 0.12, hd + 0.21);
  }

  // ------------------------------------------------------------------
  // 2. Main Cream Plaster Walls + Chunky Alternating Corner Quoins
  // ------------------------------------------------------------------
  const wallBaseY = baseH - 0.15;
  box(W, wallH, D, plasterMat, 0, wallBaseY + wallH * 0.5, 0);

  // Corner stone quoins on all 4 vertical edges
  const quoinRows = 6;
  const qH = wallH / quoinRows;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let r = 0; r < quoinRows; r++) {
        const longX = r % 2 === 0;
        const qw = longX ? 0.62 : 0.42;
        const qd = longX ? 0.42 : 0.62;
        const qMat = r % 2 === 0 ? stoneAltMat : stoneMat;
        box(
          qw,
          qH * 0.88,
          qd,
          qMat,
          sx * (hw - qw * 0.5 + 0.12),
          wallBaseY + (r + 0.5) * qH,
          sz * (hd - qd * 0.5 + 0.12)
        );
      }
    }
  }

  // ------------------------------------------------------------------
  // 3. Stepped Red Terracotta Hipped Roof (closed all around, zero gaps!)
  // ------------------------------------------------------------------
  const eaveY = wallBaseY + wallH;
  const roofH = 2.15;

  // Solid hipped roof geometry (truncated pyramid with crisp ridge)
  const rBottomX = hw + 0.72;
  const rBottomZ = hd + 0.72;
  const rRidgeX = hw - 1.55;
  const rRidgeZ = 0.22;

  const hipShape = new THREE.Shape();
  hipShape.moveTo(-rBottomX, -rBottomZ);
  hipShape.lineTo(rBottomX, -rBottomZ);
  hipShape.lineTo(rBottomX, rBottomZ);
  hipShape.lineTo(-rBottomX, rBottomZ);
  hipShape.closePath();

  // Build hipped roof directly as stepped stylized terracotta tiers for crisp low-poly tile lines
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers;
    const t1 = (i + 1) / tiers;
    const tMid = (t0 + t1) * 0.5;
    const tw = (rBottomX * (1 - tMid) + rRidgeX * tMid) * 2;
    const td = (rBottomZ * (1 - tMid) + rRidgeZ * tMid) * 2;
    const th = (roofH / tiers) + 0.08;
    const ty = eaveY + t0 * roofH + th * 0.42;
    const tMat = i % 2 === 0 ? roofMat : roofDarkMat;
    box(tw, th, td, tMat, 0, ty, 0);
  }
  // Top ridge cap beam
  box(rRidgeX * 2 + 0.28, 0.26, 0.46, roofDarkMat, 0, eaveY + roofH + 0.08, 0);
  // Warm wood soffit trim under eaves
  box(rBottomX * 2 - 0.1, 0.16, rBottomZ * 2 - 0.1, darkWoodMat, 0, eaveY + 0.02, 0);

  // ------------------------------------------------------------------
  // 4. Timber-Framed Gabled Front Porch (facing -Z) + Two Glowing Lanterns
  // ------------------------------------------------------------------
  const porchW = 3.8;
  const porchD = 2.0;
  const porchZ = -hd - porchD * 0.5;
  const porchDeckY = wallBaseY + 0.05;

  // Porch timber deck + solid stone base under porch
  box(porchW, 0.24, porchD, woodMat, 0, porchDeckY, porchZ);
  box(porchW - 0.12, 0.55, porchD - 0.12, stoneMat, 0, porchDeckY - 0.38, porchZ);

  // Two wooden front steps leading down to ground
  box(2.3, 0.2, 0.55, woodMat, 0, porchDeckY - 0.18, -hd - porchD - 0.26);
  box(2.4, 0.16, 0.55, woodMat, 0, porchDeckY - 0.34, -hd - porchD - 0.72);

  // Flat stone stepping pavers out front
  box(0.85, 0.08, 0.6, stoneAltMat, -0.55, 0.04, -hd - porchD - 1.45);
  box(0.75, 0.08, 0.55, stoneMat, 0.45, 0.04, -hd - porchD - 1.55);
  box(0.9, 0.08, 0.65, stoneAltMat, 0.05, 0.04, -hd - porchD - 2.2);

  // Two sturdy front porch posts + stone pedestal bases
  const postH = 2.55;
  const postZ = -hd - porchD + 0.28;
  for (const sx of [-1, 1]) {
    const px = sx * (porchW * 0.5 - 0.28);
    // Stone base pedestal
    box(0.46, 0.55, 0.46, stoneAltMat, px, porchDeckY + 0.32, postZ);
    // Timber column
    box(0.28, postH - 0.35, 0.28, woodMat, px, porchDeckY + 0.55 + (postH - 0.35) * 0.5, postZ);
    // Angled knee brace up to crossbeam
    const brace = box(0.16, 0.65, 0.18, darkWoodMat, px - sx * 0.28, porchDeckY + postH - 0.15, postZ);
    brace.rotation.z = sx * -0.68;

    // Hanging glowing lantern on front-side face of each post
    const lX = px;
    const lY = porchDeckY + 1.65;
    const lZ = postZ - 0.26;
    box(0.08, 0.08, 0.28, darkWoodMat, lX, lY + 0.24, postZ - 0.12);
    box(0.32, 0.08, 0.32, darkWoodMat, lX, lY + 0.2, lZ);
    box(0.26, 0.38, 0.26, lanternMat, lX, lY, lZ);
    box(0.3, 0.08, 0.3, darkWoodMat, lX, lY - 0.2, lZ);
  }

  // Horizontal porch tie beam & timber truss triangle
  const beamY = porchDeckY + postH + 0.12;
  box(porchW + 0.12, 0.26, 0.26, darkWoodMat, 0, beamY, postZ);
  // Side header beams tying porch back to house wall
  for (const sx of [-1, 1]) {
    box(0.22, 0.24, porchD, darkWoodMat, sx * (porchW * 0.5 - 0.28), beamY, porchZ);
  }
  // King post + diagonal truss struts
  const gablePeakH = 1.48;
  box(0.24, gablePeakH - 0.15, 0.22, darkWoodMat, 0, beamY + gablePeakH * 0.5, postZ);
  for (const sx of [-1, 1]) {
    const strut = box(0.16, 0.95, 0.18, woodMat, sx * 0.55, beamY + 0.42, postZ);
    strut.rotation.z = sx * 0.72;
  }

  // Porch gabled red roof slopes (zero gap against main roof!)
  const pSlopeLen = Math.hypot(porchW * 0.5 + 0.55, gablePeakH + 0.15);
  const pSlopeAng = Math.atan2(gablePeakH + 0.15, porchW * 0.5 + 0.55);
  const pRoofDepth = porchD + 1.45;
  const pRoofZ = -hd - porchD * 0.5 + 0.45;
  const pLeft = box(pSlopeLen, 0.22, pRoofDepth, roofMat, -(porchW * 0.28 + 0.1), beamY + gablePeakH * 0.52 + 0.12, pRoofZ);
  pLeft.rotation.z = pSlopeAng;
  const pRight = box(pSlopeLen, 0.22, pRoofDepth, roofMat, +(porchW * 0.28 + 0.1), beamY + gablePeakH * 0.52 + 0.12, pRoofZ);
  pRight.rotation.z = -pSlopeAng;
  // Porch ridge cap
  box(0.32, 0.22, pRoofDepth + 0.15, roofDarkMat, 0, beamY + gablePeakH + 0.16, pRoofZ);

  // Subtle warm point light casting golden glow onto the porch & front plaster wall
  const porchLight = new THREE.PointLight(0xffbe55, 7.5, 11, 1.8);
  porchLight.position.set(0, beamY - 0.75, -hd - 1.35);
  group.add(porchLight);

  // ------------------------------------------------------------------
  // 5. Panelled Wooden Front Door (with small 4-pane glass & brass knob)
  // ------------------------------------------------------------------
  const doorY = wallBaseY + 1.1;
  // Outer wood door casing
  box(1.56, 2.38, 0.18, darkWoodMat, 0, doorY + 0.04, -hd - 0.02);
  // Door leaf
  box(1.26, 2.18, 0.16, doorMat, 0, doorY, -hd - 0.08);
  // Small inset 4-pane window on upper door
  box(0.46, 0.46, 0.06, darkWoodMat, 0, doorY + 0.55, -hd - 0.15);
  box(0.34, 0.34, 0.05, glassMat, 0, doorY + 0.55, -hd - 0.17);
  box(0.04, 0.36, 0.06, darkWoodMat, 0, doorY + 0.55, -hd - 0.18);
  box(0.36, 0.04, 0.06, darkWoodMat, 0, doorY + 0.55, -hd - 0.18);
  // Brass doorknob
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), brassMat);
  knob.position.set(0.42, doorY - 0.08, -hd - 0.2);
  group.add(knob);

  // ------------------------------------------------------------------
  // 6. Framed Blue-Glass Windows on ALL 4 Sides
  // ------------------------------------------------------------------
  function addWindow(wx, wy, wz, alongX = true, facingSign = -1) {
    const wW = 1.35;
    const wH = 1.25;
    const winGroup = new THREE.Group();
    winGroup.position.set(wx, wy, wz);
    if (!alongX) winGroup.rotation.y = Math.PI * 0.5;
    if (facingSign > 0) winGroup.rotation.y += Math.PI;

    // Thick wood frame rails + protruding sill
    box(wW + 0.22, 0.14, 0.22, darkWoodMat, 0, wH * 0.5 + 0.02, 0, winGroup);
    box(wW + 0.34, 0.16, 0.3, woodMat, 0, -wH * 0.5 - 0.03, -0.04, winGroup);
    box(0.14, wH, 0.22, darkWoodMat, -wW * 0.5 - 0.04, 0, 0, winGroup);
    box(0.14, wH, 0.22, darkWoodMat, wW * 0.5 + 0.04, 0, 0, winGroup);
    // Blue glass pane
    box(wW, wH, 0.08, glassMat, 0, 0, 0, winGroup);
    // Center cross mullions
    box(0.07, wH, 0.14, darkWoodMat, 0, 0, -0.02, winGroup);
    box(wW, 0.07, 0.14, darkWoodMat, 0, 0, -0.02, winGroup);

    group.add(winGroup);
  }

  const winY = wallBaseY + 1.48;
  // Front (-Z): 2 windows flanking the porch
  addWindow(-2.95, winY, -hd - 0.04, true, 1);
  addWindow(2.95, winY, -hd - 0.04, true, 1);
  // Rear (+Z): 2 evenly spaced windows
  addWindow(-2.15, winY, hd + 0.04, true, -1);
  addWindow(2.15, winY, hd + 0.04, true, -1);
  // Left & Right sides: 1 centered window each
  addWindow(-hw - 0.04, winY, 0, false, -1);
  addWindow(hw + 0.04, winY, 0, false, 1);

  // ------------------------------------------------------------------
  // 7. Stacked Stone Chimney with Stepped Crown (front-right / rear-right)
  // ------------------------------------------------------------------
  const chX = 2.95;
  const chZ = 1.25;
  box(1.18, 2.55, 1.18, stoneMat, chX, eaveY + 1.45, chZ);
  // Alternating raised masonry bands
  box(1.24, 0.28, 1.24, stoneAltMat, chX, eaveY + 1.05, chZ);
  box(1.24, 0.28, 1.24, stoneAltMat, chX, eaveY + 1.85, chZ);
  // Stepped chimney crown cap
  box(1.46, 0.28, 1.46, stoneAltMat, chX, eaveY + 2.82, chZ);
  box(1.32, 0.18, 1.32, stoneDarkMat, chX, eaveY + 3.02, chZ);

  // ------------------------------------------------------------------
  // 8. Low-Poly Bushes & Rustic Wooden Side Fences (framing the cottage)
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
  addBush(-3.05, -hd - 0.85, 1.05, bushMatA);
  addBush(2.95, -hd - 0.9, 1.0, bushMatB);
  addBush(3.85, -hd - 0.72, 0.72, bushMatA);
  addBush(-hw - 0.65, -1.6, 0.88, bushMatB);
  addBush(-hw - 0.55, 2.4, 0.95, bushMatA);
  addBush(hw + 0.65, 2.35, 0.92, bushMatB);
  addBush(-3.3, hd + 0.75, 0.95, bushMatA);
  addBush(3.4, hd + 0.72, 0.98, bushMatB);

  function addFenceRun(fx, fz, dirX = 1) {
    const fGroup = new THREE.Group();
    fGroup.position.set(fx, 0, fz);
    for (let i = 0; i < 3; i++) {
      box(0.22, 1.15, 0.22, woodMat, i * 1.1 * dirX, 0.55, 0, fGroup);
    }
    box(2.55, 0.14, 0.1, darkWoodMat, 1.1 * dirX, 0.85, 0, fGroup);
    box(2.55, 0.14, 0.1, darkWoodMat, 1.1 * dirX, 0.42, 0, fGroup);
    group.add(fGroup);
  }
  addFenceRun(-hw - 0.6, 1.2, -1);
  addFenceRun(hw + 0.6, 1.2, 1);

  scene.add(group);

  // Box collider matching main house body rotation
  const cos = Math.abs(Math.cos(rotY));
  const sin = Math.abs(Math.sin(rotY));
  const cHalfX = hw * cos + hd * sin + 0.15;
  const cHalfZ = hw * sin + hd * cos + 0.15;
  const colliders = [
    {
      type: 'box',
      minX: x - cHalfX,
      maxX: x + cHalfX,
      minZ: z - cHalfZ,
      maxZ: z + cHalfZ,
    },
  ];

  return { group, colliders };
}
