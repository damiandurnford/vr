import test from 'node:test';
import assert from 'node:assert/strict';
import { DoubleTapDetector, updateSprintLock, toggleSprintLock, isSprintActive } from '../src/keyboard-controls.js';

test('double-tap detection locks Sprint and resets after each pair', () => {
  const detector=new DoubleTapDetector(360);
  assert.equal(detector.press(100),false);
  assert.equal(detector.press(300),true);
  assert.equal(detector.press(500),false);
  assert.equal(detector.press(900),false);
  assert.equal(detector.press(1100),true);
});

test('one Shift or joystick click turns off locked Sprint', () => {
  const detector=new DoubleTapDetector(360);
  let locked=updateSprintLock(false,detector,100);
  assert.equal(locked,false);
  locked=updateSprintLock(locked,detector,250);
  assert.equal(locked,true);
  locked=updateSprintLock(locked,detector,700);
  assert.equal(locked,false);
  assert.equal(isSprintActive(true,locked,true),false);
  locked=updateSprintLock(locked,detector,900);
  assert.equal(locked,false);
  locked=updateSprintLock(locked,detector,1000);
  assert.equal(locked,true);
});

test('each VR joystick click toggles continuous Sprint',()=>{
  let locked=toggleSprintLock(false);
  assert.equal(locked,true);
  locked=toggleSprintLock(locked);
  assert.equal(locked,false);
});
