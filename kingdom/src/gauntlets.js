import * as T from 'three';

const leather=0x653b2b, piping=0xcc954d, tip=0xe3a478, cuff=0x30272b;
const up=new T.Vector3(0,1,0), axial=new T.Vector3(0,0,-1);
const fingers=['index','middle','ring','pinky','thumb'];
const sphere=new T.SphereGeometry(1,10,7);
export function controllerGesture(pad){
  const grip=!!pad?.buttons[1]?.pressed,trigger=!!pad?.buttons[0]?.pressed;
  return grip?(trigger?'FIST':'GRIP'):(trigger?'PINCH':'OPEN');
}

// Express controller poses as local joints so both input modes use the same glove.
export function controllerJoints(side,gesture){
  const point=(x,y,z)=>new T.Vector3(x*side,y,z);
  const joints={wrist:point(.03,0,.061)};
  const pinch=gesture==='PINCH',fist=gesture==='FIST',grab=gesture==='GRIP';
  const contact=point(-.022,.031,-.081);
  for(let i=0;i<4;i++){
    const name=fingers[i]+'-finger-',y=.034-i*.022;
    const curl=fist?[1.49,2.94,4.35]:grab?[1.12,2.34,3.64]:[.06,.14,.23];
    const size=[1,1.09,1,.79][i];
    let a=point(.03,y,-.035);
    joints[name+'metacarpal']=point(.03,y*.58,.038);
    joints[name+'phalanx-proximal']=a;
    for(let j=0;j<3;j++){
      const len=[.04,.026,.021][j]*size;
      a=a.clone().add(point(-len*Math.sin(curl[j]),grab||fist?0:(1.4-i)*.003,-len*Math.cos(curl[j])));
      if(pinch&&i===0)a=[point(.021,.035,-.069),point(0,.034,-.085),contact][j];
      joints[name+['phalanx-intermediate','phalanx-distal','tip'][j]]=a;
    }
  }
  joints['thumb-metacarpal']=point(.029,.022,.027);
  joints['thumb-phalanx-proximal']=pinch?point(-.003,.052,-.012):point(-.008,.045,.02);
  joints['thumb-phalanx-distal']=pinch?point(-.026,.048,-.05):point(-.03,.05,-.003);
  joints['thumb-tip']=pinch?contact:fist?point(-.028,.004,-.033):grab?point(-.038,.021,-.028):point(-.042,.073,-.031);
  return {joints,center:point(.03,0,.003),across:point(0,1,0),fingersOut:point(0,0,-1)};
}

const glove=new T.MeshStandardMaterial({roughness:.74});

// Each hand is one dynamic batch. WebXR joint coordinates are rig-local.
// Mouse and grip controllers use a curled pose in the weapon's local frame.
function makeHand(side) {
  const mesh=new T.InstancedMesh(sphere,glove,64), tf=new T.Object3D(),color=new T.Color();
  mesh.frustumCulled=false; mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.name=side<0?'Left gauntlet':'Right gauntlet';
  const diff=new T.Vector3(),v=new T.Vector3(),rot=new T.Quaternion(),identity=new T.Quaternion();
  const tint=side<0?0xffc94d:0x4ba8f1;
  let n=0;
  function ellipsoid(center,x,y,z,c,q=identity){
    tf.position.copy(center);tf.quaternion.copy(q);tf.scale.set(x,y,z);tf.updateMatrix();
    mesh.setMatrixAt(n,tf.matrix);mesh.setColorAt(n++,color.setHex(c));
  }
  function segment(a,b,width,c){
    diff.subVectors(b,a);
    const length=diff.length();
    if(length<.0001)return;
    rot.setFromUnitVectors(up,diff.normalize());
    ellipsoid(v.lerpVectors(a,b,.5),width,length*.5+width*.92,width,c,rot);
  }
  function finish(){
    mesh.count=n;mesh.instanceMatrix.needsUpdate=true;
    if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
  }
  function tracked(h){
    const joints=h.joints, wrist=joints.wrist;
    n=0;
    const basis=new T.Quaternion().setFromUnitVectors(axial,h.fingersOut);
    if(h.across){
      const x=h.across.clone().multiplyScalar(-side),z=h.fingersOut.clone().negate();
      const y=z.clone().cross(x).normalize();
      basis.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(z),y,z));
    }
    ellipsoid(h.center,.045,.021,.054,leather,basis);
    ellipsoid(wrist,.045,.034,.026,cuff,basis);
    ellipsoid(v.copy(wrist).addScaledVector(h.fingersOut,-.011),.046,.035,.009,tint,basis);
    for(const f of fingers){
      let a=f==='thumb'?wrist:null;
      for(const j of ['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip']){
        const b=joints[f+'-'+(f==='thumb'?'':'finger-')+j];
        if(!b)continue;
        if(a)segment(a,b,(f==='pinky'?.009:.011)*(j==='phalanx-proximal'?1.2:1),j==='tip'||j==='phalanx-distal'?tip:leather);
        a=b;
      }
    }
    finish();
  }
  const point=(x,y,z)=>new T.Vector3(x*side,y,z);
  function pose(relax){
    n=0;
    ellipsoid(point(.03,-.002,0),.024,.051,.059,leather);
    ellipsoid(point(.044,0,.074),.045,.051,.055,cuff);
    ellipsoid(point(.044,0,.072),.047,.053,.012,piping);
    ellipsoid(point(.044,0,.058),.046,.052,.012,tint);

    for(let i=0;i<4;i++){
      const y=.034-i*.022, len=[.98,1,.94,.78][i];
      let a=point(.032,y,-.031);
      ellipsoid(a,.016,.013,.015,piping);
      for(let j=0;j<3;j++){
        const angle=[1.32,2.71,3.83][j]*(1-relax*.72);
        const length=[.041,.028,.022][j]*len;
        const b=a.clone().add(point(-Math.sin(angle)*length,relax*(1.4-i)*.003,-Math.cos(angle)*length));
        segment(a,b,.012-j*.001,j===0?leather:tip);a=b;
      }
    }
    const thumb=point(-.007,.047,.027);
    segment(point(.029,.021,.035),thumb,.019,leather);
    segment(thumb,point(-.033,.022+.037*relax,-.011*relax),.014,tip);
    finish();
  }
  const poses=Object.fromEntries(['OPEN','GRIP','PINCH','FIST'].map(g=>[g,controllerJoints(side,g)]));
  return {mesh,tracked,pose,controller:g=>tracked(poses[g])};
}

export function createGauntlets(rig,camera) {
  const hands=[makeHand(-1),makeHand(1)];
  return function update({balls,desktop,weapons,mounts,enabled,time,heldBy,gripping,controls}) {
    hands.forEach((hand,i)=>{
      const side=i?'right':'left',s=i?1:-1;
      const tracked=balls?.hands[side],controller=balls?.controllers[side];
      const m=hand.mesh;
      m.visible=!!(enabled && (desktop||tracked||controller));
      if(!m.visible)return;
      const parent=desktop?camera:rig;
      if(m.parent!==parent)parent.add(m);
      m.position.set(0,0,0);m.quaternion.identity();
      if(tracked) {hand.tracked(tracked);return;}
      const weapon=desktop?Object.values(weapons[side].desktop).find(part=>part.visible)
        :mounts[i].children.find(part=>part.visible);
      if(!controller)hand.pose(weapon||heldBy?0:.7);
      if(controller){
        const gesture=controllerGesture(controls?.[side]?.pad);
        const holding=weapon||heldBy===mounts[i]||gripping?.(side);
        hand.controller(gesture==='OPEN'&&holding?'GRIP':gesture);
        m.position.copy(mounts[i].position);
        m.quaternion.copy(mounts[i].quaternion);
        if(weapon && weapon!==weapons.right.controller.arrow) m.quaternion.multiply(weapon.quaternion);
        if(weapon===weapons.right.controller.arrow) m.position.add(weapon.position.clone().applyQuaternion(m.quaternion));
      }else if(weapon){
        m.position.copy(weapon.position);
        if(weapon===weapons.right.desktop.arrow)m.position.x+=.018;
        else m.quaternion.copy(weapon.quaternion);
      }else{
        const x=Math.min(.235,.23*camera.aspect);
        m.position.set(s*x,-.259+.004*Math.sin(time*.002+i),-.46);
        m.rotation.set(-.28,s*.33,-s*.68);
      }
    });
  };
}
