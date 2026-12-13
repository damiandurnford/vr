// storm/actors.js — v0.20
import * as THREE from 'three';
import {
  buildOldManWithStick,
  buildSlingshotBoy,
  buildBaker,
  buildTavernMaid,
  buildArcherBoy,
  buildBeardedWarrior,
  buildBlacksmith,
  buildFarmer
} from './villagers.js';

// ~1 foot (~0.30m) extra height on the 6 villagers excluding Old Man (H) and Boy (D)
const ADULT_TALLER_MULT = 1.18;

export function createCourtyardActors({
  scene,
  castleX = 0,
  castleZ = -33,
  groundY = 0.02,
  registerSolidCylinder,
  getPlayerPosition = null,
  isPlayerPossessing = () => false,
  onPossessVillager = null
} = {}) {
  const boundsMinX = castleX - 7.5;
  const boundsMaxX = castleX + 7.5;
  const boundsMinZ = castleZ - 6.5;
  const boundsMaxZ = castleZ + 8.5;

  const specs = [
    {
      id: 'old_man',
      name: 'Harold the Old Man',
      propPreset: 'oldman',
      eyeHeight: 1.68,
      homeX: castleX - 2.6,
      homeZ: castleZ + 6.5,
      rotY: 0.45,
      scale: 1.02,
      speed: 0.72,
      wanderRadius: 2.6,
      pauseBase: 1.8,
      build: buildOldManWithStick
    },
    {
      id: 'boy',
      name: 'David the Boy',
      propPreset: 'boy',
      eyeHeight: 1.48,
      homeX: castleX + 2.8,
      homeZ: castleZ + 5.8,
      rotY: -0.45,
      scale: 0.96,
      speed: 1.05,
      wanderRadius: 2.8,
      pauseBase: 1.4,
      build: buildSlingshotBoy
    },
    {
      id: 'cook',
      name: 'Cook',
      propPreset: 'cook',
      eyeHeight: 1.98,
      homeX: castleX + 0.2,
      homeZ: castleZ + 8.2,
      rotY: 0.12,
      scale: 0.98 * ADULT_TALLER_MULT,
      speed: 0.85,
      wanderRadius: 2.2,
      pauseBase: 1.6,
      build: buildBaker
    },
    {
      id: 'barmaid',
      name: 'Barmaid',
      propPreset: 'barmaid',
      eyeHeight: 2.02,
      homeX: castleX - 4.2,
      homeZ: castleZ + 4.2,
      rotY: 0.55,
      scale: 1.01 * ADULT_TALLER_MULT,
      speed: 0.95,
      wanderRadius: 2.4,
      pauseBase: 1.5,
      build: buildTavernMaid
    },
    {
      id: 'archer',
      name: 'Archer',
      propPreset: 'archer',
      eyeHeight: 2.05,
      homeX: castleX + 4.4,
      homeZ: castleZ + 4.0,
      rotY: -0.55,
      scale: 1.14 * ADULT_TALLER_MULT,
      speed: 1.02,
      wanderRadius: 2.5,
      pauseBase: 1.4,
      build: buildArcherBoy
    },
    {
      id: 'warrior',
      name: 'Gerald the Warrior',
      propPreset: 'warrior',
      eyeHeight: 2.06,
      homeX: castleX - 5.2,
      homeZ: castleZ + 7.2,
      rotY: 0.65,
      scale: 1.11 * ADULT_TALLER_MULT,
      speed: 0.92,
      wanderRadius: 2.4,
      pauseBase: 1.5,
      build: buildBeardedWarrior
    },
    {
      id: 'blacksmith',
      name: 'Eric the Blacksmith',
      propPreset: 'blacksmith',
      eyeHeight: 2.06,
      homeX: castleX + 5.2,
      homeZ: castleZ + 7.0,
      rotY: -0.65,
      scale: 1.11 * ADULT_TALLER_MULT,
      speed: 0.88,
      wanderRadius: 2.3,
      pauseBase: 1.6,
      build: buildBlacksmith
    },
    {
      id: 'farmer',
      name: 'Farmer',
      propPreset: 'farmer',
      eyeHeight: 2.04,
      homeX: castleX - 1.8,
      homeZ: castleZ + 7.8,
      rotY: 0.28,
      scale: 1.12 * ADULT_TALLER_MULT,
      speed: 0.90,
      wanderRadius: 2.3,
      pauseBase: 1.5,
      build: buildFarmer
    }
  ];

  const colliders = [];
  const actors = specs.map((spec) => {
    const built = spec.build({
      scene,
      position: new THREE.Vector3(spec.homeX, groundY, spec.homeZ),
      rotationY: spec.rotY,
      scale: spec.scale
    });

    const collider = {
      x: spec.homeX,
      z: spec.homeZ,
      radius: built.radius * Math.max(1, spec.scale * 0.88),
      minY: groundY - 0.2,
      maxY: groundY + spec.eyeHeight + 0.25,
      active: true
    };
    colliders.push(collider);

    if (typeof registerSolidCylinder === 'function') {
      registerSolidCylinder(
        collider.x,
        collider.z,
        collider.radius,
        collider.minY,
        collider.maxY,
        () => collider.active
      );
    }

    const ang = Math.random() * Math.PI * 2;
    const r = 1.3 + Math.random() * spec.wanderRadius;

    return {
      ...spec,
      model: built,
      collider,
      active: true,
      pauseTimer: 0.8 + Math.random() * 1.0,
      target: {
        x: THREE.MathUtils.clamp(spec.homeX + Math.cos(ang) * r, boundsMinX, boundsMaxX),
        z: THREE.MathUtils.clamp(spec.homeZ + Math.sin(ang) * r, boundsMinZ, boundsMaxZ)
      }
    };
  });

  function clampToCourtyard(x, z) {
    return {
      x: THREE.MathUtils.clamp(x, boundsMinX, boundsMaxX),
      z: THREE.MathUtils.clamp(z, boundsMinZ, boundsMaxZ)
    };
  }

  function isSpotClear(actor, x, z, extraPad = 0.08) {
    if (x < boundsMinX || x > boundsMaxX || z < boundsMinZ || z > boundsMaxZ) {
      return false;
    }
    const rA = actor.collider.radius + extraPad;

    for (const other of actors) {
      if (other === actor || !other.active) continue;
      const dist = Math.hypot(x - other.collider.x, z - other.collider.z);
      if (dist < rA + other.collider.radius) {
        return false;
      }
    }

    const pPos = typeof getPlayerPosition === 'function' ? getPlayerPosition() : null;
    if (pPos) {
      const playerRadius = 0.42;
      const distPlayer = Math.hypot(x - pPos.x, z - pPos.z);
      if (distPlayer < rA + playerRadius) {
        return false;
      }
    }

    return true;
  }

  function pickNextTarget(actor) {
    for (let attempt = 0; attempt < 10; attempt++) {
      const ang = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * actor.wanderRadius;
      const cand = clampToCourtyard(
        actor.homeX + Math.cos(ang) * r,
        actor.homeZ + Math.sin(ang) * r
      );
      if (isSpotClear(actor, cand.x, cand.z, 0.12)) {
        return cand;
      }
    }
    return clampToCourtyard(actor.homeX, actor.homeZ);
  }

  function trySidestep(actor, dt, stepSize) {
    const curX = actor.model.root.position.x;
    const curZ = actor.model.root.position.z;
    const yaw = actor.model.root.rotation.y;

    const candidates = [
      yaw + Math.PI * 0.45,
      yaw - Math.PI * 0.45,
      yaw + Math.PI * 0.75,
      yaw - Math.PI * 0.75
    ];

    for (const dirYaw of candidates) {
      const sx = curX + Math.sin(dirYaw) * stepSize * 0.85;
      const sz = curZ + Math.cos(dirYaw) * stepSize * 0.85;
      if (isSpotClear(actor, sx, sz, 0.05)) {
        actor.model.root.rotation.y = dirYaw;
        actor.model.root.position.x = sx;
        actor.model.root.position.z = sz;
        actor.model.root.position.y = groundY;
        actor.collider.x = sx;
        actor.collider.z = sz;
        return true;
      }
    }
    return false;
  }

  function possessVillager(actor) {
    if (!actor || !actor.active) return;
    actor.active = false;
    actor.collider.active = false;
    actor.model.root.visible = false;
    if (typeof onPossessVillager === 'function') {
      onPossessVillager(actor);
    }
  }

  // Release a possessed villager so they appear ahead of the player and walk off in front
  function releaseVillager(actor, { fromPos = null, forwardYaw = 0 } = {}) {
    if (!actor) return;

    const baseX = fromPos ? fromPos.x : actor.homeX;
    const baseZ = fromPos ? fromPos.z : actor.homeZ;
    const fwdX = Math.sin(forwardYaw);
    const fwdZ = Math.cos(forwardYaw);

    let spawnPt = clampToCourtyard(baseX + fwdX * 1.55, baseZ + fwdZ * 1.55);
    if (!isSpotClear(actor, spawnPt.x, spawnPt.z, 0.05)) {
      spawnPt = clampToCourtyard(baseX + fwdX * 1.05, baseZ + fwdZ * 1.05);
    }

    const walkOffPt = clampToCourtyard(
      spawnPt.x + fwdX * 3.2,
      spawnPt.z + fwdZ * 3.2
    );

    actor.active = true;
    actor.collider.active = true;
    actor.model.root.visible = true;
    actor.model.root.position.set(spawnPt.x, groundY, spawnPt.z);
    actor.model.root.rotation.y = Math.atan2(walkOffPt.x - spawnPt.x, walkOffPt.z - spawnPt.z);
    actor.collider.x = spawnPt.x;
    actor.collider.z = spawnPt.z;
    actor.pauseTimer = 0;
    actor.target = walkOffPt;
  }

  function restoreAllVillagers() {
    for (const actor of actors) {
      actor.active = true;
      actor.collider.active = true;
      actor.model.root.visible = true;
      actor.model.root.position.set(actor.homeX, groundY, actor.homeZ);
      actor.collider.x = actor.homeX;
      actor.collider.z = actor.homeZ;
      actor.target = pickNextTarget(actor);
      actor.pauseTimer = 0.6;
    }
  }

  function update(dt, elapsed) {
    const pPos = typeof getPlayerPosition === 'function' ? getPlayerPosition() : null;
    const canPossess = pPos && !isPlayerPossessing();

    for (const actor of actors) {
      if (!actor.active) continue;

      let speed = 0;
      const curX = actor.model.root.position.x;
      const curZ = actor.model.root.position.z;

      if (canPossess) {
        const distToPlayer = Math.hypot(pPos.x - curX, pPos.z - curZ);
        if (distToPlayer < actor.collider.radius + 0.45) {
          possessVillager(actor);
          continue;
        }
      }

      if (actor.pauseTimer > 0) {
        actor.pauseTimer = Math.max(0, actor.pauseTimer - dt);
      } else {
        const dx = actor.target.x - curX;
        const dz = actor.target.z - curZ;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.25) {
          actor.pauseTimer = actor.pauseBase + Math.random() * 1.5;
          actor.target = pickNextTarget(actor);
        } else {
          const desiredYaw = Math.atan2(dx, dz);
          let diff = desiredYaw - actor.model.root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          actor.model.root.rotation.y += diff * Math.min(1, dt * 5.0);

          const step = Math.min(dist, actor.speed * dt);
          const nextX = curX + Math.sin(actor.model.root.rotation.y) * step;
          const nextZ = curZ + Math.cos(actor.model.root.rotation.y) * step;

          if (isSpotClear(actor, nextX, nextZ, 0.05)) {
            actor.model.root.position.x = nextX;
            actor.model.root.position.z = nextZ;
            actor.model.root.position.y = groundY;
            actor.collider.x = nextX;
            actor.collider.z = nextZ;
            speed = step / Math.max(dt, 1e-4);
          } else if (trySidestep(actor, dt, step)) {
            speed = step * 0.85 / Math.max(dt, 1e-4);
          } else {
            actor.target = pickNextTarget(actor);
            actor.pauseTimer = 0.5;
          }
        }
      }

      actor.model.update(dt, elapsed, {
        playerPos: pPos,
        moveSpeed: speed
      });
    }
  }

  return {
    actors,
    update,
    possessVillager,
    releaseVillager,
    restoreAllVillagers
  };
}
