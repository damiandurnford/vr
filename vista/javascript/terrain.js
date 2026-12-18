import * as THREE from 'three';

export const WORLD_RADIUS = 500;          // 500m Island Radius (cliff + beach)
export const SEA_LEVEL = 0;               // Sea level at the bottom of the cliffs / beach edge
export const CLIFF_HEIGHT_BASE = 16;      // Island plateau elevation above sea

let scene = null;

// =========================================================================
// ORGANIC ISLAND SHAPE, CLIFFS & SANDY BEACH
// =========================================================================
export function getIslandRadius(theta) {
  const r = 428
    + 22 * Math.sin(2 * theta + 0.4)
    + 15 * Math.cos(3 * theta - 0.9)
    + 10 * Math.sin(5 * theta + 1.7)
    + 5 * Math.cos(7 * theta - 0.3);
  return Math.min(WORLD_RADIUS - 32, r);
}

export const cliffOutline = [];
export const beachOutline = [];
for (let i = 0; i < 180; i++) {
  const theta = (i / 180) * Math.PI * 2;
  const rCliff = getIslandRadius(theta);
  const rBeach = rCliff + 28;
  cliffOutline.push({ x: Math.cos(theta) * rCliff, z: Math.sin(theta) * rCliff });
  beachOutline.push({ x: Math.cos(theta) * rBeach, z: Math.sin(theta) * rBeach });
}

export const VOLCANO = { x: -175, z: -155, radius: 95, height: 68, craterR: 22 };
export const LAKES = [
  { x: 125, z: 110, r: 44, depth: 19.5 },
  { x: -135, z: 145, r: 38, depth: 19.0 },
  { x: 145, z: -140, r: 34, depth: 18.8 }
];

export function getCountrysideHeight(x, z) {
  const dist = Math.hypot(x, z);
  const spawnFlatten = THREE.MathUtils.smoothstep(dist, 20, 46);

  const h1 = Math.sin(x * 0.016) * Math.cos(z * 0.014) * 11.0;
  const h2 = Math.sin(x * 0.038 + 1.3) * Math.sin(z * 0.035 + 0.7) * 4.8;
  const h3 = Math.cos((x + z) * 0.075) * 1.6;

  let h = CLIFF_HEIGHT_BASE + (h1 + h2 + h3) * spawnFlatten;

  // Volcano cone + sunken caldera crater
  const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (vDist < VOLCANO.radius) {
    const vt = 1 - THREE.MathUtils.smoothstep(vDist, VOLCANO.craterR * 0.7, VOLCANO.radius);
    const ridgeNoise = Math.sin(Math.atan2(z - VOLCANO.z, x - VOLCANO.x) * 7) * 2.2 * vt;
    h += vt * VOLCANO.height + ridgeNoise;
    if (vDist < VOLCANO.craterR) {
      const ct = 1 - THREE.MathUtils.smoothstep(vDist, 0, VOLCANO.craterR);
      h -= 20.0 * ct;
    }
  }

  // Inland lake basins dipping below sea level
  for (let i = 0; i < LAKES.length; i++) {
    const lake = LAKES[i];
    const ld = Math.hypot(x - lake.x, z - lake.z);
    if (ld < lake.r) {
      const lt = 1 - THREE.MathUtils.smoothstep(ld, 0, lake.r);
      h -= lake.depth * lt;
    }
  }

  return h;
}

export function getTerrainHeight(x, z) {
  const dist = Math.hypot(x, z);
  const theta = Math.atan2(z, x);
  const cliffR = getIslandRadius(theta);
  const beachFootR = cliffR + 6;
  const waterEdgeR = cliffR + 28;
  const inlandH = getCountrysideHeight(x, z);

  if (dist <= cliffR - 8) {
    return inlandH;
  } else if (dist < beachFootR) {
    const t = THREE.MathUtils.smoothstep(dist, cliffR - 8, beachFootR);
    const cliffNoise = Math.sin(theta * 36) * 0.7 + Math.cos(dist * 0.9) * 0.45;
    return THREE.MathUtils.lerp(inlandH, 2.6, t) + cliffNoise * (1 - Math.abs(t * 2 - 1));
  } else if (dist < waterEdgeR) {
    const t = THREE.MathUtils.smoothstep(dist, beachFootR, waterEdgeR);
    return THREE.MathUtils.lerp(2.6, SEA_LEVEL - 0.15, t);
  } else {
    const t = THREE.MathUtils.clamp((dist - waterEdgeR) / 28, 0, 1);
    return THREE.MathUtils.lerp(SEA_LEVEL - 0.15, -6.5, t);
  }
}

// =========================================================================
// ISLAND TERRAIN MESH (Countryside + Cliff Face + Sandy Beach)
// =========================================================================
function createGrassTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Neutral base so vertexColors (grass, cliff, sand) tint accurately
  cCtx.fillStyle = '#e5eae0';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, size, size);

  let s = 918273;
  const texRand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  // Soft organic patches
  for (let i = 0; i < 420; i++) {
    const x = texRand() * size;
    const y = texRand() * size;
    const rad = 8 + texRand() * 26;
    const shade = Math.floor(205 + texRand() * 42);
    const bShade = Math.floor(100 + texRand() * 55);
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox < -rad || x + ox > size + rad || y + oy < -rad || y + oy > size + rad) continue;
        cCtx.fillStyle = `rgba(${shade - 6}, ${shade}, ${shade - 10}, 0.14)`;
        cCtx.beginPath();
        cCtx.arc(x + ox, y + oy, rad, 0, Math.PI * 2);
        cCtx.fill();

        bCtx.fillStyle = `rgba(${bShade}, ${bShade}, ${bShade}, 0.18)`;
        bCtx.beginPath();
        bCtx.arc(x + ox, y + oy, rad, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  }

  // Crisp grass blade & soil grain strokes
  for (let i = 0; i < 3600; i++) {
    const x = texRand() * size;
    const y = texRand() * size;
    const len = 4 + texRand() * 11;
    const ang = (texRand() - 0.5) * 0.7;
    const bright = texRand() > 0.45;
    const cVal = bright ? Math.floor(232 + texRand() * 23) : Math.floor(172 + texRand() * 34);
    const bVal = bright ? Math.floor(165 + texRand() * 75) : Math.floor(55 + texRand() * 45);

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox < -len || x + ox > size + len || y + oy < -len || y + oy > size + len) continue;
        cCtx.strokeStyle = `rgba(${cVal - 5}, ${cVal}, ${cVal - 10}, 0.42)`;
        cCtx.lineWidth = 1.1 + texRand() * 1.1;
        cCtx.beginPath();
        cCtx.moveTo(x + ox, y + oy);
        cCtx.lineTo(x + ox + Math.sin(ang) * len, y + oy - Math.cos(ang) * len);
        cCtx.stroke();

        bCtx.strokeStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.5)`;
        bCtx.lineWidth = 1.2;
        bCtx.beginPath();
        bCtx.moveTo(x + ox, y + oy);
        bCtx.lineTo(x + ox + Math.sin(ang) * len, y + oy - Math.cos(ang) * len);
        bCtx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function buildIslandTerrain() {
  const radialSegs = 145;
  const angularSegs = 180;
  const maxMeshR = WORLD_RADIUS + 26;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cLowGrass = new THREE.Color(0x3a8436);
  const cMidGrass = new THREE.Color(0x4f9f41);
  const cHighGrass = new THREE.Color(0x78b854);
  const cCliffTop = new THREE.Color(0x7c7465);
  const cCliffRock = new THREE.Color(0x524c44);
  const cSand = new THREE.Color(0xe6cf9a);
  const cWetSand = new THREE.Color(0xc2a972);
  const cSeabed = new THREE.Color(0x2a4552);
  const cVolcanoBasalt = new THREE.Color(0x383432);
  const cVolcanoAsh = new THREE.Color(0x5c534c);
  const cVolcanoCrater = new THREE.Color(0x7a2e1d);

  const h0 = getTerrainHeight(0, 0);
  positions.push(0, h0, 0);
  colors.push(cMidGrass.r, cMidGrass.g, cMidGrass.b);
  uvs.push(0, 0);

  for (let r = 1; r <= radialSegs; r++) {
    const radius = (r / radialSegs) * maxMeshR;
    for (let a = 0; a < angularSegs; a++) {
      const theta = (a / angularSegs) * Math.PI * 2;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const y = getTerrainHeight(x, z);
      positions.push(x, y, z);
      uvs.push(x * 0.16, z * 0.16);

      const cliffR = getIslandRadius(theta);
      const beachFootR = cliffR + 6;
      const waterEdgeR = cliffR + 28;
      const vDist = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
      const col = new THREE.Color();

      if (radius > waterEdgeR + 4) {
        col.copy(cSeabed);
      } else if (radius >= beachFootR - 1) {
        const bt = THREE.MathUtils.clamp((radius - beachFootR) / (waterEdgeR - beachFootR), 0, 1);
        col.copy(cSand).lerp(cWetSand, bt);
      } else if (radius > cliffR - 7) {
        const cliffT = THREE.MathUtils.clamp((y - 2.6) / 16, 0, 1);
        col.copy(cCliffRock).lerp(cCliffTop, cliffT);
      } else if (vDist < VOLCANO.radius * 0.88 && y > 26) {
        const vt = THREE.MathUtils.clamp((y - 26) / 48, 0, 1);
        col.copy(cVolcanoAsh).lerp(cVolcanoBasalt, vt);
        if (vDist < VOLCANO.craterR * 1.15) {
          const ct = 1 - THREE.MathUtils.smoothstep(vDist, 0, VOLCANO.craterR * 1.15);
          col.lerp(cVolcanoCrater, ct * 0.75);
        }
      } else if (y < 2.2) {
        if (y < SEA_LEVEL - 0.5) col.copy(cSeabed);
        else col.copy(cSand).lerp(cWetSand, THREE.MathUtils.clamp((2.2 - y) / 2.7, 0, 1));
      } else {
        const t = THREE.MathUtils.clamp((y - 6) / 24, 0, 1);
        col.copy(cLowGrass).lerp(cMidGrass, THREE.MathUtils.clamp(t * 1.4, 0, 1));
        if (t > 0.55) col.lerp(cHighGrass, (t - 0.55) * 1.6);
      }

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let a = 0; a < angularSegs; a++) {
    const nextA = (a + 1) % angularSegs;
    indices.push(0, 1 + nextA, 1 + a);
  }

  for (let r = 1; r < radialSegs; r++) {
    const ringStart = 1 + (r - 1) * angularSegs;
    const nextRingStart = 1 + r * angularSegs;
    for (let a = 0; a < angularSegs; a++) {
      const nextA = (a + 1) % angularSegs;
      const v00 = ringStart + a;
      const v01 = ringStart + nextA;
      const v10 = nextRingStart + a;
      const v11 = nextRingStart + nextA;
      indices.push(v00, v01, v11);
      indices.push(v00, v11, v10);
    }
  }

  const terrainGeo = new THREE.BufferGeometry();
  terrainGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  terrainGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  terrainGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  terrainGeo.setIndex(indices);
  terrainGeo.computeVertexNormals();

  const { map: grassTex, bumpMap: grassBumpTex } = createGrassTextures();
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: grassTex,
    bumpMap: grassBumpTex,
    bumpScale: 0.28,
    roughness: 0.94,
    metalness: 0.02,
    flatShading: false
  });

  scene.add(new THREE.Mesh(terrainGeo, terrainMat));
}

function buildGrassTufts() {
  const bladeCountPerTuft = 5;
  const positions = [];
  const colors = [];
  const cRoot = new THREE.Color(0x285e2a);
  const cTip = new THREE.Color(0x7cc452);

  for (let b = 0; b < bladeCountPerTuft; b++) {
    const ang = (b / bladeCountPerTuft) * Math.PI * 2 + (b % 2) * 0.25;
    const ox = Math.cos(ang) * 0.09;
    const oz = Math.sin(ang) * 0.09;
    const lean = 0.14;
    const tx = ox + Math.cos(ang) * lean;
    const tz = oz + Math.sin(ang) * lean;
    const h = 0.28 + (b % 3) * 0.08;
    const w = 0.055;
    const px = -Math.sin(ang) * w;
    const pz = Math.cos(ang) * w;

    positions.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, tx, h, tz);
    colors.push(cRoot.r, cRoot.g, cRoot.b, cRoot.r, cRoot.g, cRoot.b, cTip.r, cTip.g, cTip.b);
  }

  const tuftGeo = new THREE.BufferGeometry();
  tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  tuftGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  tuftGeo.computeVertexNormals();

  const tuftMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide
  });

  const TUFT_COUNT = 3200;
  const instGrass = new THREE.InstancedMesh(tuftGeo, tuftMat, TUFT_COUNT);
  instGrass.frustumCulled = false;
  const dummy = new THREE.Object3D();

  let gs = 73319;
  const gRand = () => {
    gs = (gs * 1664525 + 1013904223) >>> 0;
    return gs / 4294967296;
  };

  let placed = 0;
  let guard = 0;
  while (placed < TUFT_COUNT && guard < TUFT_COUNT * 4) {
    guard++;
    const theta = gRand() * Math.PI * 2;
    const maxR = getIslandRadius(theta) - 9;
    const r = 2.2 + Math.sqrt(gRand()) * (maxR - 2.2);
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    if (Math.hypot(x - 8.5, z + 7.5) < 6.5) continue;
    if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.radius * 0.85) continue;

    const y = getTerrainHeight(x, z);
    if (y < 2.2 || y > 38) continue;
    dummy.position.set(x, y - 0.03, z);
    dummy.rotation.set(0, gRand() * Math.PI * 2, 0);
    dummy.scale.set(0.7 + gRand() * 0.65, 0.7 + gRand() * 0.75, 0.7 + gRand() * 0.65);
    dummy.updateMatrix();
    instGrass.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  instGrass.count = placed;
  instGrass.instanceMatrix.needsUpdate = true;
  scene.add(instGrass);
}

// =========================================================================
// ROLLING OCEAN WAVES (DOUBLE-SIDED FOR UNDERWATER VIEW)
// =========================================================================
const oceanGeo = new THREE.PlaneGeometry(2400, 2400, 130, 130);
oceanGeo.rotateX(-Math.PI / 2);
const oceanBasePos = Float32Array.from(oceanGeo.attributes.position.array);

const oceanMat = new THREE.MeshStandardMaterial({
  color: 0x0b3b5c,
  roughness: 0.14,
  metalness: 0.35,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.86,
  flatShading: false
});
const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
oceanMesh.position.y = SEA_LEVEL;

export function updateOcean(timeSec, dayFactor) {
  const pos = oceanGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = oceanBasePos[i * 3];
    const z = oceanBasePos[i * 3 + 2];
    const w1 = Math.sin(x * 0.032 + timeSec * 1.45) * 0.55;
    const w2 = Math.cos(z * 0.028 - timeSec * 1.15) * 0.42;
    const w3 = Math.sin((x + z) * 0.055 + timeSec * 2.1) * 0.22;
    pos.setY(i, w1 + w2 + w3);
  }
  pos.needsUpdate = true;
  oceanGeo.computeVertexNormals();

  oceanMat.color.setHex(0x051829).lerp(new THREE.Color(0x0f5c82), dayFactor);
}

// =========================================================================
// VOLCANO LAVA POOL, LAVA STREAMS, NIGHT GLOW HALO & RISING PLUME PARTICLES
// =========================================================================
function createLavaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#3b0b04';
  ctx.fillRect(0, 0, 256, 256);

  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0.0, '#fff2a6');
  grad.addColorStop(0.38, '#ff7a14');
  grad.addColorStop(0.75, '#d12604');
  grad.addColorStop(1.0, '#4a0c04');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Dark cooled crust plates so molten cracks pop brightly
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const rx = 8 + Math.random() * 24;
    const ry = 5 + Math.random() * 14;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.random() * Math.PI);
    ctx.fillStyle = 'rgba(32, 8, 4, 0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lavaGeo = new THREE.CircleGeometry(VOLCANO.craterR * 0.80, 32);
lavaGeo.rotateX(-Math.PI / 2);
const lavaMat = new THREE.MeshBasicMaterial({
  map: createLavaTexture(),
  color: 0xffaa66,
  fog: false
});
const lavaPool = new THREE.Mesh(lavaGeo, lavaMat);
lavaPool.position.set(VOLCANO.x, getTerrainHeight(VOLCANO.x, VOLCANO.z) + 2.4, VOLCANO.z);

// Glowing atmospheric crater halo that lights up the sky at night
function createGlowHaloTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0.0, 'rgba(255, 195, 95, 0.95)');
  g.addColorStop(0.28, 'rgba(255, 90, 20, 0.58)');
  g.addColorStop(0.62, 'rgba(210, 38, 6, 0.22)');
  g.addColorStop(1.0, 'rgba(120, 10, 0, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const volcanoHaloMat = new THREE.SpriteMaterial({
  map: createGlowHaloTexture(),
  transparent: true,
  opacity: 0.72,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  fog: false
});
const volcanoHalo = new THREE.Sprite(volcanoHaloMat);
volcanoHalo.position.set(VOLCANO.x, lavaPool.position.y + 18.0, VOLCANO.z);
volcanoHalo.scale.set(VOLCANO.craterR * 5.2, VOLCANO.craterR * 4.2, 1);

// Glowing lava streams hugging the volcano slopes down from the rim
const lavaStreamsGroup = new THREE.Group();
const lavaStreamMat = new THREE.MeshBasicMaterial({
  color: 0xff5a12,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  side: THREE.DoubleSide,
  fog: false
});
function buildLavaStreams() {
  const streamAngles = [0.35, 1.48, 2.65, 3.92, 5.15];
  const segs = 22;
  for (let s = 0; s < streamAngles.length; s++) {
    const baseAngle = streamAngles[s];
    const startR = VOLCANO.craterR * 0.78;
    const endR = VOLCANO.radius * (0.62 + (s % 2) * 0.14);
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const r = THREE.MathUtils.lerp(startR, endR, t);
      const wiggle = Math.sin(t * 7.5 + s * 2.1) * (0.06 + t * 0.04);
      const a = baseAngle + wiggle;
      const cx = VOLCANO.x + Math.cos(a) * r;
      const cz = VOLCANO.z + Math.sin(a) * r;
      const w = (1.6 + Math.sin(t * Math.PI) * 1.9) * (1 - t * 0.35);
      const px = -Math.sin(a) * w;
      const pz = Math.cos(a) * w;
      const yL = getTerrainHeight(cx - px, cz - pz) + 0.55;
      const yR = getTerrainHeight(cx + px, cz + pz) + 0.55;
      positions.push(cx - px, yL, cz - pz, cx + px, yR, cz + pz);
      if (i < segs) {
        const idx = i * 2;
        indices.push(idx, idx + 1, idx + 3, idx, idx + 3, idx + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    lavaStreamsGroup.add(new THREE.Mesh(g, lavaStreamMat));
  }
}
buildLavaStreams();

const volcanoLight = new THREE.PointLight(0xff4e08, 35.0, 260, 1.35);
volcanoLight.position.set(VOLCANO.x, lavaPool.position.y + 10.0, VOLCANO.z);

const PLUME_COUNT = 130;
const plumePositions = new Float32Array(PLUME_COUNT * 3);
const plumeData = [];
for (let i = 0; i < PLUME_COUNT; i++) {
  const ang = Math.random() * Math.PI * 2;
  const rad = Math.random() * 9.5;
  const life = Math.random();
  plumeData.push({ ang, rad, speed: 0.22 + Math.random() * 0.36, life });
  plumePositions[i * 3] = VOLCANO.x + Math.cos(ang) * rad;
  plumePositions[i * 3 + 1] = lavaPool.position.y + life * 72;
  plumePositions[i * 3 + 2] = VOLCANO.z + Math.sin(ang) * rad;
}
const plumeGeo = new THREE.BufferGeometry();
plumeGeo.setAttribute('position', new THREE.BufferAttribute(plumePositions, 3));
const plumeMat = new THREE.PointsMaterial({
  color: 0xff8a2b,
  size: 2.35,
  transparent: true,
  opacity: 0.85,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  fog: false
});
const plumePoints = new THREE.Points(plumeGeo, plumeMat);

export function updateVolcanoPlume(dt, elapsedSec, dayFactor = 1.0) {
  const nightFactor = 1 - THREE.MathUtils.clamp(dayFactor, 0, 1);
  const pulse = Math.sin(elapsedSec * 5.2) * 0.14 + Math.cos(elapsedSec * 11.7) * 0.08;

  const pos = plumeGeo.attributes.position;
  for (let i = 0; i < PLUME_COUNT; i++) {
    const p = plumeData[i];
    p.life += dt * p.speed;
    if (p.life >= 1.0) {
      p.life = 0;
      p.ang = Math.random() * Math.PI * 2;
      p.rad = Math.random() * 8.5;
    }
    const spread = p.rad + p.life * 22.0;
    const a = p.ang + p.life * 1.55;
    pos.setXYZ(
      i,
      VOLCANO.x + Math.cos(a) * spread,
      lavaPool.position.y + 1.5 + p.life * 76.0,
      VOLCANO.z + Math.sin(a) * spread
    );
  }
  pos.needsUpdate = true;

  lavaPool.rotation.y += dt * 0.06;
  lavaMat.color.setHex(0xff6b22).lerp(new THREE.Color(0xffe099), nightFactor * 0.55 + Math.max(0, pulse));
  lavaStreamMat.opacity = THREE.MathUtils.lerp(0.35, 0.96, nightFactor) + pulse * 0.12;
  lavaStreamMat.color.setHex(0xd93806).lerp(new THREE.Color(0xff9b33), nightFactor * 0.72 + pulse * 0.25);
  volcanoHaloMat.opacity = THREE.MathUtils.lerp(0.18, 0.88, nightFactor) + pulse * 0.14;
  const haloScale = 1 + pulse * 0.18 + nightFactor * 0.25;
  volcanoHalo.scale.set(VOLCANO.craterR * 5.2 * haloScale, VOLCANO.craterR * 4.2 * haloScale, 1);
  plumeMat.opacity = THREE.MathUtils.lerp(0.55, 0.95, nightFactor);
  volcanoLight.intensity = THREE.MathUtils.lerp(14.0, 95.0, nightFactor) * (1 + pulse * 0.85);
}

// =========================================================================
// UNDERWATER LIFE: SWIMMING FISH, RISING BUBBLES, SEABED ROCKS & CORAL
// =========================================================================
const fishList = [];
const BUBBLE_COUNT = 120;
const bubblePositions = new Float32Array(BUBBLE_COUNT * 3);
const bubbleData = [];
let bubbleGeo = null;

function buildUnderwaterWorld() {
  let us = 55109;
  const uRand = () => {
    us = (us * 1664525 + 1013904223) >>> 0;
    return us / 4294967296;
  };

  const seabedRockMat = new THREE.MeshStandardMaterial({ color: 0x3b4d59, roughness: 0.9, flatShading: true });
  const coralMats = [
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.75, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xfb923c, roughness: 0.75, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.75, flatShading: true })
  ];

  for (let i = 0; i < 90; i++) {
    const theta = uRand() * Math.PI * 2;
    const waterEdgeR = getIslandRadius(theta) + 28;
    const r = waterEdgeR + 6 + uRand() * (WORLD_RADIUS - waterEdgeR - 14);
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const y = getTerrainHeight(x, z);
    const scale = 0.55 + uRand() * 1.15;
    const isCoral = uRand() > 0.55;
    const mesh = new THREE.Mesh(
      isCoral ? new THREE.IcosahedronGeometry(scale * 0.65, 0) : new THREE.DodecahedronGeometry(scale, 0),
      isCoral ? coralMats[Math.floor(uRand() * coralMats.length)] : seabedRockMat
    );
    mesh.position.set(x, y + scale * 0.3, z);
    mesh.rotation.set(uRand() * 0.5, uRand() * Math.PI * 2, uRand() * 0.5);
    scene.add(mesh);
  }

  // 30 Swimming Fish (ocean + lakes)
  const fishColors = [0x38bdf8, 0xfbbf24, 0xfb7185, 0x34d399];
  for (let i = 0; i < 30; i++) {
    let cx, cz, orbitR;
    if (i < 9) {
      const lake = LAKES[i % LAKES.length];
      cx = lake.x;
      cz = lake.z;
      orbitR = 6 + uRand() * (lake.r * 0.42);
    } else {
      const theta = uRand() * Math.PI * 2;
      const r = getIslandRadius(theta) + 38 + uRand() * 45;
      cx = Math.cos(theta) * r;
      cz = Math.sin(theta) * r;
      orbitR = 8 + uRand() * 14;
    }
    const fishGroup = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: fishColors[i % fishColors.length], roughness: 0.45, flatShading: true });
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.52, 6), fMat);
    body.rotation.x = Math.PI / 2;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), fMat);
    tail.rotation.x = -Math.PI / 2;
    tail.position.z = -0.32;
    fishGroup.add(body, tail);
    scene.add(fishGroup);

    fishList.push({
      mesh: fishGroup,
      cx,
      cz,
      orbitR,
      depth: SEA_LEVEL - (1.2 + uRand() * 2.2),
      angle: uRand() * Math.PI * 2,
      speed: (0.35 + uRand() * 0.45) * (uRand() > 0.5 ? 1 : -1),
      phase: uRand() * Math.PI * 2
    });
  }

  // 120 Rising Underwater Bubbles
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    let bx, bz;
    if (i < 30) {
      const lake = LAKES[i % LAKES.length];
      const a = uRand() * Math.PI * 2;
      const lr = uRand() * lake.r * 0.5;
      bx = lake.x + Math.cos(a) * lr;
      bz = lake.z + Math.sin(a) * lr;
    } else {
      const a = uRand() * Math.PI * 2;
      const r = getIslandRadius(a) + 30 + uRand() * 75;
      bx = Math.cos(a) * r;
      bz = Math.sin(a) * r;
    }
    const floorY = getTerrainHeight(bx, bz);
    const life = uRand();
    bubbleData.push({ bx, bz, floorY, speed: 0.4 + uRand() * 0.5, life, phase: uRand() * Math.PI * 2 });
    bubblePositions[i * 3] = bx;
    bubblePositions[i * 3 + 1] = THREE.MathUtils.lerp(floorY, SEA_LEVEL - 0.1, life);
    bubblePositions[i * 3 + 2] = bz;
  }
  bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePositions, 3));
  const bubbleMat = new THREE.PointsMaterial({
    color: 0xe0f7ff,
    size: 0.14,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  scene.add(new THREE.Points(bubbleGeo, bubbleMat));
}

export function updateUnderwater(dt, elapsedSec) {
  for (let i = 0; i < fishList.length; i++) {
    const f = fishList[i];
    f.angle += f.speed * dt;
    const x = f.cx + Math.cos(f.angle) * f.orbitR;
    const z = f.cz + Math.sin(f.angle) * f.orbitR;
    const y = f.depth + Math.sin(elapsedSec * 2.0 + f.phase) * 0.28;
    f.mesh.position.set(x, y, z);
    f.mesh.rotation.y = -f.angle + (f.speed > 0 ? 0 : Math.PI);
  }

  const pos = bubbleGeo.attributes.position;
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const b = bubbleData[i];
    b.life += dt * b.speed * 0.35;
    if (b.life >= 1.0) b.life = 0;
    const y = THREE.MathUtils.lerp(b.floorY + 0.15, SEA_LEVEL - 0.08, b.life);
    pos.setXYZ(
      i,
      b.bx + Math.sin(elapsedSec * 2.5 + b.phase) * 0.18,
      y,
      b.bz + Math.cos(elapsedSec * 2.1 + b.phase) * 0.18
    );
  }
  pos.needsUpdate = true;
}

// =========================================================================
// OBSTACLES: ROCKS, PLANTS & OAK TREES (WITH COLLISION)
// =========================================================================
export const colliders = [];
export const oakPlacements = [];

let seed = 42197;
export function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

const rockMats = [
  new THREE.MeshStandardMaterial({ color: 0x6e757d, roughness: 0.92, flatShading: true }),
  new THREE.MeshStandardMaterial({ color: 0x565c63, roughness: 0.94, flatShading: true })
];
const plantMat = new THREE.MeshStandardMaterial({ color: 0x3f9142, roughness: 0.85, flatShading: true });
const flowerMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.7, flatShading: true });

function addRock(x, z) {
  const y = getTerrainHeight(x, z);
  const scale = 0.75 + rand() * 1.5;
  const geo = new THREE.DodecahedronGeometry(scale, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(
      i,
      pos.getX(i) * (0.85 + rand() * 0.35),
      pos.getY(i) * (0.65 + rand() * 0.35),
      pos.getZ(i) * (0.85 + rand() * 0.35)
    );
  }
  geo.computeVertexNormals();
  const rock = new THREE.Mesh(geo, rockMats[Math.floor(rand() * rockMats.length)]);
  rock.position.set(x, y + scale * 0.38, z);
  rock.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
  scene.add(rock);

  colliders.push({ x, z, radius: scale * 0.92, type: 'rock' });
}

function addPlant(x, z) {
  const y = getTerrainHeight(x, z);
  const scale = 0.65 + rand() * 0.7;
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const clumps = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < clumps; i++) {
    const r = (0.46 + rand() * 0.3) * scale;
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), plantMat);
    const ang = (i / clumps) * Math.PI * 2 + rand() * 0.5;
    const off = r * 0.55;
    bush.position.set(Math.cos(ang) * off, r * 0.72, Math.sin(ang) * off);
    group.add(bush);
  }

  if (rand() > 0.45) {
    const bud = new THREE.Mesh(new THREE.OctahedronGeometry(0.16 * scale, 0), flowerMat);
    bud.position.set(0, 0.95 * scale, 0);
    group.add(bud);
  }

  scene.add(group);
  colliders.push({ x, z, radius: 0.74 * scale, type: 'plant' });
}

function scatterWorldObjects() {
  const tryPlace = (minDistFromCenter, minSpacing, fn) => {
    for (let attempt = 0; attempt < 25; attempt++) {
      const theta = rand() * Math.PI * 2;
      const cliffR = getIslandRadius(theta) - 10;
      const r = minDistFromCenter + Math.sqrt(rand()) * (cliffR - minDistFromCenter);
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.radius * 0.85) continue;
      const h = getTerrainHeight(x, z);
      if (h < 2.2 || h > 38) continue;

      let blocked = false;
      for (let i = 0; i < colliders.length; i++) {
        const c = colliders[i];
        if (Math.hypot(x - c.x, z - c.z) < c.radius + minSpacing) {
          blocked = true;
          break;
        }
      }
      if (!blocked) {
        fn(x, z);
        return;
      }
    }
  };

  for (let i = 0; i < 380; i++) {
    tryPlace(22, 4.4, (x, z) => {
      const scale = 0.85 + rand() * 0.55;
      const rotY = rand() * Math.PI * 2;
      oakPlacements.push({ x, z, scale, rotY });
      colliders.push({ x, z, radius: 0.65 * scale, type: 'tree' });
    });
  }
  for (let i = 0; i < 260; i++) tryPlace(20, 2.6, addRock);
  for (let i = 0; i < 320; i++) tryPlace(19, 2.0, addPlant);
}


export function initTerrain(targetScene) {
  scene = targetScene;
  buildIslandTerrain();
  buildGrassTufts();
  scene.add(oceanMesh);
  scene.add(lavaPool);
  scene.add(lavaStreamsGroup);
  scene.add(volcanoHalo);
  scene.add(volcanoLight);
  scene.add(plumePoints);
  buildUnderwaterWorld();
  scatterWorldObjects();
}
