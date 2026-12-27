// Index direction in world space. Distances in metres. Keep one instance per player.
export function pointJoystick({
  neutral = 7,
  join = 0.14,
  separate = 0.19,
} = {}) {
  let engaged = false,
    sprint = false;
  return (index, distance = Infinity, blocked = false) => {
    const idle = { x: 0, z: 0, sprint: false };
    if (!index || blocked) {
      engaged = sprint = false;
      return idle;
    }
    const { x, y, z } = index,
      length = Math.hypot(x, z);
    const tilt = (Math.atan2(length, y) * 180) / Math.PI;
    if (tilt <= neutral) engaged = true;
    if (!engaged || tilt <= neutral) {
      sprint = false;
      return idle;
    }
    sprint = distance < (sprint ? separate : join);
    const speed = Math.min(1, (tilt - neutral) / (90 - neutral)) / length;
    return { x: x * speed, z: z * speed, sprint };
  };
}

export function sequence(code) {
  let cursor = 0;
  return (value) => {
    if (cursor === code.length) return "complete";
    if (value !== code[cursor]) {
      cursor = 0;
      return "reset";
    }
    return ++cursor === code.length ? "solved" : cursor;
  };
}
