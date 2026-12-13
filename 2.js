import * as THREE from 'three';

export function buildTowerSystems({
  scene,
  camera,
  renderer,
  playerRig,
  interactiveObjects,
  registerWallSegment,
  config,
  ui
}) {
  const {
    towerX,
    towerZ,
    hillTopY,
    hillBaseRadius,
    hillTopRadius,
    numLevels,
    floorHeight,
    segments,
    groundEntranceSeg,
    liftShaftRadius,
    balconyOuterRadius,
    armsReachDist,
    liftEnterPauseSec
  } = config;

  const {
    setStatus,
    updateKeyHud,
    updateStatsHud,
    getGameMode,
    getSeatedOffset,
    triggerRedFlash,
    showGameOver
  } = ui;

  const DOOR_SEGS_SIDE_A = new Set([3, 4]);
  const DOOR_SEGS_SIDE_B = new Set([11, 12]);
  const DOOR_CENTER_ANGLE_A = (4 / segments) * Math.PI * 2;
  const DOOR_CENTER_ANGLE_B = (12 / segments) * Math.PI * 2;

  const MAX_PISTOL_SHOTS = 5;
  const SHOT_RECHARGE_SEC = 2.4;
  const MAX_RUN_CHARGE = 5;
  const RUN_DRAIN_PER_SEC = 1.25;
  const RUN_RECHARGE_PER_SEC = 0.85;
  const MAX_HEARTS = 5;
  const EASY_HEART_RECHARGE_SEC = 6.0;
  const BLOB_ANIM_DURATION_SEC = 0.42;

  const PALETTE = {
    Emerald: { name: 'Emerald', hex: '#34d399', emissive: '#059669' },
    Amber:   { name: 'Amber',   hex: '#fbbf24', emissive: '#d97706' },
    Violet:  { name: 'Violet',  hex: '#c084fc', emissive: '#7e22ce' },
    Rose:    { name: 'Rose',    hex: '#fb7185', emissive: '#be123c' },
    Sky:     { name: 'Sky',     hex: '#38bdf8', emissive: '#0284c7' },
    Gold:    { name: 'Gold',    hex: '#eab308', emissive: '#ca8a04' }
  };

  const PASTEL_BLOB_PALETTE = [
    { hex: '#a7f3d0', emissive: '#34d399' }, // Pastel Mint
    { hex: '#ddd6fe', emissive: '#8b5cf6' }, // Pastel Lavender
    { hex: '#fed7aa', emissive: '#fb923c' }, // Pastel Peach
    { hex: '#bae6fd', emissive: '#38bdf8' }, // Pastel Powder Blue
    { hex: '#fef08a', emissive: '#eab308' }, // Pastel Buttercream
    { hex: '#fbcfe8', emissive: '#f472b6' }  // Pastel Cotton Candy
  ];

  const KEY_ORDER = [
    PALETTE.Emerald,
    PALETTE.Amber,
    PALETTE.Violet,
    PALETTE.Rose,
    PALETTE.Sky,
    PALETTE.Gold
  ];

  const LEVEL_DOOR_CONFIG = [
    { sideA: PALETTE.Emerald, sideB: null },
    { sideA: PALETTE.Emerald, sideB: PALETTE.Amber },
    { sideA: PALETTE.Violet,  sideB: PALETTE.Amber },
    { sideA: PALETTE.Violet,  sideB: PALETTE.Rose },
    { sideA: PALETTE.Sky,     sideB: PALETTE.Rose },
    { sideA: PALETTE.Sky,     sideB: PALETTE.Gold },
    { sideA: null,            sideB: PALETTE.Gold }
  ];

  // =========================================================================
  // MATERIALS
  // =========================================================================
  const darkExteriorMat = new THREE.MeshStandardMaterial({
    color: '#060c10',
    roughness: 0.72,
    metalness: 0.25
  });
  const innerWallMat = new THREE.MeshStandardMaterial({
    color: '#132f3d',
    roughness: 0.6,
    metalness: 0.28
  });
  const sillTrimMat = new THREE.MeshStandardMaterial({
    color: '#0e7490',
    emissive: '#0891b2',
    emissiveIntensity: 0.25,
    roughness: 0.4,
    metalness: 0.45
  });
  const solidFloorMat = new THREE.MeshStandardMaterial({
    color: '#132f3d',
    roughness: 0.55,
    metalness: 0.3,
    side: THREE.DoubleSide
  });
  const windowGlassMat = new THREE.MeshStandardMaterial({
    color: '#67e8f9',
    emissive: '#22d3ee',
    emissiveIntensity: 0.35,
    roughness: 0.1,
    metalness: 0.15,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // =========================================================================
  // FLOATING 3D GAME OVER SIGN (ATTACHED TO VR CAMERA)
  // =========================================================================
  const gameOverSign = new THREE.Group();
  gameOverSign.position.set(0, -0.04, -1.45);
  gameOverSign.visible = false;
  camera.add(gameOverSign);

  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512;
  signCanvas.height = 256;
  const sCtx = signCanvas.getContext('2d');

  sCtx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  sCtx.fillRect(16, 24, 480, 208);

  sCtx.strokeStyle = '#fb7185';
  sCtx.lineWidth = 8;
  sCtx.strokeRect(16, 24, 480, 208);

  sCtx.fillStyle = '#fb7185';
  sCtx.font = 'bold 64px system-ui, sans-serif';
  sCtx.textAlign = 'center';
  sCtx.fillText('GAME OVER', 256, 118);

  sCtx.fillStyle = '#fecdd3';
  sCtx.font = '28px system-ui, sans-serif';
  sCtx.fillText('Pull Trigger to Try Again', 256, 176);

  const signTexture = new THREE.CanvasTexture(signCanvas);
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.48),
    new THREE.MeshBasicMaterial({
      map: signTexture,
      transparent: true,
      depthTest: false
    })
  );
  signMesh.renderOrder = 999;
  gameOverSign.add(signMesh);

  // =========================================================================
  // 3D ICON GEOMETRIES (HEART, SHOE, DIAMOND)
  // =========================================================================
  function createHeartGeometry(scale = 1) {
    const x = 0;
    const y = 0;
    const heartShape = new THREE.Shape();
    heartShape.moveTo(x, y + 0.35 * scale);
    heartShape.bezierCurveTo(x, y + 0.55 * scale, x - 0.35 * scale, y + 0.65 * scale, x - 0.5 * scale, y + 0.35 * scale);
    heartShape.bezierCurveTo(x - 0.7 * scale, y - 0.05 * scale, x - 0.2 * scale, y - 0.35 * scale, x, y - 0.58 * scale);
    heartShape.bezierCurveTo(x + 0.2 * scale, y - 0.35 * scale, x + 0.7 * scale, y - 0.05 * scale, x + 0.5 * scale, y + 0.35 * scale);
    heartShape.bezierCurveTo(x + 0.35 * scale, y + 0.65 * scale, x, y + 0.55 * scale, x, y + 0.35 * scale);

    const geo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.22 * scale,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04 * scale,
      bevelThickness: 0.04 * scale
    });
    geo.center();
    return geo;
  }

  function createShoeGeometry(scale = 1) {
    const shoeShape = new THREE.Shape();
    shoeShape.moveTo(-0.55 * scale, -0.22 * scale);
    shoeShape.lineTo(0.55 * scale, -0.22 * scale);
    shoeShape.quadraticCurveTo(0.65 * scale, -0.02 * scale, 0.35 * scale, 0.06 * scale);
    shoeShape.lineTo(0.05 * scale, 0.12 * scale);
    shoeShape.lineTo(-0.12 * scale, 0.38 * scale);
    shoeShape.lineTo(-0.48 * scale, 0.34 * scale);
    shoeShape.lineTo(-0.55 * scale, -0.22 * scale);

    const geo = new THREE.ExtrudeGeometry(shoeShape, {
      depth: 0.22 * scale,
      bevelEnabled: false
    });
    geo.center();
    return geo;
  }

  const miniHeartGeo = createHeartGeometry(0.022);
  const miniShoeGeo = createShoeGeometry(0.022);
  const miniBulletGeo = new THREE.SphereGeometry(0.0095, 8, 8);
  const miniDiamondGeo = new THREE.OctahedronGeometry(0.013, 0);
  const pickupHeartGeo = createHeartGeometry(0.42);

  // =========================================================================
  // PLAYER STATS, HAPTICS & GAME OVER STATE
  // =========================================================================
  let shotsByHand = [MAX_PISTOL_SHOTS, MAX_PISTOL_SHOTS];
  let shotRechargeAccum = [0, 0];
  let runCharge = MAX_RUN_CHARGE;
  let isRunning = false;
  let hearts = MAX_HEARTS;
  let heartRechargeAccum = 0;
  let invulnTimer = 0;
  let isGameOver = false;

  const collectedKeys = new Set();

  function pulseBothControllers(intensity = 0.85, durationMs = 180) {
    const session = renderer.xr.getSession();
    if (!session) return;
    for (const source of session.inputSources) {
      const gp = source.gamepad;
      if (!gp) continue;
      if (gp.hapticActuators && gp.hapticActuators.length > 0) {
        gp.hapticActuators[0].pulse(intensity, durationMs).catch(() => {});
      } else if (gp.vibrationActuator && typeof gp.vibrationActuator.playEffect === 'function') {
        gp.vibrationActuator.playEffect('dual-rumble', {
          startDelay: 0,
          duration: durationMs,
          weakMagnitude: intensity,
          strongMagnitude: intensity
        }).catch(() => {});
      }
    }
  }

  function syncStatsHud() {
    if (typeof updateStatsHud === 'function') {
      updateStatsHud({
        leftShots: Math.floor(shotsByHand[0]),
        rightShots: Math.floor(shotsByHand[1]),
        maxShots: MAX_PISTOL_SHOTS,
        runCharge,
        maxRunCharge: MAX_RUN_CHARGE,
        hearts,
        maxHearts: MAX_HEARTS,
        isRunning
      });
    }
  }

  function damagePlayerHeart(reason) {
    if (invulnTimer > 0 || hearts <= 0 || isGameOver) return;
    hearts = Math.max(0, hearts - 1);
    invulnTimer = 1.25;

    pulseBothControllers(0.95, 220);
    if (typeof triggerRedFlash === 'function') {
      triggerRedFlash();
    }

    syncStatsHud();
    if (hearts === 0) {
      isGameOver = true;
      isRunning = false;
      gameOverSign.visible = true;
      setStatus('GAME OVER — Out of hearts!');
      if (typeof showGameOver === 'function') {
        showGameOver(true);
      }
    } else {
      setStatus(`${reason} (${hearts}/${MAX_HEARTS} hearts left)`);
    }
  }

  // =========================================================================
  // CONTROLLER TOP CROWN ICONS
  // =========================================================================
  const controllerCrowns = [null, null];

  function buildControllerCrown(controller, handIndex) {
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 0.095, -0.02);
    controller.add(crownGroup);

    const shotPips = [];
    const midPips = [];
    const diamondPips = [];

    for (let i = 0; i < MAX_PISTOL_SHOTS; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: '#67e8f9',
        emissive: '#22d3ee',
        emissiveIntensity: 1.4,
        roughness: 0.2
      });
      const mesh = new THREE.Mesh(miniBulletGeo, mat);
      const offsetX = (i - (MAX_PISTOL_SHOTS - 1) * 0.5) * 0.025;
      mesh.position.set(offsetX, 0.032, 0);
      crownGroup.add(mesh);
      shotPips.push(mat);
    }

    const midGeo = handIndex === 0 ? miniShoeGeo : miniHeartGeo;
    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: handIndex === 0 ? '#fde047' : '#fb7185',
        emissive: handIndex === 0 ? '#eab308' : '#e11d48',
        emissiveIntensity: 1.35,
        roughness: 0.2
      });
      const mesh = new THREE.Mesh(midGeo, mat);
      const offsetX = (i - 2) * 0.028;
      mesh.position.set(offsetX, 0.011, 0);
      crownGroup.add(mesh);
      midPips.push(mat);
    }

    const startKeyIdx = handIndex === 0 ? 0 : 3;
    for (let i = 0; i < 3; i++) {
      const keySpec = KEY_ORDER[startKeyIdx + i];
      const mat = new THREE.MeshStandardMaterial({
        color: '#1e293b',
        emissive: '#1e293b',
        emissiveIntensity: 0.1,
        roughness: 0.25
      });
      const mesh = new THREE.Mesh(miniDiamondGeo, mat);
      const offsetX = (i - 1) * 0.034;
      mesh.position.set(offsetX, -0.012, 0);
      crownGroup.add(mesh);
      diamondPips.push({ mat, mesh, keySpec });
    }

    controllerCrowns[handIndex] = { handIndex, shotPips, midPips, diamondPips };
  }

  function updateControllerCrowns(elapsed = 0) {
    const activeRun = Math.floor(runCharge + 0.01);
    const dimColor = new THREE.Color('#1e293b');
    const shotColor = new THREE.Color('#22d3ee');
    const shoeColor = isRunning ? new THREE.Color('#4ade80') : new THREE.Color('#facc15');
    const heartColor = new THREE.Color('#fb7185');

    for (let h = 0; h < 2; h++) {
      const crown = controllerCrowns[h];
      if (!crown) continue;

      const handShots = Math.floor(shotsByHand[h]);
      for (let i = 0; i < MAX_PISTOL_SHOTS; i++) {
        const lit = i < handShots;
        crown.shotPips[i].color.copy(lit ? shotColor : dimColor);
        crown.shotPips[i].emissive.copy(lit ? shotColor : dimColor);
        crown.shotPips[i].emissiveIntensity = lit ? 1.5 : 0.1;
      }

      if (h === 0) {
        for (let i = 0; i < MAX_RUN_CHARGE; i++) {
          const lit = i < activeRun;
          crown.midPips[i].color.copy(lit ? shoeColor : dimColor);
          crown.midPips[i].emissive.copy(lit ? shoeColor : dimColor);
          crown.midPips[i].emissiveIntensity = lit ? 1.4 : 0.1;
        }
      } else {
        for (let i = 0; i < MAX_HEARTS; i++) {
          const lit = i < hearts;
          crown.midPips[i].color.copy(lit ? heartColor : dimColor);
          crown.midPips[i].emissive.copy(lit ? heartColor : dimColor);
          crown.midPips[i].emissiveIntensity = lit ? 1.5 : 0.1;
        }
      }

      for (const d of crown.diamondPips) {
        const owned = collectedKeys.has(d.keySpec.name);
        if (owned) {
          d.mat.color.set(d.keySpec.hex);
          d.mat.emissive.set(d.keySpec.emissive);
          d.mat.emissiveIntensity = 1.65;
          d.mesh.rotation.y = elapsed * 1.8;
        } else {
          d.mat.color.copy(dimColor);
          d.mat.emissive.copy(dimColor);
          d.mat.emissiveIntensity = 0.1;
        }
      }
    }
  }

  // =========================================================================
  // LOCAL WALL REGISTRY & CIRCULAR OUTER MAP BOUNDARY WALL
  // =========================================================================
  const localWalls = [];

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

  function addWorldWallSegment(wx1, wz1, wx2, wz2, halfThick, minY, maxY, mat = darkExteriorMat, collide = true) {
    const dx = wx2 - wx1;
    const dz = wz2 - wz1;
    const len = Math.hypot(dx, dz);
    if (len < 0.05) return null;

    const cx = (wx1 + wx2) * 0.5;
    const cz = (wz1 + wz2) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const h = Math.max(0.1, maxY - minY);
    const yaw = Math.atan2(dx, dz);

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(halfThick * 2, h, len),
      mat
    );
    mesh.position.set(cx, cy, cz);
    mesh.rotation.y = yaw;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    if (collide) {
      registerWallSegment(wx1, wz1, wx2, wz2, halfThick, minY, maxY);
      localWalls.push({ x1: wx1, z1: wz1, x2: wx2, z2: wz2, halfThick, minY, maxY });
    }
    return mesh;
  }

  function buildCircularMapBoundaryWall() {
    const boundaryRadius = Math.max(balconyOuterRadius + 14, hillBaseRadius + 10);
    const wallSegs = 48;
    const wallH = 3.2;

    for (let s = 0; s < wallSegs; s++) {
      const a0 = (s / wallSegs) * Math.PI * 2;
      const a1 = ((s + 1) / wallSegs) * Math.PI * 2;
      const x0 = towerX + Math.sin(a0) * boundaryRadius;
      const z0 = towerZ + Math.cos(a0) * boundaryRadius;
      const x1 = towerX + Math.sin(a1) * boundaryRadius;
      const z1 = towerZ + Math.cos(a1) * boundaryRadius;
      addWorldWallSegment(x0, z0, x1, z1, 0.35, -0.5, wallH, darkExteriorMat, true);
    }

    const capRing = new THREE.Mesh(
      new THREE.TorusGeometry(boundaryRadius, 0.16, 10, wallSegs),
      sillTrimMat
    );
    capRing.rotation.x = Math.PI / 2;
    capRing.position.set(towerX, wallH, towerZ);
    scene.add(capRing);
  }

  function addFullWallWindow(x0, z0, x1, z1, yFloor, yTop) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const segLen = Math.hypot(dx, dz);
    const winW = Math.max(0.4, segLen - 0.06);
    const sillTopY = yFloor + 0.92;
    const headerBotY = yTop - 0.14;
    const winH = Math.max(0.7, headerBotY - sillTopY);
    const winY = sillTopY + winH * 0.5;

    const cx = (x0 + x1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    const yaw = Math.atan2(dx, dz) + Math.PI * 0.5;

    const winGroup = new THREE.Group();
    winGroup.position.set(cx, winY, cz);
    winGroup.rotation.y = yaw;
    scene.add(winGroup);

    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(winW, winH),
      windowGlassMat
    );
    pane.position.z = 0.04;
    winGroup.add(pane);

    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(winW + 0.06, 0.05, 0.14),
      sillTrimMat
    );
    topBar.position.set(0, winH * 0.5 - 0.025, 0.04);

    const botBar = topBar.clone();
    botBar.position.set(0, -winH * 0.5 + 0.025, 0.04);

    const leftBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, winH, 0.14),
      sillTrimMat
    );
    leftBar.position.set(-winW * 0.5 + 0.025, 0, 0.04);

    const rightBar = leftBar.clone();
    rightBar.position.set(winW * 0.5 - 0.025, 0, 0.04);

    winGroup.add(topBar, botBar, leftBar, rightBar);
  }

  function addFullHeightColumnWall(x0, z0, x1, z1, yFloor, yTop, halfThick, collide = true) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.05) return;

    const lowerH = Math.max(0.4, (yTop - yFloor) * 0.45);
    addWorldWallSegment(x0, z0, x1, z1, halfThick, yFloor, yFloor + lowerH, innerWallMat, collide);

    const glassH = Math.max(0.5, (yTop - yFloor) - lowerH - 0.08);
    const glassY = yFloor + lowerH + glassH * 0.5;
    const winW = Math.max(0.35, segLen - 0.12);
    const cx = (x0 + x1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    const yaw = Math.atan2(dx, dz) + Math.PI * 0.5;

    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(winW, glassH),
      windowGlassMat
    );
    pane.position.set(cx, glassY, cz);
    pane.rotation.y = yaw;
    scene.add(pane);

    if (collide) {
      localWalls.push({
        x1: x0,
        z1: z0,
        x2: x1,
        z2: z1,
        halfThick,
        minY: yFloor + lowerH,
        maxY: yTop
      });
    }
  }

  function createSolidRingSlab(innerR, outerR, thickness, mat) {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);

    if (innerR > 0.02) {
      const hole = new THREE.Path();
      hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: false,
      curveSegments: segments * 2
    });
    extrudeGeo.rotateX(Math.PI / 2);

    const mesh = new THREE.Mesh(extrudeGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function buildSolidLevelFloor(levelIndex, yFloor) {
    const slabThickness = 0.16;
    const yOffset = levelIndex === 0 ? 0.04 : 0;
    const floorMesh = createSolidRingSlab(
      liftShaftRadius,
      balconyOuterRadius,
      slabThickness,
      solidFloorMat
    );
    floorMesh.position.set(towerX, yFloor + yOffset + slabThickness * 0.5, towerZ);
    scene.add(floorMesh);
  }

  function buildSolidTopFloorRoof(roofY) {
    const roofMesh = createSolidRingSlab(
      liftShaftRadius,
      balconyOuterRadius,
      0.24,
      solidFloorMat
    );
    roofMesh.position.set(towerX, roofY + 0.12, towerZ);
    scene.add(roofMesh);

    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(balconyOuterRadius, 0.12, 12, segments * 2),
      sillTrimMat
    );
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.set(towerX, roofY, towerZ);
    scene.add(outerRim);

    const innerRim = new THREE.Mesh(
      new THREE.TorusGeometry(liftShaftRadius, 0.09, 12, segments * 2),
      sillTrimMat
    );
    innerRim.rotation.x = Math.PI / 2;
    innerRim.position.set(towerX, roofY, towerZ);
    scene.add(innerRim);
  }

  function getSpiralWindowSegs(levelIndex) {
    const baseOffsets = [0, 4, 8, 12];
    const set = new Set();
    for (const off of baseOffsets) {
      const seg = (((groundEntranceSeg + off + levelIndex) % segments) + segments) % segments;
      set.add(seg);
    }
    return set;
  }

  function buildBalconyAndSpiralWindows(levelIndex, yFloor) {
    const yTop = yFloor + floorHeight;
    const spiralWindowSegs = getSpiralWindowSegs(levelIndex);

    for (let s = 0; s < segments; s++) {
      const a0 = (s / segments) * Math.PI * 2;
      const a1 = ((s + 1) / segments) * Math.PI * 2;

      const x0 = towerX + Math.sin(a0) * balconyOuterRadius;
      const z0 = towerZ + Math.cos(a0) * balconyOuterRadius;
      const x1 = towerX + Math.sin(a1) * balconyOuterRadius;
      const z1 = towerZ + Math.cos(a1) * balconyOuterRadius;

      const isEntranceGap = levelIndex === 0 && s === groundEntranceSeg;
      const isSpiralWindow = spiralWindowSegs.has(s) && !isEntranceGap;

      if (isEntranceGap) {
        addWorldWallSegment(x0, z0, x1, z1, 0.18, yFloor + 2.55, yTop, darkExteriorMat, true);
        for (const ang of [a0, a1]) {
          const px = towerX + Math.sin(ang) * balconyOuterRadius;
          const pz = towerZ + Math.cos(ang) * balconyOuterRadius;
          const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.18, 2.55, 10),
            sillTrimMat
          );
          post.position.set(px, yFloor + 1.275, pz);
          scene.add(post);
        }
      } else if (isSpiralWindow) {
        addWorldWallSegment(x0, z0, x1, z1, 0.15, yFloor, yFloor + 0.92, darkExteriorMat, true);
        addWorldWallSegment(x0, z0, x1, z1, 0.15, yTop - 0.14, yTop, darkExteriorMat, true);
        addFullWallWindow(x0, z0, x1, z1, yFloor, yTop);
      } else {
        addWorldWallSegment(x0, z0, x1, z1, 0.15, yFloor, yTop, darkExteriorMat, true);
      }
    }
  }

  function buildInnerMazeRings(yFloor) {
    const yTop = yFloor + floorHeight;
    const ringRadii = [4.65, 6.55, 8.4];

    for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
      const radius = ringRadii[rIdx];
      const gapSeg = Math.floor(Math.random() * segments);

      for (let s = 0; s < segments; s++) {
        if (s === gapSeg) continue;

        const a0 = (s / segments) * Math.PI * 2;
        const a1 = ((s + 1) / segments) * Math.PI * 2;

        const x0 = towerX + Math.sin(a0) * radius;
        const z0 = towerZ + Math.cos(a0) * radius;
        const x1 = towerX + Math.sin(a1) * radius;
        const z1 = towerZ + Math.cos(a1) * radius;

        addFullHeightColumnWall(x0, z0, x1, z1, yFloor, yTop, 0.1, true);
      }
    }
  }

  // =========================================================================
  // LIFT DOORS, DIRECTION ARROWS, BALCONY DIAMONDS & HEART PICKUPS
  // =========================================================================
  const liftDoors = [];
  const balconyKeys = [];
  const levelHearts = [];

  let liftCurrentLevel = 0;
  let liftTargetLevel = 0;
  let playerRidingLift = false;
  let wasOnLiftPlatform = false;
  let liftEnterPauseTimer = 0;
  let pendingRideDoor = null;
  let lastLockedMsgTime = -10;

  let beaconCoreRef = null;
  let beaconBaseY = 5.2;

  function collectKey(keyObj) {
    if (!keyObj || keyObj.collected) return;
    keyObj.collected = true;
    keyObj.mesh.visible = false;
    collectedKeys.add(keyObj.colorName);
    updateKeyHud(collectedKeys);
    updateControllerCrowns();
    setStatus(`Collected ${keyObj.colorName} diamond (${collectedKeys.size}/6)!`);
  }

  function collectHeartPickup(heartObj) {
    if (!heartObj || heartObj.collected) return;
    if (hearts >= MAX_HEARTS) {
      setStatus('Hearts already full (5/5)');
      return;
    }
    heartObj.collected = true;
    heartObj.mesh.visible = false;
    hearts = Math.min(MAX_HEARTS, hearts + 1);
    syncStatsHud();
    updateControllerCrowns();
    setStatus(`Picked up a heart (${hearts}/${MAX_HEARTS})`);
  }

  function spawnLevelHearts() {
    const heartMat = new THREE.MeshStandardMaterial({
      color: '#fb7185',
      emissive: '#e11d48',
      emissiveIntensity: 1.5,
      roughness: 0.2
    });
    const heartRadius = 7.45;

    for (let lvl = 0; lvl < numLevels; lvl++) {
      const yFloor = hillTopY + lvl * floorHeight;
      const seg = (lvl * 5 + 2) % segments;
      const ang = ((seg + 0.5) / segments) * Math.PI * 2;
      const hx = towerX + Math.sin(ang) * heartRadius;
      const hz = towerZ + Math.cos(ang) * heartRadius;

      const mesh = new THREE.Mesh(pickupHeartGeo, heartMat);
      mesh.position.set(hx, yFloor + 1.05, hz);
      scene.add(mesh);

      levelHearts.push({
        level: lvl,
        baseY: yFloor + 1.05,
        mesh,
        collected: false
      });
    }
  }

  function hasMatchingColorBelow(currentLvl, colorName) {
    for (let below = 0; below < currentLvl; below++) {
      const cfg = LEVEL_DOOR_CONFIG[below];
      if (!cfg) continue;
      if (cfg.sideA?.name === colorName || cfg.sideB?.name === colorName) {
        return true;
      }
    }
    return false;
  }

  function getDoorTravelDirection(door) {
    if (door.level === 0) return 'up';
    if (door.level === numLevels - 1) return 'down';
    return hasMatchingColorBelow(door.level, door.colorName) ? 'down' : 'up';
  }

  function beginLiftRide(door) {
    if (liftCurrentLevel !== liftTargetLevel) return;

    const currentLvl = liftCurrentLevel;
    const dir = door ? getDoorTravelDirection(door) : 'up';
    const nextLvl = dir === 'down'
      ? Math.max(0, currentLvl - 1)
      : Math.min(numLevels - 1, currentLvl + 1);

    if (nextLvl === currentLvl) return;

    liftTargetLevel = nextLvl;
    playerRidingLift = true;
    setStatus(
      dir === 'down'
        ? `${door.colorName} matches a floor below — lift going down to Level ${nextLvl + 1}`
        : `Lift going up to Level ${nextLvl + 1}`
    );
  }

  function createDirectionArrowMesh(arrowDir, colorSpec) {
    const arrowGroup = new THREE.Group();
    const arrowMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: colorSpec.hex,
      emissiveIntensity: 0.8,
      roughness: 0.25,
      metalness: 0.3
    });

    const shaft = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.24, 0.05),
      arrowMat
    );
    shaft.position.set(0, -0.04, 0.12);

    const head = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.22, 4),
      arrowMat
    );
    head.rotation.y = Math.PI * 0.25;
    head.position.set(0, 0.14, 0.12);

    arrowGroup.add(shaft, head);

    if (arrowDir === 'down') {
      arrowGroup.rotation.z = Math.PI;
    }

    return { arrowGroup, arrowMat };
  }

  function createFramedSlidingDoorPair(level, doorAngle, yFloor, yTop, colorSpec) {
    const doorPivot = new THREE.Group();
    doorPivot.position.set(
      towerX + Math.sin(doorAngle) * liftShaftRadius,
      yFloor,
      towerZ + Math.cos(doorAngle) * liftShaftRadius
    );
    doorPivot.rotation.y = doorAngle;
    scene.add(doorPivot);

    const ceilingSpanH = Math.max(0.5, yTop - yFloor);
    const leafW = 0.56;
    const leafH = Math.min(2.35, ceilingSpanH - 0.14);
    const leafT = 0.08;
    const centerGapHalf = 0.025;
    const spanW = (centerGapHalf + leafW) * 2;

    const frameMat = new THREE.MeshStandardMaterial({
      color: colorSpec.hex,
      emissive: colorSpec.emissive,
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.65
    });

    const headerH = Math.max(0.12, ceilingSpanH - leafH);
    const topHeader = new THREE.Mesh(
      new THREE.BoxGeometry(spanW + 0.24, headerH, 0.18),
      frameMat
    );
    topHeader.position.set(0, leafH + headerH * 0.5, 0);

    const leftJamb = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, ceilingSpanH, 0.18),
      frameMat
    );
    leftJamb.position.set(-(spanW * 0.5 + 0.05), ceilingSpanH * 0.5, 0);

    const rightJamb = leftJamb.clone();
    rightJamb.position.set(spanW * 0.5 + 0.05, ceilingSpanH * 0.5, 0);

    doorPivot.add(topHeader, leftJamb, rightJamb);

    const doorObj = {
      level,
      angle: doorAngle,
      worldX: towerX + Math.sin(doorAngle) * liftShaftRadius,
      worldZ: towerZ + Math.cos(doorAngle) * liftShaftRadius,
      yFloor,
      colorName: colorSpec.name,
      leftLeaf: null,
      rightLeaf: null,
      leafW,
      centerGapHalf,
      openAmount: 0,
      targetOpen: 0,
      arrowGroup: null,
      arrowMat: null
    };

    const arrowDir = getDoorTravelDirection(doorObj);
    const { arrowGroup, arrowMat } = createDirectionArrowMesh(arrowDir, colorSpec);
    arrowGroup.position.set(0, leafH + 0.34, 0);
    doorPivot.add(arrowGroup);
    doorObj.arrowGroup = arrowGroup;
    doorObj.arrowMat = arrowMat;

    const doorMat = new THREE.MeshStandardMaterial({
      color: colorSpec.hex,
      emissive: colorSpec.emissive,
      emissiveIntensity: 0.55,
      roughness: 0.28,
      metalness: 0.55
    });

    const leftLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(leafW, leafH, leafT),
      doorMat
    );
    leftLeaf.position.set(-(centerGapHalf + leafW * 0.5), leafH * 0.5, 0);
    doorPivot.add(leftLeaf);

    const rightLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(leafW, leafH, leafT),
      doorMat
    );
    rightLeaf.position.set(centerGapHalf + leafW * 0.5, leafH * 0.5, 0);
    doorPivot.add(rightLeaf);

    doorObj.leftLeaf = leftLeaf;
    doorObj.rightLeaf = rightLeaf;

    liftDoors.push(doorObj);
  }

  function buildCentralColumnAndDoors() {
    const totalHeight = numLevels * floorHeight;

    for (let s = 0; s < segments; s++) {
      if (DOOR_SEGS_SIDE_A.has(s) || DOOR_SEGS_SIDE_B.has(s)) continue;

      const angle = (s / segments) * Math.PI * 2;
      const px = towerX + Math.sin(angle) * liftShaftRadius;
      const pz = towerZ + Math.cos(angle) * liftShaftRadius;

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, totalHeight, 10),
        sillTrimMat
      );
      rod.position.set(px, hillTopY + totalHeight * 0.5, pz);
      scene.add(rod);
    }

    for (let lvl = 0; lvl < LEVEL_DOOR_CONFIG.length; lvl++) {
      const yFloor = hillTopY + lvl * floorHeight;
      const yTop = yFloor + floorHeight;
      const cfg = LEVEL_DOOR_CONFIG[lvl];

      for (let s = 0; s < segments; s++) {
        const a0 = (s / segments) * Math.PI * 2;
        const a1 = ((s + 1) / segments) * Math.PI * 2;
        const x0 = towerX + Math.sin(a0) * liftShaftRadius;
        const z0 = towerZ + Math.cos(a0) * liftShaftRadius;
        const x1 = towerX + Math.sin(a1) * liftShaftRadius;
        const z1 = towerZ + Math.cos(a1) * liftShaftRadius;

        const hasDoorA = DOOR_SEGS_SIDE_A.has(s) && Boolean(cfg.sideA);
        const hasDoorB = DOOR_SEGS_SIDE_B.has(s) && Boolean(cfg.sideB);

        if (!hasDoorA && !hasDoorB) {
          addFullHeightColumnWall(x0, z0, x1, z1, yFloor, yTop, 0.1, true);
        }
      }

      if (cfg.sideA) {
        createFramedSlidingDoorPair(lvl, DOOR_CENTER_ANGLE_A, yFloor, yTop, cfg.sideA);
      }
      if (cfg.sideB) {
        createFramedSlidingDoorPair(lvl, DOOR_CENTER_ANGLE_B, yFloor, yTop, cfg.sideB);
      }
    }
  }

  function spawnBalconyKeys() {
    const keyRadius = balconyOuterRadius - 1.05;

    for (let lvl = 0; lvl < KEY_ORDER.length; lvl++) {
      const yFloor = hillTopY + lvl * floorHeight;
      const colorSpec = KEY_ORDER[lvl];
      const keySeg = (lvl * 3 + 6) % segments;
      const keyAngle = ((keySeg + 0.5) / segments) * Math.PI * 2;

      const kx = towerX + Math.sin(keyAngle) * keyRadius;
      const kz = towerZ + Math.cos(keyAngle) * keyRadius;

      const keyMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({
          color: colorSpec.hex,
          emissive: colorSpec.emissive,
          emissiveIntensity: 1.5,
          roughness: 0.2
        })
      );
      keyMesh.position.set(kx, yFloor + 1.1, kz);
      keyMesh.userData = { keyIndex: balconyKeys.length };
      scene.add(keyMesh);
      interactiveObjects.push(keyMesh);

      balconyKeys.push({
        colorName: colorSpec.name,
        baseY: yFloor + 1.1,
        mesh: keyMesh,
        collected: false
      });
    }
  }

  // =========================================================================
  // PASTEL PATROLLING BLOBS, MODE SCALING & REVERSE-POP RESPAWN
  // =========================================================================
  const BLOB_RADIUS = 0.32;
  const PLAYER_RADIUS = 0.42;
  const sentries = [];
  const activeBullets = [];
  const popParticles = [];

  const sentryAlertMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#ef4444',
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.5
  });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f8fafc',
    emissiveIntensity: 0.45,
    roughness: 0.2
  });
  const eyePupilMat = new THREE.MeshStandardMaterial({
    color: '#090d16',
    roughness: 0.3
  });
  const bulletMat = new THREE.MeshStandardMaterial({
    color: '#67e8f9',
    emissive: '#22d3ee',
    emissiveIntensity: 2.2,
    roughness: 0.15
  });

  function createBlobMesh(pastelSpec) {
    const blobGroup = new THREE.Group();

    const pastelMat = new THREE.MeshStandardMaterial({
      color: pastelSpec.hex,
      emissive: pastelSpec.emissive,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.25
    });

    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.62, 6, 12),
      pastelMat
    );
    body.castShadow = true;
    blobGroup.add(body);

    for (const side of [-1, 1]) {
      const eyeWhite = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 10, 10),
        eyeWhiteMat
      );
      eyeWhite.position.set(side * 0.095, 0.22, 0.21);

      const pupil = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 8, 8),
        eyePupilMat
      );
      pupil.position.set(side * 0.095, 0.22, 0.265);

      blobGroup.add(eyeWhite, pupil);
    }

    return { blobGroup, body, pastelMat };
  }

  function rebuildLevelSentries() {
    for (const s of sentries) {
      scene.remove(s.mesh);
    }
    sentries.length = 0;

    const mode = typeof getGameMode === 'function' ? getGameMode() : 'normal';
    const isNormal = mode === 'normal';

    // More blobs in Normal mode (6 per floor vs 4 in Easy mode)
    const patrolConfigs = isNormal
      ? [
          { radius: 3.6, offset: 0.0 },
          { radius: 3.6, offset: Math.PI },
          { radius: 5.6, offset: 0.8 },
          { radius: 7.5, offset: 1.6 },
          { radius: 9.5, offset: 0.4 },
          { radius: 9.5, offset: 0.4 + Math.PI }
        ]
      : [
          { radius: 3.6, offset: 0.0 },
          { radius: 5.6, offset: 1.2 },
          { radius: 7.5, offset: 2.4 },
          { radius: 9.5, offset: 3.6 }
        ];

    for (let lvl = 0; lvl < numLevels - 1; lvl++) {
      const yFloor = hillTopY + lvl * floorHeight;
      for (let idx = 0; idx < patrolConfigs.length; idx++) {
        const cfg = patrolConfigs[idx];
        const isFast = (lvl + idx) % 2 === 1;
        const speed = isFast ? 1.75 : 0.85;
        const dir = ((lvl + idx) % 2 === 0) ? 1 : -1;
        const angle = ((lvl * 1.1 + cfg.offset) % (Math.PI * 2));
        const pastelSpec = PASTEL_BLOB_PALETTE[(lvl * 2 + idx) % PASTEL_BLOB_PALETTE.length];

        const { blobGroup, body, pastelMat } = createBlobMesh(pastelSpec);
        const x = towerX + Math.sin(angle) * cfg.radius;
        const z = towerZ + Math.cos(angle) * cfg.radius;
        blobGroup.position.set(x, yFloor + 0.65, z);
        scene.add(blobGroup);

        sentries.push({
          level: lvl,
          yFloor,
          radius: cfg.radius,
          angle,
          patrolDir: dir,
          patrolSpeed: speed,
          chaseSpeed: speed * 1.45,
          scentRadius: 4.5,
          turnTimer: 1.8 + ((lvl * 0.7 + idx * 1.1) % 3.2),
          chasing: false,
          state: 'patrol',
          stateTimer: 0,
          bounceVx: 0,
          bounceVz: 0,
          pastelSpec,
          pastelMat,
          popOrigin: new THREE.Vector3(),
          mesh: blobGroup,
          bodyMesh: body
        });
      }
    }
  }

  function resolveBlobBoundaries(s) {
    const dxCenter = s.mesh.position.x - towerX;
    const dzCenter = s.mesh.position.z - towerZ;
    const distCenter = Math.hypot(dxCenter, dzCenter);
    const minLiftR = liftShaftRadius + BLOB_RADIUS + 0.16;
    const maxOuterR = balconyOuterRadius - BLOB_RADIUS - 0.16;

    if (distCenter < minLiftR) {
      const len = distCenter > 1e-5 ? distCenter : 1;
      s.mesh.position.x = towerX + (dxCenter / len) * minLiftR;
      s.mesh.position.z = towerZ + (dzCenter / len) * minLiftR;
    } else if (distCenter > maxOuterR) {
      const len = distCenter > 1e-5 ? distCenter : 1;
      s.mesh.position.x = towerX + (dxCenter / len) * maxOuterR;
      s.mesh.position.z = towerZ + (dzCenter / len) * maxOuterR;
    }

    const minY = s.yFloor;
    const maxY = s.yFloor + 1.3;
    for (const seg of localWalls) {
      if (maxY < seg.minY || minY > seg.maxY) continue;
      const { dist, nx, nz } = distToSegmentXZ(
        s.mesh.position.x,
        s.mesh.position.z,
        seg.x1,
        seg.z1,
        seg.x2,
        seg.z2
      );
      const minAllowed = BLOB_RADIUS + seg.halfThick;
      if (dist < minAllowed) {
        const d = dist > 1e-5 ? dist : 1e-5;
        const push = minAllowed - d;
        s.mesh.position.x += (nx / d) * push;
        s.mesh.position.z += (nz / d) * push;
      }
    }
  }

  function triggerBlobPop(s) {
    if (s.state !== 'patrol') return;
    s.state = 'popping';
    s.stateTimer = BLOB_ANIM_DURATION_SEC;
    s.popOrigin.copy(s.mesh.position);

    const isAlert = s.chasing;
    const particleGeo = new THREE.SphereGeometry(0.085, 8, 8);
    const particleMat = new THREE.MeshStandardMaterial({
      color: isAlert ? '#fde047' : s.pastelSpec.hex,
      emissive: isAlert ? '#f59e0b' : s.pastelSpec.emissive,
      emissiveIntensity: 1.8,
      roughness: 0.2
    });

    for (let i = 0; i < 16; i++) {
      const pMesh = new THREE.Mesh(particleGeo, particleMat);
      pMesh.position.copy(s.popOrigin);
      scene.add(pMesh);

      const theta = Math.random() * Math.PI * 2;
      const upSpeed = 1.6 + Math.random() * 2.8;
      const outSpeed = 2.0 + Math.random() * 3.2;

      popParticles.push({
        mesh: pMesh,
        vx: Math.cos(theta) * outSpeed,
        vy: upSpeed,
        vz: Math.sin(theta) * outSpeed,
        life: BLOB_ANIM_DURATION_SEC
      });
    }

    const mode = typeof getGameMode === 'function' ? getGameMode() : 'normal';
    const respawnSec = mode === 'normal' ? 18 : 10;
    setStatus(`Pop! Respawns in ${respawnSec}s`);
  }

  function startReversePopRespawn(s) {
    s.state = 'respawning';
    s.stateTimer = BLOB_ANIM_DURATION_SEC;
    s.chasing = false;
    s.bounceVx = 0;
    s.bounceVz = 0;
    s.bodyMesh.material = s.pastelMat;

    const px = towerX + Math.sin(s.angle) * s.radius;
    const pz = towerZ + Math.cos(s.angle) * s.radius;
    const py = s.yFloor + 0.65;
    s.mesh.position.set(px, py, pz);
    s.mesh.scale.set(0.08, 0.08, 0.08);
    s.mesh.visible = true;

    const particleGeo = new THREE.SphereGeometry(0.085, 8, 8);
    const particleMat = new THREE.MeshStandardMaterial({
      color: s.pastelSpec.hex,
      emissive: s.pastelSpec.emissive,
      emissiveIntensity: 1.8,
      roughness: 0.2
    });

    for (let i = 0; i < 16; i++) {
      const theta = (i / 16) * Math.PI * 2;
      const startDist = 2.4;
      const pMesh = new THREE.Mesh(particleGeo, particleMat);
      const sx = px + Math.cos(theta) * startDist;
      const sz = pz + Math.sin(theta) * startDist;
      const sy = py + 1.1;
      pMesh.position.set(sx, sy, sz);
      scene.add(pMesh);

      popParticles.push({
        mesh: pMesh,
        vx: (px - sx) / BLOB_ANIM_DURATION_SEC,
        vy: (py - sy) / BLOB_ANIM_DURATION_SEC,
        vz: (pz - sz) / BLOB_ANIM_DURATION_SEC,
        life: BLOB_ANIM_DURATION_SEC
      });
    }
  }

  function fireLaserBullet(originVec, dirVec, handIndex = 1) {
    if (isGameOver) return false;
    if (shotsByHand[handIndex] < 1) {
      const sideLabel = handIndex === 0 ? 'Left' : 'Right';
      setStatus(`${sideLabel} pistol recharging...`);
      return false;
    }

    shotsByHand[handIndex] = Math.max(0, shotsByHand[handIndex] - 1);
    syncStatsHud();
    updateControllerCrowns();

    const bulletMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      bulletMat
    );
    bulletMesh.position.copy(originVec);
    scene.add(bulletMesh);

    const normDir = dirVec.clone().normalize();
    activeBullets.push({
      mesh: bulletMesh,
      dir: normDir,
      speed: 26,
      life: 1.6
    });
    return true;
  }

  const tempGunMatrix = new THREE.Matrix4();
  const tempGunOrigin = new THREE.Vector3();
  const tempGunDir = new THREE.Vector3();

  for (let i = 0; i < 2; i++) {
    const controller = renderer.xr.getController(i);
    buildControllerCrown(controller, i);

    controller.addEventListener('selectstart', (ev) => {
      if (isGameOver) {
        resetGame();
        return;
      }
      const ctrl = ev.target;
      ctrl.updateMatrixWorld(true);
      tempGunMatrix.identity().extractRotation(ctrl.matrixWorld);
      tempGunOrigin.setFromMatrixPosition(ctrl.matrixWorld);
      tempGunDir.set(0, 0, -1).applyMatrix4(tempGunMatrix).normalize();
      tempGunOrigin.addScaledVector(tempGunDir, 0.18);
      fireLaserBullet(tempGunOrigin, tempGunDir, i);
    });
  }

  const desktopRay = new THREE.Raycaster();
  const desktopNdc = new THREE.Vector2();
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (renderer.xr.isPresenting || isGameOver) return;
    desktopNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
    desktopNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    desktopRay.setFromCamera(desktopNdc, camera);
    const handIdx = shotsByHand[1] >= 1 ? 1 : 0;
    fireLaserBullet(desktopRay.ray.origin, desktopRay.ray.direction, handIdx);
  });

  function updateBulletsAndParticles(dt) {
    for (let i = activeBullets.length - 1; i >= 0; i--) {
      const b = activeBullets[i];
      b.life -= dt;
      if (b.life <= 0) {
        scene.remove(b.mesh);
        activeBullets.splice(i, 1);
        continue;
      }

      const step = b.speed * dt;
      b.mesh.position.addScaledVector(b.dir, step);

      const bx = b.mesh.position.x;
      const by = b.mesh.position.y;
      const bz = b.mesh.position.z;

      let hitSomething = false;
      for (const s of sentries) {
        if (s.state !== 'patrol') continue;
        const dy = Math.abs(by - s.mesh.position.y);
        const dxz = Math.hypot(bx - s.mesh.position.x, bz - s.mesh.position.z);
        if (dy < 0.65 && dxz < BLOB_RADIUS + 0.16) {
          triggerBlobPop(s);
          hitSomething = true;
          break;
        }
      }

      if (!hitSomething) {
        for (const seg of localWalls) {
          if (by < seg.minY || by > seg.maxY) continue;
          const { dist } = distToSegmentXZ(bx, bz, seg.x1, seg.z1, seg.x2, seg.z2);
          if (dist < seg.halfThick + 0.06) {
            hitSomething = true;
            break;
          }
        }
      }

      if (hitSomething) {
        scene.remove(b.mesh);
        activeBullets.splice(i, 1);
      }
    }

    for (let i = popParticles.length - 1; i >= 0; i--) {
      const p = popParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        popParticles.splice(i, 1);
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      const sc = Math.max(0.05, Math.min(1.4, p.life * 2.2));
      p.mesh.scale.set(sc, sc, sc);
    }
  }

  function updateSentries(dt, elapsed) {
    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const px = playerRig.position.x;
    const py = playerRig.position.y - seatedY;
    const pz = playerRig.position.z;
    const minContactDist = BLOB_RADIUS + PLAYER_RADIUS + 0.06;

    const mode = typeof getGameMode === 'function' ? getGameMode() : 'normal';
    const respawnDelaySec = mode === 'normal' ? 18.0 : 10.0;

    for (let i = 0; i < sentries.length; i++) {
      const s = sentries[i];

      if (s.state === 'popping') {
        s.stateTimer -= dt;
        const progress = 1 - Math.max(0, s.stateTimer / BLOB_ANIM_DURATION_SEC);
        const swell = 1 + progress * 1.35;
        s.mesh.scale.set(swell, Math.max(0.05, 1 - progress * 0.85), swell);
        if (s.stateTimer <= 0) {
          s.state = 'waiting';
          s.stateTimer = Math.max(0, respawnDelaySec - BLOB_ANIM_DURATION_SEC);
          s.mesh.visible = false;
        }
        continue;
      }

      if (s.state === 'waiting') {
        s.stateTimer -= dt;
        if (s.stateTimer <= 0) {
          startReversePopRespawn(s);
        }
        continue;
      }

      if (s.state === 'respawning') {
        s.stateTimer -= dt;
        const progress = 1 - Math.max(0, s.stateTimer / BLOB_ANIM_DURATION_SEC);
        const expand = Math.max(0.08, progress);
        s.mesh.scale.set(expand, expand, expand);
        if (s.stateTimer <= 0) {
          s.state = 'patrol';
          s.mesh.scale.set(1, 1, 1);
        }
        continue;
      }

      const onSameFloor = Math.abs(py - s.yFloor) < 1.1;

      if (Math.hypot(s.bounceVx, s.bounceVz) > 0.05) {
        s.mesh.position.x += s.bounceVx * dt;
        s.mesh.position.z += s.bounceVz * dt;
        const decay = Math.max(0, 1 - dt * 6.5);
        s.bounceVx *= decay;
        s.bounceVz *= decay;
      } else {
        if (onSameFloor && !s.chasing) {
          const sx = s.mesh.position.x;
          const sz = s.mesh.position.z;
          const toPlayerX = px - sx;
          const toPlayerZ = pz - sz;
          const distToPlayer = Math.hypot(toPlayerX, toPlayerZ);

          if (distToPlayer < s.scentRadius) {
            const tangentX = Math.cos(s.angle) * s.patrolDir;
            const tangentZ = -Math.sin(s.angle) * s.patrolDir;
            const invDist = distToPlayer > 1e-4 ? 1 / distToPlayer : 0;
            const dirToPlayerX = toPlayerX * invDist;
            const dirToPlayerZ = toPlayerZ * invDist;

            const alignment = tangentX * dirToPlayerX + tangentZ * dirToPlayerZ;
            if (alignment > -0.25) {
              s.chasing = true;
              s.bodyMesh.material = sentryAlertMat;
              setStatus(`A blob caught your scent on Level ${s.level + 1}!`);
            }
          }
        }

        if (s.chasing) {
          const dx = px - s.mesh.position.x;
          const dz = pz - s.mesh.position.z;
          const dist = Math.hypot(dx, dz);

          if (!onSameFloor || dist > s.scentRadius * 1.65) {
            s.chasing = false;
            s.bodyMesh.material = s.pastelMat;
            s.angle = Math.atan2(s.mesh.position.x - towerX, s.mesh.position.z - towerZ);
          } else if (dist > minContactDist) {
            const step = Math.min(dist - minContactDist, s.chaseSpeed * dt);
            s.mesh.position.x += (dx / dist) * step;
            s.mesh.position.z += (dz / dist) * step;
            s.mesh.rotation.y = Math.atan2(dx, dz);
          }
        } else {
          s.turnTimer -= dt;
          if (s.turnTimer <= 0) {
            s.patrolDir *= -1;
            s.turnTimer = 1.6 + Math.random() * 3.4;
          }
          const angularSpeed = s.patrolSpeed / Math.max(1, s.radius);
          s.angle += s.patrolDir * angularSpeed * dt;
          s.mesh.position.x = towerX + Math.sin(s.angle) * s.radius;
          s.mesh.position.z = towerZ + Math.cos(s.angle) * s.radius;
          s.mesh.rotation.y = Math.atan2(
            Math.cos(s.angle) * s.patrolDir,
            -Math.sin(s.angle) * s.patrolDir
          );
        }
      }

      if (onSameFloor) {
        const dx = s.mesh.position.x - playerRig.position.x;
        const dz = s.mesh.position.z - playerRig.position.z;
        const dist = Math.hypot(dx, dz);

        if (dist < minContactDist) {
          const len = dist > 1e-5 ? dist : 1;
          const nx = dx / len;
          const nz = dz / len;
          const overlap = minContactDist - dist;

          s.mesh.position.x += nx * (overlap * 0.75 + 0.12);
          s.mesh.position.z += nz * (overlap * 0.75 + 0.12);
          playerRig.position.x -= nx * (overlap * 0.25 + 0.08);
          playerRig.position.z -= nz * (overlap * 0.25 + 0.08);

          s.bounceVx = nx * 5.2;
          s.bounceVz = nz * 5.2;
          s.patrolDir *= -1;
          s.mesh.rotation.y = Math.atan2(nx, nz);

          damagePlayerHeart('Bumped by a blob');
        }
      }

      resolveBlobBoundaries(s);

      const bounce = Math.sin(elapsed * (s.chasing ? 14 : 7) + i) * 0.05;
      s.mesh.position.y = s.yFloor + 0.65 + bounce;
    }
  }

  function updatePlayerResources(dt, elapsed) {
    let changed = false;

    if (invulnTimer > 0) {
      invulnTimer = Math.max(0, invulnTimer - dt);
    }

    for (let h = 0; h < 2; h++) {
      if (shotsByHand[h] < MAX_PISTOL_SHOTS) {
        const prevFloor = Math.floor(shotsByHand[h]);
        shotRechargeAccum[h] += dt;
        if (shotRechargeAccum[h] >= SHOT_RECHARGE_SEC) {
          shotRechargeAccum[h] -= SHOT_RECHARGE_SEC;
          shotsByHand[h] = Math.min(MAX_PISTOL_SHOTS, shotsByHand[h] + 1);
        }
        if (Math.floor(shotsByHand[h]) !== prevFloor) changed = true;
      } else {
        shotRechargeAccum[h] = 0;
      }
    }

    let wantsRun = false;
    const session = renderer.xr.getSession();
    if (session && !isGameOver) {
      for (const source of session.inputSources) {
        if (source.handedness === 'left' && source.gamepad?.buttons?.[3]?.pressed) {
          wantsRun = true;
          break;
        }
      }
    }

    const prevRunFloor = Math.floor(runCharge + 0.01);
    if (wantsRun && runCharge > 0.05) {
      isRunning = true;
      runCharge = Math.max(0, runCharge - RUN_DRAIN_PER_SEC * dt);
      if (runCharge <= 0.02) {
        isRunning = false;
      }
    } else {
      isRunning = false;
      runCharge = Math.min(MAX_RUN_CHARGE, runCharge + RUN_RECHARGE_PER_SEC * dt);
    }
    if (Math.floor(runCharge + 0.01) !== prevRunFloor) changed = true;

    const mode = typeof getGameMode === 'function' ? getGameMode() : 'normal';
    if (mode === 'easy' && hearts < MAX_HEARTS && !isGameOver) {
      heartRechargeAccum += dt;
      if (heartRechargeAccum >= EASY_HEART_RECHARGE_SEC) {
        heartRechargeAccum -= EASY_HEART_RECHARGE_SEC;
        hearts = Math.min(MAX_HEARTS, hearts + 1);
        changed = true;
      }
    } else {
      heartRechargeAccum = 0;
    }

    if (changed) {
      syncStatsHud();
    }
    updateControllerCrowns(elapsed);
  }

  // =========================================================================
  // RESET / TRY AGAIN
  // =========================================================================
  function resetGame() {
    isGameOver = false;
    gameOverSign.visible = false;
    hearts = MAX_HEARTS;
    shotsByHand = [MAX_PISTOL_SHOTS, MAX_PISTOL_SHOTS];
    shotRechargeAccum = [0, 0];
    runCharge = MAX_RUN_CHARGE;
    isRunning = false;
    invulnTimer = 0;
    collectedKeys.clear();

    liftCurrentLevel = 0;
    liftTargetLevel = 0;
    playerRidingLift = false;
    liftGroup.position.y = hillTopY;

    for (const k of balconyKeys) {
      k.collected = false;
      k.mesh.visible = true;
    }
    for (const h of levelHearts) {
      h.collected = false;
      h.mesh.visible = true;
    }
    rebuildLevelSentries();

    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    playerRig.position.set(towerX, seatedY, 7.5);
    updateKeyHud(collectedKeys);
    syncStatsHud();
    updateControllerCrowns();
    if (typeof showGameOver === 'function') {
      showGameOver(false);
    }
    setStatus('New run started — collect all 6 diamonds!');
  }

  // =========================================================================
  // BUILD TOWER, OUTER BOUNDARY WALL & LIFT PLATFORM
  // =========================================================================
  buildCircularMapBoundaryWall();

  for (let lvl = 0; lvl < numLevels; lvl++) {
    const yFloor = hillTopY + lvl * floorHeight;
    buildSolidLevelFloor(lvl, yFloor);
    buildBalconyAndSpiralWindows(lvl, yFloor);

    if (lvl < numLevels - 1) {
      buildInnerMazeRings(yFloor);
    } else {
      const roofY = yFloor + floorHeight;
      buildSolidTopFloorRoof(roofY);

      const beaconGroup = new THREE.Group();
      beaconGroup.position.set(towerX, yFloor, towerZ);
      scene.add(beaconGroup);

      const crownLight = new THREE.PointLight('#eab308', 24, 28);
      crownLight.position.set(0, beaconBaseY, 0);
      beaconGroup.add(crownLight);

      const beaconCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.72, 0),
        new THREE.MeshStandardMaterial({
          color: '#fef08a',
          emissive: '#eab308',
          emissiveIntensity: 2.2,
          roughness: 0.12
        })
      );
      beaconCore.position.set(0, beaconBaseY, 0);
      beaconGroup.add(beaconCore);
      beaconCoreRef = beaconCore;
    }
  }

  buildCentralColumnAndDoors();
  spawnBalconyKeys();
  spawnLevelHearts();
  rebuildLevelSentries();
  syncStatsHud();
  updateControllerCrowns();

  const liftGroup = new THREE.Group();
  liftGroup.position.set(towerX, hillTopY, towerZ);
  scene.add(liftGroup);

  const liftPlatform = new THREE.Mesh(
    new THREE.CylinderGeometry(liftShaftRadius - 0.12, liftShaftRadius - 0.12, 0.16, 24),
    new THREE.MeshStandardMaterial({
      color: '#0e7490',
      emissive: '#164e63',
      emissiveIntensity: 0.4,
      roughness: 0.35,
      metalness: 0.65
    })
  );
  liftPlatform.position.y = 0.08;
  liftPlatform.receiveShadow = true;
  liftGroup.add(liftPlatform);

  const fenceLen = (liftShaftRadius - 0.25) * 2;
  const fenceH = 1.15;
  const dividerFence = new THREE.Mesh(
    new THREE.BoxGeometry(fenceLen, fenceH, 0.12),
    new THREE.MeshStandardMaterial({
      color: '#67e8f9',
      emissive: '#22d3ee',
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.7
    })
  );
  dividerFence.position.set(0, 0.16 + fenceH * 0.5, 0);
  dividerFence.rotation.y = Math.PI * 0.5;
  liftGroup.add(dividerFence);

  function enforceLiftDividerCollision() {
    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const ly = liftGroup.position.y;
    const py = playerRig.position.y - seatedY;
    if (py + 1.5 < ly || py > ly + 0.16 + fenceH) return;

    const halfSpanZ = fenceLen * 0.5;
    const dz = playerRig.position.z - towerZ;
    if (Math.abs(dz) > halfSpanZ + 0.42) return;

    const dx = playerRig.position.x - towerX;
    const minX = 0.42 + 0.08;
    if (Math.abs(dx) < minX) {
      const sign = dx >= 0 ? 1 : -1;
      playerRig.position.x = towerX + sign * minX;
    }
  }

  function enforceLiftShaftDoorGate() {
    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const dx = playerRig.position.x - towerX;
    const dz = playerRig.position.z - towerZ;
    const dist = Math.hypot(dx, dz);
    const py = playerRig.position.y - seatedY;

    const approxLvl = Math.round((py - hillTopY) / floorHeight);
    const lvlY = hillTopY + approxLvl * floorHeight;
    const nearFloor = approxLvl >= 0 && approxLvl < numLevels && Math.abs(py - lvlY) < 0.8;

    if (!nearFloor) return;

    const playerAngle = Math.atan2(dx, dz);
    const normPlayerAngle = ((playerAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

    const gateBandInner = liftShaftRadius - 0.35;
    const gateBandOuter = liftShaftRadius + 0.45;

    if (dist > gateBandInner && dist < gateBandOuter) {
      let allowedThrough = false;
      for (const door of liftDoors) {
        if (door.level !== approxLvl || door.openAmount < 0.6) continue;
        const doorAngle = ((door.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        let diff = Math.abs(normPlayerAngle - doorAngle);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        if (diff < 0.48) {
          allowedThrough = true;
          break;
        }
      }

      if (!allowedThrough) {
        const pushR = gateBandOuter + 0.05;
        const len = dist > 1e-5 ? dist : 1;
        playerRig.position.x = towerX + (dx / len) * pushR;
        playerRig.position.z = towerZ + (dz / len) * pushR;
      }
    }
  }

  function findNearestReachableDoor(px, py, pz) {
    let bestDoor = null;
    let bestDist = armsReachDist;
    for (const door of liftDoors) {
      const dY = Math.abs(py - door.yFloor);
      if (dY >= 1.25) continue;
      const dXZ = Math.hypot(px - door.worldX, pz - door.worldZ);
      if (dXZ < bestDist) {
        bestDist = dXZ;
        bestDoor = door;
      }
    }
    return bestDoor;
  }

  function update(dt, elapsed) {
    updatePlayerResources(dt, elapsed);
    if (isGameOver) {
      updateBulletsAndParticles(dt);
      return;
    }

    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const px = playerRig.position.x;
    const py = playerRig.position.y - seatedY;
    const pz = playerRig.position.z;
    const distFromCenter = Math.hypot(px - towerX, pz - towerZ);
    const onPlatform = distFromCenter <= liftShaftRadius - 0.35;

    if (!playerRidingLift && liftCurrentLevel === liftTargetLevel) {
      const approxLvl = THREE.MathUtils.clamp(
        Math.round((py - hillTopY) / floorHeight),
        0,
        numLevels - 1
      );
      const lvlY = hillTopY + approxLvl * floorHeight;
      if (Math.abs(py - lvlY) < 0.75) {
        liftCurrentLevel = approxLvl;
        liftTargetLevel = approxLvl;
      }
    }

    if (onPlatform && !playerRidingLift && liftCurrentLevel === liftTargetLevel) {
      if (!wasOnLiftPlatform) {
        liftEnterPauseTimer = liftEnterPauseSec;
        pendingRideDoor = findNearestReachableDoor(px, py, pz) || null;
      } else if (liftEnterPauseTimer > 0) {
        liftEnterPauseTimer = Math.max(0, liftEnterPauseTimer - dt);
        if (liftEnterPauseTimer === 0) {
          beginLiftRide(pendingRideDoor);
          pendingRideDoor = null;
        }
      }
    } else if (!onPlatform) {
      liftEnterPauseTimer = 0;
      pendingRideDoor = null;
    }
    wasOnLiftPlatform = onPlatform;

    for (const door of liftDoors) {
      const dXZ = Math.hypot(px - door.worldX, pz - door.worldZ);
      const dY = Math.abs(py - door.yFloor);
      const inArmsReach = dXZ < armsReachDist && dY < 1.25;

      if (inArmsReach) {
        if (collectedKeys.has(door.colorName)) {
          door.targetOpen = 1;
        } else {
          door.targetOpen = 0;
          if (elapsed - lastLockedMsgTime > 2.6) {
            lastLockedMsgTime = elapsed;
            setStatus(`You need the ${door.colorName} diamond to open this lift door.`);
          }
        }
      } else {
        door.targetOpen = 0;
      }

      door.openAmount = THREE.MathUtils.lerp(
        door.openAmount,
        door.targetOpen,
        Math.min(1, dt * 7)
      );
      const slideOffset = door.openAmount * (door.leafW * 0.92);
      door.leftLeaf.position.x = -(door.centerGapHalf + door.leafW * 0.5) - slideOffset;
      door.rightLeaf.position.x = (door.centerGapHalf + door.leafW * 0.5) + slideOffset;

      if (door.arrowMat && door.arrowGroup) {
        const isOpeningAnim = door.targetOpen > 0.5 && door.openAmount > 0.04;
        if (isOpeningAnim) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 18);
          door.arrowMat.emissiveIntensity = 0.5 + pulse * 2.2;
          const s = 1.0 + pulse * 0.25;
          door.arrowGroup.scale.set(s, s, s);
        } else {
          door.arrowMat.emissiveIntensity = 0.65;
          door.arrowGroup.scale.set(1, 1, 1);
        }
      }
    }

    if (beaconCoreRef) {
      beaconCoreRef.rotation.y = elapsed * 1.1;
      beaconCoreRef.position.y = beaconBaseY + Math.sin(elapsed * 2.0) * 0.18;
    }

    const targetY = hillTopY + liftTargetLevel * floorHeight;
    liftGroup.position.y = THREE.MathUtils.lerp(
      liftGroup.position.y,
      targetY,
      Math.min(1, dt * 3.5)
    );

    if (Math.abs(liftGroup.position.y - targetY) < 0.02) {
      liftGroup.position.y = targetY;
      if (liftCurrentLevel !== liftTargetLevel) {
        liftCurrentLevel = liftTargetLevel;
        playerRidingLift = false;
        setStatus(`Arrived at Level ${liftCurrentLevel + 1}`);
      }
    }

    for (const k of balconyKeys) {
      if (k.collected) continue;
      k.mesh.rotation.y = elapsed * 1.6;
      k.mesh.position.y = k.baseY + Math.sin(elapsed * 2.6) * 0.12;

      const dy = Math.abs(py - (k.baseY - 1.1));
      if (dy < 1.2) {
        const d = Math.hypot(px - k.mesh.position.x, pz - k.mesh.position.z);
        if (d < 1.15) {
          collectKey(k);
        }
      }
    }

    for (const h of levelHearts) {
      if (h.collected) continue;
      h.mesh.rotation.y = elapsed * 1.8;
      h.mesh.position.y = h.baseY + Math.sin(elapsed * 2.4) * 0.1;

      if (hearts < MAX_HEARTS) {
        const dy = Math.abs(py - (h.baseY - 1.05));
        if (dy < 1.2) {
          const d = Math.hypot(px - h.mesh.position.x, pz - h.mesh.position.z);
          if (d < 1.15) {
            collectHeartPickup(h);
          }
        }
      }
    }

    updateSentries(dt, elapsed);
    updateBulletsAndParticles(dt);
  }

  function onInteractHit(hits) {
    if (isGameOver) return false;
    for (const hit of hits) {
      const ud = hit.object.userData;
      if (ud && typeof ud.keyIndex === 'number') {
        collectKey(balconyKeys[ud.keyIndex]);
        return true;
      }
    }
    return false;
  }

  function snapHillElevationIfOutsideTower() {
    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const dx = playerRig.position.x - towerX;
    const dz = playerRig.position.z - towerZ;
    const dist = Math.hypot(dx, dz);
    if (dist > balconyOuterRadius + 0.25 && !playerRidingLift) {
      let h = 0;
      if (dist <= hillTopRadius) {
        h = hillTopY;
      } else if (dist < hillBaseRadius) {
        const t = (dist - hillTopRadius) / (hillBaseRadius - hillTopRadius);
        h = hillTopY * (0.5 * (1 + Math.cos(Math.PI * t)));
      }
      playerRig.position.y = h + seatedY;
    }
  }

  return {
    update,
    resetGame,
    rebuildLevelSentries,
    onInteractHit,
    snapHillElevationIfOutsideTower,
    enforceLiftDividerCollision,
    enforceLiftShaftDoorGate,
    isGameOver: () => isGameOver,
    getSpeedMultiplier: () => (isRunning ? 1.75 : 1.0),
    getLiftState: () => ({
      riding: playerRidingLift,
      liftY: liftGroup.position.y + (typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0)
    })
  };
}
