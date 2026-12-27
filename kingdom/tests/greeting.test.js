import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3,Quaternion,Scene} from 'three';
import {createWave} from '../src/greeting.js';
import {createPeople} from '../src/encounters.js';
import {createJourney} from '../src/journey.js';
import {createValley} from '../src/valley.js';
import {walkTo} from '../src/footpaths.js';

test('a raised side-to-side wave greets once, a low swing or one pass does not',()=>{
  const wave=createWave(),viewer={transform:{position:new Vector3(0,1.6,0),orientation:new Quaternion()}};
  let time=0;
  const stroke=(x,y)=>wave.update(viewer,{right:new Vector3(x,y,-.3)},time+=90);
  for(const x of [.1,.26,.1,.26])assert.equal(stroke(x,1),false);
  for(const x of [.1,.26,.1])assert.equal(stroke(x,1.55),false);
  assert.equal(stroke(.26,1.55),true);
  for(const x of [.1,.26,.1,.26])assert.equal(stroke(x,1.55),false);
});

test('a wave at a market seller never spends coins and the speaker pauses',()=>{
  const scene=new Scene(),v=createValley(scene),j=createJourney(),people=createPeople(scene,v.settlement,j);
  const player=new Vector3(-26,1.55,-66),dir=new Vector3(-1,0,0);
  const seller=people.near(player,dir,3.8,true);
  assert.match(seller.interact().text,/Hello/);
  assert.equal(j.coins,5);
  assert.equal(j.apples,1);
  const walker=scene.children[23],start=walker.position.clone();
  const visitor=start.clone().add(new Vector3(0,1.55,2));
  people.near(visitor,new Vector3(0,0,-1),3.8,true).interact();
  for(let i=0;i<20;i++)people.update(.1,visitor,i*100);
  assert.ok(walker.position.equals(start));
  for(let i=20;i<140;i++)people.update(.1,visitor,i*100);
  assert.ok(walker.position.distanceTo(start)>.5);
});

test('a walker gives way for one second then goes around a stationary person',()=>{
  const c={group:{position:new Vector3()},dt:.05};
  const other={group:{position:new Vector3(0,0,.65)}};
  c.neighbours=[c,other];
  const target=new Vector3(0,0,3);
  for(let i=0;i<18;i++)walkTo(c,target,.05);
  assert.equal(c.group.position.length(),0);
  for(let i=0;i<150;i++){
    walkTo(c,target,.05);
    assert.ok(c.group.position.distanceTo(other.group.position)>=.62);
  }
  assert.ok(c.group.position.distanceTo(target)<.01);
});
