import {doorMotion} from './doors.js';
import * as T from 'three';
import {buildShell} from './architecture.js';
import {buildInterior} from './interiors.js';

// Row, side relative to the market, frontage, depth and use.
const plots=[
  [-1,-1,7.86,7.6,'tavern'], [1,1,7.24,6.8,'shop'],
  [0,-1,7.4,7.1,'work'], [-1,1,8,8,'home'],
  [1,-1,6.65,6.4,'home'], [-2,1,7.7,7.7,'home'], [2,1,7.12,6.95,'home']
];
const titles=[
  'The Copper Hart','Birch & Barley','Blacksmith','Hazel Cottage','Mill House','Acorn Lodge','Fern House',
  'The Lantern Inn','River Goods','Carpenter','Rose Cottage','Hill House','Moon Lodge','Ivy House'
];

export function createSettlement(root,towns,surfaces) {
  const buildings=[];
  towns.forEach((town,t)=>{
    const market=t?1:-1;
    plots.forEach(([row,side,width,depth,use],index)=>{
      const id=t*7+index, sign=-market*side, round=index===3||index===5;
      const kind=use==='work'?(t?'carpenter':'smith'):use;
      if(t) {
        width-=.23;
        depth+=round?-.23:.19;
      }
      addHouse(town.x-sign*8,-town.z-row*9,sign,titles[id],kind,id,width,depth,round,index===6);
    });
  });
  function addHouse(x,d,sign,name,kind,id,width,depth,round=false,wheel=false){
      const group=new T.Group();
      group.name=name;group.position.set(x,0,-d);
      group.rotation.y=sign*Math.PI/2;
      root.add(group);
      const spec={id,name,width,depth,kind,round,roundDoor:round,wheel};
      const hinge=buildShell(group,spec);
      const interior=buildInterior(spec);
      group.add(interior.group);
      group.traverse(obj=>{if(obj.isMesh){obj.castShadow=true;obj.receiveShadow=true;surfaces.push(obj);}});
      const front=depth/2;
      const localX=z=>sign*(group.position.z-z);
      const localZ=x=>sign*(x-group.position.x);
      const doorX=group.position.x+sign*front, doorZ=group.position.z;
      const beds=interior.beds.map(({x,z})=>new T.Vector3(group.position.x+sign*z,.78,doorZ-sign*x));
      const b={...spec,beds,openChest:interior.openChest,group,room:interior.group,sign,hinge,doorX,doorZ,timer:0,progress:0,
        occupants:new Set(),
        inside(x,z) {
          const u=localX(z),v=localZ(x);
          return round?Math.hypot(u,v)<front:Math.abs(u)<width/2&&Math.abs(v)<front;
        },
        blocked(x,z,r) {
          const u=localX(z),v=localZ(x),pad=r+.09;
          if(Math.abs(u)>width/2+pad+.18||Math.abs(v)>front+2.5+pad)return false;
          if(b.door.blocks(x,z,pad))return true;
          if(Math.abs(v)>front+pad+.18)return false;
          if(round) {
            const half=front*Math.tan(Math.PI/12);
            for(let j=1;j<12;j++) {
              const a=j*Math.PI/6,c=Math.cos(a),s=Math.sin(a);
              if(Math.abs(v*c+u*s-front)<pad && Math.abs(u*c-v*s)<half+pad)return true;
            }
          } else {
            if(Math.abs(u)>width/2+pad||Math.abs(v)>front+pad)return false;
            if(Math.abs(u)>width/2-pad || v< -front+pad)return true;
          }
          if(Math.abs(v-front)<pad && Math.abs(u)>.85-pad)return true;
          return interior.blocks.some(o=>Math.abs(u-o.x)<o.w/2+r&&Math.abs(v-o.z)<o.d/2+r);
        },
        interact(pos,action="desktop") {
          let text='Push the door open.';
          if(kind==='home' && !b.inside(pos.x,pos.z)) {
            if(!b.occupants.size) text='No answer. The door is unlocked.';
            else if([...b.occupants].every(i=>i%2===0)) return {title:name,text:'“Go away!”'};
            else text='“Come in!”';
          }
          if(action!=='knock')b.door.release(pos,action==='desktop');
          return {title:name,text};
        }
      };
      b.door=doorMotion(b);
      buildings.push(b);
      return b;
  }
  return {buildings,addHouse,
    near(pos,dir,player=pos) {
      for(const b of buildings) {
        if(b.timer>0||b.progress>.1)continue;
        const dx=b.doorX-pos.x,dz=b.doorZ-pos.z,dy=1.35-pos.y;
        if(Math.hypot(dx,dz,dy)>(dir?3.25:1.25)||Math.abs(dz)>1.55)continue;
        if(dir) {
          const t=dx/dir.x;
          if(!(t>0&&t<3.5)||Math.abs(dz-t*dir.z)>.9||Math.abs(dy-t*dir.y)>1.3)continue;
        }
        const knock=b.kind==='home'&&!b.inside(player.x,player.z);
        return {building:b,label:b.door.free?'Push':knock?'Knock':'Open',interact:()=>b.interact(player)};
      }
    },
    update(dt,head) {
      for(const b of buildings) {
        const dist=Math.hypot(head.x-b.group.position.x,head.z-b.group.position.z);
        b.group.visible=dist<78;
        b.room.visible=dist<24;
        b.door.update(dt,head);
      }
    }
  };
}
