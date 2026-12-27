import * as T from 'three';
import {createFood} from './pack.js';

// Instance the same fruit, stem and leaf the player sees in their hand.
export function createMarket(root,towns){
  const fruit=createFood(new T.Group()).group.children.slice(0,3);
  const stalls=towns.map(({x,z},i)=>{
    const center=new T.Vector3(x+(i?5:-5),1.01,z);
    const points=Array.from({length:24},(_,j)=>center.clone().add(
      new T.Vector3((j%3-1)*.32,0,(Math.floor(j/3)-3.5)*.39)));
    const parts=fruit.map(part=>{
      const mesh=new T.InstancedMesh(part.geometry,part.material,points.length);
      part.updateMatrix();
      points.forEach((point,j)=>mesh.setMatrixAt(j,new T.Matrix4().setPosition(point).multiply(part.matrix)));
      mesh.castShadow=true;mesh.name='Orchard apples';root.add(mesh);
      return mesh;
    });
    return {center,points,parts,available:points.map(()=>true)};
  });
  let night=false;
  function display(stall,index,available){
    stall.available[index]=available;
    stall.parts.forEach((mesh,i)=>{
      const matrix=new T.Matrix4().makeScale(0,0,0);
      if(available)matrix.identity().setPosition(stall.points[index]).multiply(fruit[i].matrix);
      mesh.setMatrixAt(index,matrix);
      mesh.instanceMatrix.needsUpdate=true;
    });
  }
  return {
    update(dark){
      if(night&&!dark)for(const stall of stalls)stall.available.forEach((stock,j)=>{
        if(!stock)display(stall,j,true);
      });
      night=dark;
    },
    near(pos,dir){
      if(!night)return null;
      let best=null,range=dir?3.3:.2;
      for(const stall of stalls){
        if(pos.distanceToSquared(stall.center)>25)continue;
        stall.points.forEach((point,j)=>{
          if(!stall.available[j])return;
          const delta=point.clone().sub(pos),dist=delta.length();
          if(dist>=range||dir&&(delta.dot(dir)<0||delta.cross(dir).length()>.13))return;
          range=dist;
          best={label:'Take Apple',take(journey){
            if(!stall.available[j]||!night)return;
            const result=journey.takeApple();
            if(result.packed)display(stall,j,false);
            return result;
          }};
        });
      }
      return best;
    }
  };
}
