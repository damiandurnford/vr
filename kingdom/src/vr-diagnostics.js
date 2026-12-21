import * as THREE from 'three';

// A small unlit panel placed in front of the tracked viewer.
export function createVrDiagnostics(parent) {
  const canvas=document.createElement('canvas');
  canvas.width=768; canvas.height=256;
  const ctx=canvas.getContext('2d');
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(.9,.3),
    new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide,depthTest:false,depthWrite:false}));
  const anchor=new THREE.Group(); parent.add(anchor); anchor.add(panel);
  panel.position.z=-1.5; panel.position.y=-.14; panel.renderOrder=10000;
  anchor.visible=false;
  let previous='';
  return {
    update(pose,lines) {
      anchor.visible=!!pose && !!lines?.length;
      if (!anchor.visible) return;
      const {position:p,orientation:q}=pose.transform;
      anchor.position.set(p.x,p.y,p.z); anchor.quaternion.set(q.x,q.y,q.z,q.w);
      const key=lines.join('\n');
      if (key===previous) return;
      previous=key;
      ctx.fillStyle='#182a30'; ctx.fillRect(0,0,768,256);
      ctx.fillStyle='#f4ebd8'; ctx.textAlign='center'; ctx.textBaseline='middle';
      lines.slice(0,3).forEach((line,i) => {
        ctx.font=i===0 ? 'bold 42px system-ui' : '28px system-ui';
        ctx.fillText(String(line).slice(0,65),384,55+i*65,720);
      });
      texture.needsUpdate=true;
    }
  };
}
