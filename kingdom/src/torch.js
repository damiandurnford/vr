import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Bake the wood, bands and brackets into one draw call per rigid object.
function batch(group){
  const parts=group.children.map(mesh=>{
    mesh.updateMatrix();
    const g=mesh.geometry.applyMatrix4(mesh.matrix);
    const colors=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    const {r,g:green,b}=mesh.material.color;
    for(let i=0;i<colors.count;i++)colors.setXYZ(i,r,green,b);
    g.setAttribute('color',colors);
    return g;
  });
  group.clear();
  group.add(new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,flatShading:true})));
  parts.forEach(g=>g.dispose());
}

function haze(){
  const pixels=new Uint8Array(32*32*4);
  for(let i=0;i<1024;i++){
    const r=Math.hypot(i%32-15.5,Math.floor(i/32)-15.5)/16;
    pixels.set([255,255,255,255*Math.max(0,1-r)**2],4*i);
  }
  const map=new T.DataTexture(pixels,32,32);
  map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return map;
}

export function createTorch(scene){
  const shaft=new T.Group(),fire=new T.Group();
  const wood=new T.MeshStandardMaterial({color:0x834722,flatShading:true});
  const iron=new T.MeshStandardMaterial({color:0x52443c,metalness:.36,roughness:.57});
  const cord=new T.MeshStandardMaterial({color:0xc08a46});
  function part(parent,geometry,material,x,y,z){
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  const cylinder=(a,b,h)=>new T.CylinderGeometry(a,b,h,9);
  part(shaft,cylinder(.025,.016,.48),wood,0,.105,0);
  part(shaft,cylinder(.021,.02,.158),iron,0,0,0);
  for(const y of [-.085,.085,.271,.298])part(shaft,cylinder(.029,.029,.014),cord,0,y,0);
  part(shaft,cylinder(.055,.038,.134),iron,0,.369,0);
  for(let i=0;i<6;i++){
    const wrap=part(shaft,cylinder(.046+i*.002,.046+i*.002,.017),i%2?wood:cord,0,.32+i*.02,0);
    wrap.rotation.z=i%2?.21:-.24;
  }
  batch(shaft);
  const map=haze();
  const glow=new T.Sprite(new T.SpriteMaterial({map,color:0xff791a,blending:T.AdditiveBlending,depthWrite:false}));
  glow.position.y=.1;fire.add(glow);
  const smoke=Array.from({length:4},()=>{
    const puff=new T.Sprite(new T.SpriteMaterial({map,color:0x746655,depthWrite:false}));
    fire.add(puff);return puff;
  });
  // World-up fire and rising sparks are independent of the shaft's roll.
  scene.add(fire);
  const tongues=[0xff5012,0xff981e,0xffdc5d,0xfff2ac].map((color,i)=>{
    const g=new T.IcosahedronGeometry(1,1);
    const p=g.attributes.position;
    for(let n=0;n<p.count;n++){
      const y=p.getY(n),r=.053*(1-.58*y)*(1-i*.14);
      p.setXYZ(n,p.getX(n)*r,(y+1)*(.124-i*.019),p.getZ(n)*r);
    }
    return part(fire,g,new T.MeshBasicMaterial({color,fog:false}),0,0,0);
  });
  const sparks=new T.InstancedMesh(new T.OctahedronGeometry(.003),new T.MeshBasicMaterial({color:0xffb64b}),12);
  sparks.frustumCulled=false;fire.add(sparks);
  const dummy=new T.Object3D(),tip=new T.Vector3(),last=new T.Vector3(),lean=new T.Vector3();
  const sockets=[];
  function bracket(x,y,z,yaw){
    const mount=new T.Group();scene.add(mount);
    mount.position.set(x,y,z);mount.rotation.y=yaw;
    part(mount,new T.BoxGeometry(.17,.37,.055),iron,0,0,0);
    part(mount,new T.BoxGeometry(.05,.05,.24),iron,0,-.09,.125);
    for(const h of [-.09,.075]){
      const ring=part(mount,new T.TorusGeometry(.055,.012,6,12),cord,0,h,.23);
      ring.rotation.x=Math.PI/2;
    }
    batch(mount);
    const socket=new T.Group();socket.position.set(0,0,.23);mount.add(socket);
    sockets.push(socket);
  }
  for(const s of [-1,1]){
    bracket(s*4.65,1.39,-25.12,0);
    bracket(s*3,1.39,25.1,Math.PI);
  }
  bracket(5.46,1.39,-19.48,-Math.PI/2);
  bracket(12.44,1.39,-18,-Math.PI/2);
  let placed=null;
  return {
    get placed(){return placed!==null;},
    near(pos,dir,carrying,change){
      if(!placed&&!carrying)return null;
      for(const socket of sockets){
        if(placed&&socket!==placed)continue;
        const delta=socket.getWorldPosition(new T.Vector3()).sub(pos),d=delta.length();
        if(dir?d>3||delta.dot(dir)<d-.06:d>.48)continue;
        return {label:placed?'Take torch':'Place torch',interact(){
          placed=placed?null:socket;
          change(!!placed);
        }};
      }
      return null;
    },
    update(anchor,time,dt){
      const parent=placed||anchor;
      if(!parent){shaft.removeFromParent();fire.visible=false;return null;}
      if(shaft.parent!==parent){parent.add(shaft);last.copy(shaft.localToWorld(tip.set(0,.395,0)));}
      shaft.localToWorld(tip.set(0,.395,0));
      lean.subVectors(last,tip).multiplyScalar(.045/Math.max(.008,dt)).clampLength(0,.055);
      last.copy(tip);
      fire.visible=true;fire.position.copy(tip);
      const t=time*.001;
      glow.scale.setScalar(.62+.065*Math.sin(t*14));
      smoke.forEach((puff,i)=>{
        const u=(t*.69+i/4)%1;
        puff.position.set(.068*Math.sin(t*2+u*3)*u,.18+u*.45,-.025);
        puff.scale.setScalar(.11+u*.29);
        puff.material.opacity=.27*Math.sin(u*Math.PI);
      });
      tongues.forEach((mesh,i)=>{
        mesh.position.set(lean.x+.016*Math.sin(t*8+i*2),-.018,lean.z+.016*Math.cos(t*7+i));
        mesh.scale.y=1+.18*Math.sin(t*13+i)+.11*Math.sin(t*21+i);
        mesh.rotation.z=.2*Math.sin(t*6+i)-lean.x*6;
        mesh.rotation.x=lean.z*6;
      });
      for(let i=0;i<12;i++){
        const u=(t*(.8+i*.027)+i*.618)%1;
        dummy.position.set(.078*Math.sin(i*7+u*3),.09+u*.37,.052*Math.cos(i+u*4));
        dummy.scale.setScalar(1-u);dummy.updateMatrix();sparks.setMatrixAt(i,dummy.matrix);
      }
      sparks.instanceMatrix.needsUpdate=true;
      return tip;
    }
  };
}
