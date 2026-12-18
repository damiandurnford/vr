import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  WORLD_RADIUS,
  SEA_LEVEL,
  CLIFF_HEIGHT_BASE,
  cliffOutline,
  beachOutline,
  VOLCANO,
  LAKES,
  CENTRAL_LAKE,
  RIVERS,
  HOUSES,
  TOWN_WALL,
  PATHS,
  BRIDGES,
  SNOW_PEAKS,
  isInRiver,
  colliders,
  oakPlacements,
  rand,
  getTerrainHeight,
  initTerrain,
  getBridgeDeckY,
  updateOcean,
  updateVolcanoPlume,
  updateUnderwater
} from './terrain.js?v=0.48';
import {
  cottagePos,
  loadCottage,
  updateCottageFireplace,
  updateCottageDoor,
  updateCottageChest,
  setCottageInside,
  applyCottagePhysics
} from './cottage.js?v=0.48';
import { updateHouseDoors, applyHousesPhysics } from './houses.js?v=0.48';
import { updateLighthouse, applyLighthousePhysics } from './lighthouse.js?v=0.48';

// =========================================================================
// WORLD CONFIGURATION
// =========================================================================
const PLAYER_RADIUS = 0.45;        // Collision radius for player
const EYE_HEIGHT = 1.65;           // Desktop standing camera eye height
const SEATED_EYE_HEIGHT = 1.08;    // Desktop seated camera eye height
const SEATED_VR_OFFSET = 0.55;     // VR seated rig height boost
const PLAYER_HEIGHT = 1.75;        // Reference player height (~1.75m)
const MOVE_SPEED = 9.0;            // Walking speed (m/s)
const UNDERWATER_SPEED_MULT = 0.48;// Slower movement underwater
const SNAP_TURN_RAD = THREE.MathUtils.degToRad(15); // Locked 15° snap turn
const JUMP_VELOCITY = 7.6;         // Jump impulse (m/s)
const GRAVITY = 18.0;              // Gravity (m/s^2)
const DAY_CYCLE_SECONDS = 600.0;   // Full Sun & Moon cycle duration (seconds, 10 min)

const assetStatusEl = document.getElementById('asset-status');
const assetErrors = [];
function reportAssetError(name, err) {
  console.error(`Asset error (${name}):`, err);
  const stackLine = err?.stack ? ` (${err.stack.split('\n')[1]?.trim() || ''})` : '';
  assetErrors.push(`${name}: ${err?.message || err?.status || 'load failed'}${stackLine}`);
  assetStatusEl.textContent = assetErrors.join(' | ');
  assetStatusEl.style.display = 'block';
}

async function loadGLTFNoCache(url, onLoad, name) {
  try {
    const res = await fetch(url, { cache: 'reload' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    const magic = new TextDecoder().decode(new Uint8Array(buf, 0, Math.min(4, buf.byteLength)));
    if (magic !== 'glTF') {
      const preview = new TextDecoder().decode(new Uint8Array(buf, 0, Math.min(80, buf.byteLength)));
      throw new Error(`Not GLB (${buf.byteLength}B): ${preview}`);
    }
    gltfLoader.parse(buf, './', onLoad, (err) => reportAssetError(name, err));
  } catch (err) {
    reportAssetError(name, err);
  }
}

// =========================================================================
// RENDERER, SCENE, CAMERA & PLAYER RIG
// =========================================================================
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x70c4ff);
scene.fog = new THREE.FogExp2(0x70c4ff, 0.0021);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.05, 1800);

const playerRig = new THREE.Group();
scene.add(playerRig);
playerRig.add(camera);
initTerrain(scene);

let desktopYaw = 0;
let desktopPitch = 0;


// =========================================================================
// GLB ASSETS: OAKTREE.GLB (INSTANCED), CAMPFIRE.GLB (ANIMATED), COTTAGE.GLB
// =========================================================================
const gltfLoader = new GLTFLoader();
const mixers = [];

// 1. Oak Tree
loadGLTFNoCache(
  './assets/oaktree.glb',
  (gltf) => {
    try {
      const root = gltf.scene;
      root.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const targetHeight = 9.0;
      const normScale = targetHeight / Math.max(size.y, 0.001);
      const normMatrix = new THREE.Matrix4()
        .makeScale(normScale, normScale, normScale)
        .multiply(new THREE.Matrix4().makeTranslation(-center.x, -box.min.y, -center.z));

      const dummy = new THREE.Object3D();

      root.traverse((child) => {
        if (!child.isMesh) return;

        const geom = child.geometry.clone();
        const localMatrix = new THREE.Matrix4().multiplyMatrices(normMatrix, child.matrixWorld);
        geom.applyMatrix4(localMatrix);
        geom.computeBoundingSphere();

        const mat = Array.isArray(child.material) ? child.material[0].clone() : child.material.clone();
        if (mat.transparent) {
          mat.alphaTest = 0.35;
          mat.transparent = false;
          mat.side = THREE.DoubleSide;
        }

        const instMesh = new THREE.InstancedMesh(geom, mat, oakPlacements.length);
        instMesh.frustumCulled = false;

        for (let i = 0; i < oakPlacements.length; i++) {
          const p = oakPlacements[i];
          const y = getTerrainHeight(p.x, p.z) - 0.15;
          dummy.position.set(p.x, y, p.z);
          dummy.rotation.set(0, p.rotY, 0);
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          instMesh.setMatrixAt(i, dummy.matrix);
        }
        instMesh.instanceMatrix.needsUpdate = true;
        scene.add(instMesh);
      });
    } catch (err) {
      reportAssetError('oaktree.glb', err);
    }
  },
  'oaktree.glb'
);

// 2. Campfire in the centre of the Map (0, 0), placed into the ground, looping flame + light
const campfirePos = { x: 0, z: 0 };
const campfireGroundY = getTerrainHeight(campfirePos.x, campfirePos.z);

const fireLight = new THREE.PointLight(0xff7b29, 3.0, 40, 1.5);
fireLight.position.set(campfirePos.x, campfireGroundY - 2.8, campfirePos.z);
scene.add(fireLight);

// Floating campfire embers rising into the night sky
const EMBER_COUNT = 48;
const emberPositions = new Float32Array(EMBER_COUNT * 3);
const emberData = [];
for (let i = 0; i < EMBER_COUNT; i++) {
  const angle = Math.random() * Math.PI * 2;
  const rad = Math.random() * 0.42;
  const life = Math.random();
  emberData.push({
    angle,
    rad,
    speed: 0.65 + Math.random() * 0.95,
    swirl: (Math.random() - 0.5) * 2.2,
    phase: Math.random() * Math.PI * 2,
    life
  });
  emberPositions[i * 3] = campfirePos.x + Math.cos(angle) * rad;
  emberPositions[i * 3 + 1] = campfireGroundY + 0.3 + life * 3.2;
  emberPositions[i * 3 + 2] = campfirePos.z + Math.sin(angle) * rad;
}
const emberGeo = new THREE.BufferGeometry();
emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
const emberMat = new THREE.PointsMaterial({
  color: 0xff8c2a,
  size: 0.085,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});
const emberPoints = new THREE.Points(emberGeo, emberMat);
scene.add(emberPoints);

function updateEmbers(dt, elapsedSec) {
  const pos = emberGeo.attributes.position;
  for (let i = 0; i < EMBER_COUNT; i++) {
    const e = emberData[i];
    e.life += dt * e.speed * 0.35;
    if (e.life >= 1.0) {
      e.life = 0;
      e.angle = Math.random() * Math.PI * 2;
      e.rad = Math.random() * 0.38;
    }
    const y = campfireGroundY + 0.35 + e.life * 3.4;
    const drift = e.rad + e.life * 0.45;
    const a = e.angle + e.swirl * e.life + Math.sin(elapsedSec * 2.2 + e.phase) * 0.25;
    pos.setXYZ(
      i,
      campfirePos.x + Math.cos(a) * drift,
      y,
      campfirePos.z + Math.sin(a) * drift
    );
  }
  pos.needsUpdate = true;
}

loadGLTFNoCache(
  './assets/campfire.glb',
  (gltf) => {
    try {
      const fireRoot = gltf.scene;
      fireRoot.updateMatrixWorld(true);

      const baseMesh = fireRoot.getObjectByName('Campfire') || fireRoot;
      const box = new THREE.Box3().setFromObject(baseMesh);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxHoriz = Math.max(size.x, size.z, 0.001);
      const scale = 1.8 / maxHoriz;

      // Keep campfire.glb natural QuickLook colors without emissive override

      const fireWrapper = new THREE.Group();
      fireRoot.scale.setScalar(scale);
      fireRoot.position.set(
        -center.x * scale,
        -box.min.y * scale - 0.08,
        -center.z * scale
      );
      fireWrapper.add(fireRoot);
      fireWrapper.position.set(campfirePos.x, campfireGroundY, campfirePos.z);
      scene.add(fireWrapper);

      if (gltf.animations && gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(fireRoot);
        for (const clip of gltf.animations) {
          const action = mixer.clipAction(clip);
          action.setLoop(THREE.LoopRepeat, Infinity);
          action.play();
        }
        mixers.push(mixer);
      }

      colliders.push({ x: campfirePos.x, z: campfirePos.z, radius: 1.0, type: 'campfire' });
    } catch (err) {
      reportAssetError('campfire.glb', err);
    }
  },
  'campfire.glb'
);

// 3. Cottage closer to the campfire — cottage.glb placed directly over the enterable interior shell

const campSeats = [];
(function buildCampfireSeats() {
  const texLoader = new THREE.TextureLoader();

  // Right third of woodtextures.jpg: X-braced wooden crate
  const crateTex = texLoader.load('./assets/woodtextures.jpg');
  crateTex.colorSpace = THREE.SRGBColorSpace;
  crateTex.wrapS = THREE.ClampToEdgeWrapping;
  crateTex.wrapT = THREE.ClampToEdgeWrapping;
  crateTex.repeat.set(1 / 3, 1);
  crateTex.offset.set(2 / 3, 0);

  // Middle third of woodtextures.jpg: dark tree bark
  const barkTex = texLoader.load('./assets/woodtextures.jpg');
  barkTex.colorSpace = THREE.SRGBColorSpace;
  barkTex.wrapS = THREE.ClampToEdgeWrapping;
  barkTex.wrapT = THREE.ClampToEdgeWrapping;
  barkTex.repeat.set(1 / 3, 1);
  barkTex.offset.set(1 / 3, 0);

  // Procedural concentric ring texture for top/bottom of upright log
  const ringCanvas = document.createElement('canvas');
  ringCanvas.width = 256;
  ringCanvas.height = 256;
  const rctx = ringCanvas.getContext('2d');
  rctx.fillStyle = '#a4774c';
  rctx.fillRect(0, 0, 256, 256);
  for (let r = 122; r >= 6; r -= 7) {
    rctx.beginPath();
    rctx.arc(128, 128, r, 0, Math.PI * 2);
    rctx.strokeStyle = r % 14 === 0 ? '#7d5533' : '#bc8f61';
    rctx.lineWidth = r > 110 ? 10 : 2.5;
    rctx.stroke();
  }
  rctx.beginPath();
  rctx.arc(128, 128, 123, 0, Math.PI * 2);
  rctx.strokeStyle = '#3b281a';
  rctx.lineWidth = 10;
  rctx.stroke();
  const ringTex = new THREE.CanvasTexture(ringCanvas);
  ringTex.colorSpace = THREE.SRGBColorSpace;

  // Sittable wooden crate
  const crateX = campfirePos.x - 1.95;
  const crateZ = campfirePos.z + 1.15;
  const crateY = getTerrainHeight(crateX, crateZ);
  const crateH = 0.56;
  const crateW = 0.68;
  const crateMat = new THREE.MeshStandardMaterial({
    map: crateTex,
    roughness: 0.88,
    metalness: 0.04,
  });
  const crateMesh = new THREE.Mesh(new THREE.BoxGeometry(crateW, crateH, crateW), crateMat);
  crateMesh.position.set(crateX, crateY + crateH * 0.5 - 0.03, crateZ);
  crateMesh.rotation.y = Math.atan2(campfirePos.x - crateX, campfirePos.z - crateZ) + 0.22;
  crateMesh.castShadow = true;
  crateMesh.receiveShadow = true;
  scene.add(crateMesh);
  colliders.push({ x: crateX, z: crateZ, r: 0.42 });
  campSeats.push({
    x: crateX,
    z: crateZ,
    topY: crateY + crateH - 0.03,
    yaw: Math.atan2(crateX - campfirePos.x, crateZ - campfirePos.z),
  });

  // Sittable upright wooden log
  const logX = campfirePos.x + 1.85;
  const logZ = campfirePos.z + 1.35;
  const logY = getTerrainHeight(logX, logZ);
  const logH = 0.56;
  const logGeo = new THREE.CylinderGeometry(0.28, 0.31, logH, 18);
  const barkMat = new THREE.MeshStandardMaterial({
    map: barkTex,
    roughness: 0.94,
    metalness: 0.02,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    map: ringTex,
    roughness: 0.85,
    metalness: 0.02,
  });
  const logMesh = new THREE.Mesh(logGeo, [barkMat, ringMat, ringMat]);
  logMesh.position.set(logX, logY + logH * 0.5 - 0.03, logZ);
  logMesh.castShadow = true;
  logMesh.receiveShadow = true;
  scene.add(logMesh);
  colliders.push({ x: logX, z: logZ, r: 0.34 });
  campSeats.push({
    x: logX,
    z: logZ,
    topY: logY + logH - 0.03,
    yaw: Math.atan2(logX - campfirePos.x, logZ - campfirePos.z),
  });
})();

// 3. Cottage — loaded & built via cottage.js
loadCottage(scene, gltfLoader, getTerrainHeight, PLAYER_HEIGHT, reportAssetError, (spawn) => {
  if (!spawn) return;
  setCottageInside(true);
  playerRig.position.set(spawn.x, spawn.y, spawn.z);
  desktopYaw = spawn.yaw;
  desktopPitch = -0.08;
});

// =========================================================================
// SKY: SUN, MOON, STARS & DAY/NIGHT LIGHTING CYCLE
// =========================================================================
const hemiLight = new THREE.HemisphereLight(0xaad8ff, 0x3b5e2b, 0.9);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff5d6, 1.8);
scene.add(sunLight);

const moonLight = new THREE.DirectionalLight(0xa5c8ff, 0.55);
scene.add(moonLight);

const sunMesh = new THREE.Mesh(
  new THREE.SphereGeometry(22, 24, 24),
  new THREE.MeshBasicMaterial({ color: 0xfff3b0, fog: false })
);
scene.add(sunMesh);

const moonMesh = new THREE.Mesh(
  new THREE.SphereGeometry(16, 24, 24),
  new THREE.MeshBasicMaterial({ color: 0xe2eeff, fog: false })
);
scene.add(moonMesh);

const starCount = 900;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const u = rand();
  const v = rand();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = 950;
  starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  starPositions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) + 25;
  starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.8, transparent: true, opacity: 0, fog: false });
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

const daySkyColor = new THREE.Color(0x70c4ff);
const duskSkyColor = new THREE.Color(0xf97316);
const nightSkyColor = new THREE.Color(0x030612);
const currentSkyColor = new THREE.Color();

const dayGroundColor = new THREE.Color(0x4b7738);
const nightGroundColor = new THREE.Color(0x060b14);
const timeLabelEl = document.getElementById('time-label');

let cycleTime = DAY_CYCLE_SECONDS * 0.28;
let currentDayFactor = 1.0;

function updateSunAndMoon(dt, elapsedSec) {
  cycleTime = (cycleTime + dt) % DAY_CYCLE_SECONDS;
  const angle = (cycleTime / DAY_CYCLE_SECONDS) * Math.PI * 2;
  const orbitR = 780;

  const sunX = Math.cos(angle) * orbitR;
  const sunY = Math.sin(angle) * orbitR;
  const sunZ = -220;
  sunMesh.position.set(sunX, sunY, sunZ);
  sunLight.position.set(sunX, sunY, sunZ);

  const moonX = -sunX;
  const moonY = -sunY;
  const moonZ = 220;
  moonMesh.position.set(moonX, moonY, moonZ);
  moonLight.position.set(moonX, moonY, moonZ);

  const sunElev = Math.sin(angle);
  const dayFactor = THREE.MathUtils.clamp((sunElev + 0.12) / 0.55, 0, 1);
  currentDayFactor = dayFactor;
  const twilightFactor = THREE.MathUtils.clamp(1 - Math.abs(sunElev) * 4.5, 0, 1);

  currentSkyColor.copy(nightSkyColor).lerp(daySkyColor, dayFactor);
  currentSkyColor.lerp(duskSkyColor, twilightFactor * 0.65);
  scene.background.copy(currentSkyColor);
  scene.fog.color.copy(currentSkyColor);
  scene.fog.density = THREE.MathUtils.lerp(0.0036, 0.0017, dayFactor);

  sunLight.intensity = Math.max(0, sunElev) * 2.2 + twilightFactor * 0.35;
  moonLight.intensity = sunElev < 0.05 ? THREE.MathUtils.clamp(-sunElev + 0.05, 0, 1) * 0.85 : 0;
  hemiLight.intensity = THREE.MathUtils.lerp(0.08, 0.95, dayFactor);
  hemiLight.color.copy(nightSkyColor).lerp(daySkyColor, dayFactor);
  hemiLight.groundColor.copy(nightGroundColor).lerp(dayGroundColor, dayFactor);

  const flicker = 0.82
    + Math.sin(elapsedSec * 14.3) * 0.12
    + Math.sin(elapsedSec * 23.7) * 0.08
    + Math.cos(elapsedSec * 37.1) * 0.05;
  const fireBase = THREE.MathUtils.lerp(16.0, 2.5, dayFactor);
  fireLight.intensity = fireBase * flicker;
  fireLight.position.x = campfirePos.x + Math.sin(elapsedSec * 19.0) * 0.04;
  fireLight.position.z = campfirePos.z + Math.cos(elapsedSec * 17.0) * 0.04;
  updateCottageFireplace(elapsedSec);

  starMat.opacity = THREE.MathUtils.clamp((-sunElev - 0.05) * 2.2, 0, 0.95);
  stars.rotation.y += dt * 0.004;

  sunMesh.visible = sunY > -40;
  moonMesh.visible = moonY > -40;

  if (timeLabelEl) {
    if (sunElev > 0.2) timeLabelEl.textContent = 'Day';
    else if (sunElev > -0.15) timeLabelEl.textContent = Math.cos(angle) > 0 ? 'Dawn' : 'Dusk';
    else timeLabelEl.textContent = 'Night';
  }
}

// =========================================================================
// ARTICULATED VR HANDS — MINIMAL ROUNDED-SQUARE PALM + FINGERS & THUMB
// Local WebXR grip space: -Z forward, +Y thumb-up, +sign*X dorsal/knuckles
// =========================================================================
function createArticulatedHand(handedness) {
  const sign = handedness === 'left' ? -1 : 1;
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe6b898,
    emissive: 0x26160d,
    emissiveIntensity: 0.22,
    roughness: 0.58,
    metalness: 0.02
  });

  const handGroup = new THREE.Group();
  handGroup.scale.setScalar(1.38); // Larger, more readable VR hands
  handGroup.rotation.z = sign * (Math.PI / 2); // Rotate 90° inward toward center
  root.add(handGroup);

  // Rounded-square palm connecting to the very base of all 4 fingers and thumb
  const palmShape = new THREE.Shape();
  const hw = 0.029; // half-width (Z span)
  const hh = 0.029; // half-height (Y span)
  const cr = 0.011; // corner radius
  palmShape.moveTo(-hw + cr, -hh);
  palmShape.lineTo(hw - cr, -hh);
  palmShape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  palmShape.lineTo(hw, hh - cr);
  palmShape.quadraticCurveTo(hw, hh, hw - cr, hh);
  palmShape.lineTo(-hw + cr, hh);
  palmShape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  palmShape.lineTo(-hw, -hh + cr);
  palmShape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);

  const palmGeo = new THREE.ExtrudeGeometry(palmShape, {
    depth: 0.010,
    bevelEnabled: true,
    bevelThickness: 0.0055,
    bevelSize: 0.0055,
    bevelSegments: 4,
    curveSegments: 8
  });
  palmGeo.rotateY(Math.PI / 2);
  palmGeo.center();

  const palm = new THREE.Mesh(palmGeo, skinMat);
  palm.position.set(sign * 0.020, -0.010, 0.026);
  palm.rotation.x = THREE.MathUtils.degToRad(-21);
  handGroup.add(palm);

  // Builds a finger pointing along -Z where +sign*rotation.y ALWAYS curls inward toward the palm
  function buildFinger(radius, l1, l2, l3) {
    const base = new THREE.Group();
    const j1 = new THREE.Group();
    const j2 = new THREE.Group();
    const j3 = new THREE.Group();

    const k1 = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.02, 10, 8), skinMat);
    j1.add(k1);
    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.90, radius, l1, 10), skinMat);
    seg1.rotation.x = -Math.PI / 2;
    seg1.position.z = -l1 * 0.5;
    j1.add(seg1);

    j2.position.z = -l1;
    const k2 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.90, 10, 8), skinMat);
    j2.add(k2);
    const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.80, radius * 0.90, l2, 10), skinMat);
    seg2.rotation.x = -Math.PI / 2;
    seg2.position.z = -l2 * 0.5;
    j2.add(seg2);

    j3.position.z = -l2;
    const k3 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.80, 10, 8), skinMat);
    j3.add(k3);
    const seg3 = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.64, radius * 0.80, l3, 10), skinMat);
    seg3.rotation.x = -Math.PI / 2;
    seg3.position.z = -l3 * 0.5;
    j3.add(seg3);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.64, 10, 8), skinMat);
    tip.position.z = -l3;
    j3.add(tip);

    j2.add(j3);
    j1.add(j2);
    base.add(j1);
    handGroup.add(base);
    return { base, j1, j2, j3 };
  }

  // Fingers anchored right at the front edge of the rounded square palm, pointing forward (-Z)
  const indexFinger = buildFinger(0.0072, 0.032, 0.021, 0.015);
  indexFinger.base.position.set(sign * 0.022, 0.011, -0.014);
  indexFinger.base.rotation.set(0.04, 0, 0);

  const middleFinger = buildFinger(0.0076, 0.035, 0.023, 0.016);
  middleFinger.base.position.set(sign * 0.022, -0.007, -0.009);
  middleFinger.base.rotation.set(0.02, 0, 0);

  const ringFinger = buildFinger(0.0070, 0.031, 0.021, 0.015);
  ringFinger.base.position.set(sign * 0.021, -0.024, -0.002);
  ringFinger.base.rotation.set(-0.02, 0, 0);

  const pinkyFinger = buildFinger(0.0061, 0.024, 0.017, 0.013);
  pinkyFinger.base.position.set(sign * 0.019, -0.039, 0.005);
  pinkyFinger.base.rotation.set(-0.05, 0, 0);

  // Thumb anchored at the top edge of the rounded square palm
  const thumb = buildFinger(0.0082, 0.024, 0.019, 0.015);
  thumb.base.position.set(sign * 0.016, 0.028, 0.012);
  thumb.base.rotation.set(0.28, sign * 0.34, 0);

  const state = {
    trigger: 0,
    grip: 0,
    thumbDown: 0,
    thumbTargetBtn: 0,
    stickX: 0,
    stickY: 0,
    btn1Down: 0,
    btn2Down: 0
  };

  function updatePose(dt, triggerVal, gripVal, thumbRestVal, thumbBtnOffset, stickX = 0, stickY = 0, btn1Pressed = 0, btn2Pressed = 0) {
    const smooth = 1 - Math.exp(-22 * dt);
    state.trigger = THREE.MathUtils.lerp(state.trigger, triggerVal, smooth);
    state.grip = THREE.MathUtils.lerp(state.grip, gripVal, smooth);
    state.thumbDown = THREE.MathUtils.lerp(state.thumbDown, thumbRestVal, smooth);
    state.thumbTargetBtn = THREE.MathUtils.lerp(state.thumbTargetBtn, thumbBtnOffset, smooth);
    state.stickX = THREE.MathUtils.lerp(state.stickX, stickX, smooth);
    state.stickY = THREE.MathUtils.lerp(state.stickY, stickY, smooth);
    state.btn1Down = THREE.MathUtils.lerp(state.btn1Down, btn1Pressed, smooth);
    state.btn2Down = THREE.MathUtils.lerp(state.btn2Down, btn2Pressed, smooth);

    // Clean single-axis curl (+sign*Y wraps fingertips inward toward the palm around -Z)
    // Index finger – driven by Trigger (pinch)
    const idxCurl = 0.25 + state.trigger * 1.15;
    indexFinger.j1.rotation.y = sign * (idxCurl * 0.55);
    indexFinger.j2.rotation.y = sign * (idxCurl * 0.90);
    indexFinger.j3.rotation.y = sign * (idxCurl * 0.70);

    // Middle / Ring / Pinky – driven by Grip, with a boost from strong pinch
    // This makes grip much more visible and also works better with hand tracking
    const gripFromPinch = state.trigger > 0.6 ? (state.trigger - 0.6) * 1.8 : 0;
    const combinedGrip = Math.min(1.0, state.grip * 1.4 + gripFromPinch);

    const gripCurl = 0.18 + combinedGrip * 1.55;   // much larger range than before

    const gripFingers = [middleFinger, ringFinger, pinkyFinger];
    for (let i = 0; i < gripFingers.length; i++) {
      const f = gripFingers[i];
      const spread = 1 + i * 0.05;
      f.j1.rotation.y = sign * (gripCurl * 0.60 * spread);
      f.j2.rotation.y = sign * (gripCurl * 0.95 * spread);
      f.j3.rotation.y = sign * (gripCurl * 0.75 * spread);
    }

    // Thumb rests naturally and curls downward/inward on touch or click
    const tPress = Math.max(state.thumbDown * 0.65, state.btn1Down, state.btn2Down);
    thumb.base.rotation.x = 0.28 - tPress * 0.24 - state.stickY * 0.14;
    thumb.base.rotation.y = sign * (0.34 + state.thumbTargetBtn * 0.18 + state.stickX * 0.18);
    thumb.j1.rotation.x = -(0.12 + tPress * 0.28);
    thumb.j2.rotation.x = -(0.08 + tPress * 0.36);
    thumb.j3.rotation.x = -(0.05 + tPress * 0.28);
  }

  updatePose(1, 0, 0, 0, 0, 0, 0, 0, 0);
  return { root, palm, updatePose };
}

const leftHand = createArticulatedHand('left');
const rightHand = createArticulatedHand('right');

const grip0 = renderer.xr.getControllerGrip(0);
const grip1 = renderer.xr.getControllerGrip(1);
playerRig.add(grip0);
playerRig.add(grip1);

function bindHandToGrip(grip) {
  grip.addEventListener('connected', (event) => {
    const handedness = event.data?.handedness;
    if (handedness === 'left') grip.add(leftHand.root);
    else if (handedness === 'right') grip.add(rightHand.root);
  });
  grip.addEventListener('disconnected', () => {
    if (leftHand.root.parent === grip) grip.remove(leftHand.root);
    if (rightHand.root.parent === grip) grip.remove(rightHand.root);
  });
}
bindHandToGrip(grip0);
bindHandToGrip(grip1);

// =========================================================================
// HUD SYSTEM (Works in BOTH 3D WebXR VR & 2D Desktop)
// =========================================================================
const minimapCanvas = document.getElementById('minimap-2d');
const compassCanvas = document.getElementById('compass-2d');
const joystickCanvas = document.getElementById('joystick-2d');
const jumpCanvas = document.getElementById('jump-2d');

const minimapCtx = minimapCanvas.getContext('2d');
const compassCtx = compassCanvas.getContext('2d');
const joystickCtx = joystickCanvas.getContext('2d');
const jumpCtx = jumpCanvas.getContext('2d');

const vrHudGroup = new THREE.Group();
vrHudGroup.visible = false;
camera.add(vrHudGroup);

function createVrHudCircle(canvas, x, y, size) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  mesh.position.set(x, y, -1.25);
  mesh.renderOrder = 999;
  vrHudGroup.add(mesh);
  return tex;
}

const vrMinimapTex = new THREE.CanvasTexture(minimapCanvas);
vrMinimapTex.minFilter = THREE.LinearFilter;
vrMinimapTex.magFilter = THREE.LinearFilter;

const vrCompassTex = new THREE.CanvasTexture(compassCanvas);
vrCompassTex.minFilter = THREE.LinearFilter;
vrCompassTex.magFilter = THREE.LinearFilter;

// Diegetic back-of-hand dials (visible only in VR mode)
const handDialGeo = new THREE.CircleGeometry(0.027, 32);

const leftHandDial = new THREE.Mesh(
  handDialGeo,
  new THREE.MeshBasicMaterial({ map: vrMinimapTex, transparent: true })
);
leftHandDial.position.set(-0.0117, 0, 0);
leftHandDial.rotation.y = -Math.PI / 2;
leftHandDial.visible = false;
leftHand.palm.add(leftHandDial);

const rightHandDial = new THREE.Mesh(
  handDialGeo,
  new THREE.MeshBasicMaterial({ map: vrCompassTex, transparent: true })
);
rightHandDial.position.set(0.0117, 0, 0);
rightHandDial.rotation.y = Math.PI / 2;
rightHandDial.visible = false;
rightHand.palm.add(rightHandDial);

function drawCircleBase(ctx, borderColor = 'rgba(255,255,255,0.45)', bgFill = 'rgba(8, 14, 26, 0.78)') {
  ctx.clearRect(0, 0, 256, 256);
  ctx.save();
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fillStyle = bgFill;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
  ctx.clip();
}

function drawMinimap(px, pz, yawRad) {
  drawCircleBase(minimapCtx, 'rgba(96, 165, 250, 0.65)', 'rgba(8, 34, 64, 0.90)');
  const scale = 112 / WORLD_RADIUS;

  // Sandy beach outline
  minimapCtx.beginPath();
  for (let i = 0; i < beachOutline.length; i++) {
    const pt = beachOutline[i];
    const mx = 128 + pt.x * scale;
    const my = 128 + pt.z * scale;
    if (i === 0) minimapCtx.moveTo(mx, my); else minimapCtx.lineTo(mx, my);
  }
  minimapCtx.closePath();
  minimapCtx.fillStyle = '#e6cf9a';
  minimapCtx.fill();

  // Island plateau (green with subtle snowy south tint)
  minimapCtx.beginPath();
  for (let i = 0; i < cliffOutline.length; i++) {
    const pt = cliffOutline[i];
    const mx = 128 + pt.x * scale;
    const my = 128 + pt.z * scale;
    if (i === 0) minimapCtx.moveTo(mx, my); else minimapCtx.lineTo(mx, my);
  }
  minimapCtx.closePath();
  minimapCtx.fillStyle = '#2e6f38';
  minimapCtx.fill();
  minimapCtx.lineWidth = 2;
  minimapCtx.strokeStyle = '#7c7465';
  minimapCtx.stroke();

  // Southern snowy mountain peaks (shaded alpine ridges instead of flat oval)
  for (let i = 0; i < SNOW_PEAKS.length; i++) {
    const pk = SNOW_PEAKS[i];
    const pxm = 128 + pk.x * scale;
    const pym = 128 + pk.z * scale;
    const pr = pk.r * scale * 0.46;
    const ph = pk.r * scale * 0.38;
    // Cool-blue eastern shadow slope
    minimapCtx.fillStyle = '#94a3b8';
    minimapCtx.beginPath();
    minimapCtx.moveTo(pxm, pym - ph);
    minimapCtx.lineTo(pxm + pr, pym + ph * 0.55);
    minimapCtx.lineTo(pxm, pym + ph * 0.55);
    minimapCtx.closePath();
    minimapCtx.fill();
    // Lit snow-white western slope
    minimapCtx.fillStyle = '#e2e8f0';
    minimapCtx.beginPath();
    minimapCtx.moveTo(pxm, pym - ph);
    minimapCtx.lineTo(pxm - pr, pym + ph * 0.55);
    minimapCtx.lineTo(pxm, pym + ph * 0.55);
    minimapCtx.closePath();
    minimapCtx.fill();
    // Bright crisp snow peak tip
    minimapCtx.fillStyle = '#ffffff';
    minimapCtx.beginPath();
    minimapCtx.moveTo(pxm, pym - ph);
    minimapCtx.lineTo(pxm - pr * 0.42, pym - ph * 0.15);
    minimapCtx.lineTo(pxm + pr * 0.38, pym - ph * 0.15);
    minimapCtx.closePath();
    minimapCtx.fill();
  }

  // Dirt paths connecting villages & houses
  minimapCtx.strokeStyle = 'rgba(204, 174, 118, 0.72)';
  minimapCtx.lineWidth = 1.6;
  minimapCtx.lineCap = 'round';
  for (let p = 0; p < PATHS.length; p++) {
    const pts = PATHS[p].points;
    minimapCtx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const mx = 128 + pts[i].x * scale;
      const my = 128 + pts[i].z * scale;
      if (i === 0) minimapCtx.moveTo(mx, my); else minimapCtx.lineTo(mx, my);
    }
    minimapCtx.stroke();
  }

  // Rivers descending from central lake
  minimapCtx.strokeStyle = '#38bdf8';
  minimapCtx.lineWidth = 3.2;
  minimapCtx.lineCap = 'round';
  minimapCtx.lineJoin = 'round';
  for (let r = 0; r < RIVERS.length; r++) {
    const pts = RIVERS[r].points;
    minimapCtx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const mx = 128 + pts[i].x * scale;
      const my = 128 + pts[i].z * scale;
      if (i === 0) minimapCtx.moveTo(mx, my); else minimapCtx.lineTo(mx, my);
    }
    minimapCtx.stroke();
  }

  // Wooden river bridges
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    minimapCtx.save();
    minimapCtx.translate(128 + b.x * scale, 128 + b.z * scale);
    minimapCtx.rotate(-b.rotY);
    minimapCtx.fillStyle = '#92400e';
    minimapCtx.fillRect(-3.6, -1.6, 7.2, 3.2);
    minimapCtx.restore();
  }

  // Larger E-shaped East Harbour piers, estuary wall & breakwater
  minimapCtx.strokeStyle = '#d6d3d1';
  minimapCtx.lineWidth = 2.8;
  minimapCtx.lineCap = 'square';
  minimapCtx.beginPath();
  // Back retaining wall
  minimapCtx.moveTo(128 + 277 * scale, 128 - 44 * scale);
  minimapCtx.lineTo(128 + 277 * scale, 128 + 68 * scale);
  // North breakwater arm + south hook
  minimapCtx.moveTo(128 + 274 * scale, 128 - 44 * scale);
  minimapCtx.lineTo(128 + 368 * scale, 128 - 44 * scale);
  minimapCtx.lineTo(128 + 368 * scale, 128 - 18 * scale);
  // South breakwater arm + north hook
  minimapCtx.moveTo(128 + 274 * scale, 128 + 68 * scale);
  minimapCtx.lineTo(128 + 368 * scale, 128 + 68 * scale);
  minimapCtx.lineTo(128 + 368 * scale, 128 + 42 * scale);
  minimapCtx.stroke();
  minimapCtx.strokeStyle = '#a16207';
  minimapCtx.lineWidth = 2.6;
  minimapCtx.beginPath();
  minimapCtx.moveTo(128 + 262 * scale, 128 + 12 * scale);
  minimapCtx.lineTo(128 + 358 * scale, 128 + 12 * scale);
  minimapCtx.stroke();

  // Elevated central lake
  minimapCtx.fillStyle = '#0ea5e9';
  minimapCtx.beginPath();
  minimapCtx.arc(128 + CENTRAL_LAKE.x * scale, 128 + CENTRAL_LAKE.z * scale, CENTRAL_LAKE.r * scale * 0.95, 0, Math.PI * 2);
  minimapCtx.fill();

  // Trees & rocks
  for (let i = 0; i < colliders.length; i += 2) {
    const col = colliders[i];
    if (col.type === 'house' || col.type === 'wall') continue;
    const mx = 128 + col.x * scale;
    const my = 128 + col.z * scale;
    minimapCtx.fillStyle = col.type === 'tree' ? 'rgba(134, 239, 172, 0.55)' : 'rgba(203, 213, 225, 0.35)';
    minimapCtx.fillRect(mx - 1.2, my - 1.2, 2.4, 2.4);
  }

  // Volcano
  minimapCtx.fillStyle = '#57534e';
  minimapCtx.beginPath();
  minimapCtx.arc(128 + VOLCANO.x * scale, 128 + VOLCANO.z * scale, VOLCANO.radius * scale * 0.75, 0, Math.PI * 2);
  minimapCtx.fill();
  minimapCtx.fillStyle = '#ff4d0a';
  minimapCtx.beginPath();
  minimapCtx.arc(128 + VOLCANO.x * scale, 128 + VOLCANO.z * scale, 4.5, 0, Math.PI * 2);
  minimapCtx.fill();

  // North Walled Town stone ring
  minimapCtx.strokeStyle = 'rgba(226, 232, 240, 0.8)';
  minimapCtx.lineWidth = 1.6;
  minimapCtx.beginPath();
  minimapCtx.arc(128 + TOWN_WALL.x * scale, 128 + TOWN_WALL.z * scale, TOWN_WALL.r * scale, 0, Math.PI * 2);
  minimapCtx.stroke();

  // 26 tiny house icons across the island
  for (let i = 0; i < HOUSES.length; i++) {
    const h = HOUSES[i];
    const hx = 128 + h.x * scale;
    const hy = 128 + h.z * scale;
    minimapCtx.fillStyle = h.style === 'snow' ? '#e0f2fe' : '#fde68a';
    minimapCtx.fillRect(hx - 2.0, hy - 1.6, 4.0, 3.2);
    minimapCtx.fillStyle = '#7c2d12';
    minimapCtx.fillRect(hx - 2.2, hy - 2.4, 4.4, 1.2);
  }

  // Campfire
  minimapCtx.fillStyle = '#fb923c';
  minimapCtx.beginPath();
  minimapCtx.arc(128 + campfirePos.x * scale, 128 + campfirePos.z * scale, 3.2, 0, Math.PI * 2);
  minimapCtx.fill();

  // Single moving, rotating cyan arrow pointing in facing direction
  const arrowX = 128 + px * scale;
  const arrowY = 128 + pz * scale;
  minimapCtx.save();
  minimapCtx.translate(arrowX, arrowY);
  minimapCtx.rotate(-yawRad);
  minimapCtx.beginPath();
  minimapCtx.moveTo(0, -11);
  minimapCtx.lineTo(7.5, 8.5);
  minimapCtx.lineTo(0, 4);
  minimapCtx.lineTo(-7.5, 8.5);
  minimapCtx.closePath();
  minimapCtx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  minimapCtx.shadowBlur = 3;
  minimapCtx.fillStyle = '#38e8ff';
  minimapCtx.fill();
  minimapCtx.lineWidth = 2;
  minimapCtx.strokeStyle = '#ffffff';
  minimapCtx.stroke();
  minimapCtx.restore();

  minimapCtx.restore();
}

function drawCompass(yawRad) {
  drawCircleBase(compassCtx, 'rgba(255, 255, 255, 0.5)');

  compassCtx.save();
  compassCtx.translate(128, 128);
  compassCtx.rotate(yawRad);

  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const inner = i % 9 === 0 ? 82 : i % 3 === 0 ? 92 : 98;
    compassCtx.beginPath();
    compassCtx.moveTo(Math.sin(a) * inner, -Math.cos(a) * inner);
    compassCtx.lineTo(Math.sin(a) * 108, -Math.cos(a) * 108);
    compassCtx.strokeStyle = i === 0 ? '#ef4444' : 'rgba(255,255,255,0.45)';
    compassCtx.lineWidth = i % 9 === 0 ? 4 : 2;
    compassCtx.stroke();
  }

  compassCtx.font = 'bold 28px sans-serif';
  compassCtx.textAlign = 'center';
  compassCtx.textBaseline = 'middle';

  compassCtx.fillStyle = '#ef4444';
  compassCtx.fillText('N', 0, -64);
  compassCtx.fillStyle = '#e2e8f0';
  compassCtx.fillText('E', 64, 0);
  compassCtx.fillStyle = '#e2e8f0';
  compassCtx.fillText('S', 0, 64);
  compassCtx.fillStyle = '#e2e8f0';
  compassCtx.fillText('W', -64, 0);

  compassCtx.restore();

  compassCtx.beginPath();
  compassCtx.moveTo(128, 14);
  compassCtx.lineTo(118, 32);
  compassCtx.lineTo(138, 32);
  compassCtx.closePath();
  compassCtx.fillStyle = '#38bdf8';
  compassCtx.fill();

  compassCtx.restore();
}

function drawJoystick(jx, jy) {
  drawCircleBase(joystickCtx, 'rgba(255, 255, 255, 0.45)');

  joystickCtx.strokeStyle = 'rgba(255,255,255,0.16)';
  joystickCtx.lineWidth = 3;
  joystickCtx.beginPath();
  joystickCtx.moveTo(128, 32); joystickCtx.lineTo(128, 224);
  joystickCtx.moveTo(32, 128); joystickCtx.lineTo(224, 128);
  joystickCtx.stroke();

  const maxOffset = 68;
  const kx = 128 + THREE.MathUtils.clamp(jx, -1, 1) * maxOffset;
  const ky = 128 + THREE.MathUtils.clamp(jy, -1, 1) * maxOffset;

  joystickCtx.beginPath();
  joystickCtx.arc(kx, ky, 34, 0, Math.PI * 2);
  const active = Math.hypot(jx, jy) > 0.08;
  joystickCtx.fillStyle = active ? '#38bdf8' : 'rgba(148, 163, 184, 0.75)';
  joystickCtx.fill();
  joystickCtx.lineWidth = 4;
  joystickCtx.strokeStyle = '#ffffff';
  joystickCtx.stroke();

  joystickCtx.restore();
}

function drawJumpCircle(isJumping, jumpFlash) {
  const border = isJumping ? '#4ade80' : 'rgba(255, 255, 255, 0.45)';
  drawCircleBase(jumpCtx, border);

  if (isJumping || jumpFlash > 0) {
    jumpCtx.beginPath();
    jumpCtx.arc(128, 128, 108, 0, Math.PI * 2);
    jumpCtx.fillStyle = `rgba(74, 222, 128, ${0.22 + jumpFlash * 0.45})`;
    jumpCtx.fill();
  }

  jumpCtx.strokeStyle = isJumping ? '#4ade80' : '#ffffff';
  jumpCtx.lineWidth = 10;
  jumpCtx.lineCap = 'round';
  jumpCtx.lineJoin = 'round';
  jumpCtx.beginPath();
  jumpCtx.moveTo(128, 162);
  jumpCtx.lineTo(128, 86);
  jumpCtx.moveTo(96, 118);
  jumpCtx.lineTo(128, 84);
  jumpCtx.lineTo(160, 118);
  jumpCtx.stroke();

  jumpCtx.font = 'bold 24px sans-serif';
  jumpCtx.textAlign = 'center';
  jumpCtx.fillStyle = isJumping ? '#86efac' : 'rgba(255,255,255,0.8)';
  jumpCtx.fillText('JUMP (A)', 128, 198);

  jumpCtx.restore();
}

// =========================================================================
// INPUT, SEATED MODE & PLAYER PHYSICS (CLIFFS, LAKES, UNDERWATER SWIMMING)
// =========================================================================
let verticalVel = 0;
let isGrounded = true;
let jumpFlash = 0;
let isSeated = false;
let isUnderwater = false;

let isPaused = false;
const pauseBtn = document.getElementById('pause-btn');
const pauseBanner = document.getElementById('pause-banner');
function setPaused(val) {
  isPaused = val;
  if (isPaused) {
    document.exitPointerLock?.();
  }
  if (pauseBtn) {
    pauseBtn.textContent = isPaused ? 'Resume (P)' : 'Pause (P)';
    pauseBtn.classList.toggle('active', isPaused);
  }
  if (pauseBanner) {
    pauseBanner.classList.toggle('visible', isPaused);
  }
}
pauseBtn?.addEventListener('click', () => setPaused(!isPaused));

const seatedBtn = document.getElementById('seated-btn');
function setSeatedMode(val) {
  isSeated = val;
  if (isSeated && typeof campSeats !== 'undefined' && typeof playerRig !== 'undefined') {
    for (const s of campSeats) {
      const dist = Math.hypot(playerRig.position.x - s.x, playerRig.position.z - s.z);
      if (dist < 1.85) {
        playerRig.position.x = s.x;
        playerRig.position.z = s.z;
        playerRig.rotation.y = s.yaw;
        break;
      }
    }
  }
  if (seatedBtn) {
    seatedBtn.textContent = isSeated ? 'Seated (C)' : 'Standing (C)';
    seatedBtn.classList.toggle('active', isSeated);
  }
}
seatedBtn?.addEventListener('click', () => setSeatedMode(!isSeated));

playerRig.position.set(0, getTerrainHeight(0, 6.0), 6.0);

const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'KeyP' && !e.repeat) setPaused(!isPaused);
  if (e.code === 'KeyC' && !e.repeat) setSeatedMode(!isSeated);
  if (!renderer.xr.isPresenting && !isPaused) {
    if (e.code === 'KeyQ') playerRig.rotation.y += SNAP_TURN_RAD;
    if (e.code === 'KeyE') playerRig.rotation.y -= SNAP_TURN_RAD;
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

// Touch & pointer state for onscreen joystick, jump button, and canvas drag-look
let joystickPointerId = null;
let touchMoveX = 0;
let touchMoveY = 0;

let jumpPointerId = null;
let touchJumpHeld = false;
let touchJumpQueued = false;

let lookPointerId = null;
let lastLookX = 0;
let lastLookY = 0;

function updateJoystickFromPointer(e) {
  const rect = joystickCanvas.getBoundingClientRect();
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const maxR = Math.max(rect.width * 0.36, 1);
  let dx = (e.clientX - cx) / maxR;
  let dy = (e.clientY - cy) / maxR;
  const mag = Math.hypot(dx, dy);
  if (mag > 1) {
    dx /= mag;
    dy /= mag;
  }
  touchMoveX = mag > 0.08 ? dx : 0;
  touchMoveY = mag > 0.08 ? dy : 0;
}

joystickCanvas.addEventListener('pointerdown', (e) => {
  if (renderer.xr.isPresenting || joystickPointerId !== null) return;
  e.preventDefault();
  e.stopPropagation();
  joystickPointerId = e.pointerId;
  joystickCanvas.setPointerCapture?.(e.pointerId);
  updateJoystickFromPointer(e);
});
joystickCanvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== joystickPointerId) return;
  e.preventDefault();
  updateJoystickFromPointer(e);
});
function releaseJoystick(e) {
  if (e.pointerId !== joystickPointerId) return;
  joystickPointerId = null;
  touchMoveX = 0;
  touchMoveY = 0;
}
joystickCanvas.addEventListener('pointerup', releaseJoystick);
joystickCanvas.addEventListener('pointercancel', releaseJoystick);
joystickCanvas.addEventListener('lostpointercapture', releaseJoystick);

jumpCanvas.addEventListener('pointerdown', (e) => {
  if (renderer.xr.isPresenting || jumpPointerId !== null) return;
  e.preventDefault();
  e.stopPropagation();
  jumpPointerId = e.pointerId;
  jumpCanvas.setPointerCapture?.(e.pointerId);
  touchJumpHeld = true;
  touchJumpQueued = true;
});
function releaseJump(e) {
  if (e.pointerId !== jumpPointerId) return;
  jumpPointerId = null;
  touchJumpHeld = false;
}
jumpCanvas.addEventListener('pointerup', releaseJump);
jumpCanvas.addEventListener('pointercancel', releaseJump);
jumpCanvas.addEventListener('lostpointercapture', releaseJump);

renderer.domElement.addEventListener('click', (e) => {
  if (renderer.xr.isPresenting) return;
  if (e.pointerType === 'touch') return;
  if (document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock?.();
  }
});
window.addEventListener('mousemove', (e) => {
  if (!renderer.xr.isPresenting && document.pointerLockElement === renderer.domElement) {
    desktopYaw -= e.movementX * 0.0022;
    desktopPitch = THREE.MathUtils.clamp(desktopPitch - e.movementY * 0.0022, -Math.PI * 0.45, Math.PI * 0.45);
  }
});
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (renderer.xr.isPresenting || e.pointerType === 'mouse' || lookPointerId !== null) return;
  lookPointerId = e.pointerId;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
  renderer.domElement.setPointerCapture?.(e.pointerId);
});
renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerId !== lookPointerId) return;
  const dx = e.clientX - lastLookX;
  const dy = e.clientY - lastLookY;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
  desktopYaw -= dx * 0.0045;
  desktopPitch = THREE.MathUtils.clamp(desktopPitch - dy * 0.0045, -Math.PI * 0.45, Math.PI * 0.45);
});
function releaseLook(e) {
  if (e.pointerId !== lookPointerId) return;
  lookPointerId = null;
}
renderer.domElement.addEventListener('pointerup', releaseLook);
renderer.domElement.addEventListener('pointercancel', releaseLook);
renderer.domElement.addEventListener('lostpointercapture', releaseLook);

let snapTurnReady = true;
let snapCooldown = 0;
let prevAButtonPressed = false;
let prevXButtonPressed = false;
let prevLeftStickClick = false;
let isSprinting = false;

function readInputs(dt) {
  let moveX = 0;
  let moveY = 0;
  let jumpTriggered = false;
  let swimUpHeld = false;

  if (renderer.xr.isPresenting) {
    const session = renderer.xr.getSession();
    if (session) {
      for (const source of session.inputSources) {
        const gp = source.gamepad;
        if (!gp) continue;

        const triggerVal = gp.buttons[0] ? gp.buttons[0].value : 0;
        const gripVal = gp.buttons[1] ? gp.buttons[1].value : 0;
        const btn1 = gp.buttons[4];
        const btn2 = gp.buttons[5];
        const thumbRest = (btn1?.touched || btn1?.pressed || btn2?.touched || btn2?.pressed) ? 1 : 0;
        const thumbOffset = (btn2?.touched || btn2?.pressed) ? 1 : ((btn1?.touched || btn1?.pressed) ? -1 : 0);

        const btn1Pressed = btn1?.pressed ? 1 : 0;
        const btn2Pressed = btn2?.pressed ? 1 : 0;
        const rawAxX = gp.axes.length >= 4 ? gp.axes[2] : (gp.axes[0] ?? 0);
        const rawAxY = gp.axes.length >= 4 ? gp.axes[3] : (gp.axes[1] ?? 0);

        if (source.handedness === 'left') {
          leftHand.updatePose(dt, triggerVal, gripVal, thumbRest, thumbOffset, rawAxX, rawAxY, btn1Pressed, btn2Pressed);
          if (Math.abs(rawAxX) > 0.1) moveX = rawAxX;
          if (Math.abs(rawAxY) > 0.1) moveY = rawAxY;

          // Left Quest 3 thumbstick press-down (buttons[3]) toggles Sprint Mode
          const stickClick = !!(gp.buttons[3] && (gp.buttons[3].pressed || gp.buttons[3].value > 0.5));
          if (stickClick && !prevLeftStickClick) {
            isSprinting = !isSprinting;
          }
          prevLeftStickClick = stickClick;

          const xPressed = !!(btn1 && (btn1.pressed || btn1.value > 0.5));
          if (xPressed && !prevXButtonPressed) {
            setSeatedMode(!isSeated);
          }
          prevXButtonPressed = xPressed;
        }

        if (source.handedness === 'right') {
          rightHand.updatePose(dt, triggerVal, gripVal, thumbRest, thumbOffset, rawAxX, rawAxY, btn1Pressed, btn2Pressed);

          const turnX = rawAxX;
          if (snapCooldown > 0) snapCooldown -= dt;

          if (Math.abs(turnX) > 0.62) {
            if (snapTurnReady || snapCooldown <= 0) {
              playerRig.rotation.y += turnX > 0 ? -SNAP_TURN_RAD : SNAP_TURN_RAD;
              snapTurnReady = false;
              snapCooldown = 0.26;
            }
          } else if (Math.abs(turnX) < 0.25) {
            snapTurnReady = true;
          }

          const aPressed = !!(btn1 && (btn1.pressed || btn1.value > 0.5));
          if (aPressed) swimUpHeld = true;
          if (aPressed && !prevAButtonPressed) {
            jumpTriggered = true;
          }
          prevAButtonPressed = aPressed;
        }
      }
    }
  } else {
    if (keys['KeyW'] || keys['ArrowUp']) moveY -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveY += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;
    if (touchMoveX !== 0 || touchMoveY !== 0) {
      moveX = touchMoveX;
      moveY = touchMoveY;
    }
    if (keys['Space'] || touchJumpHeld || touchJumpQueued) {
      if (keys['Space'] || touchJumpQueued) jumpTriggered = true;
      if (keys['Space'] || touchJumpHeld) swimUpHeld = true;
      touchJumpQueued = false;
    }
  }

  return { moveX, moveY, jumpTriggered, swimUpHeld };
}

const forwardVec = new THREE.Vector3();
const rightVec = new THREE.Vector3();
const upAxis = new THREE.Vector3(0, 1, 0);
const headPosVec = new THREE.Vector3();
const uwDeepColor = new THREE.Color(0x031824);
const uwDayColor = new THREE.Color(0x0a4f6e);
const uwFogColor = new THREE.Color();

function updatePlayer(dt) {
  const { moveX, moveY, jumpTriggered, swimUpHeld } = readInputs(dt);

  if (!renderer.xr.isPresenting) {
    camera.position.y = isSeated ? SEATED_EYE_HEIGHT : EYE_HEIGHT;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = desktopYaw;
    camera.rotation.x = desktopPitch;
  }
  playerRig.updateMatrixWorld(true);

  camera.getWorldPosition(headPosVec);
  isUnderwater = headPosVec.y < SEA_LEVEL;

  camera.getWorldDirection(forwardVec);
  forwardVec.y = 0;
  if (forwardVec.lengthSq() > 1e-6) forwardVec.normalize();
  else forwardVec.set(0, 0, -1);
  rightVec.crossVectors(forwardVec, upAxis).normalize();

  const wadingRiver = !isUnderwater && isInRiver(playerRig.position.x, playerRig.position.z);
  const desktopSprint = !!(keys['ShiftLeft'] || keys['ShiftRight']);
  const sprinting = !isUnderwater && !wadingRiver && (isSprinting || desktopSprint);
  const speed = MOVE_SPEED * (isUnderwater ? UNDERWATER_SPEED_MULT : (wadingRiver ? 0.42 : (sprinting ? 1.85 : 1.0)));
  const forwardInput = -moveY;
  const strafeInput = moveX;

  if (Math.abs(forwardInput) > 0.01 || Math.abs(strafeInput) > 0.01) {
    const mag = Math.hypot(forwardInput, strafeInput);
    const normF = mag > 1 ? forwardInput / mag : forwardInput;
    const normS = mag > 1 ? strafeInput / mag : strafeInput;

    const stepX = (forwardVec.x * normF + rightVec.x * normS) * speed * dt;
    const stepZ = (forwardVec.z * normF + rightVec.z * normS) * speed * dt;
    const stepDist = Math.hypot(stepX, stepZ);
    const nextX = playerRig.position.x + stepX;
    const nextZ = playerRig.position.z + stepZ;
    const currBridgeY = getBridgeDeckY(playerRig.position.x, playerRig.position.z);
    const nextBridgeY = getBridgeDeckY(nextX, nextZ);
    const currH = Math.max(getTerrainHeight(playerRig.position.x, playerRig.position.z), currBridgeY);
    const nextH = Math.max(getTerrainHeight(nextX, nextZ), nextBridgeY);
    // Block uphill movement on slopes steeper than 45 degrees, except swimming, wading out of rivers, or stepping onto/off bridges
    const uphillSlope = stepDist > 1e-4 ? (nextH - currH) / stepDist : 0;
    const onBridge = currBridgeY > -100 || nextBridgeY > -100;
    if (uphillSlope <= 1.0 || isUnderwater || wadingRiver || onBridge) {
      playerRig.position.x = nextX;
      playerRig.position.z = nextZ;
    }
  }

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    const dx = playerRig.position.x - c.x;
    const dz = playerRig.position.z - c.z;
    const dist = Math.hypot(dx, dz);
    const minDist = c.radius + PLAYER_RADIUS;
    if (dist < minDist) {
      if (dist > 1e-5) {
        const push = (minDist - dist) / dist;
        playerRig.position.x += dx * push;
        playerRig.position.z += dz * push;
      } else {
        playerRig.position.x += minDist;
      }
    }
  }

  const distFromCenter = Math.hypot(playerRig.position.x, playerRig.position.z);
  const maxR = WORLD_RADIUS - PLAYER_RADIUS;
  if (distFromCenter > maxR) {
    const clampRatio = maxR / distFromCenter;
    playerRig.position.x *= clampRatio;
    playerRig.position.z *= clampRatio;
  }

  const vrSeatedOffset = (isSeated && renderer.xr.isPresenting) ? SEATED_VR_OFFSET : 0;

  let walkY = Math.max(getTerrainHeight(playerRig.position.x, playerRig.position.z), getBridgeDeckY(playerRig.position.x, playerRig.position.z));

  walkY = applyCottagePhysics(playerRig, getTerrainHeight, PLAYER_RADIUS, vrSeatedOffset, walkY);
  walkY = applyHousesPhysics(playerRig, PLAYER_RADIUS, vrSeatedOffset, walkY);
  walkY = applyLighthousePhysics(playerRig, PLAYER_RADIUS, vrSeatedOffset, walkY);

  const groundY = walkY + vrSeatedOffset;

  if (isUnderwater) {
    if (swimUpHeld) {
      verticalVel = THREE.MathUtils.lerp(verticalVel, 3.2, 1 - Math.exp(-5 * dt));
      isGrounded = false;
      jumpFlash = 0.7;
    } else {
      verticalVel -= GRAVITY * 0.14 * dt;
      verticalVel *= Math.exp(-3.5 * dt);
    }
    playerRig.position.y += verticalVel * dt;
    if (playerRig.position.y <= groundY) {
      playerRig.position.y = groundY;
      verticalVel = 0;
      isGrounded = true;
    }
  } else {
    if (jumpTriggered && isGrounded) {
      verticalVel = JUMP_VELOCITY;
      isGrounded = false;
      jumpFlash = 1.0;
    }

    if (isGrounded && playerRig.position.y - groundY > 1.4) {
      isGrounded = false;
    }

    if (!isGrounded) {
      verticalVel -= GRAVITY * dt;
      playerRig.position.y += verticalVel * dt;
      if (playerRig.position.y <= groundY) {
        playerRig.position.y = groundY;
        verticalVel = 0;
        isGrounded = true;
      }
    } else {
      playerRig.position.y = groundY;
    }
  }

  if (isUnderwater) {
    uwFogColor.copy(uwDeepColor).lerp(uwDayColor, currentDayFactor);
    scene.background.copy(uwFogColor);
    scene.fog.color.copy(uwFogColor);
    scene.fog.density = 0.028;
  }

  if (jumpFlash > 0) jumpFlash = Math.max(0, jumpFlash - dt * 3.0);

  const headingYaw = Math.atan2(-forwardVec.x, -forwardVec.z);

  drawMinimap(playerRig.position.x, playerRig.position.z, headingYaw);
  drawCompass(headingYaw);

  if (renderer.xr.isPresenting) {
    vrMinimapTex.needsUpdate = true;
    vrCompassTex.needsUpdate = true;
  } else {
    drawJoystick(moveX, moveY);
    drawJumpCircle(!isGrounded, jumpFlash);
  }
}

// =========================================================================
// WEBXR SESSION BUTTON & RESIZE
// =========================================================================
const vrBtn = document.getElementById('vr-btn');

async function setupWebXRButton() {
  if (!('xr' in navigator)) {
    vrBtn.textContent = 'View this page on a VR headset to play in VR';
    vrBtn.disabled = true;
    return;
  }
  try {
    const supported = await navigator.xr.isSessionSupported('immersive-vr');
    if (!supported) {
      vrBtn.textContent = 'View this page on a VR headset to play in VR';
      vrBtn.disabled = true;
      return;
    }
    vrBtn.textContent = 'Enter VR (Quest 3)';
    vrBtn.disabled = false;
    vrBtn.addEventListener('click', async () => {
      if (renderer.xr.isPresenting) {
        await renderer.xr.getSession()?.end();
      } else {
        const session = await navigator.xr.requestSession('immersive-vr', {
          optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking']
        });
        renderer.xr.setSession(session);
      }
    });
  } catch (err) {
    vrBtn.textContent = 'WebXR Unavailable';
    vrBtn.disabled = true;
  }
}
setupWebXRButton();

renderer.xr.addEventListener('sessionstart', () => {
  document.body.classList.add('vr-active');
  vrHudGroup.visible = false;
  leftHandDial.visible = true;
  rightHandDial.visible = true;
  camera.position.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
});

renderer.xr.addEventListener('sessionend', () => {
  document.body.classList.remove('vr-active');
  vrHudGroup.visible = false;
  leftHandDial.visible = false;
  rightHandDial.visible = false;
  desktopYaw = 0;
  desktopPitch = 0;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================================================================
// MAIN LOOP
// =========================================================================
let lastTime = performance.now();
let elapsedSec = 0;
renderer.setAnimationLoop((now) => {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (!isPaused) {
    elapsedSec += dt;

    for (let i = 0; i < mixers.length; i++) {
      mixers[i].update(dt);
    }

    updateSunAndMoon(dt, elapsedSec);
    updateOcean(elapsedSec, currentDayFactor);
    updateEmbers(dt, elapsedSec);
    updateVolcanoPlume(dt, elapsedSec, currentDayFactor);
    updateUnderwater(dt, elapsedSec);
    updateCottageDoor(dt, playerRig);
    updateHouseDoors(dt, playerRig);
    updateLighthouse(dt, playerRig, currentDayFactor);
    updateCottageChest(dt, playerRig);
    updatePlayer(dt);
  }

  renderer.render(scene, camera);
});
