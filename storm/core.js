// Uploaded as part of v0.09
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';

export function createStormCore({
  castleX = 0,
  castleZ = -33,
  mapBoundaryRadius = 66,
  playerRadius = 0.42,
  getSnapTurnEnabled = () => true,
  getSeatedOffset = () => 0,
  getGroundHeight = () => 0.02,
  getWaterFactor = () => 1.0,
  isPositionBlocked = () => false,
  onFallLanded = () => {},
  onInteractHit = () => false,
  onSelectTrigger = () => {}
} = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#9ec5df');
  scene.fog = new THREE.Fog('#b3d2e6', 55, 148);

  const playerRig = new THREE.Group();
  scene.add(playerRig);

  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    240
  );
  playerRig.add(camera);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.xr.enabled = true;
  renderer.xr.setReferenceSpaceType('local-floor');
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  document.body.appendChild(renderer.domElement);
  document.body.appendChild(VRButton.createButton(renderer));

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  const hemiLight = new THREE.HemisphereLight('#e0f2fe', '#5c6b47', 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#fff1d6', 2.2);
  sunLight.position.set(28, 44, 24);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 5;
  sunLight.shadow.camera.far = 130;
  const shadowBound = 36;
  sunLight.shadow.camera.left = -shadowBound;
  sunLight.shadow.camera.right = shadowBound;
  sunLight.shadow.camera.top = shadowBound;
  sunLight.shadow.camera.bottom = -shadowBound;
  scene.add(sunLight);

  playerRig.position.set(castleX, 0.12, castleZ + 4.5);
  camera.position.set(0, 1.6, 0);
  controls.target.set(castleX, 2.2, castleZ + 14);
  controls.update();

  // =========================================================================
  // SPINNING STARS AROUND PLAYER / HEADSET WHEN STUNNED
  // =========================================================================
  const stunStarsGroup = new THREE.Group();
  stunStarsGroup.visible = false;
  playerRig.add(stunStarsGroup);

  const starMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#facc15',
    emissiveIntensity: 1.5,
    roughness: 0.2,
    flatShading: true
  });
  const starCount = 6;
  const starRadius = 0.58;
  for (let i = 0; i < starCount; i++) {
    const angle = (i / starCount) * Math.PI * 2;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), starMat);
    star.position.set(Math.cos(angle) * starRadius, 0.28, Math.sin(angle) * starRadius);
    stunStarsGroup.add(star);
  }

  let stunTimer = 0;
  const headWorldPos = new THREE.Vector3();
  const headLocalPos = new THREE.Vector3();

  function triggerWalkwayStun(durationSec = 5.0) {
    stunTimer = Math.max(stunTimer, durationSec);
    isSprinting = false;
    stunStarsGroup.visible = true;
  }

  function updateStunState(dt, elapsed) {
    if (stunTimer > 0) {
      stunTimer = Math.max(0, stunTimer - dt);
      stunStarsGroup.visible = stunTimer > 0;

      if (renderer.xr.isPresenting) {
        const xrCam = renderer.xr.getCamera();
        const eye = (xrCam && xrCam.cameras && xrCam.cameras[0]) || xrCam;
        if (eye && eye.matrixWorld) {
          headWorldPos.setFromMatrixPosition(eye.matrixWorld);
          if (Number.isFinite(headWorldPos.x) && Number.isFinite(headWorldPos.y) && Number.isFinite(headWorldPos.z)) {
            headLocalPos.copy(headWorldPos);
            playerRig.worldToLocal(headLocalPos);
            stunStarsGroup.position.set(
              headLocalPos.x,
              headLocalPos.y + 0.25 + Math.sin(elapsed * 8) * 0.04,
              headLocalPos.z
            );
          }
        }
      } else {
        stunStarsGroup.position.set(0, 1.85 + Math.sin(elapsed * 8) * 0.04, 0);
      }

      stunStarsGroup.rotation.y = elapsed * 5.2;
    } else {
      stunStarsGroup.visible = false;
    }
  }

  // =========================================================================
  // SMOOTH 1ST-PERSON FALLING ANIMATION
  // =========================================================================
  let verticalVel = 0;
  let isFalling = false;
  let fallStartSurface = null;
  let fallStartY = 0;

  function updateVerticalAndFall(dt, elapsed) {
    const rawGround = getGroundHeight(playerRig.position.x, playerRig.position.z);
    const baseGroundY = Number.isFinite(rawGround) ? rawGround : 0.02;
    const targetY = baseGroundY + getSeatedOffset();
    const currentY = playerRig.position.y;

    const deltaToTarget = currentY - targetY;

    if (!isFalling && deltaToTarget > 0.22) {
      isFalling = true;
      verticalVel = 0;
      fallStartY = currentY;
    }

    if (isFalling) {
      const gravity = 16.5;
      verticalVel += gravity * dt;
      const nextY = currentY - verticalVel * dt;

      const fallProgress = THREE.MathUtils.clamp(
        (fallStartY - nextY) / Math.max(0.5, fallStartY - targetY),
        0,
        1
      );
      camera.rotation.z = Math.sin(elapsed * 14) * 0.045 * fallProgress;
      camera.rotation.x = -0.06 * fallProgress;

      if (nextY <= targetY) {
        playerRig.position.y = targetY;
        verticalVel = 0;
        isFalling = false;
        camera.rotation.z = 0;
        camera.rotation.x = 0;
        onFallLanded({
          fromSurface: fallStartSurface,
          x: playerRig.position.x,
          y: baseGroundY,
          z: playerRig.position.z
        });
        fallStartSurface = null;
      } else {
        playerRig.position.y = nextY;
      }
    } else {
      camera.rotation.z = 0;
      camera.rotation.x = 0;
      playerRig.position.y = targetY;
    }
  }

  function setCurrentFallSurfaceHint(surfaceName) {
    if (!isFalling) {
      fallStartSurface = surfaceName;
    }
  }

  const wallSegments = [];
  const solidCylinders = [];
  const interactiveObjects = [];

  function registerWallSegment(x1, z1, x2, z2, halfThick, minY, maxY) {
    wallSegments.push({ x1, z1, x2, z2, halfThick, minY, maxY });
  }

  function registerSolidCylinder(x, z, radius, minY = -1, maxY = 20) {
    solidCylinders.push({ x, z, radius, minY, maxY });
  }

  function distToSegmentXZ(px, pz, x1, z1, x2, z2) {
    const vx = x2 - x1;
    const vz = z2 - z1;
    const wx = px - x1;
    const wz = pz - z1;
    const lenSq = vx * vx + vz * vz;
    const t = lenSq > 1e-6 ? THREE.MathUtils.clamp((wx * vx + wz * vz) / lenSq, 0, 1) : 0;
    const projX = x1 + t * vx;
    const projZ = z1 + t * vz;
    const dx = px - projX;
    const dz = pz - projZ;
    return { dist: Math.hypot(dx, dz), nx: dx, nz: dz };
  }

  function resolveWorldCollisions() {
    if (!Number.isFinite(playerRig.position.x) || !Number.isFinite(playerRig.position.z)) {
      playerRig.position.set(castleX, 0.12, castleZ + 4.5);
      return;
    }

    const seatedY = getSeatedOffset();
    const py = playerRig.position.y - seatedY;

    for (const seg of wallSegments) {
      if (py + 1.5 < seg.minY || py > seg.maxY) continue;
      const { dist, nx, nz } = distToSegmentXZ(
        playerRig.position.x,
        playerRig.position.z,
        seg.x1,
        seg.z1,
        seg.x2,
        seg.z2
      );
      const minAllowed = playerRadius + seg.halfThick;
      if (dist < minAllowed) {
        const d = dist > 1e-5 ? dist : 1e-5;
        const push = minAllowed - d;
        playerRig.position.x += (nx / d) * push;
        playerRig.position.z += (nz / d) * push;
      }
    }

    for (const cyl of solidCylinders) {
      if (py + 1.5 < cyl.minY || py > cyl.maxY) continue;
      const dx = playerRig.position.x - cyl.x;
      const dz = playerRig.position.z - cyl.z;
      const dist = Math.hypot(dx, dz);
      const minAllowed = playerRadius + cyl.radius;
      if (dist < minAllowed) {
        const d = dist > 1e-5 ? dist : 1e-5;
        const push = minAllowed - d;
        playerRig.position.x += (dx / d) * push;
        playerRig.position.z += (dz / d) * push;
      }
    }

    const bdx = playerRig.position.x - castleX;
    const bdz = playerRig.position.z - castleZ;
    const bDist = Math.hypot(bdx, bdz);
    const maxPlayerRadius = Math.max(4, mapBoundaryRadius - playerRadius - 0.5);
    if (bDist > maxPlayerRadius) {
      playerRig.position.x = castleX + (bdx / bDist) * maxPlayerRadius;
      playerRig.position.z = castleZ + (bdz / bDist) * maxPlayerRadius;
    }
  }

  // Sprint state
  const MAX_SPRINT = 5.0;
  let sprintCharge = MAX_SPRINT;
  let isSprinting = false;

  function updateSprintState(dt, wantsSprint, isMoving) {
    if (stunTimer > 0 || isFalling) {
      isSprinting = false;
      sprintCharge = Math.min(MAX_SPRINT, sprintCharge + 0.95 * dt);
      return false;
    }
    if (wantsSprint && isMoving && sprintCharge > 0.05) {
      isSprinting = true;
      sprintCharge = Math.max(0, sprintCharge - 1.35 * dt);
      if (sprintCharge <= 0.02) {
        isSprinting = false;
      }
    } else {
      isSprinting = false;
      sprintCharge = Math.min(MAX_SPRINT, sprintCharge + 0.95 * dt);
    }
    return isSprinting;
  }

  function getEffectiveMoveSpeed(baseSpeed = 3.8) {
    if (stunTimer > 0) return 0;
    const sprintMult = isSprinting ? 1.8 : 1.0;
    const rawWater = getWaterFactor();
    const waterMult = Number.isFinite(rawWater) ? rawWater : 1.0;
    return baseSpeed * sprintMult * waterMult;
  }

  // VR Controllers & Raycaster
  const raycaster = new THREE.Raycaster();
  const tempMatrix = new THREE.Matrix4();
  const controllerModelFactory = new XRControllerModelFactory();
  const controllers = [];

  const rayGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -5)
  ]);
  const rayMat = new THREE.LineBasicMaterial({ color: '#fde68a' });

  for (let i = 0; i < 2; i++) {
    const controller = renderer.xr.getController(i);
    controller.add(new THREE.Line(rayGeo, rayMat));
    controller.addEventListener('selectstart', (ev) => {
      const ctrl = ev.target;
      ctrl.updateMatrixWorld(true);
      tempMatrix.identity().extractRotation(ctrl.matrixWorld);
      raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
      raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
      const hits = raycaster.intersectObjects(interactiveObjects, false);
      onInteractHit(hits);
      onSelectTrigger(i, ctrl);
    });
    playerRig.add(controller);

    const grip = renderer.xr.getControllerGrip(i);
    grip.add(controllerModelFactory.createControllerModel(grip));
    playerRig.add(grip);

    controllers.push({ index: i, controller, grip });
  }

  // Thumbstick locomotion
  const smoothTurnSpeed = 2.0;
  const snapTurnAngle = THREE.MathUtils.degToRad(30);
  const deadzone = 0.2;
  let snapCooldown = false;

  const forwardVec = new THREE.Vector3();
  const rightVec = new THREE.Vector3();
  const moveDelta = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function readStickX(axes) {
    if (!axes) return 0;
    const val = axes.length >= 4 ? axes[2] : axes[0];
    return Math.abs(val ?? 0) > deadzone ? val : 0;
  }

  function readStickY(axes) {
    if (!axes) return 0;
    const val = axes.length >= 4 ? axes[3] : axes[1];
    return Math.abs(val ?? 0) > deadzone ? val : 0;
  }

  function computeHorizontalForward(outVec) {
    const xrCamera = renderer.xr.getCamera();
    const eyeCam = (xrCamera && xrCamera.cameras && xrCamera.cameras[0]) || xrCamera;
    const elems = eyeCam && eyeCam.matrixWorld ? eyeCam.matrixWorld.elements : null;
    if (elems) {
      outVec.set(-elems[8], 0, -elems[10]);
    } else {
      outVec.set(0, 0, -1).applyQuaternion(playerRig.quaternion);
      outVec.y = 0;
    }
    if (outVec.lengthSq() > 1e-6) {
      outVec.normalize();
    } else {
      outVec.set(0, 0, -1).applyQuaternion(playerRig.quaternion);
      outVec.y = 0;
      outVec.normalize();
    }
    return outVec;
  }

  function updateThumbstickLocomotion(dt, elapsed = 0) {
    const session = renderer.xr.getSession();
    if (!session) return;

    let moveX = 0;
    let moveY = 0;
    let turnX = 0;
    let leftStickPressed = false;

    for (const source of session.inputSources) {
      const axes = source.gamepad?.axes;
      if (source.handedness === 'left') {
        if (axes && axes.length >= 2) {
          moveX = readStickX(axes);
          moveY = readStickY(axes);
        }
        if (source.gamepad?.buttons?.[3]?.pressed) {
          leftStickPressed = true;
        }
      } else if (source.handedness === 'right') {
        if (axes && axes.length >= 2) {
          turnX = readStickX(axes);
        }
      }
    }

    const canMove = stunTimer <= 0;
    const isMoving = canMove && (moveX !== 0 || moveY !== 0);
    updateSprintState(dt, leftStickPressed, isMoving);

    if (getSnapTurnEnabled()) {
      if (Math.abs(turnX) > 0.6 && !snapCooldown) {
        playerRig.rotation.y -= Math.sign(turnX) * snapTurnAngle;
        snapCooldown = true;
      } else if (Math.abs(turnX) < 0.25) {
        snapCooldown = false;
      }
    } else if (turnX !== 0) {
      playerRig.rotation.y -= turnX * smoothTurnSpeed * dt;
    }

    if (isMoving) {
      const speed = getEffectiveMoveSpeed(3.8);
      computeHorizontalForward(forwardVec);
      rightVec.crossVectors(forwardVec, upAxis).normalize();
      moveDelta.set(0, 0, 0);
      moveDelta.addScaledVector(forwardVec, -moveY * speed * dt);
      moveDelta.addScaledVector(rightVec, moveX * speed * dt);

      const prevX = playerRig.position.x;
      const prevZ = playerRig.position.z;
      playerRig.position.add(moveDelta);

      const checkY = playerRig.position.y - getSeatedOffset();
      if (isPositionBlocked(playerRig.position.x, checkY, playerRig.position.z)) {
        playerRig.position.x = prevX;
        playerRig.position.z = prevZ;
      }
    }

    resolveWorldCollisions();
    updateVerticalAndFall(dt, elapsed);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return {
    scene,
    camera,
    renderer,
    controls,
    playerRig,
    controllers,
    interactiveObjects,
    registerWallSegment,
    registerSolidCylinder,
    resolveWorldCollisions,
    setCurrentFallSurfaceHint,
    updateVerticalAndFall,
    triggerWalkwayStun,
    updateStunState,
    updateSprintState,
    getEffectiveMoveSpeed,
    updateThumbstickLocomotion,
    getStunRemaining: () => stunTimer,
    getIsFalling: () => isFalling,
    getSprintInfo: () => ({ charge: sprintCharge, max: MAX_SPRINT, isSprinting })
  };
}
