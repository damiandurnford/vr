import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createJourney} from '../src/journey.js';
import {createValley} from '../src/valley.js';
import {createPeople,createWolves} from '../src/encounters.js';

test('a full pack keeps both the coin and the unclaimed reward safe',()=>{
  const j=createJourney(),scene=new Scene(),people=createPeople(scene,null,j);
  const una=people.near(new Vector3(-1.55,1.35,-32),null,1);
  for(let i=0;i<3;i++)people.wolfKilled();
  for(let i=0;i<10;i++){j.bounty();j.buy('Market');}
  assert.equal(j.items.length,16);
  const coins=j.coins;
  assert.match(j.buy('Market').text,/full/);
  assert.equal(j.coins,coins);
  assert.match(una.interact().text,/room/);
  j.selectApple();j.eat();
  assert.match(una.interact().text,/Wolfbane/);
  assert.equal(j.items.length,16);
  assert.ok(j.drink().heal);
  una.interact();
  assert.equal(j.drink(),undefined);
  assert.equal(j.items.length,15);
  for(let i=0;i<400;i++)people.update(.1,new Vector3(),i*100);
  assert.ok(scene.children[0].position.z<-55);
});

test('wolves patrol, bite and retreat while villagers flee without being pursued',()=>{
  const scene=new Scene(),people=createPeople(scene);
  let bites=0;
  const pack=createWolves(scene,{blocked:()=>false,floorHeight:()=>0},()=>{},()=>bites++);
  const wolf=pack.surfaces[0].parent,una=scene.children[0],start=wolf.position.clone();
  const player=new Vector3(0,1.65,-22);
  for(let i=0;i<15;i++)pack.update(.1,player);
  assert.ok(start.distanceTo(wolf.position)>1);
  una.position.copy(wolf.position);una.position.x+=1;
  people.update(.1,player,100,false,pack);
  assert.ok(una.position.distanceTo(wolf.position)>1.3);
  assert.equal(bites,0);
  player.copy(wolf.position);player.z+=1;player.y=1.65;
  pack.update(.05,player);
  assert.equal(bites,1);
  for(let i=0;i<8;i++)pack.update(.1,player);
  assert.ok(wolf.position.z<player.z-3.5);
  assert.equal(bites,1);
});

test('every villager walks to a distinct bed and rises at dawn',()=>{
  const scene=new Scene(),v=createValley(scene),people=createPeople(scene,v.settlement);
  const cast=scene.children.slice(1),head=new Vector3(-22,1.6,-66);
  assert.equal(cast.length,23);
  const animated=new Set();
  function step(night,count){
    for(let i=0;i<count;i++){
      v.update(i*100,head,.1);
      people.update(.1,head,i*100,night);
      for(const [index,g] of cast.entries()){
        if(!g.position.y)for(let j=0;j<index;j++){
          if(!cast[j].position.y)assert.ok(g.position.distanceTo(cast[j].position)>=.61);
        }
        if(g.rotation.x<-.1&&g.rotation.x>-1.45)animated.add(g);
        if(!g.position.y)assert.ok(!v.blocked(g.position.x,g.position.z,0,.15));
      }
    }
  }
  step(false,370);
  step(true,600);
  assert.equal(animated.size,23);
  assert.equal(new Set(cast.map(g=>g.position.toArray().join())).size,23);
  assert.ok(cast.every(g=>g.rotation.x<-1.5));
  const inn=v.settlement.buildings[0];
  assert.match(inn.interact(head).text,/open/);
  animated.clear();
  step(false,600);
  assert.equal(animated.size,23);
  assert.ok(cast.every(g=>Math.abs(g.rotation.x)<.01));
  assert.ok(cast[0].position.distanceTo(new Vector3(-1.55,0,-32))<.01);
});
