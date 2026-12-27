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

test('all thirty buildings have finite geometry, glass and passable hinged entrances',()=>{
  const valley=createValley(new Scene());
  const {settlement}=valley;
  assert.equal(settlement.buildings.length,30);
  for(const b of settlement.buildings) {
    b.group.traverse(obj=>{
      if(obj.isMesh)assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite),b.name);
    });
    assert.ok(b.group.getObjectByName('Glass').material.opacity<1);
    const outside=new Vector3(b.doorX+b.sign,1.6,b.doorZ);
    const inside=new Vector3(b.doorX-b.sign,1.6,b.doorZ);
    const dir=new Vector3(-b.sign,0,0);
    assert.ok(valley.blocked(b.doorX,b.doorZ,0));
    const target=settlement.near(outside,dir);
    assert.equal(target.label,b.kind==='home'?'Knock':'Open');
    target.interact();
    settlement.update(.3,outside);
    assert.equal(b.hinge.rotation.y,0);
    const push=new Vector3(b.doorX+b.sign*.35,1.6,b.doorZ);
    for(let i=0;i<12;i++)settlement.update(1/60,push);
    assert.ok(b.hinge.rotation.y>0 && b.hinge.rotation.y<Math.PI/2);
    for(let i=0;i<60;i++){
      push.x=b.doorX+b.sign*(.35-i*.02);
      settlement.update(1/60,push);
    }
    for(let j=-10;j<=10;j++)assert.equal(valley.blocked(b.doorX+j*.1,b.doorZ,0),false,b.name);
    settlement.update(9,b.group.position);
    assert.equal(settlement.near(inside,null).label,'Open');
    b.occupants.add(2);
    if(b.kind==='home') {
      assert.match(b.interact(outside).text,/Go away/);
      assert.equal(b.timer,0);
      b.occupants.add(1);
      assert.match(b.interact(outside).text,/Come in/);
    }
    assert.match(b.interact(inside).text,/open/);
  }
});

test('villagers travel through doors, sell produce and leave Una at her post',()=>{
  const scene=new Scene(),v=createValley(scene),people=createPeople(scene,v.settlement);
  const head=new Vector3(-22,1.6,-66);
  const apple=people.near(new Vector3(-26,1.35,-66),new Vector3(-1,0,0),3.5);
  assert.match(apple.label,/Apple/);
  assert.match(apple.interact().text,/packed/);
  const [una,...townsfolk]=scene.children.slice(1),start=una.position.clone();
  const visited=new Set();
  for(let n=0;n<1200;n++) {
    v.update(n*100,head,.1);
    people.update(.1,head,n*100);
    for(const b of v.settlement.buildings)for(const i of b.occupants)visited.add(i);
    for(const person of townsfolk) {
      const {x,z}=person.position;
      assert.equal(v.blocked(x,z,0,.18),false);
    }
  }
  assert.equal(visited.size,17);
  assert.deepEqual(una.position,start);
});

test('a fallen wolf rolls onto its side over time and then disappears',()=>{
  const scene=new Scene();
  const pack=createWolves(scene,{floorHeight:()=>0,blocked:()=>false},()=>{},()=>{});
  const wolf=pack.surfaces[0].parent,head=new Vector3();
  pack.hit(pack.surfaces[0],new Vector3(0,0,22));
  assert.equal(wolf.rotation.z,0);
  pack.update(.45,head);
  assert.ok(wolf.rotation.z>0 && wolf.rotation.z<1.5);
  pack.update(.45,head);
  assert.ok(wolf.rotation.z>1.5);
  pack.update(7,head);
  assert.equal(wolf.visible,false);
});
