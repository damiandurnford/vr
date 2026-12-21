import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const depth=-25.46, span=2.79;
const {clamp,smoothstep}=T.MathUtils;
const iron=0x233240, copper=0xb16a34, gold=0xf2bc60, bronze=0x80512c;
const tau=Math.PI*2;

// Batch an entire rigid assembly by baking vertex colours and local transforms.
function casting(parent,name) {
  const pieces=[];
  function piece(shape,color,x,y,z,rz=0,rx=0,ry=0) {
    const g=shape.index ? shape.toNonIndexed() : shape;
    g.deleteAttribute('uv');
    g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x,y,z);
    const attr=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    const c=new T.Color(color);
    for (let i=0;i<attr.count;i++) attr.setXYZ(i,c.r,c.g,c.b);
    g.setAttribute('color',attr);
    pieces.push(g);
  }
  return {
    box(x,y,z,w,h,d,color,angle=0) { piece(new T.BoxGeometry(w,h,d),color,x,y,z,angle); },
    ring(x,y,z,r,t,color) {piece(new T.TorusGeometry(r,t,6,48),color,x,y,z);},
    disc(x,y,z,r,d,color,n=12) {piece(new T.CylinderGeometry(r,r,d,n),color,x,y,z,0,Math.PI/2);},
    gem(x,y,z,r,color) { piece(new T.OctahedronGeometry(r),color,x,y,z); },
    finish() {
      const mesh=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.15}));
      mesh.name=name; parent.add(mesh);
      for (const g of pieces) g.dispose();
      return mesh;
    }
  };
}

export function createSunGate(scene) {
  const doors=[],surfaces=[];
  for (const side of [-1,1]) {
    const hinge=new T.Group();
    hinge.position.set(side*span,0,depth); scene.add(hinge); doors.push(hinge);
    const panel=casting(hinge,'Oak and bronze');
    const x=-side*span/2;
    panel.box(x,2.04,0,span,4.08,.22,0x1c252a);
    for(let i=0;i<10;i++) {
      const px=-side*(i+.5)*span/10;
      panel.box(px,2.04,0,span/10-.012,4.05,.29,[0x653926,0x72442d,0x553322,0x613728][i%4]);
      for(let j=0;j<5;j++) {
        const a=i*7+j*13;
        panel.box(px+Math.sin(a)*.114,2+.65*Math.cos(a),.147,.006,1.5+.9*Math.sin(a),.004,0x492e23);
      }
    }
    for(const face of [-1,1]) {
      const z=face*.17;
      for(const y of [.24,1.62,3.62]) {
        panel.box(x,y,z,span,.19,.065,iron);
        panel.box(x,y+.07,z*1.22,span,.014,.015,copper);
        for(let j=0;j<8;j++) panel.disc(-side*(j+.5)*span/8,y,z*1.24,.038,.039,gold,8);
      }
      for(const px of [-side*.12,-side*2.68]) {
        panel.box(px,2,z,.17,4,.066,iron);
        panel.box(px,2,z*1.21,.034,4,.022,copper);
      }
      for(const sign of [-1,1]) {
        const slope=sign*side*.56;
        panel.box(x,1.66+sign*.91,z,2.96,.145,.05,iron,slope);
        panel.box(x,1.66+sign*.91,z*1.18,2.93,.025,.012,bronze,slope);
      }
      for(const y of [.25,1.62,3.62]) panel.box(-side*.066,y,z*1.18,.16,.32,.12,bronze);
      for(const y of [.84,2.55]) {
        panel.box(x,y,z*1.28,.35,.35,.055,iron,Math.PI/4);
        panel.box(x,y,z*1.5,.23,.23,.045,copper,Math.PI/4);
        panel.gem(x,y,z*1.67,.116,gold);
      }
    }
    surfaces.push(panel.finish());
  }
  // The lock sits across the seam. It retracts onto the left leaf before the leaves swing.
  const spindle=new T.Group(); doors[0].add(spindle);
  spindle.position.set(span,1.6,.27);
  const dial=casting(spindle,'Dawn seal');
  dial.disc(0,0,0,.54,.11,iron,32);
  dial.ring(0,0,.065,.512,.034,bronze);
  dial.ring(0,0,.085,.47,.014,gold);
  dial.ring(0,0,.08,.32,.016,copper);
  for(let i=0;i<24;i++) {
    const a=i*tau/24,x=Math.sin(a),y=Math.cos(a);
    dial.box(x*.40,y*.40,.092,i%3 ? .012 : .036,i%3 ? .055 : .107,.03,gold,-a);
    if(i%3===0) {
      dial.box(x*.229,y*.229,.105,.053,.18,.075,copper,-a);
      dial.gem(x*.31,y*.31,.132,.056,gold);
    }
  }
  dial.disc(0,0,.115,.203,.095,bronze);
  dial.ring(0,0,.16,.19,.023,gold);
  dial.disc(0,0,.215,.105,.145,iron);
  dial.box(0,0,.304,.11,.47,.082,copper);
  for(const sign of [-1,1]) dial.gem(0,.213*sign,.309,.083,gold);
  surfaces.push(dial.finish());
  const glow=new T.MeshStandardMaterial({color:0x59dbdc,emissive:0x23afad,emissiveIntensity:1.2});
  const crystal=new T.Mesh(new T.OctahedronGeometry(.123),glow);
  crystal.position.z=.361; spindle.add(crystal); surfaces.push(crystal);
  const frame=casting(scene,'Masonry and gate lanterns');
  const flames=[];
  for(const side of [-1,1]){
    const x=side*3.24;
    for(let i=0;i<9;i++) frame.box(x,.25+i*.485,-24.48,.91,.45,.24,i%2 ? 0x9e927e : 0xaea18c);
    for(const y of [.28,3.77,4.18]) frame.box(x,y,-24.4,1.08,.22,.37,0x716655);
    frame.box(x,1.97,-24.23,.35,.85,.26,iron,Math.PI/4);
    frame.box(x,1.83,-24.03,.12,.12,.59,iron);
    for(const y of [1.92,2.56]) frame.box(x,y,-23.84,.44,.1,.44,bronze);
    for(const dx of [-.16,.16]) for(const dz of [-.16,.16]) frame.box(x+dx,2.24,-23.84+dz,.036,.68,.036,iron);
    const flame=new T.Mesh(new T.OctahedronGeometry(.23),new T.MeshBasicMaterial({color:0xffcf76}));
    flame.position.set(x,2.24,-23.84); scene.add(flame); flames.push(flame);
  }
  surfaces.push(frame.finish());
  const center=new T.Vector3(0,1.6,depth+.63);
  let time=0,elapsed=0,started=false,angle=0,turn=0;
  const axis=new T.Vector3(0,0,1);
  let initial=null,driver=null;
  function activate(owner) {
    if (started) return false;
    started=true;
    if (owner?.getWorldQuaternion) {
      driver=owner;
      initial=owner.getWorldQuaternion(new T.Quaternion()).invert();
    }
    return true;
  }
  function update(dt) {
    time+=dt;
    for(const [i,f] of flames.entries()) f.scale.y=1.32+.09*Math.sin(11*time+i);
    if (!started) { glow.emissiveIntensity=1.1+.45*Math.cos(time*3); return; }
    if(angle>=Math.PI/2) return;
    elapsed+=dt;
    // Wrist rotation accelerates the assisted quarter turn. A tap also suffices.
    if(driver && turn<1) {
      const delta=driver.getWorldQuaternion(new T.Quaternion()).multiply(initial);
      const twist=Math.abs(2*Math.atan2(delta.z,Math.abs(delta.w)));
      elapsed=Math.max(elapsed,clamp(twist/1.3,0,1)*.8);
    }
    turn=smoothstep(elapsed,0,.8);
    spindle.quaternion.setFromAxisAngle(axis,-Math.PI*.5*turn);
    glow.emissive.setHex(turn>.9 ? 0xffbc40 : 0x23afad);
    glow.emissiveIntensity=1.2+turn;
    spindle.position.x=span-.68*smoothstep(elapsed,.72,1.16);
    angle=Math.PI/2*smoothstep(elapsed,1.16,3.45);
    doors[0].rotation.y=angle; doors[1].rotation.y=-angle;
    for(const door of doors) door.updateMatrixWorld(true);
  }
  function blocked(x,z,r=.27) {
    if(z>depth+r+.24 || z<depth-span-r-.24) return false;
    const dx=span-Math.abs(x),dz=depth-z;
    const t=clamp(dx*Math.cos(angle)+dz*Math.sin(angle),0,span);
    return Math.hypot(dx-t*Math.cos(angle),dz-t*Math.sin(angle))<r+.22;
  }
  function near(position,direction) {
    if(started) return false;
    const offset=center.clone().sub(position);
    if(!direction) return offset.length()<.69;
    const distance=offset.dot(direction);
    return distance>0 && distance<3.2 && offset.addScaledVector(direction,-distance).length()<.59;
  }
  return {surfaces,center,near,activate,blocked,update,get started(){return started;},get open(){return angle>=Math.PI/2;}};
}
