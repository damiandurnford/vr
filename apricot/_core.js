import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';
import {
  buildTerrain,
  getTerrainHeight,
  getRenderedTerrainHeight,
  getTerrainNormal,
  getWaterSurfaceAt,
  SEA_LEVEL,
} from './_terrain.js?v=18';
import { buildNature } from './_nature.js?v=18';
import { buildHarbour } from './_harbour.js?v=18';
import { buildBuildings } from './_buildings.js?v=18';
import { buildHouse1 } from './_house1.js?v=18';

// ------------------------------------------------------------------
// Movement & Physics Constants
// ------------------------------------------------------------------
const WALK_SPEED = 7.5;           // m/s comfortable walking speed
const SPRINT_SPEED = 24.0;        // m/s when holding grip / Shift to explore the 1km island
const TURN_SPEED = 1.65;          // rad/s smooth turn on right thumbstick
const MAX_CLIMBABLE_NY = 0.62;    // normal.y below this => sheer cliff (unclimbable)
const EDGE_DROP_THRESHOLD = 2.6;  // sudden drop ahead triggers slight friction dampening
const STEP_DOWN_BUFFER = 0.2;     // smooth cushion for minor step-downs
const GRAVITY = 14.0;             // comfortable VR descent gravity
const MAX_FALL_SPEED = 11.0;      // clamped terminal velocity
const MAX_WATER_DEPTH = -3.6;     // deep enough to wade fully underwater in the sea before hitting the outer boundary
const EYE_HEIGHT_DESKTOP = 1.65;

// Scenic overlook spawn on dry meadow east of the widened river, facing the waterfall, volcano & snowy peaks
const SPAWN_X = 95;
const SPAWN_Z = 95;
const SPAWN_YAW = 0.72; // looks NW toward waterfall (0, -2) & volcano (-155, -210)

let scene, camera, renderer;
let playerRig;
let terrainApi;
let harbourApi;
let buildingsApi;
let house1Api;
let worldColliders = [];
let controller0, controller1;
let clock;
const PLAYER_RADIUS = 0.6;

// Physics / locomotion state
let verticalVel = 0;
let isGrounded = true;
const tmpForward = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const tmpNormal = new THREE.Vector3();
const moveDelta = new THREE.Vector3();

// Desktop fallback state
const keys = {};
let isDragging = false;
let desktopYaw = SPAWN_YAW;
let desktopPitch = 0.06;
let lastMouseX = 0;
let lastMouseY = 0;

// HUD elements
let hudEl = null;

// Underwater effect state & objects
const tmpCamWorldPos = new THREE.Vector3();
let skyDomeMesh = null;
let underwaterTintMesh = null;
let bubblePoints = null;
let bubbleGeo = null;
let isUnderwater = false;
const ABOVE_BG_COLOR = 0xa8cde8;
const ABOVE_FOG_COLOR = 0xc2dced;
const ABOVE_FOG_DENSITY = 0.00072;
const UNDER_BG_COLOR = 0x063a57;
const UNDER_FOG_COLOR = 0x0a5d8a;
const UNDER_FOG_DENSITY = 0.06;

init();

function init() {
  clock = new THREE.Clock();

  // Scene & morning atmosphere
  scene = new THREE.Scene();
  scene.background = new THREE.Color(ABOVE_BG_COLOR);
  scene.fog = new THREE.FogExp2(ABOVE_FOG_COLOR, ABOVE_FOG_DENSITY);

  // Camera & Player Rig (local-floor WebXR friendly)
  playerRig = new THREE.Group();
  const spawnGroundY = getTerrainHeight(SPAWN_X, SPAWN_Z);
  playerRig.position.set(SPAWN_X, spawnGroundY, SPAWN_Z);
  playerRig.rotation.y = SPAWN_YAW;
  scene.add(playerRig);

  camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    3800
  );
  camera.position.set(0, EYE_HEIGHT_DESKTOP, 0);
  camera.rotation.order = 'YXZ';
  camera.rotation.x = desktopPitch;
  playerRig.add(camera);

  // 3D underwater blue tint & rising bubbles (works identically in Quest 3 VR & desktop)
  setupUnderwaterEffects();

  // Lighting (crisp morning sunlight catching snowy peaks & contrasting volcano)
  const hemiLight = new THREE.HemisphereLight(0xd9efff, 0x5c684a, 1.15);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4de, 2.35);
  sunLight.position.set(280, 260, 190);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 1100;
  const sBound = 460;
  sunLight.shadow.camera.left = -sBound;
  sunLight.shadow.camera.right = sBound;
  sunLight.shadow.camera.top = sBound;
  sunLight.shadow.camera.bottom = -sBound;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  // Build Sky Dome gradient for crisp horizon
  skyDomeMesh = buildSkyDome(scene);

  // Build Stage 1 Terrain, River, Waterfall, Volcano, Snow Ranges & Ocean
  terrainApi = buildTerrain(scene);

  // Build Stage 2 Low-Poly Pine Trees, Broadleaf Trees, Bushes & Rocks
  const natureApi = buildNature(scene, { spawnX: SPAWN_X, spawnZ: SPAWN_Z });

  // Build Stage 3 Harbour (breakwaters, lighthouse, jetty, boat, river bridge)
  harbourApi = buildHarbour(scene);

  // Build Stage 3 Harbour Village Buildings (blacksmith, tavern, fishing hut, cottages)
  buildingsApi = buildBuildings(scene);

  // Place custom _house1.js on dry meadow overlooking the harbour & bridge (rotated 90° CW so path opens onto the flat meadow)
  house1Api = buildHouse1(scene, { x: 52, z: 294, rotY: -Math.PI / 2 });

  worldColliders = [
    ...(natureApi.colliders || []),
    ...(harbourApi.colliders || []),
    ...(buildingsApi.colliders || []),
    ...(house1Api.colliders || []),
  ];

  // Snap spawn to exact rendered surface triangle
  playerRig.position.y = getWalkableHeight(SPAWN_X, SPAWN_Z);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.xr.enabled = true;
  renderer.xr.setReferenceSpaceType('local-floor');
  document.body.appendChild(renderer.domElement);

  // VR Button
  const vrButton = VRButton.createButton(renderer);
  document.body.appendChild(vrButton);

  // WebXR Controllers (Quest 3)
  setupControllers();

  // Desktop input listeners for easy testing before putting on headset
  setupDesktopControls();

  // Reset camera height when entering/leaving VR (local-floor handles eye height in VR)
  renderer.xr.addEventListener('sessionstart', () => {
    camera.position.set(0, 0, 0);
    camera.rotation.set(0, 0, 0);
    if (hudEl) hudEl.style.display = 'none';
  });
  renderer.xr.addEventListener('sessionend', () => {
    camera.position.set(0, EYE_HEIGHT_DESKTOP, 0);
    camera.rotation.order = 'YXZ';
    camera.rotation.x = desktopPitch;
    if (hudEl) hudEl.style.display = 'block';
  });

  // Minimal on-screen readout HUD
  hudEl = document.getElementById('hud');

  window.addEventListener('resize', onWindowResize);
  renderer.setAnimationLoop(render);
}

function buildSkyDome(targetScene) {
  const skyGeo = new THREE.SphereGeometry(2400, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x4b8ec7) },
      midColor: { value: new THREE.Color(0x9bc8eb) },
      horizonColor: { value: new THREE.Color(0xe6eff5) },
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPosition = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        float t1 = smoothstep(0.0, 0.25, h);
        float t2 = smoothstep(0.25, 0.85, h);
        vec3 col = mix(horizonColor, midColor, t1);
        col = mix(col, topColor, t2);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(skyGeo, skyMat);
  targetScene.add(mesh);
  return mesh;
}

function setupUnderwaterEffects() {
  // Subtle blue tint plane attached right in front of the camera (visible only when submerged)
  const tintGeo = new THREE.PlaneGeometry(4, 4);
  const tintMat = new THREE.MeshBasicMaterial({
    color: 0x0b6fa4,
    transparent: true,
    opacity: 0.28,
    depthTest: false,
    depthWrite: false,
  });
  underwaterTintMesh = new THREE.Mesh(tintGeo, tintMat);
  underwaterTintMesh.position.z = -0.25;
  underwaterTintMesh.renderOrder = 999;
  underwaterTintMesh.visible = false;
  camera.add(underwaterTintMesh);

  // Soft circular bubble-ring sprite texture
  const bCanvas = document.createElement('canvas');
  bCanvas.width = 64;
  bCanvas.height = 64;
  const bctx = bCanvas.getContext('2d');
  const bg = bctx.createRadialGradient(26, 24, 2, 32, 32, 28);
  bg.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  bg.addColorStop(0.35, 'rgba(180, 238, 255, 0.35)');
  bg.addColorStop(0.82, 'rgba(140, 225, 255, 0.72)');
  bg.addColorStop(1, 'rgba(140, 225, 255, 0.0)');
  bctx.fillStyle = bg;
  bctx.beginPath();
  bctx.arc(32, 32, 28, 0, Math.PI * 2);
  bctx.fill();
  const bubbleTex = new THREE.CanvasTexture(bCanvas);

  // 90 rising bubbles floating in a volume around the player's camera
  const bubbleCount = 90;
  const bubblePos = new Float32Array(bubbleCount * 3);
  for (let i = 0; i < bubbleCount; i++) {
    bubblePos[i * 3] = (Math.random() - 0.5) * 6.5;
    bubblePos[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    bubblePos[i * 3 + 2] = -0.4 - Math.random() * 6.5;
  }
  bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePos, 3));
  const bubbleMat = new THREE.PointsMaterial({
    map: bubbleTex,
    color: 0xdff8ff,
    size: 0.16,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  bubblePoints = new THREE.Points(bubbleGeo, bubbleMat);
  bubblePoints.renderOrder = 998;
  bubblePoints.visible = false;
  camera.add(bubblePoints);
}

function updateUnderwaterEffects(dt, elapsed) {
  camera.getWorldPosition(tmpCamWorldPos);
  const waterY = getWaterSurfaceAt(tmpCamWorldPos.x, tmpCamWorldPos.z);
  const submerged = waterY !== null && tmpCamWorldPos.y < waterY - 0.05;

  if (submerged !== isUnderwater) {
    isUnderwater = submerged;
    if (isUnderwater) {
      scene.background.setHex(UNDER_BG_COLOR);
      scene.fog.color.setHex(UNDER_FOG_COLOR);
      scene.fog.density = UNDER_FOG_DENSITY;
      if (skyDomeMesh) skyDomeMesh.visible = false;
      underwaterTintMesh.visible = true;
      bubblePoints.visible = true;
    } else {
      scene.background.setHex(ABOVE_BG_COLOR);
      scene.fog.color.setHex(ABOVE_FOG_COLOR);
      scene.fog.density = ABOVE_FOG_DENSITY;
      if (skyDomeMesh) skyDomeMesh.visible = true;
      underwaterTintMesh.visible = false;
      bubblePoints.visible = false;
    }
  }

  if (isUnderwater && bubbleGeo) {
    const bp = bubbleGeo.attributes.position.array;
    const count = bp.length / 3;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      bp[i3 + 1] += (0.85 + (i % 5) * 0.22) * dt;
      bp[i3] += Math.sin(elapsed * 2.1 + i * 1.3) * 0.25 * dt;
      if (bp[i3 + 1] > 2.4) {
        bp[i3 + 1] = -2.2;
        bp[i3] = (Math.random() - 0.5) * 6.5;
        bp[i3 + 2] = -0.4 - Math.random() * 6.5;
      }
    }
    bubbleGeo.attributes.position.needsUpdate = true;
  }
}

function setupControllers() {
  const controllerModelFactory = new XRControllerModelFactory();

  controller0 = renderer.xr.getController(0);
  playerRig.add(controller0);
  const grip0 = renderer.xr.getControllerGrip(0);
  grip0.add(controllerModelFactory.createControllerModel(grip0));
  playerRig.add(grip0);

  controller1 = renderer.xr.getController(1);
  playerRig.add(controller1);
  const grip1 = renderer.xr.getControllerGrip(1);
  grip1.add(controllerModelFactory.createControllerModel(grip1));
  playerRig.add(grip1);
}

function getWalkableHeight(x, z) {
  let y = getRenderedTerrainHeight(x, z);
  if (harbourApi && harbourApi.getFloorY) {
    const hy = harbourApi.getFloorY(x, z);
    if (hy !== null && hy > y) y = hy;
  }
  if (buildingsApi && buildingsApi.getFloorY) {
    const by = buildingsApi.getFloorY(x, z);
    if (by !== null && by > y) y = by;
  }
  if (house1Api && house1Api.getFloorY) {
    const hy = house1Api.getFloorY(x, z);
    if (hy !== null && hy > y) y = hy;
  }
  return y;
}

function setupDesktopControls() {
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyR') resetSpawn();

    if (e.code === 'KeyE') {
      if (buildingsApi) buildingsApi.toggleNearbyDoor(playerRig.position);
      if (house1Api) house1Api.toggleNearbyDoor(playerRig.position);
    }

  });
  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  window.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging || renderer.xr.isPresenting) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;

    desktopYaw -= dx * 0.004;
    desktopPitch = Math.max(-1.2, Math.min(1.2, desktopPitch - dy * 0.004));
    playerRig.rotation.y = desktopYaw;
    camera.rotation.x = desktopPitch;
  });
}

function resetSpawn() {
  const y = getTerrainHeight(SPAWN_X, SPAWN_Z);
  playerRig.position.set(SPAWN_X, y, SPAWN_Z);
  playerRig.rotation.y = SPAWN_YAW;
  desktopYaw = SPAWN_YAW;
  desktopPitch = 0.06;
  camera.rotation.x = desktopPitch;
  verticalVel = 0;
  isGrounded = true;
}

function readXRThumbsticks() {
  const session = renderer.xr.getSession();
  let moveX = 0;
  let moveY = 0;
  let turnX = 0;
  let sprinting = false;

  if (!session) return { moveX, moveY, turnX, sprinting };

  for (const source of session.inputSources) {
    const gp = source.gamepad;
    if (!gp) continue;

    // Grip button (button 1 on Quest Touch controllers) triggers sprint boost
    if (gp.buttons && gp.buttons[1] && gp.buttons[1].pressed) {
      sprinting = true;
    }

    const ax = gp.axes;
    if (!ax || ax.length < 2) continue;

    // Standard Quest Touch mapping: axes[2]=X, axes[3]=Y (fallback to 0/1 if shorter)
    const sx = ax.length >= 4 ? ax[2] : ax[0];
    const sy = ax.length >= 4 ? ax[3] : ax[1];

    if (source.handedness === 'left') {
      if (Math.abs(sx) > 0.12) moveX = sx;
      if (Math.abs(sy) > 0.12) moveY = sy;
    } else if (source.handedness === 'right') {
      if (Math.abs(sx) > 0.12) turnX = sx;
      // Allow right stick Y to move forward/back too if left isn't pushed
      if (Math.abs(moveY) < 0.01 && Math.abs(sy) > 0.12) moveY = sy;
    }
  }

  return { moveX, moveY, turnX, sprinting };
}

function updateLocomotion(dt) {
  let inputX = 0;
  let inputZ = 0;
  let sprinting = false;

  if (renderer.xr.isPresenting) {
    const xr = readXRThumbsticks();
    inputX = xr.moveX;
    inputZ = xr.moveY; // forward stick is negative
    sprinting = xr.sprinting;

    if (Math.abs(xr.turnX) > 0.001) {
      playerRig.rotation.y -= xr.turnX * TURN_SPEED * dt;
    }
  } else {
    if (keys['KeyW'] || keys['ArrowUp']) inputZ -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) inputZ += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) inputX -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) inputX += 1;
    sprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
  }

  const speed = sprinting ? SPRINT_SPEED : WALK_SPEED;

  // Normalize diagonal input
  const mag = Math.hypot(inputX, inputZ);
  if (mag > 1) {
    inputX /= mag;
    inputZ /= mag;
  }

  // Movement relative to active camera/headset gaze direction projected onto XZ plane
  camera.getWorldDirection(tmpForward);
  tmpForward.y = 0;
  if (tmpForward.lengthSq() < 0.0001) tmpForward.set(0, 0, -1);
  tmpForward.normalize();

  tmpRight.crossVectors(tmpForward, THREE.Object3D.DEFAULT_UP).normalize();

  moveDelta.set(0, 0, 0);
  if (mag > 0.01) {
    moveDelta
      .addScaledVector(tmpRight, inputX * speed * dt)
      .addScaledVector(tmpForward, -inputZ * speed * dt);

    const curX = playerRig.position.x;
    const curZ = playerRig.position.z;
    const curGroundY = getRenderedTerrainHeight(curX, curZ);

    let nextX = curX + moveDelta.x;
    let nextZ = curZ + moveDelta.z;
    let nextGroundY = getRenderedTerrainHeight(nextX, nextZ);

    // 1. Uncrossable deep ocean boundary (always allow wading in the river and climbing back out onto shore)
    const distFromCenter = Math.hypot(nextX, nextZ);
    const inOuterOcean = distFromCenter > 420 && nextGroundY < SEA_LEVEL + MAX_WATER_DEPTH;
    const movingShallower = nextGroundY > curGroundY;
    if (inOuterOcean && !movingShallower) {
      // Allow sliding along shore axis if possible
      const tryX = getRenderedTerrainHeight(nextX, curZ);
      const tryZ = getRenderedTerrainHeight(curX, nextZ);
      if (tryX >= SEA_LEVEL + MAX_WATER_DEPTH || tryX > curGroundY) {
        nextZ = curZ;
        nextGroundY = tryX;
      } else if (tryZ >= SEA_LEVEL + MAX_WATER_DEPTH || tryZ > curGroundY) {
        nextX = curX;
        nextGroundY = tryZ;
      } else {
        nextX = curX;
        nextZ = curZ;
        nextGroundY = curGroundY;
      }
    }

    // 2. Steep cliff / unclimbable waterfall cliff check
    getTerrainNormal(nextX, nextZ, tmpNormal);
    const goingUp = nextGroundY > curGroundY + 0.05;
    if (goingUp && tmpNormal.y < MAX_CLIMBABLE_NY) {
      // Block ascending sheer cliff, try axis slide so walking alongside cliffs feels smooth
      const nX = getTerrainNormal(nextX, curZ, tmpNormal).y;
      const nZ = getTerrainNormal(curX, nextZ, tmpNormal).y;
      if (nX >= MAX_CLIMBABLE_NY && getRenderedTerrainHeight(nextX, curZ) >= SEA_LEVEL + MAX_WATER_DEPTH) {
        nextZ = curZ;
        nextGroundY = getRenderedTerrainHeight(nextX, nextZ);
      } else if (nZ >= MAX_CLIMBABLE_NY && getRenderedTerrainHeight(curX, nextZ) >= SEA_LEVEL + MAX_WATER_DEPTH) {
        nextX = curX;
        nextGroundY = getRenderedTerrainHeight(nextX, nextZ);
      } else {
        nextX = curX;
        nextZ = curZ;
        nextGroundY = curGroundY;
      }
    }

    // 3. Controlled edge dampening when approaching a steep drop-off (prevents accidental tumbling)
    const dropAhead = curGroundY - nextGroundY;
    if (dropAhead > EDGE_DROP_THRESHOLD) {
      nextX = curX + (nextX - curX) * 0.45;
      nextZ = curZ + (nextZ - curZ) * 0.45;
      nextGroundY = getRenderedTerrainHeight(nextX, nextZ);
    }

    // 4. Solid collision with Stage 2 nature & Stage 3 structures (circles + AABB walls/rails)
    for (let i = 0; i < worldColliders.length; i++) {
      const c = worldColliders[i];
      if (c.type === 'box') {
        const clampedX = Math.max(c.minX, Math.min(nextX, c.maxX));
        const clampedZ = Math.max(c.minZ, Math.min(nextZ, c.maxZ));
        const dx = nextX - clampedX;
        const dz = nextZ - clampedZ;
        const dSq = dx * dx + dz * dz;
        if (dSq < PLAYER_RADIUS * PLAYER_RADIUS) {
          if (dSq > 1e-6) {
            const d = Math.sqrt(dSq);
            nextX = clampedX + (dx / d) * PLAYER_RADIUS;
            nextZ = clampedZ + (dz / d) * PLAYER_RADIUS;
          } else {
            const pLeft = Math.abs(nextX - c.minX);
            const pRight = Math.abs(c.maxX - nextX);
            const pTop = Math.abs(nextZ - c.minZ);
            const pBot = Math.abs(c.maxZ - nextZ);
            const m = Math.min(pLeft, pRight, pTop, pBot);
            if (m === pLeft) nextX = c.minX - PLAYER_RADIUS;
            else if (m === pRight) nextX = c.maxX + PLAYER_RADIUS;
            else if (m === pTop) nextZ = c.minZ - PLAYER_RADIUS;
            else nextZ = c.maxZ + PLAYER_RADIUS;
          }
        }
      } else {
        const dx = nextX - c.x;
        const dz = nextZ - c.z;
        const minDist = c.r + PLAYER_RADIUS;
        const dSq = dx * dx + dz * dz;
        if (dSq < minDist * minDist) {
          const d = Math.sqrt(dSq) || 0.001;
          nextX = c.x + (dx / d) * minDist;
          nextZ = c.z + (dz / d) * minDist;
        }
      }
    }

    playerRig.position.x = nextX;
    playerRig.position.z = nextZ;
  }

  // 5. Vertical following against terrain, bridge, jetty, ramp & building interior floors
  const targetGroundY = getWalkableHeight(playerRig.position.x, playerRig.position.z);
  const currentY = playerRig.position.y;
  const heightDiff = currentY - targetGroundY;

  if (heightDiff <= 0.02) {
    // Stepping uphill or grounded: smooth follow
    playerRig.position.y = targetGroundY;
    verticalVel = 0;
    isGrounded = true;
  } else if (heightDiff <= STEP_DOWN_BUFFER) {
    // Gentle step-down buffer cushion
    playerRig.position.y = THREE.MathUtils.lerp(currentY, targetGroundY, Math.min(1, dt * 16));
    verticalVel = 0;
    isGrounded = true;
  } else {
    // Controlled gravity with terminal velocity clamp
    isGrounded = false;
    verticalVel = Math.min(MAX_FALL_SPEED, verticalVel + GRAVITY * dt);
    const newY = currentY - verticalVel * dt;
    if (newY <= targetGroundY) {
      playerRig.position.y = targetGroundY;
      verticalVel = 0;
      isGrounded = true;
    } else {
      playerRig.position.y = newY;
    }
  }
}

function updateHud() {
  if (!hudEl || renderer.xr.isPresenting) return;
  const x = playerRig.position.x;
  const y = playerRig.position.y;
  const z = playerRig.position.z;

  // Cardinal compass heading
  camera.getWorldDirection(tmpForward);
  const angleRad = Math.atan2(tmpForward.x, -tmpForward.z); // 0 = North (-Z)
  let deg = (angleRad * 180) / Math.PI;
  if (deg < 0) deg += 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cardinal = dirs[Math.round(deg / 45) % 8];

  const slopeNy = getTerrainNormal(x, z, tmpNormal).y;
  const slopeDeg = Math.round((Math.acos(Math.min(1, Math.max(-1, slopeNy))) * 180) / Math.PI);

  hudEl.textContent =
    `Apricot Stage 3  |  ${cardinal} ${Math.round(deg)}°  |  Pos: ${Math.round(x)}, ${Math.round(z)}  |  Elev: ${y.toFixed(1)}m  |  Slope: ${slopeDeg}°${isUnderwater ? '  |  UNDERWATER' : ''}`;
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function render() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  updateLocomotion(dt);
  terrainApi.update(dt, elapsed);
  if (harbourApi) harbourApi.update(dt, elapsed);


  if (buildingsApi) buildingsApi.update(dt, elapsed, playerRig.position);
  updateUnderwaterEffects(dt, elapsed);
  updateHud();

  if (house1Api) house1Api.update(elapsed);

  renderer.render(scene, camera);
}
