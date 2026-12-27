import {walkTo} from './footpaths.js';
import * as T from 'three';

// Building index and bunk, in cast order. Each sleeper has a separate bed.
const rooms=[
  [0,0],[3,0],[4,1],[4,0],[5,0],[3,1],[6,0],[5,1],[6,1],
  [10,0],[11,0],[7,0],[12,1],[10,1],[11,1],[13,0],[13,1],
  [12,0],[16,0],[28,0],[26,0],[20,0],[23,0]
];
const road=[[0,-40],[-4,-46],[-22,-51],[-22,-57]];

export function retireHunter(c){
  const path=[...road,[-22,-66],[-25,-63],[-22,-57]].map(([x,z])=>new T.Vector3(x,0,z));
  let next=0,wait=0;
  c.walk=dt=>{
    wait-=dt;
    if(wait>0)return false;
    if(walkTo(c,path[next],dt*1.6)){
      if(++next===path.length)next=4;
      if(next>=4)wait=6;
    }
    return true;
  };
}

function bedtime(c,buildings,paid){
  const [index,side]=rooms[c.i],house=buildings[index],bed=house.beds[side];
  const p=c.group.position,points=[p.clone()];
  const add=(x,z)=>points.push(new T.Vector3(x,0,z));
  const from=buildings.find(b=>b.inside(p.x,p.z));
  if(from!==house){
    if(from){
      add(from.group.position.x,from.doorZ);
      add(from.doorX+from.sign*1.2,from.doorZ);
    }
    if(c.i===0 && (!paid||p.z>-51)){
      for(const [x,z] of road)if(z<p.z || z===-51)add(x,z);
    }
    if(c.i<17){
      const lane=c.i<=8?-22:32;
      const last=points.at(-1);
      if(Math.abs(last.x-lane)>4.9)add(last.x,last.z+2.6);
      add(lane,points.at(-1).z);
      add(lane,house.doorZ);
    }else if(c.i!==17){
      // Leave the western temple between the pillars.
      if(c.i===19)add(p.x,-168);
      add(house.doorX+house.sign*1.4,points.at(-1).z);
    }
    add(house.doorX+house.sign*1.2,house.doorZ);
  }
  add(house.group.position.x,house.doorZ);
  add(bed.x,bed.z+Math.sign(house.doorZ-bed.z)*1.05);
  return {points,house,bed,next:1,pose:0,returning:false,from};
}

// Sit with the feet hanging down, then roll the torso back onto the pillow.
function lieDown(c,trip){
  const {pose,house,bed,points}=trip;
  const sit=T.MathUtils.smoothstep(pose,0,.48),rest=T.MathUtils.smoothstep(pose,.42,1);
  const root=c.group;
  root.rotation.order='YXZ';
  trip.facing??=root.rotation.y;
  const turn=house.sign*Math.PI/2-trip.facing;
  root.rotation.y=c.turn=trip.facing+Math.atan2(Math.sin(turn),Math.cos(turn))*sit;
  root.rotation.x=-Math.PI/2*rest;
  root.position.copy(points.at(-1)).lerp(bed,sit);
  root.position.x+=house.sign*(.83*Math.sin(rest*Math.PI/2)+.35*(sit-rest));
  root.position.y=bed.y*(1-Math.cos(rest*Math.PI/2))+.1*Math.sin(sit*Math.PI);
  for(const leg of c.boots)leg.rotation.x=-.52*(sit-rest);
  c.head.rotation.x=.25*(sit-rest);
}

export function routine(c,dt,night,settlement,paid,wolves){
  const p=c.group.position;
  // Give the villager time to clear a patrol before resuming the route.
  c.fearCooldown=Math.max(0,(c.fearCooldown||0)-dt);
  if(!c.trip?.pose && wolves){
    const threat=wolves.threat(p);
    if(threat&&!c.fearCooldown&&!settlement?.buildings.some(b=>b.inside(p.x,p.z))){
      c.origin??=p.clone();
      c.fleeTime=(c.fleeTime||0)+dt;
      if(c.fleeTime>1.25)c.fearCooldown=8;
      const away=p.clone().sub(threat);away.y=0;
      if(!away.lengthSq())away.x=1;
      away.normalize().multiplyScalar(4*dt);
      for(const angle of [0,1.05,-1.05]){
        const step=away.clone().applyAxisAngle(T.Object3D.DEFAULT_UP,angle);
        if(!wolves.blocked(p.x+step.x,p.z+step.z)){
          walkTo(c,step.add(p),4*dt);break;
        }
      }
      return true;
    }
    if(c.origin){
      c.fleeTime=0;
      c.fearCooldown=Math.max(4,c.fearCooldown);
      if(walkTo(c,c.origin,dt*2))c.origin=null;
      return true;
    }
  }
  if(night&&settlement&&!c.trip)c.trip=bedtime(c,settlement.buildings,paid);
  if(!c.trip)return c.walk?.(dt);
  const trip=c.trip,{points,house,from}=trip;
  if(!night&&!trip.returning){
    trip.returning=true;
    trip.next=Math.min(trip.next-1,points.length-1);
  }
  if(trip.pose>0||trip.next===points.length){
    trip.pose=T.MathUtils.clamp(trip.pose+(trip.returning?-1:1)*dt/1.85,0,1);
    lieDown(c,trip);
    return false;
  }
  for(const b of [house,from]){
    if(!b)continue;
    if(b.inside(p.x,p.z))b.occupants.add(c.i);
    else b.occupants.delete(c.i);
    // Wait beyond the arc of the leaf, including the wider round doors.
    if(Math.hypot(p.x-b.doorX,p.z-b.doorZ)<(b.wheel?2.95:2.2)){
      b.timer=1.5;
      if(b.progress<.94)return false;
    }
  }
  if(walkTo(c,points[trip.next],dt*2.2)){
    trip.next+=trip.returning?-1:1;
    if(trip.next<0)c.trip=null;
  }
  return true;
}
