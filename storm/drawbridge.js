// Uploaded as part of v0.09
import * as THREE from 'three';

export function buildDrawbridge({
  scene,
  castleX = 0,
  frontZ = -21.5,
  riverZ = -11.0,
  riverHalfWidth = 3.6,
  gateHalfWidth = 2.1,
  gateArchHeight = 4.2,
  groundY = 0.12,
  interactiveObjects = [],
  onStatusMessage = () => {}
} = {}) {
  const group = new THREE.Group();
  scene.add(group);

  const woodPlankMat = new THREE.MeshStandardMaterial({
    color: '#7c4d2b',
    roughness: 0.84,
    flatShading: true
  });
  const woodBeamMat = new THREE.MeshStandardMaterial({
    color: '#5c361b',
    roughness: 0.86,
    flatShading: true
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: '#383e48',
    roughness: 0.48,
    metalness: 0.65,
    flatShading: true
  });
  const recessDarkMat = new THREE.MeshStandardMaterial({
    color: '#1e2229',
    roughness: 0.95,
    flatShading: true
  });
  const leverHandleMat = new THREE.MeshStandardMaterial({
    color: '#d97706',
    roughness: 0.45,
    metalness: 0.35,
    flatShading: true
  });

  // =========================================================================
  // 1. CROSS-HATCHED PORTCULLIS (AUTOMATIC PLAYER PROXIMITY RAISE / CLOSE)
  // =========================================================================
  const portcullisWidth = gateHalfWidth * 1.92;
  const portcullisHeight = gateArchHeight - 0.35;
  const portcullisZ = frontZ - 0.12;
  const closedY = groundY;
  const openY = gateArchHeight - 0.25;

  const portcullisGroup = new THREE.Group();
  portcullisGroup.position.set(castleX, closedY, portcullisZ);
  portcullisGroup.userData = {
    blocksProjectiles: false
  };

  const vBarCount = 7;
  for (let i = 0; i < vBarCount; i++) {
    const t = i / (vBarCount - 1) - 0.5;
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, portcullisHeight, 6),
      ironMat
    );
    bar.position.set(t * (portcullisWidth - 0.25), portcullisHeight * 0.5, 0);
    bar.castShadow = true;
    portcullisGroup.add(bar);
  }

  const hBarCount = 5;
  for (let j = 0; j < hBarCount; j++) {
    const yPos = 0.25 + (j / (hBarCount - 1)) * (portcullisHeight - 0.5);
    const crossBar = new THREE.Mesh(
      new THREE.BoxGeometry(portcullisWidth, 0.08, 0.09),
      ironMat
    );
    crossBar.position.set(0, yPos, 0);
    crossBar.castShadow = true;
    portcullisGroup.add(crossBar);
  }

  const diagCount = 4;
  for (let d = 0; d < diagCount; d++) {
    const xOff = ((d / (diagCount - 1)) - 0.5) * (portcullisWidth * 0.65);
    const diag = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, portcullisHeight * 0.92, 0.06),
      ironMat
    );
    diag.position.set(xOff, portcullisHeight * 0.5, 0);
    diag.rotation.z = d % 2 === 0 ? 0.34 : -0.34;
    portcullisGroup.add(diag);
  }

  group.add(portcullisGroup);

  let portcullisY = closedY;
  let portcullisOpenAmount = 0;

  // =========================================================================
  // 2. WOODEN DRAWBRIDGE (LONG ENOUGH TO SPAN THE WHOLE RIVER)
  // =========================================================================
  const hingeZ = frontZ + 0.52;
  const hingeY = groundY + 0.06;
  const farRiverBankZ = riverZ + riverHalfWidth + 1.15;
  const bridgeLength = Math.max(14.8, farRiverBankZ - hingeZ);
  const bridgeWidth = gateHalfWidth * 1.88;

  const RAISED_ANGLE = THREE.MathUtils.degToRad(45);
  const LOWERED_ANGLE = 0;

  let bridgeAngle = RAISED_ANGLE;
  let targetBridgeAngle = RAISED_ANGLE;
  let chainsBroken = false;
  let chainHitCount = 0;
  const MAX_CHAIN_HITS = 5;

  const bridgePivot = new THREE.Group();
  bridgePivot.position.set(castleX, hingeY, hingeZ);
  bridgePivot.rotation.x = -bridgeAngle;
  group.add(bridgePivot);

  for (const side of [-1, 1]) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.28, bridgeLength),
      woodBeamMat
    );
    beam.position.set(side * (bridgeWidth * 0.5 - 0.12), 0.08, bridgeLength * 0.5);
    beam.castShadow = true;
    beam.receiveShadow = true;
    bridgePivot.add(beam);
  }

  const plankCount = Math.floor(bridgeLength / 0.58);
  for (let p = 0; p < plankCount; p++) {
    const pz = 0.32 + p * (bridgeLength / plankCount);
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(bridgeWidth - 0.14, 0.16, 0.48),
      p % 2 === 0 ? woodPlankMat : woodBeamMat
    );
    plank.position.set(0, 0.06, pz);
    plank.castShadow = true;
    plank.receiveShadow = true;
    bridgePivot.add(plank);
  }

  const bridgeChainAttachZ = bridgeLength * 0.72;
  const leftBridgeRing = new THREE.Object3D();
  leftBridgeRing.position.set(-bridgeWidth * 0.46, 0.2, bridgeChainAttachZ);
  bridgePivot.add(leftBridgeRing);

  const rightBridgeRing = new THREE.Object3D();
  rightBridgeRing.position.set(bridgeWidth * 0.46, 0.2, bridgeChainAttachZ);
  bridgePivot.add(rightBridgeRing);

  // =========================================================================
  // 3. TWO CHAINS & DARK WALL RECESSES WITH 5-HIT PROJECTILE HITBOXES
  // =========================================================================
  const wallAnchorY = gateArchHeight + 0.55;
  const wallAnchorZ = frontZ + 0.56;
  const chainHitboxes = [];
  const chainLinks = [];

  function buildChainSide(sideSign, bridgeRingObj) {
    const anchorX = castleX + sideSign * (gateHalfWidth + 0.55);

    const recess = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.62, 0.26),
      recessDarkMat
    );
    recess.position.set(anchorX, wallAnchorY, wallAnchorZ);
    group.add(recess);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.95, 0.65),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.set(anchorX, wallAnchorY, wallAnchorZ + 0.15);
    hitbox.userData = {
      isDrawbridgeChainHitbox: true,
      onProjectileHit: () => registerChainHit()
    };
    group.add(hitbox);
    chainHitboxes.push(hitbox);
    interactiveObjects.push(hitbox);

    const chainMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1, 6),
      ironMat
    );
    chainMesh.castShadow = true;
    group.add(chainMesh);

    chainLinks.push({
      anchorPos: new THREE.Vector3(anchorX, wallAnchorY, wallAnchorZ + 0.05),
      bridgeRingObj,
      chainMesh
    });
  }

  buildChainSide(-1, leftBridgeRing);
  buildChainSide(1, rightBridgeRing);

  function registerChainHit() {
    if (chainsBroken) return true;
    chainHitCount++;
    if (chainHitCount >= MAX_CHAIN_HITS) {
      chainsBroken = true;
      targetBridgeAngle = LOWERED_ANGLE;
      for (const c of chainLinks) {
        c.chainMesh.visible = false;
      }
      onStatusMessage('The drawbridge chains snapped! Drawbridge lowering!');
    } else {
      onStatusMessage(`Drawbridge chain hit (${chainHitCount}/${MAX_CHAIN_HITS})!`);
    }
    return true;
  }

  // =========================================================================
  // 4. MOVING LEVER INSIDE THE GATE (TOUCH WITH VR CONTROLLER OR INTERACT)
  // =========================================================================
  const leverX = castleX + gateHalfWidth + 0.72;
  const leverY = groundY + 1.15;
  const leverZ = frontZ - 0.85;

  const leverGroup = new THREE.Group();
  leverGroup.position.set(leverX, leverY, leverZ);
  group.add(leverGroup);

  const leverBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.46, 0.36),
    ironMat
  );
  leverBase.castShadow = true;
  leverGroup.add(leverBase);

  const leverArmPivot = new THREE.Group();
  leverArmPivot.position.set(-0.08, 0, 0);
  leverGroup.add(leverArmPivot);

  const leverShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.045, 0.68, 6),
    ironMat
  );
  leverShaft.position.set(0, 0.3, 0);
  leverArmPivot.add(leverShaft);

  const leverGrip = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 8),
    leverHandleMat
  );
  leverGrip.position.set(0, 0.64, 0);
  leverArmPivot.add(leverGrip);

  const leverTouchMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 8, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leverTouchMesh.position.set(-0.1, 0.32, 0);
  leverGroup.add(leverTouchMesh);
  interactiveObjects.push(leverTouchMesh);

  let leverCurrentPitch = -0.55;
  let leverTargetPitch = -0.55;
  let leverCooldown = 0;

  function tryOperateLever(isAnyoneOnBridgeFn = () => false) {
    if (leverCooldown > 0) return false;
    if (chainsBroken) {
      onStatusMessage('The drawbridge chains are broken — the lever spins freely!');
      leverCooldown = 0.6;
      return false;
    }
    if (isAnyoneOnBridgeFn()) {
      onStatusMessage('Cannot operate the drawbridge lever while someone is on the bridge!');
      leverCooldown = 0.7;
      return false;
    }

    const currentlyLowered = targetBridgeAngle < 0.2;
    if (currentlyLowered) {
      targetBridgeAngle = RAISED_ANGLE;
      leverTargetPitch = -0.55;
      onStatusMessage('Lever pulled: Raising the drawbridge!');
    } else {
      targetBridgeAngle = LOWERED_ANGLE;
      leverTargetPitch = 0.55;
      onStatusMessage('Lever pulled: Lowering the drawbridge!');
    }
    leverCooldown = 0.85;
    return true;
  }

  leverTouchMesh.userData = {
    onInteract: () => tryOperateLever(lastOccupantCheck)
  };

  let lastOccupantCheck = () => false;

  // =========================================================================
  // 5. OCCUPANCY, WALKABLE DECK HEIGHT, PORTCULLIS & PROJECTILE CHECKS
  // =========================================================================
  function isPointOnDrawbridge(x, z) {
    const withinX = Math.abs(x - castleX) <= bridgeWidth * 0.5 + 0.15;
    const withinZ = z >= hingeZ - 0.2 && z <= hingeZ + bridgeLength + 0.2;
    return withinX && withinZ;
  }

  function isDrawbridgeLowered() {
    return bridgeAngle <= 0.12;
  }

  function getDrawbridgeGroundHeight(x, z) {
    if (!isDrawbridgeLowered()) return null;
    if (!isPointOnDrawbridge(x, z)) return null;
    return hingeY + 0.14;
  }

  function isPortcullisBlockingPoint(x, z, y = 1.0) {
    if (portcullisOpenAmount > 0.68) return false;
    const withinX = Math.abs(x - castleX) <= gateHalfWidth + 0.15;
    const withinZ = Math.abs(z - portcullisZ) <= 0.42;
    const withinY = y < portcullisY + portcullisHeight - 0.3;
    return withinX && withinZ && withinY;
  }

  function checkProjectileHit(pos, radius = 0.15) {
    if (chainsBroken) return false;
    for (const hb of chainHitboxes) {
      if (pos.distanceTo(hb.position) <= 0.62 + radius) {
        registerChainHit();
        return true;
      }
    }
    return false;
  }

  const ringWorldPos = new THREE.Vector3();
  const chainMid = new THREE.Vector3();
  const chainDir = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);
  const ctrlWorldPos = new THREE.Vector3();
  const leverWorldPos = new THREE.Vector3();

  function update(dt, {
    playerPos = null,
    controllers = [],
    isAnyoneOnBridge = () => false
  } = {}) {
    lastOccupantCheck = isAnyoneOnBridge;
    if (leverCooldown > 0) leverCooldown = Math.max(0, leverCooldown - dt);

    let playerNearGate = false;
    if (playerPos) {
      const dx = Math.abs(playerPos.x - castleX);
      const dz = Math.abs(playerPos.z - portcullisZ);
      playerNearGate = dx <= gateHalfWidth + 0.6 && dz <= 2.45;
    }

    const targetPortcullisY = playerNearGate ? openY : closedY;
    portcullisY = THREE.MathUtils.lerp(portcullisY, targetPortcullisY, Math.min(1, dt * 5.5));
    portcullisGroup.position.y = portcullisY;
    portcullisOpenAmount = THREE.MathUtils.clamp(
      (portcullisY - closedY) / Math.max(0.01, openY - closedY),
      0,
      1
    );

    if (controllers && controllers.length > 0 && leverCooldown <= 0) {
      leverTouchMesh.getWorldPosition(leverWorldPos);
      for (const c of controllers) {
        const ctrlObj = c.controller || c;
        if (!ctrlObj) continue;
        ctrlObj.getWorldPosition(ctrlWorldPos);
        if (ctrlWorldPos.distanceTo(leverWorldPos) < 0.34) {
          tryOperateLever(isAnyoneOnBridge);
          break;
        }
      }
    }

    leverCurrentPitch = THREE.MathUtils.lerp(leverCurrentPitch, leverTargetPitch, Math.min(1, dt * 8.0));
    leverArmPivot.rotation.x = leverCurrentPitch;

    const dropSpeed = chainsBroken ? 2.8 : 1.35;
    if (Math.abs(bridgeAngle - targetBridgeAngle) > 0.001) {
      const step = Math.sign(targetBridgeAngle - bridgeAngle) * Math.min(
        Math.abs(targetBridgeAngle - bridgeAngle),
        dropSpeed * dt
      );
      bridgeAngle += step;
    } else {
      bridgeAngle = targetBridgeAngle;
    }
    bridgePivot.rotation.x = -bridgeAngle;

    if (!chainsBroken) {
      bridgePivot.updateMatrixWorld(true);
      for (const c of chainLinks) {
        c.bridgeRingObj.getWorldPosition(ringWorldPos);
        chainMid.addVectors(c.anchorPos, ringWorldPos).multiplyScalar(0.5);
        chainDir.subVectors(ringWorldPos, c.anchorPos);
        const len = chainDir.length();
        c.chainMesh.position.copy(chainMid);
        c.chainMesh.scale.set(1, Math.max(0.05, len), 1);
        if (len > 1e-4) {
          c.chainMesh.quaternion.setFromUnitVectors(upVec, chainDir.normalize());
        }
      }
    }
  }

  return {
    group,
    portcullisGroup,
    bridgePivot,
    chainHitboxes,
    leverTouchMesh,
    leverWorldPos: new THREE.Vector3(leverX, leverY, leverZ),
    tryOperateLever,
    registerChainHit,
    checkProjectileHit,
    isPointOnDrawbridge,
    isDrawbridgeLowered,
    getDrawbridgeGroundHeight,
    isPortcullisBlockingPoint,
    update
  };
}
