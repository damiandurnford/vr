import * as THREE from 'three';

const colors={left:0xffd52e,right:0x278cff,move:0x35d477};
const actionColors={inventory:'#008f91',sprint:'#e600a9',interact:'#1b9b4e',jump:'#4b0082',crouch:'#f08c00',bow:'#8c3f62',sword:'#708090'};
const radius=.035;

function controllerLabelColor(text) {
  const value=text.toUpperCase();
  if (value.includes('INVENTORY')) return actionColors.inventory;
  if (value.includes('SPRINT')) return actionColors.sprint;
  if (value.includes('JUMP')) return actionColors.jump;
  if (value.includes('CROUCH')) return actionColors.crouch;
  if (value.includes('BOW') || value.includes('SHIELD')) return actionColors.bow;
  if (value.includes('SWORD') || value.includes('ARROW')) return actionColors.sword;
  if (value.includes('INTERACT') || value.includes('GRAB')) return actionColors.interact;
  return null;
}

function arrow(ctx,x,y,angle,size) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(size,size);
  ctx.beginPath(); ctx.moveTo(0,-1); ctx.lineTo(.8,-.1); ctx.lineTo(.34,-.1);
  ctx.lineTo(.34,.9); ctx.lineTo(-.34,.9); ctx.lineTo(-.34,-.1); ctx.lineTo(-.8,-.1);
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function cycleArrow(ctx,x,y,clockwise,fast) {
  const sign=clockwise ? 1 : -1, radius=32, start=-Math.PI*.8*sign, end=Math.PI*.8*sign;
  ctx.save(); ctx.strokeStyle=ctx.fillStyle; ctx.lineWidth=9; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(x,y,radius,start,end,!clockwise); ctx.stroke();
  const px=x+radius*Math.cos(end), py=y+radius*Math.sin(end);
  const tx=-Math.sin(end)*sign, ty=Math.cos(end)*sign;
  ctx.beginPath(); ctx.moveTo(px+tx*9,py+ty*9);
  ctx.lineTo(px-tx*15-ty*12,py-ty*15+tx*12);
  ctx.lineTo(px-tx*15+ty*12,py-ty*15-tx*12); ctx.closePath(); ctx.fill();
  if (fast) {
    ctx.lineWidth=6; ctx.beginPath(); ctx.arc(x,y,17,start,end,!clockwise); ctx.stroke();
  }
  ctx.restore();
}

function canvasTexture(width,height) {
  const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=height;
  const ctx=canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create a 2D canvas for hand indicators.');
  const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace;
  return {ctx,texture};
}

function gestureIcon(ctx,gesture) {
  ctx.save(); ctx.translate(47,64); ctx.strokeStyle='#fff7de'; ctx.lineWidth=5;
  ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath();
  if (gesture==='PINCH') {
    ctx.arc(0,0,17,0,Math.PI*2); ctx.stroke();
  } else {
    ctx.roundRect(-19,0,38,25,7); ctx.stroke();
    const count=gesture==='OPEN' ? 4 : gesture==='POINT' ? 1 : 0;
    for (let i=0;i<count;i++) {
      const x=-15+i*10; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,-22+(i===3 ? 4 : 0)); ctx.stroke();
    }
  }
  ctx.restore();
}

function makeLabel(parent,side,y=.057,width=.125,height=.03125) {
  const {ctx,texture}=canvasTexture(512,128);
  const face=new THREE.Group(); parent.add(face);
  const label=new THREE.Mesh(new THREE.PlaneGeometry(width,height),
    new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  label.position.set(side==='left' ? -.04 : .04,y,.012); face.add(label);
  let previous='';
  return {
    face,
    update(text,highlight=false,fillColor=null) {
      face.visible=!!text;
      if (!text) return;
      const key=`${text}:${highlight}`;
      if (key===previous) return;
      previous=key; ctx.clearRect(0,0,512,128);
      ctx.fillStyle=highlight ? '#d92b38f2' : fillColor ? `${fillColor}e8` : '#172329e8';
      ctx.beginPath(); ctx.roundRect(4,12,504,104,18); ctx.fill();
      if (highlight) { ctx.strokeStyle='#ff7777'; ctx.lineWidth=8; ctx.stroke(); }
      ctx.fillStyle='#fff7de'; ctx.font='bold 38px system-ui'; ctx.textAlign='center'; ctx.textBaseline='middle';
      const gesture=['PINCH','POINT','FIST','OPEN'].includes(text);
      if (gesture) gestureIcon(ctx,text);
      ctx.fillText(text,gesture ? 286 : 256,65,gesture ? 390 : 480); texture.needsUpdate=true;
    }
  };
}

export function createMotionDisplay(rig) {
  const sphere=new THREE.SphereGeometry(1,20,16);
  function makeBall(color,r) {
    const group=new THREE.Group(); group.visible=false; rig.add(group);
    const mesh=new THREE.Mesh(sphere,new THREE.MeshStandardMaterial({color,roughness:.45,emissive:color,emissiveIntensity:.12}));
    mesh.scale.setScalar(r); group.add(mesh);
    return group;
  }
  function makeHand(side) {
    const group=makeBall(colors[side],radius);
    const ink=new THREE.MeshBasicMaterial({color:0x193349});
    const band=new THREE.Mesh(new THREE.TorusGeometry(radius*.99,.0018,6,32),ink);
    const mark=new THREE.Mesh(new THREE.SphereGeometry(.005,8,6),ink);
    mark.position.z=radius; group.add(band,mark);
    const face=new THREE.Group(); rig.add(face); face.visible=false;
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.008,12,10),new THREE.MeshBasicMaterial({color:0xffffff}));
    face.add(dot);
    const label=makeLabel(rig,side);
    const context=makeLabel(rig,side,.095,.17,.027);
    return {group,face,dot,label,context};
  }
  const hands={left:makeHand('left'),right:makeHand('right')};
  const merged=makeBall(colors.move,radius*1.25);
  const green=makeBall(colors.move,.026);
  const {ctx,texture}=canvasTexture(256,256);
  const greenFace=new THREE.Group(); rig.add(greenFace);
  const symbol=new THREE.Mesh(new THREE.PlaneGeometry(.038,.038),
    new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  symbol.position.z=.0265; greenFace.add(symbol);
  let greenAmount=0, previousSymbol='';
  const greenPosition=new THREE.Vector3();
  const handWorld=new THREE.Vector3();
  function drawSymbol(mode,side,twist,lateral=0,forward=0,sprinting=false) {
    const heading=Math.round(Math.atan2(lateral,forward)*8);
    const key=`${mode}:${side}:${twist}:${heading}:${sprinting}`;
    if (key===previousSymbol) return;
    previousSymbol=key; ctx.clearRect(0,0,256,256); ctx.fillStyle='#102820';
    const x=side || twist ? 88 : 128;
    if (mode==='stop') ctx.fillRect(x-29,80,58,58);
    if (mode==='reverse') cycleArrow(ctx,x,110,false,false);
    if (mode==='forward' || mode==='double') cycleArrow(ctx,x,110,true,mode==='double');
    if (mode==='point') {
      const angle=Math.atan2(lateral,forward);
      if (sprinting) { arrow(ctx,94,110,angle,24); arrow(ctx,162,110,angle,24); }
      else arrow(ctx,128,110,angle,29);
    }
    if (side) arrow(ctx,190,110,side>0 ? Math.PI/2 : -Math.PI/2,25);
    else if (twist) arrow(ctx,190,110,twist>0 ? Math.PI/2 : -Math.PI/2,25);
    texture.needsUpdate=true;
  }
  return {
    update(balls,travel,controllers,head,dt,interaction={}) {
      merged.visible=!!interaction.mergedGrip;
      if (merged.visible) merged.position.copy(interaction.mergedGrip);
      for (const side of ['left','right']) {
        const item=hands[side], control=controllers[side];
        const useController=!!balls.controllers[side] &&
          (!balls.hands[side] || !!control?.stickActive || !!control?.labels.length);
        const pose=merged.visible ? null : useController ? balls.controllers[side] : balls.hands[side] ?? balls.controllers[side];
        item.group.visible=!!pose && !interaction.realistic; item.face.visible=!!pose && !!control?.stickActive;
        item.label.face.visible=false;
        item.context.face.visible=false;
        if (!pose) continue;
        item.group.position.copy(pose.center);
        if (pose.orientation) item.group.quaternion.copy(pose.orientation);
        item.face.position.copy(pose.center); item.face.lookAt(head);
        if (control?.stickActive) {
          const x=control.x*.023, y=-control.y*.023;
          item.dot.position.set(x,y,Math.sqrt(radius*radius-x*x-y*y)+.004);
        }
        const text=useController ? control.labels.join(' · ') : balls.hands[side]?.gesture ?? '';
        item.label.face.position.copy(pose.center); item.label.face.lookAt(head);
        item.label.update(text,false,useController ? controllerLabelColor(text) : null);
        item.group.getWorldPosition(handWorld);
        const orbDistance=interaction.orb ? handWorld.distanceTo(interaction.orb) : Infinity;
        const beaconDistance=interaction.beacon ? handWorld.distanceTo(interaction.beacon) : Infinity;
        const action=interaction.near?.(handWorld,null)?.label || (interaction.held && orbDistance<.7 ? 'Drop Orb (release)'
          : !interaction.held && orbDistance<.55 ? `Pick up Orb (${useController ? 'grip' : 'pinch'})`
          : beaconDistance<.75 ? `Change beacon light (${useController ? 'grip' : 'pinch'})` : '');
        item.context.face.position.copy(pose.center); item.context.face.lookAt(head);
        item.context.update(action,!!action,actionColors.interact);
      }
      const color=interaction.crouched ? 0xff8800 : colors.move;
      const material=green.children[0].material;
      material.color.setHex(color); material.emissive.setHex(color);
      if (merged.visible) {
        greenAmount=0; green.visible=greenFace.visible=false;
        return;
      }
      if (travel.center) greenPosition.copy(travel.center);
      greenAmount=THREE.MathUtils.clamp(greenAmount+(travel.active ? 1 : -1)*dt*7,0,1);
      green.visible=greenFace.visible=greenAmount>0;
      if (greenAmount>0) {
        green.position.copy(greenPosition); green.scale.setScalar(greenAmount);
        greenFace.position.copy(greenPosition); greenFace.lookAt(head); greenFace.scale.setScalar(greenAmount);
        drawSymbol(travel.mode,travel.side,Math.abs(travel.twist)>.15 ? Math.sign(travel.twist) : 0,
          travel.lateral,travel.forward,!!travel.sprint && !interaction.crouched);
      }
    },
    hide() {
      merged.visible=false;
      green.visible=greenFace.visible=false; greenAmount=0;
      for (const item of Object.values(hands)) {
        item.group.visible=item.face.visible=item.label.face.visible=false;
        item.context.face.visible=false;
      }
    }
  };
}
