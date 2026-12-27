import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createJourney,routes,sites} from '../src/journey.js';
import {createValley,trails} from '../src/valley.js';

test('apples are spent only by confirmation, with no spending below zero',()=>{
  const j=createJourney();
  assert.equal(j.eat(),undefined);
  j.selectApple();assert.equal(j.apples,1);assert.ok(j.eat().heal);
  assert.equal(j.selectApple(),false);
  for(let i=0;i<6;i++)assert.equal(j.buy('Stall').heal,undefined);
  assert.equal(j.coins,0);assert.equal(j.apples,5);
  j.bounty();j.buy('Stall');assert.equal(j.apples,6);
});

test('clues, permission, chest, seal, discoveries and the journey home',()=>{
  const j=createJourney();
  j.stone();j.guard();j.elder();j.chest();j.seal();j.visit(20,190);
  assert.equal(j.stage,0);
  j.hear('Smith');j.hear('Smith');j.hear('Shopkeeper');
  assert.equal(j.stage,0);
  j.hear('Innkeeper');j.chest();
  assert.equal(j.stage,1);
  j.elder();assert.match(j.chest().title,/Escape/);
  assert.ok(j.map&&!j.open);j.seal();assert.equal(j.stage,3);
  j.visit(20,185);assert.equal(j.stage,4);
  assert.ok(!j.seen.has('South Fen'));
  for(const name of ['Western Woods','South Fen','Seabrook','Highmarket','Ravenfield']){
    j.visit(...sites[name]);assert.ok(j.seen.has(name));
  }
  j.guard();assert.equal(j.stage,5);
  j.visit(...sites['Ancient Ruins']);j.stone();assert.equal(j.stage,6);
  j.elder();assert.equal(j.stage,7);
});

test('the sealed pass opens onto unobstructed roads to every region',()=>{
  const v=createValley(new Scene());
  assert.ok(v.blocked(20,-145,0));
  v.passOpen=true;v.update(0,new Vector3(),2);
  for(const path of [trails[0],[sites.entrance,sites.summit],...routes]){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[u,w]=path[i];
      for(let n=0;n<=300;n++){
        const x=a+(u-a)*n/300,z=-b-(w-b)*n/300;
        assert.ok(!v.blocked(x,z,v.floorHeight(x,z)), 'blocked at '+x+', '+z);
      }
    }
  }
  assert.ok(v.blocked(164,-46,0));
  assert.ok(!v.blocked(164,-51,0));
  assert.ok(v.blocked(-120,-61,0));
  const home=v.settlement.buildings[12];
  assert.equal(home.name,'Moon Lodge');
  assert.ok(home.inside(sites.chest[0],-sites.chest[1]));
});

test('the two-hand chart unfolds without stretching and hides on tracking loss',async()=>{
  const {createPaper}=await import('../src/atlas.js');
  const paper=createPaper(new Scene(),{width:1440,height:944});
  const pose={transform:{position:new Vector3(0,1.6,0)}};
  const balls={hands:{left:{center:new Vector3(-.1,1.3,-.4)},right:{center:new Vector3(.1,1.3,-.4)}},controllers:{}};
  paper.update(balls,pose);
  const p=paper.mesh.geometry.attributes.position;
  assert.ok(p.getZ(1)>.05);
  assert.equal(p.getZ(1),p.getZ(10));
  balls.hands.right.center.x=.59;
  paper.update(balls,pose);
  assert.equal(p.getZ(1),0);
  delete balls.hands.right;
  paper.update(balls,pose);
  assert.equal(paper.mesh.visible,false);
});
