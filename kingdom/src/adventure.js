import {createSpeech} from './greeting.js';
import {knockCaption} from './doors.js';
import {createJourney,sites} from './journey.js';
import * as T from 'three';
import {createPeople, createWolves} from './encounters.js';
export function createAdventure(scene,rig,world,respawn,hasShield) {
  const player=new T.Vector3();
  const journey=createJourney();
  const people=createPeople(scene,world.valley.settlement,journey);
  const panel=document.getElementById('dispatch'),health=document.getElementById('vitality');
  let life=100,remaining=0,journal=[],grace=0,hitTime=0;
  function say({title,text,heal}) {
    if(heal)life=100;
    panel.children[0].textContent=title;
    panel.children[1].textContent=text;
    remaining=Math.max(3.5,text.length*.07);
    if(!title.startsWith('Wolf bite')&&text!=='Push the door open.'){
      journal=journal.filter(entry=>entry.title!==title);
      journal.unshift({title,text});
      journal.length=Math.min(8,journal.length);
    }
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
  const actions=[
    [sites.chest,.6,'Take map',()=>journey.chest(),()=>!journey.map],
    [sites.entrance,1.57,'Open pass',()=>journey.seal(),()=>!journey.open],
    [[152,144],1.52,'Read stone',()=>journey.stone(),()=>true]
  ];
  const speech=createSpeech(scene);
  const caption=knockCaption(scene),settlement=world.valley.settlement;
  function knock(b){
    if(!caption.show(b,player))return;
    if(b.kind==='home'&&!b.inside(player.x,player.z))say(b.interact(player,'knock'));
  }
  function doorTarget(pos,dir){
    if(!dir)return; // Physical hands operate the actual leaf and lever.
    const door=settlement.near(pos,dir,pos);
    if(!door)return;
    const b=door.building;
    return {label:door.label,knock:()=>knock(b),interact(){
      if(door.label==='Knock')caption.show(b,player);
      const result=door.interact();
      if(result.text!=='Push the door open.')say(result);
    }};
  }
  function fruitTarget(pos,dir){
    const apple=world.valley.market.near(pos,dir);
    if(apple)return {label:apple.label,interact(){
      const result=apple.take(journey);
      if(result)say(result);
    }};
  }
  function converse(npc){
    const reply=npc.interact();
    say(reply);
    remaining=0;
    speech.show(npc.group,reply.text);
  }
  function near(pos,dir) {
    const fruit=fruitTarget(pos,dir);
    if(fruit)return fruit;
    const bracket=world.bracketTarget?.(pos,dir);
    if(bracket)return bracket;
    if(world.gate.near(pos,dir)) return {label:'Turn seal',interact(owner){
      if(world.gate.activate(owner))say({title:'The North Road',text:'Follow the trail and speak to Una beyond the gate.'});
    }};
    if(pos.z>-27){
      const home=world.cottage;
      if(home.inside(player.x,player.z)){
        for(const bed of home.beds){
          const v=bed.clone().sub(pos),dist=v.length();
          if(dist>(dir?3.2:1.45)||dir&&v.dot(dir)<dist-.22)continue;
          return {label:'Sleep until dawn',interact(){
            world.daylight.morning();
            say({title:home.name,text:'You wake rested at sunrise.',heal:true});
          }};
        }
      }
      return doorTarget(pos,dir);
    }
    for(const [[x,d],y,label,act,enabled] of actions){
      if(!enabled()||Math.abs(pos.x-x)>4||Math.abs(pos.z+d)>4)continue;
      if(label==='Take map'&&!world.valley.settlement.buildings[12].inside(player.x,player.z))continue;
      const v=new T.Vector3(x,y,-d).sub(pos),dist=v.length();
      if(dist>(dir?3.6:1.45)||dir&&v.dot(dir)<dist-.19)continue;
      return {label,interact(){say(act());world.valley.passOpen=journey.open;}};
    }
    const door=doorTarget(pos,dir);
    if(door)return door;
    const npc=people.near(pos,dir,dir?3.5:1.28);
    return npc && {label:npc.label,interact(){converse(npc);}};
  }
  return {
    near,fruitTarget,journey,get health(){return life;},get journal(){return journal;},
    greet(head,forward){
      const npc=people.near(head,forward,3.8,true);
      if(npc)converse(npc);
    },
    doorHands(inputs,head){
      for(const b of settlement.buildings){
        if(Math.abs(head.x-b.doorX)>3||Math.abs(head.z-b.doorZ)>3){b.door.reset();continue;}
        b.door.hands(inputs,head,knock,building=>{
          const result=building.interact(head,'lever');
          if(result.text!=='Push the door open.')say(result);
        });
      }
    },
    use(item){
      if(item==='Wolfbane'){
        const potion=journey.drink();
        if(potion)say(potion);
      }
    },
    eat(){const result=journey.eat();if(result)say(result);},
    hit(obj,velocity) { wolves.hit(obj,velocity); },
    melee(origin,direction,sword){
      if(hitTime>0)return;
      if(wolves.melee(origin,direction,sword?2.45:1.8,sword?30:13))hitTime=.32;
    },
    update(dt,head,time,pose,playing){
      caption.update(dt);speech.update(dt,head,playing);
      world.daylight.update(playing?dt:0,head,world.flame);
      world.valley.market.update(world.daylight.night);
      if(playing){
        player.copy(head);
        const lodge=world.valley.settlement.buildings[12];
        if(journey.map)lodge.openChest(dt);
        const discovery=journey.visit(head.x,-head.z);
        if(discovery)say(discovery);
        grace-=dt;remaining-=dt;hitTime-=dt;
        world.gate.update(dt);world.valley.update(time,head,dt);
        wolves.update(dt,head);people.update(dt,head,time,world.daylight.night,wolves);
      }
      health.hidden=life>=100;health.value=life;
      panel.hidden=!playing||!!pose||remaining<=0;

    }
  };
}
