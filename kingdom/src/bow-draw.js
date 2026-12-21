export const BOW_FULL_DRAW_SECONDS=0.9;
export const BOW_WOBBLE_START_SECONDS=1.12;
export const BOW_MISFIRE_SECONDS=1.9;

export function getBowDrawProfile(elapsedSeconds) {
  const elapsed=Math.max(0,Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0);
  const draw=Math.min(1,elapsed/BOW_FULL_DRAW_SECONDS);
  const overdraw=Math.max(0,Math.min(1,(elapsed-BOW_WOBBLE_START_SECONDS)/(BOW_MISFIRE_SECONDS-BOW_WOBBLE_START_SECONDS)));
  return {draw,overdraw,wobble:overdraw,misfire:elapsed>=BOW_MISFIRE_SECONDS,speed:4+18*draw};
}

export function getBowWobble(elapsedSeconds) {
  const profile=getBowDrawProfile(elapsedSeconds);
  if (!profile.overdraw) return {x:0,y:0};
  return {x:Math.sin(elapsedSeconds*31)*.12*profile.overdraw,y:Math.cos(elapsedSeconds*23)*.09*profile.overdraw};
}

// Solve for the low arc including the forward reach of the arrow tip.
export function aimedVelocity(origin,target,speed,length) {
  const displacement=target.clone().sub(origin);
  const range=Math.hypot(displacement.x,displacement.z);
  if (range<.01 || displacement.length()<=length) return displacement.normalize().multiplyScalar(speed);
  const velocity=displacement.clone().normalize().multiplyScalar(speed);
  const tip=velocity.clone();
  for (let i=0;i<10;i++) {
    const horizontal=Math.hypot(velocity.x,velocity.z);
    const time=Math.max(0,(range-tip.normalize().multiplyScalar(length).dot(displacement.clone().setY(0).normalize()))/horizontal);
    tip.copy(velocity); tip.y-=9.81*time;
    velocity.copy(displacement).addScaledVector(tip.normalize(),-length);
    velocity.y+=4.905*time*time;
    velocity.normalize().multiplyScalar(speed);
    if (time>4) return displacement.normalize().multiplyScalar(speed);
  }
  return velocity;
}
