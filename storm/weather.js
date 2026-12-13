// Uploaded as part of v0.09
import * as THREE from 'three';

const DAY_TYPES = ['clear', 'cloudy', 'rainy', 'stormy', 'snowy'];
const CYCLE_DURATION_SEC = 600; // 10 minutes total (300s day, 300s night)

export function buildWeather({
  scene,
  sunLight,
  castleX = 0,
  castleZ = -33,
  mapBoundaryRadius = 66
} = {}) {
  const group = new THREE.Group();
  scene.add(group);

  if (sunLight && sunLight.parent) {
    sunLight.parent.remove(sunLight);
  }
  const activeSunLight = sunLight || new THREE.DirectionalLight('#fff1d6', 2.2);
  activeSunLight.castShadow = true;
  activeSunLight.shadow.mapSize.set(2048, 2048);
  activeSunLight.shadow.camera.near = 5;
  activeSunLight.shadow.camera.far = 140;
  const bound = 38;
  activeSunLight.shadow.camera.left = -bound;
  activeSunLight.shadow.camera.right = bound;
  activeSunLight.shadow.camera.top = bound;
  activeSunLight.shadow.camera.bottom = -bound;
  group.add(activeSunLight);

  const moonLight = new THREE.DirectionalLight('#8ab4f8', 0.0);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 5;
  moonLight.shadow.camera.far = 140;
  moonLight.shadow.camera.left = -bound;
  moonLight.shadow.camera.right = bound;
  moonLight.shadow.camera.top = bound;
  moonLight.shadow.camera.bottom = -bound;
  group.add(moonLight);

  const orbitRadius = 96;
  const orbitCenterY = 6;

  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3.6, 12, 12),
    new THREE.MeshBasicMaterial({ color: '#fde047', fog: false })
  );
  group.add(sunMesh);

  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 12, 12),
    new THREE.MeshBasicMaterial({ color: '#e2e8f0', fog: false })
  );
  group.add(moonMesh);

  const starCount = 420;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.88 + 0.05);
    const r = 135;
    starPositions[i * 3] = castleX + r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = castleZ + r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: '#ffffff',
    size: 1.15,
    transparent: true,
    opacity: 0,
    fog: false
  });
  const starsPoints = new THREE.Points(starGeo, starMat);
  group.add(starsPoints);

  const shootingStarMat = new THREE.MeshBasicMaterial({ color: '#fffbeb', fog: false });
  const shootingStar = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 4.5),
    shootingStarMat
  );
  shootingStar.visible = false;
  group.add(shootingStar);

  let shootingStarActive = false;
  let shootingStarTimer = 0;
  let nextShootingStarIn = 7.0;
  const shootStart = new THREE.Vector3();
  const shootVel = new THREE.Vector3();

  const cloudGroup = new THREE.Group();
  group.add(cloudGroup);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    roughness: 0.92,
    flatShading: true,
    transparent: true,
    opacity: 0.92
  });
  const clouds = [];
  for (let i = 0; i < 16; i++) {
    const c = new THREE.Group();
    const puffs = 3 + (i % 3);
    for (let p = 0; p < puffs; p++) {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(3.4 + (p % 2) * 1.3, 0),
        cloudMat
      );
      puff.position.set((p - 1) * 3.1, (p % 2) * 0.7, ((p * 7) % 5 - 2) * 1.2);
      c.add(puff);
    }
    const angle = (i / 16) * Math.PI * 2;
    const dist = 14 + (i % 4) * 12;
    c.position.set(
      castleX + Math.cos(angle) * dist,
      26 + (i % 3) * 3.5,
      castleZ + Math.sin(angle) * dist
    );
    c.visible = false;
    cloudGroup.add(c);
    clouds.push({
      mesh: c,
      speed: 1.4 + (i % 4) * 0.45,
      baseY: c.position.y,
      phase: i * 0.9
    });
  }

  const lightningLight = new THREE.PointLight('#e0f2fe', 0, 180);
  lightningLight.position.set(castleX, 34, castleZ);
  group.add(lightningLight);
  let lightningCooldown = 5.0;
  let lightningFlashTimer = 0;

  const rainCount = 900;
  const rainPositions = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPositions[i * 3] = castleX + (Math.random() - 0.5) * 95;
    rainPositions[i * 3 + 1] = Math.random() * 28;
    rainPositions[i * 3 + 2] = castleZ + (Math.random() - 0.5) * 95;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.PointsMaterial({
    color: '#bae6fd',
    size: 0.22,
    transparent: true,
    opacity: 0.75
  });
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  rainPoints.visible = false;
  group.add(rainPoints);

  const snowCount = 750;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowPhases = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = castleX + (Math.random() - 0.5) * 95;
    snowPositions[i * 3 + 1] = Math.random() * 26;
    snowPositions[i * 3 + 2] = castleZ + (Math.random() - 0.5) * 95;
    snowPhases[i] = Math.random() * Math.PI * 2;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowMat = new THREE.PointsMaterial({
    color: '#ffffff',
    size: 0.34,
    transparent: true,
    opacity: 0.9
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.visible = false;
  group.add(snowPoints);

  const snowPatchGroup = new THREE.Group();
  group.add(snowPatchGroup);
  const snowPatchMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.9,
    flatShading: true,
    transparent: true,
    opacity: 0
  });
  const snowPatches = [];
  const patchCount = 54;
  for (let i = 0; i < patchCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 14.5 + Math.random() * (mapBoundaryRadius - 17);
    const px = castleX + Math.cos(angle) * radius;
    const pz = castleZ + Math.sin(angle) * radius;
    const scale = 1.6 + Math.random() * 2.8;
    const patch = new THREE.Mesh(
      new THREE.CylinderGeometry(scale, scale * 1.15, 0.05, 7),
      snowPatchMat
    );
    patch.position.set(px, 0.045, pz);
    patch.visible = false;
    snowPatchGroup.add(patch);
    snowPatches.push({
      mesh: patch,
      baseScale: scale,
      accumulation: 0
    });
  }

  let cycleTime = 45;
  let wasDaytime = true;
  let currentWeather = 'clear';
  let snowCoverage = 0;

  const skyHighBlue = new THREE.Color('#68a8dc');
  const skyMidBlue = new THREE.Color('#4782b8');
  const skySunset = new THREE.Color('#e08e55');
  const skyDuskBlue = new THREE.Color('#13294b');
  const skyNightBlack = new THREE.Color('#04070d');
  const skyCloudy = new THREE.Color('#8c9ba5');
  const skyStormy = new THREE.Color('#3b4652');
  const skySnowy = new THREE.Color('#b8cbe0');
  const tempSky = new THREE.Color();
  const tempFog = new THREE.Color();

  function pickDayWeather() {
    const idx = Math.floor(Math.random() * DAY_TYPES.length);
    currentWeather = DAY_TYPES[idx];
  }

  function spawnShootingStar() {
    const angle = Math.random() * Math.PI * 2;
    const dist = 85;
    shootStart.set(
      castleX + Math.cos(angle) * dist,
      48 + Math.random() * 24,
      castleZ + Math.sin(angle) * dist
    );
    const toCenter = new THREE.Vector3(castleX - shootStart.x, -26, castleZ - shootStart.z).normalize();
    shootVel.copy(toCenter).multiplyScalar(68);
    shootingStar.position.copy(shootStart);
    shootingStar.lookAt(shootStart.clone().add(shootVel));
    shootingStar.visible = true;
    shootingStarActive = true;
    shootingStarTimer = 0.85;
  }

  function update(dt, elapsed) {
    cycleTime = (cycleTime + dt) % CYCLE_DURATION_SEC;

    const isDay = cycleTime < CYCLE_DURATION_SEC * 0.5;
    if (isDay && !wasDaytime) {
      pickDayWeather();
    }
    wasDaytime = isDay;

    const cycleProgress = cycleTime / CYCLE_DURATION_SEC;
    const orbitAngle = (cycleProgress - 0.25) * Math.PI * 2;

    const sunX = castleX + Math.cos(orbitAngle) * orbitRadius;
    const sunY = orbitCenterY + Math.sin(orbitAngle) * orbitRadius;
    const sunZ = castleZ + Math.sin(orbitAngle * 0.5) * 28;
    sunMesh.position.set(sunX, sunY, sunZ);

    const moonAngle = orbitAngle + Math.PI;
    const moonX = castleX + Math.cos(moonAngle) * orbitRadius;
    const moonY = orbitCenterY + Math.sin(moonAngle) * orbitRadius;
    const moonZ = castleZ + Math.sin(moonAngle * 0.5) * 28;
    moonMesh.position.set(moonX, moonY, moonZ);

    const sunHeightFactor = THREE.MathUtils.clamp(Math.sin(orbitAngle), 0, 1);
    const moonHeightFactor = THREE.MathUtils.clamp(Math.sin(moonAngle), 0, 1);

    activeSunLight.position.set(
      castleX + Math.cos(orbitAngle) * 42,
      Math.max(-18, Math.sin(orbitAngle) * 48),
      castleZ + 22
    );
    activeSunLight.intensity = isDay ? THREE.MathUtils.lerp(0.65, 2.35, sunHeightFactor) : 0.0;
    activeSunLight.castShadow = isDay && sunHeightFactor > 0.04;

    moonLight.position.set(
      castleX + Math.cos(moonAngle) * 42,
      Math.max(4, Math.sin(moonAngle) * 46),
      castleZ + 22
    );
    moonLight.intensity = !isDay ? THREE.MathUtils.lerp(0.25, 1.15, moonHeightFactor) : 0.0;
    moonLight.castShadow = !isDay && moonHeightFactor > 0.05;

    if (isDay) {
      const lowerFromPeak = 1 - sunHeightFactor;
      tempSky.copy(skyHighBlue).lerp(skyMidBlue, lowerFromPeak * 0.75);

      const horizonGlow = Math.max(0, 1 - sunHeightFactor * 3.8);
      if (horizonGlow > 0) {
        tempSky.lerp(skySunset, horizonGlow * 0.82);
      }

      if (currentWeather === 'cloudy') {
        tempSky.lerp(skyCloudy, 0.52);
      } else if (currentWeather === 'rainy') {
        tempSky.lerp(skyCloudy, 0.72);
      } else if (currentWeather === 'stormy') {
        tempSky.lerp(skyStormy, 0.85);
      } else if (currentWeather === 'snowy') {
        tempSky.lerp(skySnowy, 0.55);
      }

      starMat.opacity = THREE.MathUtils.clamp((0.16 - sunHeightFactor) * 5.0, 0, 0.65);
    } else {
      const nightFactor = THREE.MathUtils.clamp(moonHeightFactor, 0, 1);
      tempSky.copy(skyDuskBlue).lerp(skyNightBlack, nightFactor);
      starMat.opacity = THREE.MathUtils.lerp(0.55, 1.0, nightFactor);
    }

    if (!scene.background || !scene.background.isColor) {
      scene.background = new THREE.Color();
    }
    scene.background.copy(tempSky);
    if (scene.fog && scene.fog.color) {
      tempFog.copy(tempSky).lerp(new THREE.Color('#cbd5e1'), isDay ? 0.25 : 0.06);
      scene.fog.color.copy(tempFog);
    }

    if (!isDay) {
      if (!shootingStarActive) {
        nextShootingStarIn -= dt;
        if (nextShootingStarIn <= 0) {
          spawnShootingStar();
          nextShootingStarIn = 9 + Math.random() * 12;
        }
      } else {
        shootingStarTimer -= dt;
        shootingStar.position.addScaledVector(shootVel, dt);
        if (shootingStarTimer <= 0) {
          shootingStar.visible = false;
          shootingStarActive = false;
        }
      }
    } else {
      shootingStar.visible = false;
      shootingStarActive = false;
    }

    const activeDayWeather = isDay ? currentWeather : 'none';
    const showClouds = activeDayWeather === 'cloudy' || activeDayWeather === 'rainy' || activeDayWeather === 'stormy';

    for (const c of clouds) {
      c.mesh.visible = showClouds;
      if (showClouds) {
        c.mesh.position.x += c.speed * dt;
        if (c.mesh.position.x > castleX + 68) {
          c.mesh.position.x = castleX - 68;
        }
        c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.8 + c.phase) * 0.4;
      }
    }

    if (activeDayWeather === 'stormy') {
      lightningCooldown -= dt;
      if (lightningCooldown <= 0) {
        lightningFlashTimer = 0.14;
        lightningLight.intensity = 18;
        lightningCooldown = 5.5 + Math.random() * 8.0;
      }
    }
    if (lightningFlashTimer > 0) {
      lightningFlashTimer -= dt;
      if (lightningFlashTimer <= 0) {
        lightningLight.intensity = 0;
      }
    } else {
      lightningLight.intensity = 0;
    }

    const showRain = activeDayWeather === 'rainy' || activeDayWeather === 'stormy';
    rainPoints.visible = showRain;
    if (showRain) {
      const windX = activeDayWeather === 'stormy' ? -5.5 : -1.5;
      const fallSpeed = activeDayWeather === 'stormy' ? 28 : 20;
      const arr = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        arr[i * 3] += windX * dt;
        arr[i * 3 + 1] -= fallSpeed * dt;
        if (arr[i * 3 + 1] < 0.05) {
          arr[i * 3] = castleX + (Math.random() - 0.5) * 95;
          arr[i * 3 + 1] = 24 + Math.random() * 6;
          arr[i * 3 + 2] = castleZ + (Math.random() - 0.5) * 95;
        }
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    const showSnowFall = activeDayWeather === 'snowy';
    snowPoints.visible = showSnowFall;
    if (showSnowFall) {
      snowCoverage = Math.min(1, snowCoverage + dt * 0.055);
      const arr = snowGeo.attributes.position.array;
      for (let i = 0; i < snowCount; i++) {
        arr[i * 3] += Math.sin(elapsed * 1.4 + snowPhases[i]) * 0.8 * dt;
        arr[i * 3 + 1] -= 3.2 * dt;
        arr[i * 3 + 2] += Math.cos(elapsed * 1.1 + snowPhases[i]) * 0.8 * dt;
        if (arr[i * 3 + 1] < 0.05) {
          arr[i * 3] = castleX + (Math.random() - 0.5) * 95;
          arr[i * 3 + 1] = 22 + Math.random() * 6;
          arr[i * 3 + 2] = castleZ + (Math.random() - 0.5) * 95;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;
    } else {
      snowCoverage = Math.max(0, snowCoverage - dt * 0.014);
    }

    snowPatchMat.opacity = Math.min(0.88, snowCoverage * 0.95);
    for (const sp of snowPatches) {
      if (snowCoverage > 0.01) {
        sp.mesh.visible = true;
        const s = sp.baseScale * (0.35 + snowCoverage * 0.65);
        sp.mesh.scale.set(s, 1, s);
      } else {
        sp.mesh.visible = false;
      }
    }
  }

  function getWeatherState() {
    const isDay = cycleTime < CYCLE_DURATION_SEC * 0.5;
    const phaseLabel = isDay ? 'Day' : 'Night';
    const weatherLabel = isDay
      ? currentWeather[0].toUpperCase() + currentWeather.slice(1)
      : 'Clear Night';
    return {
      isDay,
      phaseLabel,
      weather: isDay ? currentWeather : 'none',
      weatherLabel,
      snowCoverage
    };
  }

  return {
    group,
    sunLight: activeSunLight,
    moonLight,
    update,
    getWeatherState
  };
}
