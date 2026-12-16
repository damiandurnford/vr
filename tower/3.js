import * as THREE from 'three';

export function buildEndingSystem({
  scene,
  camera,
  renderer,
  playerRig,
  interactiveObjects,
  config,
  keyOrder,
  ui
}) {
  const {
    towerX,
    towerZ,
    hillTopY,
    numLevels,
    floorHeight,
    balconyOuterRadius
  } = config;

  const {
    setStatus,
    getGameMode,
    getSeatedOffset,
    getHearts,
    getMaxHearts,
    getCollectedKeys,
    pulseBothControllers,
    showVictory,
    onRestartRequested
  } = ui;

  const topLevelIndex = numLevels - 1;
  const topLevelFloorY = hillTopY + topLevelIndex * floorHeight;

  const topAltarSockets = [];
  const fireworkRockets = [];
  const fireworkSparks = [];

  let isVictory = false;
  let beaconYCurrent = 2.65;
  let beaconYTarget = 2.65;
  let fireworkSpawnTimer = 0;
  let lastMissingHintTime = -10;

  // =========================================================================
  // FLOATING 3D VICTORY SIGN (ATTACHED TO VR CAMERA)
  // =========================================================================
  const victorySign = new THREE.Group();
  victorySign.position.set(0, -0.04, -1.45);
  victorySign.visible = false;
  camera.add(victorySign);

  const vCanvas = document.createElement('canvas');
  vCanvas.width = 512;
  vCanvas.height = 256;
  const vCtx = vCanvas.getContext('2d');

  vCtx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  vCtx.fillRect(16, 24, 480, 208);

  vCtx.strokeStyle = '#facc15';
  vCtx.lineWidth = 8;
  vCtx.strokeRect(16, 24, 480, 208);

  vCtx.fillStyle = '#fde047';
  vCtx.font = 'bold 54px system-ui, sans-serif';
  vCtx.textAlign = 'center';
  vCtx.fillText('VICTORY!', 256, 116);

  vCtx.fillStyle = '#fef9c3';
  vCtx.font = '25px system-ui, sans-serif';
  vCtx.fillText('All 6 Diamonds Restored · Pull Trigger', 256, 176);

  const vTexture = new THREE.CanvasTexture(vCanvas);
  const vMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.98, 0.49),
    new THREE.MeshBasicMaterial({
      map: vTexture,
      transparent: true,
      depthTest: false
    })
  );
  vMesh.renderOrder = 999;
  victorySign.add(vMesh);

  // =========================================================================
  // LEVEL 7 BEACON & 6-SOCKET CROWN ALTAR
  // =========================================================================
  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(towerX, topLevelFloorY, towerZ);
  scene.add(beaconGroup);

  const crownLight = new THREE.PointLight('#eab308', 24, 28);
  crownLight.position.set(0, beaconYCurrent, 0);
  beaconGroup.add(crownLight);

  const beaconCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.68, 0),
    new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#eab308',
      emissiveIntensity: 2.2,
      roughness: 0.12
    })
  );
  beaconCore.position.set(0, beaconYCurrent, 0);
  beaconGroup.add(beaconCore);

  const beaconHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.06, 12, 36),
    new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#facc15',
      emissiveIntensity: 2.0,
      roughness: 0.15
    })
  );
  beaconHalo.rotation.x = Math.PI / 2;
  beaconHalo.position.set(0, beaconYCurrent, 0);
  beaconHalo.visible = false;
  beaconGroup.add(beaconHalo);

  function buildCrownAltar() {
    const altarRadius = 4.35;

    const runeRing = new THREE.Mesh(
      new THREE.RingGeometry(altarRadius - 0.18, altarRadius + 0.18, 48),
      new THREE.MeshBasicMaterial({
        color: '#facc15',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    );
    runeRing.rotation.x = -Math.PI / 2;
    runeRing.position.set(towerX, topLevelFloorY + 0.03, towerZ);
    scene.add(runeRing);

    for (let i = 0; i < keyOrder.length; i++) {
      const keySpec = keyOrder[i];
      const angle = (i / keyOrder.length) * Math.PI * 2;
      const px = towerX + Math.sin(angle) * altarRadius;
      const pz = towerZ + Math.cos(angle) * altarRadius;

      const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.34, 1.05, 12),
        new THREE.MeshStandardMaterial({
          color: '#0f172a',
          emissive: keySpec.emissive,
          emissiveIntensity: 0.25,
          roughness: 0.3,
          metalness: 0.7
        })
      );
      pedestal.position.set(px, topLevelFloorY + 0.525, pz);
      scene.add(pedestal);

      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.035, 10, 24),
        new THREE.MeshStandardMaterial({
          color: keySpec.hex,
          emissive: keySpec.emissive,
          emissiveIntensity: 0.7,
          roughness: 0.25
        })
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(px, topLevelFloorY + 1.05, pz);
      scene.add(collar);

      const gemMat = new THREE.MeshStandardMaterial({
        color: keySpec.hex,
        emissive: keySpec.emissive,
        emissiveIntensity: 0.15,
        transparent: true,
        opacity: 0.26,
        roughness: 0.2
      });
      const gemMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        gemMat
      );
      gemMesh.position.set(px, topLevelFloorY + 1.42, pz);
      gemMesh.userData = { altarIndex: i };
      scene.add(gemMesh);
      interactiveObjects.push(gemMesh);

      topAltarSockets.push({
        index: i,
        keySpec,
        worldX: px,
        worldZ: pz,
        baseY: topLevelFloorY + 1.42,
        gemMesh,
        gemMat,
        pedestal,
        placed: false
      });
    }
  }

  buildCrownAltar();

  // =========================================================================
  // FIREWORKS & PARTICLE BURSTS
  // =========================================================================
  function spawnGemBurst(x, y, z, colorHex, emissiveHex) {
    const geo = new THREE.SphereGeometry(0.065, 8, 8);
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: emissiveHex,
      emissiveIntensity: 2.0,
      roughness: 0.15
    });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      scene.add(m);
      const a = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 2.4;
      fireworkSparks.push({
        mesh: m,
        vx: Math.cos(a) * spd,
        vy: 1.2 + Math.random() * 2.2,
        vz: Math.sin(a) * spd,
        life: 0.65
      });
    }
  }

  function launchFireworkRocket(forcedAngle = null) {
    const angle = forcedAngle !== null ? forcedAngle : Math.random() * Math.PI * 2;
    const dist = balconyOuterRadius + 6 + Math.random() * 12;
    const rx = towerX + Math.sin(angle) * dist;
    const rz = towerZ + Math.cos(angle) * dist;
    const startY = topLevelFloorY - 4.0;
    const burstY = topLevelFloorY + 2.5 + Math.random() * 6.5;
    const colorSpec = keyOrder[Math.floor(Math.random() * keyOrder.length)];

    const rocketMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      new THREE.MeshBasicMaterial({ color: colorSpec.hex })
    );
    rocketMesh.position.set(rx, startY, rz);
    scene.add(rocketMesh);

    fireworkRockets.push({
      mesh: rocketMesh,
      vy: 11 + Math.random() * 4,
      burstY,
      colorSpec
    });
  }

  function explodeFirework(x, y, z, colorSpec) {
    const sparkGeo = new THREE.SphereGeometry(0.09, 6, 6);
    const sparkMat = new THREE.MeshBasicMaterial({ color: colorSpec.hex });
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(sparkGeo, sparkMat);
      m.position.set(x, y, z);
      scene.add(m);

      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const speed = 3.2 + Math.random() * 4.5;

      fireworkSparks.push({
        mesh: m,
        vx: Math.sin(phi) * Math.cos(theta) * speed,
        vy: Math.cos(phi) * speed,
        vz: Math.sin(phi) * Math.sin(theta) * speed,
        life: 1.15 + Math.random() * 0.45
      });
    }
  }

  function triggerVictoryFinale() {
    if (isVictory) return;
    isVictory = true;
    beaconYTarget = 1.65;

    if (typeof pulseBothControllers === 'function') {
      pulseBothControllers(1.0, 450);
    }
    victorySign.visible = true;
    setStatus('VICTORY! All 6 diamonds restored to the Crown Altar!');
    if (typeof showVictory === 'function') {
      showVictory(true, {
        hearts: typeof getHearts === 'function' ? getHearts() : 5,
        maxHearts: typeof getMaxHearts === 'function' ? getMaxHearts() : 5,
        mode: typeof getGameMode === 'function' ? getGameMode() : 'normal'
      });
    }

    for (let i = 0; i < 6; i++) {
      launchFireworkRocket((i / 6) * Math.PI * 2);
    }
  }

  function placeDiamondInSocket(socket) {
    if (!socket || socket.placed) return false;
    const owned = typeof getCollectedKeys === 'function' ? getCollectedKeys() : null;
    if (!owned || !owned.has(socket.keySpec.name)) return false;

    socket.placed = true;
    socket.gemMat.opacity = 1.0;
    socket.gemMat.emissiveIntensity = 1.85;
    socket.pedestal.material.emissiveIntensity = 0.85;

    if (typeof pulseBothControllers === 'function') {
      pulseBothControllers(0.65, 140);
    }
    spawnGemBurst(
      socket.worldX,
      socket.baseY,
      socket.worldZ,
      socket.keySpec.hex,
      socket.keySpec.emissive
    );

    const placedCount = topAltarSockets.filter((s) => s.placed).length;
    setStatus(`Socketed ${socket.keySpec.name} diamond (${placedCount}/${keyOrder.length})!`);

    if (placedCount === keyOrder.length) {
      triggerVictoryFinale();
    }
    return true;
  }

  function update(dt, elapsed) {
    const seatedY = typeof getSeatedOffset === 'function' ? getSeatedOffset() : 0;
    const px = playerRig.position.x;
    const py = playerRig.position.y - seatedY;
    const pz = playerRig.position.z;
    const owned = typeof getCollectedKeys === 'function' ? getCollectedKeys() : null;

    beaconYCurrent = THREE.MathUtils.lerp(beaconYCurrent, beaconYTarget, Math.min(1, dt * 2.2));
    beaconCore.rotation.y = elapsed * (isVictory ? 2.8 : 1.1);
    beaconCore.rotation.x = isVictory ? Math.sin(elapsed * 1.6) * 0.35 : 0;
    beaconCore.position.y = beaconYCurrent + Math.sin(elapsed * 2.2) * 0.14;
    const targetScale = isVictory ? 1.45 : 1.0;
    beaconCore.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, dt * 3));

    beaconHalo.position.y = beaconYCurrent;
    beaconHalo.rotation.z = elapsed * 1.5;
    beaconHalo.visible = isVictory;

    crownLight.position.y = beaconYCurrent;
    crownLight.intensity = isVictory ? 42 + Math.sin(elapsed * 8) * 10 : 24;

    const onTopLevel = Math.abs(py - topLevelFloorY) < 1.35;
    for (const sock of topAltarSockets) {
      if (sock.placed) {
        sock.gemMesh.rotation.y = elapsed * 2.2 + sock.index;
        sock.gemMesh.position.y = sock.baseY + Math.sin(elapsed * 3.0 + sock.index) * 0.08;
      } else {
        const pulse = 0.2 + 0.14 * Math.sin(elapsed * 3.5 + sock.index);
        sock.gemMat.opacity = pulse;
      }

      if (onTopLevel && !sock.placed) {
        const d = Math.hypot(px - sock.worldX, pz - sock.worldZ);
        if (d < 1.35) {
          if (owned && owned.has(sock.keySpec.name)) {
            placeDiamondInSocket(sock);
          } else if (elapsed - lastMissingHintTime > 3.2) {
            lastMissingHintTime = elapsed;
            setStatus(`Altar socket needs the ${sock.keySpec.name} diamond!`);
          }
        }
      }
    }

    if (isVictory) {
      fireworkSpawnTimer -= dt;
      if (fireworkSpawnTimer <= 0) {
        launchFireworkRocket();
        fireworkSpawnTimer = 0.55 + Math.random() * 0.5;
      }
    }

    for (let i = fireworkRockets.length - 1; i >= 0; i--) {
      const r = fireworkRockets[i];
      r.mesh.position.y += r.vy * dt;
      if (r.mesh.position.y >= r.burstY) {
        explodeFirework(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, r.colorSpec);
        scene.remove(r.mesh);
        fireworkRockets.splice(i, 1);
      }
    }

    for (let i = fireworkSparks.length - 1; i >= 0; i--) {
      const sp = fireworkSparks[i];
      sp.life -= dt;
      if (sp.life <= 0) {
        scene.remove(sp.mesh);
        fireworkSparks.splice(i, 1);
        continue;
      }
      sp.vy -= 3.2 * dt;
      sp.mesh.position.x += sp.vx * dt;
      sp.mesh.position.y += sp.vy * dt;
      sp.mesh.position.z += sp.vz * dt;
      const sc = Math.max(0.05, Math.min(1.2, sp.life));
      sp.mesh.scale.set(sc, sc, sc);
    }
  }

  function onInteractHit(hits) {
    if (isVictory) return false;
    for (const hit of hits) {
      const ud = hit.object.userData;
      if (ud && typeof ud.altarIndex === 'number') {
        if (placeDiamondInSocket(topAltarSockets[ud.altarIndex])) {
          return true;
        }
      }
    }
    return false;
  }

  function handleTriggerRestart() {
    if (!isVictory) return false;
    if (typeof onRestartRequested === 'function') {
      onRestartRequested();
    }
    return true;
  }

  function reset() {
    isVictory = false;
    victorySign.visible = false;
    beaconYTarget = 2.65;
    for (const sock of topAltarSockets) {
      sock.placed = false;
      sock.gemMat.opacity = 0.26;
      sock.gemMat.emissiveIntensity = 0.15;
      sock.pedestal.material.emissiveIntensity = 0.25;
    }
    if (typeof showVictory === 'function') {
      showVictory(false);
    }
  }

  // Expose XR session hook for renderer if needed
  void renderer;

  return {
    update,
    reset,
    onInteractHit,
    handleTriggerRestart,
    isVictory: () => isVictory
  };
}
