import test from 'node:test';
import assert from 'node:assert/strict';
import { updateFistGesture, updateBowNock, weaponHeldForGesture } from '../src/hand-weapon-gestures.js';
import { HandFlickDetector } from '../src/hand-motion.js';
import { Vector3 } from 'three';

test('a held fist emits one equip press and rearms after the hand opens',()=>{
  let held=false;
  let transition=updateFistGesture(held,'FIST');
  assert.deepEqual(transition,{held:true,pressed:true,released:false});
  held=transition.held;
  transition=updateFistGesture(held,'FIST');
  assert.deepEqual(transition,{held:true,pressed:false,released:false});
  held=transition.held;
  transition=updateFistGesture(held,'OPEN');
  assert.deepEqual(transition,{held:false,pressed:false,released:true});
});

test('bow arrow nocks within range and stays nocked during the draw',()=>{
  assert.equal(updateBowNock(false,.7),false);
  assert.equal(updateBowNock(false,.42),true);
  assert.equal(updateBowNock(true,.8),true);
});

test('a weapon stays equipped while pointing and stows when open or pinching',()=>{
  assert.equal(weaponHeldForGesture('FIST',false),true);
  assert.equal(weaponHeldForGesture('POINT',true),true);
  assert.equal(weaponHeldForGesture('OPEN',true),false);
  assert.equal(weaponHeldForGesture('PINCH',true),false);
  assert.equal(weaponHeldForGesture('POINT',false),false);
});

test('hand flick detector reports up and down motions with a cooldown',()=>{
  const detector=new HandFlickDetector(1,400);
  const pose=y=>({left:{center:new Vector3(0,y,0)}});
  assert.deepEqual(detector.update(pose(1),.02,0),{jump:false,up:false,down:false,upSides:[],downSides:[]});
  assert.deepEqual(detector.update(pose(1.04),.02,20),{jump:false,up:true,down:false,upSides:['left'],downSides:[]});
  assert.deepEqual(detector.update(pose(1.01),.02,100),{jump:false,up:false,down:false,upSides:[],downSides:[]});
  assert.deepEqual(detector.update(pose(.96),.02,500),{jump:false,up:false,down:true,upSides:[],downSides:['left']});
});

test('jump pairs two upward flicks within 180 ms while pointing or open',()=>{
  for(const gesture of ['POINT','OPEN','PINCH','FIST']){
    for(const delay of [60,230]){
      const detector=new HandFlickDetector();
      const pose=y=>({center:new Vector3(0,y,0),gesture,open:gesture==='OPEN'});
      const sample=(l,r,t)=>detector.update({left:pose(l),right:pose(r)},.02,t).jump;
      sample(0,0,0);
      assert.equal(sample(.05,0,20),false);
      assert.equal(sample(.05,.05,20+delay),delay===60&&['OPEN','POINT'].includes(gesture));
      assert.equal(sample(.05,.05,40+delay),false);
    }
  }
});
