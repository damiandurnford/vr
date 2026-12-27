import {sideBySide} from './prayer-travel.js';
import {Vector3,Quaternion} from 'three';

export function createEquipment(){
  const slots={left:'Shield',right:'Sword'};
  function assign(side,item){
    slots[side]=item;
    if(side==='left'){
      if(item==='Bow')slots.right='Arrow';
      else if(slots.right==='Arrow')slots.right='Sword';
    }else if(slots.left==='Bow')slots.left='Shield';
  }
  function cycle(side,placed){
    const choices=side==='left'?['Shield','Bow',...(placed?[]:['Torch']),'Empty']:['Sword','Empty'];
    assign(side,choices[(choices.indexOf(slots[side])+1)%choices.length]);
  }
  return {slots,assign,cycle};
}

// Work in horizontal headset space so seated height and head pitch do not change reach.
export function atShoulder(side,center,viewer){
  const {position,orientation}=viewer.transform;
  const forward=new Vector3(0,0,-1).applyQuaternion(new Quaternion().copy(orientation));
  forward.y=0;forward.normalize();
  const delta=center.clone().sub(position);
  const lateral=(delta.z*forward.x-delta.x*forward.z)*(side==='left'?-1:1);
  const ahead=delta.dot(forward);
  return lateral>.095&&lateral<.48&&ahead>-.32&&ahead<.16&&delta.y>-.36&&delta.y<.15;
}

export function createGrab(){
  let down=false,used=false,lastReach=-Infinity;
  return {
    get returning(){return used;},
    reset(){down=used=false;lastReach=-Infinity;},
    update({pressed,shoulder,time,equipped,tracked=false}){
      const edge=pressed&&!down;
      down=pressed;
      if(!tracked){
        used=false;lastReach=-Infinity;
        return edge&&shoulder?!equipped:null;
      }
      // One action per visit, even if the headset briefly loses the hand.
      if(shoulder)lastReach=time;
      else if(used){
        if(time-lastReach>160){used=false;lastReach=-Infinity;}
        return null;
      }
      if(used)return null;
      if(equipped&&shoulder){used=true;return false;}
      if(!equipped&&pressed&&(shoulder||edge&&time-lastReach<450)){
        used=true;return true;
      }
      return null;
    }
  };
}

export function createHandoff(){
  let from=null;
  function reset(){from=null;}
  return {reset,update(inputs,owner,viewer){
    if(!owner||!inputs.left||!inputs.right){reset();return null;}
    const to=owner==='left'?'right':'left';
    const receiver=inputs[to],distance=inputs[owner].center.distanceTo(receiver.center);
    if(distance>.26||!sideBySide(inputs.left.center,inputs.right.center,viewer)){
      reset();return null;
    }
    if(from!==owner)reset();
    if(receiver.open&&distance<.22)from=owner;
    if(receiver.grip){
      const pass=from===owner&&distance<.22;
      reset();
      if(pass)return {from:owner,to};
    }
    return null;
  }};
}
