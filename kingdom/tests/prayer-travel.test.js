import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { MoveMode, readInputBalls, SPRINT_MULTIPLIER, classifyGesture, pointSpeed } from '../src/prayer-travel.js';
import { TurnControl, stickAxis } from '../src/vr-controls.js';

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
test('controller stick axes are read without on-screen labels',()=>{
  const pad={axes:[0,0,.8,-.8]};
  assert.ok(stickAxis(pad,0)>0 && stickAxis(pad,1)<0);
});

test('staggered hands stop travel and sprint even after turning the head',()=>{
  const mode=new MoveMode(),pose=viewer();
  pose.transform.orientation.setFromAxisAngle(new Vector3(0,1,0),Math.PI/2);
  const left={center:new Vector3(-.4,1.4,0),gesture:'POINT',pointDirection:new Vector3(-1,0,0)};
  const right={center:new Vector3(-.44,1.45,.13)};
  const step=()=>mode.update(pose,{left,right},{},.02);
  assert.ok(step().sprint);
  for(const [x,z] of [[-.5,.01],[-.7,.21]]){
    right.center.set(x,1.4,z);
    const result=step();
    assert.ok(result.staggered&&!result.active&&!result.sprint);
    assert.equal(result.center,null);
    assert.equal(result.forward,0);
  }
  right.center.set(-.42,1.4,.15);
  assert.ok(step().active);
});

test('a two-finger stop overrides the other pointer and gradual travel suppresses sprint',()=>{
  const left={center:new Vector3(-.05,1.4,-.4),gesture:classifyGesture([1.9,1.8,1,1],.07),pointDirection:new Vector3(0,0,-1)};
  const right={...left,center:new Vector3(.05,1.4,-.4),gesture:'POINT'};
  const mode=new MoveMode();
  assert.equal(run(mode,{left,right}).stop,true);
  left.gesture='POINT';left.pace=.2;
  const slow=run(mode,{left,right});
  assert.equal(slow.forward,.2);
  assert.equal(slow.sprint,false);
  left.pace=1;
  assert.ok(run(mode,{left,right}).sprint);
});

test('a small middle joint bend allows fine travel before the fingertip reaches the palm',()=>{
  const pace=angle=>pointSpeed([1.8,1.8,1,1],new Vector3(),new Vector3(0,0,-.04),
    new Vector3(0,.045*Math.sin(angle),-.04-.045*Math.cos(angle)));
  assert.equal(pace(.1),0);
  assert.ok(pace(.5)>0&&pace(.5)<.15);
  assert.ok(pace(1)>pace(.5));
  assert.equal(pointSpeed([1.8,1,1,1]),1);
});
