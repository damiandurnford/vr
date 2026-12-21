import * as T from 'three';
import {createPeople, createWolves} from './encounters.js';
import {createVrDiagnostics} from './vr-diagnostics.js';

function wrap(text){
  const lines=[''];
  for(const word of text.split(' ')) {
    if(lines.at(-1).length+word.length>58)lines.push('');
    lines[lines.length-1]+=(lines.at(-1)?' ':'')+word;
  }
  return lines;
}

export function createAdventure(scene,rig,world,respawn,hasShield) {
  const player=new T.Vector3();
  const people=createPeople(scene,world.valley.settlement),vr=createVrDiagnostics(rig);
  const panel=document.getElementById('dispatch'),health=document.getElementById('vitality');
  let life=100,remaining=0,lines=[],grace=0,hitTime=0;
  function say({title,text,heal}) {
    if(heal)life=100;
    panel.children[0].textContent=title;
    panel.children[1].textContent=text;
    remaining=Math.max(3.5,text.length*.07);
    lines=[title,...wrap(text)];
  }
  const wolves=createWolves(scene,world,()=>say(people.wolfKilled()),amount=>{
    if(grace>0)return;
    life=Math.max(0,life-(hasShield()?Math.ceil(amount*.35):amount));
    grace=.68;
    if(!life){
      respawn();life=100;grace=4;
      say({title:'Dawnwatch',text:'The wardens carried you back to the gate.'});
    }else say({title:'Wolf bite · '+life+' / 100',text:hasShield()?'Your shield softened the blow.':'Fight back or retreat to town.'});
  });
  world.surfaces.push(...wolves.surfaces);
  function near(pos,dir) {
    if(world.gate.near(pos,dir)) return {label:'Turn seal',interact(owner){
      if(world.gate.activate(owner))say({title:'The North Road',text:'Follow the trail and speak to Una beyond the gate.'});
    }};
    if(pos.z>-27)return null;
    const door=world.valley.settlement.near(pos,dir,dir?pos:player);
    if(door)return {label:door.label,interact(){say(door.interact());}};
    const npc=people.near(pos,dir,dir?3.5:1.28);
    return npc && {label:npc.label,interact(){say(npc.interact());}};
  }
  return {
    near,
    hit(obj,velocity) { wolves.hit(obj,velocity); },
    melee(origin,direction,sword){
      if(hitTime>0)return;
      if(wolves.melee(origin,direction,sword?2.45:1.8,sword?30:13))hitTime=.32;
    },
    update(dt,head,time,pose,playing){
      if(playing){
        player.copy(head);
        grace-=dt;remaining-=dt;hitTime-=dt;
        world.gate.update(dt);world.valley.update(time,head,dt);
        people.update(dt,head,time);wolves.update(dt,head);
      }
      health.hidden=life>=100;health.value=life;
      panel.hidden=!playing||!!pose||remaining<=0;
      vr.update(pose,remaining>0?lines:[]);
    }
  };
}
