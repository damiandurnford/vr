import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createSunGate} from '../src/sun-gate.js';
import {createValley} from '../src/valley.js';
import {createPeople,createWolves} from '../src/encounters.js';

test('the seal opens both leaves and clears the centre in either direction',()=>{
  const gate=createSunGate(new Scene());
  assert.ok(gate.blocked(0,-25.5));
  assert.ok(gate.near(new Vector3(0,1.65,-21.85),new Vector3(0,0,-1)));
  assert.equal(gate.near(new Vector3(0,1,-10),null),false);
  assert.ok(gate.activate());
  assert.equal(gate.activate(),false);
  gate.update(.6);
  assert.ok(gate.blocked(0,-25.5));
  gate.update(3);
  assert.ok(gate.open);
  for(let z=-24;z>-31;z-=.1) assert.equal(gate.blocked(0,z),false);
});

test('the north road reaches both towns across the bridge',()=>{
  const world=createValley(new Scene());
  const path=[[0,26],[0,40],[-4,46],[-22,51],[-22,66],[-22,80],[-13,85],[0,87],[22,87],[32,95],[32,111]];
  for(let i=1;i<path.length;i++){
    const [x,d]=path[i-1];
    for(let j=0;j<=100;j++){
      const a=x+(path[i][0]-x)*j/100,b=d+(path[i][1]-d)*j/100;
      assert.equal(world.blocked(a,-b,0),false,'obstacle at '+a+', '+b);
    }
  }
  assert.equal(world.blocked(12,-81,0),true);
  assert.equal(world.blocked(-37,-130,0),true);
});
test('the hunter recognizes kills, a full-draw arrow defeats a wolf once',()=>{
  const scene=new Scene(), people=createPeople(scene);
  const hunter=people.near(new Vector3(-1.55,1.5,-31),null,2);
  assert.equal(hunter.label,'Talk to Una');
  assert.match(hunter.interact().text,/wolves/);
  let kills=0;
  const pack=createWolves(scene,{},()=>{kills++;people.wolfKilled();},()=>{});
  const v=new Vector3(0,0,-22);
  assert.ok(pack.hit(pack.surfaces[0],v));
  assert.equal(pack.hit(pack.surfaces[0],v),false);
  assert.equal(kills,1);
  assert.match(hunter.interact().text,/1 \/ 3/);
});
