import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { MoveMode, readInputBalls, SPRINT_MULTIPLIER, classifyGesture } from '../src/prayer-travel.js';
import { TurnControl, stickAxis, buttonLabels } from '../src/vr-controls.js';

function viewer(x=0) {
  return {transform:{position:new Vector3(x,1.65,0),orientation:new Quaternion()}};
}
function run(mode,hands={},steps=10) {
  let result;
  for (let i=0;i<steps;i++) result=mode.update(viewer(),hands,{},.02);
  return result;
}
test('hands close together do not activate travel without a pointing gesture',()=>{
  const hands={left:{center:new Vector3(-.035,1.55,-.3)},right:{center:new Vector3(.035,1.55,-.3)}};
  const result=run(new MoveMode(),hands);
  assert.equal(result.active,false);
  assert.equal(result.mode,'stop');
  assert.equal(result.center,null);
});
test('one pointing hand moves in its direction',()=>{
  const hands={left:{center:new Vector3(-.1,1.5,-.3),gesture:'POINT',pointDirection:new Vector3(1,0,-1).normalize()}};
  const result=run(new MoveMode(),hands);
  assert.equal(result.mode,'point');
  assert.ok(result.forward>.65 && result.lateral>.65);
  assert.equal(result.sprint,false);
});
test('two pointing hands average their direction and move close together to sprint',()=>{
  const hands={
    left:{center:new Vector3(-.09,1.5,-.3),gesture:'POINT',pointDirection:new Vector3(-.45,0,-1).normalize()},
    right:{center:new Vector3(.09,1.5,-.3),gesture:'POINT',pointDirection:new Vector3(.45,0,-1).normalize()}
  };
  const result=run(new MoveMode(),hands);
  assert.equal(result.mode,'point');
  assert.ok(result.forward>.9 && Math.abs(result.lateral)<.02);
  assert.equal(result.sprint,true);
  hands.right.center.x=.2;
  assert.equal(run(new MoveMode(),hands).sprint,false);
  assert.ok(SPRINT_MULTIPLIER>2);
});
test('one pointing hand can steer and close the hands to sprint',()=>{
  const hands={
    left:{center:new Vector3(-.09,1.5,-.3),gesture:'POINT',pointDirection:new Vector3(0,0,-1)},
    right:{center:new Vector3(.09,1.5,-.3),gesture:'OPEN'}
  };
  const result=run(new MoveMode(),hands);
  assert.equal(result.active,true);
  assert.equal(result.sprint,true);
  assert.ok(result.forward>.99);
  hands.right.center.x=.3;
  assert.equal(run(new MoveMode(),hands).sprint,false);
});
test('sustained physical walking pauses pointing travel',()=>{
  const mode=new MoveMode();
  const hands={left:{center:new Vector3(-.1,1.5,-.3),gesture:'POINT',pointDirection:new Vector3(0,0,-1)}};
  mode.update(viewer(),hands,{},.02);
  let result;
  for (let i=1;i<=20;i++) result=mode.update(viewer(i*.03),hands,{},.02);
  assert.equal(result.active,true);
  assert.equal(result.paused,true);
  assert.equal(result.forward,0);
});
test('controller grip poses become colored ball positions',()=>{
  const grip={transform:{position:new Vector3(1,2,3)}};
  const balls=readInputBalls({getPose:()=>grip},{},[{handedness:'left',gripSpace:{}}]);
  assert.deepEqual(balls.controllers.left.center,new Vector3(1,2,3));
});
test('recognizes pinch, point, fist and open independently',()=>{
  assert.equal(classifyGesture([1.2,1.2,1.2,1.2],.05),'FIST');
  assert.equal(classifyGesture([1.2,1.2,1.2,1.2],.02),'FIST');
  assert.equal(classifyGesture([1.4,1.2,1.2,1.2],.02),'PINCH');
  assert.equal(classifyGesture([1.8,1.2,1.2,1.2],.08),'POINT');
  assert.equal(classifyGesture([1.8,1.8,1.8,1.8],.02),'PINCH');
  assert.equal(classifyGesture([1.8,1.8,1.8,1.8],.08),'OPEN');
  assert.equal(classifyGesture([1.5,1.5,1.5,1.5],.08),'OPEN');
});
test('smooth turn scales with time and snap turn rearms after release',()=>{
  const turn=new TurnControl();
  assert.ok(Math.abs(turn.angle(1,1,'smooth')+Math.PI/2)<1e-8);
  assert.ok(Math.abs(turn.angle(1,.02,'snap')+Math.PI/12)<1e-8);
  assert.equal(turn.angle(1,.02,'snap'),0);
  turn.angle(0,.02,'snap');
  assert.ok(turn.angle(-1,.02,'snap')>0);
});
test('controller indicators report remapped buttons and stick axes',()=>{
  const buttons=Array.from({length:6},()=>({pressed:false}));
  buttons[3].pressed=true; buttons[4].pressed=true; buttons[5].pressed=true;
  const pad={axes:[0,0,.8,-.8],buttons};
  assert.ok(stickAxis(pad,0)>0 && stickAxis(pad,1)<0);
  assert.deepEqual(buttonLabels(pad,'left',false),['SPRINT','INVENTORY','BOW']);
  assert.deepEqual(buttonLabels(pad,'right',true),['CROUCH','JUMP','SWORD']);
  assert.deepEqual(buttonLabels(pad,'left',false,'SHIELD'),['SPRINT','INVENTORY','SHIELD']);
  assert.deepEqual(buttonLabels(pad,'right',false,'ARROW'),['STAND','JUMP','B']);
});
