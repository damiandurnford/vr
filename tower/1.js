import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';

export function createBaseWorld({
  towerX = 0,
  towerZ = -34,
  hillTopY = 5.0,
  hillBaseRadius = 34,
  hillTopRadius = 13.5,
  balconyOuterRadius = 10.6,
  liftShaftRadius = 2.55,
  numLevels = 7,
  floorHeight = 3.4,
  playerRadius = 0.42,
  getSnapTurnEnabled = () => true,
  onInteractHit = () => false,
  getLiftState = () => ({ riding: false, liftY: hillTopY })
}) {
  // =========================================================================
  // SCENE, RIG, CAMERA & RENDERER
  // =========================================================================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#041218');
  scene.fog = new THREE.FogExp2('#061922', 0.011);

  const playerRig = new THREE.Group();
  scene.add(playerRig);

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    260
  );
  playerRig.add(camera);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.xr.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  document.body.appendChild(renderer.domElement);
  document.body.appendChild(VRButton.createButton(renderer));

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // =========================================================================
  // CYBER CYAN LIGHTING & STARLIT SKY
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight('#22d3ee', '#042f2e', 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#cffafe', 2.4);
  keyLight.position.set(18, 38, 22);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const cyanRim = new THREE.PointLight('#22d3ee', 18, 45);
  cyanRim.position.set(-14, 14, -18);
  scene.add(cyanRim);

  const tealRim = new THREE.PointLight('#2dd4bf', 15, 45);
  tealRim.position.set(14, 18, -32);
  scene.add(tealRim);

  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 1024;
  skyCanvas.height = 512;
  const skyCtx = skyCanvas.getContext('2d');

  const grad = skyCtx.createLinearGradient(0, 0, 0, skyCanvas.height);
  grad.addColorStop(0.0, '#020912');
  grad.addColorStop(0.45, '#062436');
  grad.addColorStop(0.78, '#0b4f6c');
  grad.addColorStop(1.0, '#041218');
  skyCtx.fillStyle = grad;
  skyCtx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);

  const glows = [
    { x: 260, y: 165, r: 190, color: 'rgba(34, 211, 238, 0.22)' },
    { x: 740, y: 205, r: 210, color: 'rgba(16, 185, 129, 0.16)' }
  ];
  for (const g of glows) {
    const rg = skyCtx.createRadialGradient(g.x, g.y, 12, g.x, g.y, g.r);
    rg.addColorStop(0, g.color);
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    skyCtx.fillStyle = rg;
    skyCtx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);
  }

  const domeTex = new THREE.CanvasTexture(skyCanvas);
  domeTex.colorSpace = THREE.SRGBColorSpace;

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(190, 32, 24),
    new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide, fog: false })
  );
  scene.add(dome);

  const starCount = 2200;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const radius = 80 + Math.random() * 90;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = Math.abs(radius * Math.cos(phi));
    starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: '#cffafe', size: 0.45, fog: false })
  );
  scene.add(stars);

  // =========================================================================
  // HILL & APPROACH PATH
  // =========================================================================
  function getTerrainHeight(x, z) {
    const dx = x - towerX;
    const dz = z - towerZ;
    const dist = Math.hypot(dx, dz);

    if (dist <= hillTopRadius) return hillTopY;
    if (dist >= hillBaseRadius) return 0;

    const t = (dist - hillTopRadius) / (hillBaseRadius - hillTopRadius);
    const smooth = 0.5 * (1 + Math.cos(Math.PI * t));
    return hillTopY * smooth;
  }

  function getPathCenterX(z) {
    const zStart = 8.0;
    const zEnd = towerZ + balconyOuterRadius;
    const u = THREE.MathUtils.clamp((zStart - z) / (zStart - zEnd), 0, 1);
    return towerX + Math.sin(u * Math.PI * 1.5) * 4.2 * (1 - u * 0.65);
  }

  const pathStartZ = 7.5;
  const pathStartX = getPathCenterX(pathStartZ);
  const pathStartY = getTerrainHeight(pathStartX, pathStartZ);

  const terrainSize = 150;
  const terrainSegs = 120;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    posAttr.setY(i, getTerrainHeight(vx, vz));
  }
  terrainGeo.computeVertexNormals();

  const terrainMesh = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshStandardMaterial({
      color: '#0b2530',
      roughness: 0.85,
      metalness: 0.1
    })
  );
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  const pathMat = new THREE.MeshStandardMaterial({
    color: '#164e63',
    emissive: '#0891b2',
    emissiveIntensity: 0.25,
    roughness: 0.55,
    metalness: 0.25
  });
  const pathBorderMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.65,
    roughness: 0.3
  });

  const pathSteps = 44;
  const zMinPath = towerZ + balconyOuterRadius - 0.5;
  const zMaxPath = pathStartZ + 0.8;
  const pathWidth = 2.3;

  for (let i = 0; i < pathSteps; i++) {
    const t0 = i / pathSteps;
    const t1 = (i + 1) / pathSteps;
    const zA = THREE.MathUtils.lerp(zMaxPath, zMinPath, t0);
    const zB = THREE.MathUtils.lerp(zMaxPath, zMinPath, t1);
    const zMid = (zA + zB) * 0.5;
    const xMid = getPathCenterX(zMid);
    const yMid = getTerrainHeight(xMid, zMid) + 0.04;
    const segLen = Math.abs(zA - zB) * 1.15;

    const xNext = getPathCenterX(zMid - 0.2);
    const yaw = Math.atan2(xNext - xMid, -0.2);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(pathWidth, 0.08, segLen),
      pathMat
    );
    strip.position.set(xMid, yMid, zMid);
    strip.rotation.y = yaw;
    strip.receiveShadow = true;
    scene.add(strip);

    for (const side of [-1, 1]) {
      const marker = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.14, segLen * 0.7),
        pathBorderMat
      );
      const offsetX = Math.cos(yaw) * (pathWidth * 0.5 + 0.08) * side;
      const offsetZ = -Math.sin(yaw) * (pathWidth * 0.5 + 0.08) * side;
      marker.position.set(xMid + offsetX, yMid + 0.05, zMid + offsetZ);
      marker.rotation.y = yaw;
      scene.add(marker);
    }
  }

  playerRig.position.set(pathStartX, pathStartY, pathStartZ);
  camera.position.set(0, 1.6, 0);
  controls.target.set(towerX, hillTopY + 3.0, towerZ);

  // =========================================================================
  // WALL COLLISION REGISTRY & RAYCAST INTERACTION
  // =========================================================================
  const wallSegments = [];
  const interactiveObjects = [];

  function registerWallSegment(x1, z1, x2, z2, halfThick, minY, maxY) {
    wallSegments.push({ x1, z1, x2, z2, halfThick, minY, maxY });
  }

  const raycaster = new THREE.Raycaster();
  const tempMatrix = new THREE.Matrix4();
  const controllerModelFactory = new XRControllerModelFactory();

  const rayGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -6)
  ]);
  const rayMat = new THREE.LineBasicMaterial({ color: '#22d3ee' });

  function onSelectStart(event) {
    const controller = event.target;
    tempMatrix.identity().extractRotation(controller.matrixWorld);
    raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
    const hits = raycaster.intersectObjects(interactiveObjects, false);
    onInteractHit(hits);
  }

  for (let i = 0; i < 2; i++) {
    const controller = renderer.xr.getController(i);
    controller.add(new THREE.Line(rayGeo, rayMat));
    controller.addEventListener('selectstart', onSelectStart);
    playerRig.add(controller);

    const grip = renderer.xr.getControllerGrip(i);
    grip.add(controllerModelFactory.createControllerModel(grip));
    playerRig.add(grip);
  }

  const pointerNDC = new THREE.Vector2();
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (renderer.xr.isPresenting) return;
    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(interactiveObjects, false);
    onInteractHit(hits);
  });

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
    const py = playerRig.position.y;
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
  }

  // =========================================================================
  // THUMBSTICK LOCOMOTION
  // =========================================================================
  const moveSpeed = 3.6;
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

  function updateThumbstickLocomotion(dt) {
    const session = renderer.xr.getSession();
    if (!session) return;

    let moveX = 0;
    let moveY = 0;
    let turnX = 0;

    for (const source of session.inputSources) {
      const axes = source.gamepad?.axes;
      if (!axes || axes.length < 2) continue;

      if (source.handedness === 'left') {
        moveX = readStickX(axes);
        moveY = readStickY(axes);
      } else if (source.handedness === 'right') {
        turnX = readStickX(axes);
      }
    }

    const snapTurnEnabled = getSnapTurnEnabled();
    let turned = false;

    if (snapTurnEnabled) {
      if (Math.abs(turnX) > 0.6 && !snapCooldown) {
        playerRig.rotation.y -= Math.sign(turnX) * snapTurnAngle;
        snapCooldown = true;
        turned = true;
      } else if (Math.abs(turnX) < 0.25) {
        snapCooldown = false;
      }
    } else if (turnX !== 0) {
      playerRig.rotation.y -= turnX * smoothTurnSpeed * dt;
      turned = true;
    }

    if (turned) {
      playerRig.updateMatrixWorld(true);
    }

    if (moveX !== 0 || moveY !== 0) {
      computeHorizontalForward(forwardVec);
      rightVec.crossVectors(forwardVec, upAxis).normalize();

      moveDelta.set(0, 0, 0);
      moveDelta.addScaledVector(forwardVec, -moveY * moveSpeed * dt);
      moveDelta.addScaledVector(rightVec, moveX * moveSpeed * dt);
      playerRig.position.add(moveDelta);
    }

    resolveWorldCollisions();

    const distFromTower = Math.hypot(
      playerRig.position.x - towerX,
      playerRig.position.z - towerZ
    );
    const liftState = getLiftState();

    if (liftState.riding && distFromTower <= liftShaftRadius + 0.35) {
      playerRig.position.y = liftState.liftY;
    } else if (distFromTower > balconyOuterRadius + 0.25) {
      playerRig.position.y = getTerrainHeight(playerRig.position.x, playerRig.position.z);
    } else {
      let bestLvl = 0;
      let bestDiff = Infinity;
      for (let l = 0; l < numLevels; l++) {
        const ly = hillTopY + l * floorHeight;
        const diff = Math.abs(playerRig.position.y - ly);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestLvl = l;
        }
      }
      const floorY = hillTopY + bestLvl * floorHeight;
      if (Math.abs(playerRig.position.y - floorY) < 0.04) {
        playerRig.position.y = floorY;
      } else {
        playerRig.position.y = THREE.MathUtils.lerp(
          playerRig.position.y,
          floorY,
          Math.min(1, dt * 16)
        );
      }
    }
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
    interactiveObjects,
    registerWallSegment,
    updateThumbstickLocomotion
  };
}
