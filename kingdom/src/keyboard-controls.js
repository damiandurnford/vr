export class DoubleTapDetector {
  constructor(interval=360) { this.interval=interval; this.lastTapAt=-Infinity; }
  press(time) {
    if (time-this.lastTapAt<=this.interval) {
      this.lastTapAt=-Infinity;
      return true;
    }
    this.lastTapAt=time;
    return false;
  }
  reset() { this.lastTapAt=-Infinity; }
}

export function updateSprintLock(locked,detector,time) {
  if (locked) { detector.reset(); return false; }
  return detector.press(time) ? true : false;
}

export function toggleSprintLock(locked) {
  return !locked;
}

export function isSprintActive(pressed,locked,suppressPress=false) {
  return !!locked || (!!pressed && !suppressPress);
}
