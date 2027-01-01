// Adapted from Kingdom/src/weapon-textures, bow-draw and xr-armoury.

// Use the Blender UVs. Generate once per material and share across all mounts.
function textureWeapons(scene) {
  const seen=new Set();
  let seed=738;
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  scene.traverse(({material:m})=>{
    if (!m || seen.has(m)) return;
    seen.add(m);
    const size=256, pixels=new Uint8Array(size*size*4);
    for (let y=0;y<size;y++) {
      const brush=noise();
      for (let x=0;x<size;x++) {
        const u=x/size*Math.PI*2,v=y/size*Math.PI*2;
        const grain=Math.sin(23*u+2*Math.sin(2*v+Math.sin(u))+Math.sin(5*u+v));
        const n=noise();
        let tone;
        switch(m.name) {
          case 'Yew': tone=.8+.15*grain+.05*Math.sin(62*u+grain)-.12*n; break;
          case 'Cordovan': tone=.55+.32*n+.12*Math.cos(32*v+u); break;
          case 'Feather': tone=.87+.1*Math.sin(31*v+8*u); break;
          case 'Enamel': tone=.86+.06*n+.06*Math.cos(9*u)*Math.sin(9*v); break;
          default: tone=.76+.14*brush+.09*n;
        }
        const i=(y*size+x)*4;
        pixels[i]=pixels[i+1]=pixels[i+2]=255*tone;
        pixels[i+3]=255;
      }
    }
    const map=new T.DataTexture(pixels,size,size);
    map.generateMipmaps=true;
    map.minFilter=T.LinearMipmapLinearFilter; map.magFilter=T.LinearFilter;
    map.needsUpdate=true;
    m.map=map;
    m.bumpMap=map; m.bumpScale=m.name==='Yew' ? .002 : .0005;
    m.needsUpdate=true;
  });
}
const BOW_FULL_DRAW_SECONDS=0.9;
const BOW_WOBBLE_START_SECONDS=1.12;
const BOW_MISFIRE_SECONDS=1.9;

function getBowDrawProfile(elapsedSeconds) {
  const elapsed=Math.max(0,Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0);
  const draw=Math.min(1,elapsed/BOW_FULL_DRAW_SECONDS);
  const overdraw=Math.max(0,Math.min(1,(elapsed-BOW_WOBBLE_START_SECONDS)/(BOW_MISFIRE_SECONDS-BOW_WOBBLE_START_SECONDS)));
  return {draw,overdraw,wobble:overdraw,misfire:elapsed>=BOW_MISFIRE_SECONDS,speed:4+18*draw};
}

function drawPose(nock, latched) {
  const lateral = Math.hypot(nock.x - .026, nock.y - .04);
  const engaged = latched ? lateral < .36 && nock.z > 0 : lateral < .15 && Math.abs(nock.z - .14) < .15;
  return { engaged, draw: engaged ? T.MathUtils.clamp((nock.z - .14) / .48, 0, 1) : 0 };
}
// Physical draw and controller offset follow Kingdom's XR armoury.
function archery(scene,rig,gallery){
  const names=['Off','Kingdom','Gritty','Verdant Whisper']
  const models=[], shots=[], stuck=[]
  const loader=new T.GLTFLoader(), up=new T.Vector3(0,1,0)
  const mount=new T.Group()
  rig.add(mount)
  mount.visible=false
  const strings=[-1,1].map(()=>{
    const m=new T.Mesh(new T.CylinderGeometry(.0018,.0018,1,6),new T.MeshBasicMaterial({color:0xffebbe}))
    mount.add(m)
    return m
  })
  let selected=0, last=1,arrow,draw=null
  const rest=new T.Vector3(.026,.04,.14)
  function choose(i){
    ammo="empty"
    selected=i
    if(i)last=i
    draw=null
    mount.visible=false
    models.forEach((m,k)=>m.visible=k===selected)
    if(i>1 && !models[i]){
      const group=models[i]=new T.Group()
      mount.add(group)
      loader.load(i===2?'./GrittyBow.glb':'./Verdant_Whisper_Bow.glb',({scene:asset})=>{
        asset.rotation.y=-Math.PI/2
        asset.scale.setScalar(1.45)
        asset.position.z=i===2?.036:.082
        group.add(asset)
      },undefined,()=>{models[i]=null;if(selected===i)choose(1)})
    }
  }
  loader.load('./armoury.glb',({scene:kit})=>{
    textureWeapons(kit)
    models[1]=kit.getObjectByName('Longbow')
    models[1].visible=selected===1
    mount.add(models[1])
    arrow=kit.getObjectByName('Arrow')
    arrow.visible=false
    mount.add(arrow)
  })
  function pull(nock){
    strings.forEach((line,i)=>{
      const tip=new T.Vector3(0,i?.69:-.69,selected===3?(i?.17:.2):selected===2?.15:.14)
      line.position.lerpVectors(tip,nock,.5)
      const d=tip.sub(nock)
      line.scale.y=d.length()
      line.quaternion.setFromUnitVectors(up,d.normalize())
    })
  }
  function fire(velocity){
    const m=arrow.clone()
    m.visible=true
    arrow.getWorldQuaternion(m.quaternion)
    arrow.getWorldPosition(m.position)
    scene.add(m)
    const dir=up.clone().applyQuaternion(m.quaternion)
    const speed=getBowDrawProfile(draw.power*.9).speed
    if(velocity){dir.copy(velocity).normalize();m.quaternion.setFromUnitVectors(up,dir)}
    shots.push({m,v:dir.clone().multiplyScalar(speed),tip:m.position.clone().addScaledVector(dir,.78),age:0})
  }
  function advance(dt){
    for(let i=shots.length-1;i>=0;i--){
      const shot=shots[i], {m,v,tip}=shot
      shot.age+=dt
      const steps=Math.ceil(dt*180)
      for(let k=0;k<steps;k++){
        const h=dt/steps
        m.position.addScaledVector(v,h)
        v.y-=9.81*h
        const dir=v.clone().normalize()
        m.quaternion.setFromUnitVectors(up,dir)
        const end=m.position.clone().addScaledVector(dir,.78)
        const hit=gallery.strike(tip,end,v)
        tip.copy(end)
        if(hit || end.y<=0 || shot.age>6){
          shots.splice(i,1)
          if(hit==='object' || shot.age>6)scene.remove(m)
          else {
            stuck.push(m)
            if(stuck.length>10)scene.remove(stuck.shift())
          }
          break
        }
      }
    }
  }
  let owner=0, ammo='empty', yHeld=false
  const gestures=[0,1].map(()=>({grip:false,pinch:false,latched:false,until:0}))
  function cancel(){
    mount.visible=false
    draw=null
    for(const g of gestures){g.until=0;g.latched=true}
  }
  function tick(dt,time,left,right,grips,joint,grab,menu,eye,facing){
    advance(dt)
    if(menu || !arrow){cancel();return}
    arrow.visible=false
    const across=new T.Vector3(-facing.z,0,facing.x)
    const hands=[left,right].map((s,i)=>{
      const g=gestures[i], sign=i?1:-1
      const anchor=s?.hand?joint(s,'wrist'):grips[i]
      if(!s || !anchor){g.lost=true;return null}
      const pos=rigPoint(anchor), q=new T.Quaternion().copy(anchor.transform.orientation)
      const palm=joint(s,'middle-finger-phalanx-proximal')
      const index=joint(s,'index-finger-tip'),thumb=joint(s,'thumb-tip')
      const tip=index && thumb ? rigPoint(index).lerp(thumb.transform.position,.5):null
      const button=n=>s.gamepad?.buttons[n]?.pressed || s.gamepad?.buttons[n]?.value>.55
      const grip=!!(s.hand?grab[i]?.fist:button(1))
      const pinch=!!(s.hand?tip && rigPoint(index).distanceTo(thumb.transform.position)<(g.pinch?.041:.025):button(0))
      const delta=pos.clone().sub(eye), side=sign*delta.dot(across), depth=delta.dot(facing)
      // Permit a short tracking gap at the edge of the headset cameras.
      const shoulder=side>.105 && side<.53 && delta.y>-.25 && delta.y<.32 && depth>-.36 && depth<.115
      if(side>.105 && side<.53 && delta.y>-.25 && delta.y<.32 && depth>-.36 && depth<.21 && !g.latched)g.until=time+480
      const retrieve=!g.latched && time<g.until && (grip || pinch) &&
        (shoulder || (g.lost && side>.06 && depth<.36))
      g.lost=false
      if(retrieve){g.latched=true;g.until=0}
      if(depth>.21){
        g.latched=false
        if(depth>.36)g.until=0
      }
      const pressed=grip && !g.grip
      g.grip=grip
      g.pinch=pinch
      if(palm){
        pos.lerp(palm.transform.position,.72).add(new T.Vector3(0,-.025,0).applyQuaternion(q))
        q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-sign*Math.PI/2))
      }
      // A deliberate lift out to the shoulder is distinct from drawing to the cheek.
      const lifted=side>.19 && delta.y>-.14 && delta.y<.32 && depth<.32
      return {pos,q,point:s.hand?tip:pos,pressed,pinch,retrieve,grip,lifted}
    })
    const y=!!left?.gamepad?.buttons[5]?.pressed
    if(y && !yHeld && !gallery.occupied(0)){
      if(!selected)owner=0
      choose(selected?0:last)
    }
    yHeld=y
    for(let i=0;i<2;i++){
      if(!hands[i]?.retrieve || gallery.occupied(i))continue
      if(selected && i!==owner && ammo!=='empty'){
        // Never let a quiver return trigger the normal draw-release path.
        if(draw && !hands[i].grip && !hands[i].lifted)continue
        draw=null
        ammo='empty'
        grab[i]=null
        continue
      }
      if(draw)continue
      grab[i]=null
      if(!selected){owner=i;choose(last)}
      else if(i===owner)choose(0)
      else if(ammo==='empty')ammo='carried'
    }
    if(!selected)return
    const free=hands[1-owner]
    // Grip the nock to lift the arrow free. A grip at the handle still passes the bow.
    if(ammo==='nocked' && free && hands[owner]){
      const support=hands[owner]
      const socket=rest.clone()
      if(owner===1)socket.x*=-1
      socket.applyQuaternion(support.q).add(support.pos)
      const nearString=free.pos.distanceTo(socket)<.115 &&
        free.pos.distanceTo(socket)<free.pos.distanceTo(support.pos)
      if((free.pressed && (nearString || draw)) || (free.pinch && free.lifted)){
        draw=null
        ammo='returning'
      }
    }
    if(ammo!=='returning' && hands[owner] && free?.pressed && !draw && !gallery.occupied(1-owner) &&
       free.pos.distanceTo(hands[owner].pos)<.145){
      owner=1-owner
      if(ammo==='carried')ammo='empty'
    }
    const support=hands[owner], other=hands[1-owner]
    grab[owner]=null
    if(ammo!=='empty' || other?.pressed && support && other.pos.distanceTo(support.pos)<.18)grab[1-owner]=null
    if(!support){mount.visible=false;draw=null;return}
    mount.visible=true
    mount.position.copy(support.pos)
    mount.quaternion.copy(support.q)
    pull(new T.Vector3(0,0,.14))
    if(ammo==='empty')return
    const nock=rest.clone()
    if(owner===1)nock.x*=-1
    const local=other?.point?.clone().sub(support.pos).applyQuaternion(support.q.clone().invert())
    if(ammo==='returning'){
      if(!other)return
      const end=(other.grip || !local) ? other.pos.clone().sub(support.pos).applyQuaternion(support.q.clone().invert()) : local
      arrow.visible=true
      arrow.position.copy(end)
      arrow.rotation.set(-Math.PI/2,0,0)
      if(!other.grip && !other.pinch && end.distanceTo(nock)<.12)ammo='nocked'
      return
    }
    if(ammo==='carried'){
      if(!local)return
      arrow.visible=true
      arrow.position.copy(local)
      arrow.rotation.set(-Math.PI/2,0,0)
      if(local.distanceTo(nock)>.165)return
      ammo='nocked'
    }
    arrow.visible=true
    arrow.position.copy(nock)
    arrow.rotation.set(-Math.PI/2,0,0)
    pull(nock)
    if(!local){draw=null;return}
    if(other.pinch){
      if(!draw && local.distanceTo(nock)<.18)draw={start:local.clone(),power:0}
      if(!draw)return
      local.sub(draw.start).add(nock)
      const check=local.clone()
      if(owner===1)check.x*=-1
      const pose=drawPose(check,true)
      if(!pose.engaged){draw=null;return}
      draw.power=pose.draw
      local.z=T.MathUtils.clamp(local.z,.14,.62)
      local.x=T.MathUtils.lerp(nock.x,local.x,pose.draw)
      local.y=T.MathUtils.lerp(nock.y,local.y,pose.draw)
      pull(local)
      arrow.position.copy(local)
      arrow.quaternion.setFromUnitVectors(up,new T.Vector3(nock.x,nock.y,0).sub(local).normalize())
    }else{
      if(draw && draw.power>.045){
        // Restore the drawn pose for launch after this frame's neutral setup.
        arrow.position.copy(draw.origin)
        arrow.quaternion.copy(draw.orientation)
        fire()
        arrow.visible=false
        ammo='empty'
      }
      draw=null
    }
    if(draw){draw.origin=arrow.position.clone();draw.orientation=arrow.quaternion.clone()}
  }
  function desktop(dt,eye,q,power,shoot,pose){
    advance(dt)
    mount.visible=!!selected && !!arrow && !!pose?.showBow
    if(!mount.visible)return
    mount.quaternion.copy(q)
    mount.rotateZ(pose.roll)
    mount.position.copy(pose.position).applyQuaternion(q).add(eye)
    const local=pose.nock.clone().sub(pose.position)
    pull(power>0?local:new T.Vector3(0,0,.14))
    arrow.visible=pose.showArrow
    arrow.position.copy(local)
    arrow.rotation.set(-Math.PI/2+pose.tilt,0,0)
    if(!shoot)return
    draw={power}
    const origin=arrow.getWorldPosition(new T.Vector3())
    const ray=new T.Ray(rig.localToWorld(eye.clone()),forward(q).applyQuaternion(rig.quaternion))
    // Correct the offset between the camera and bow at the sighted distance.
    let distance=Infinity
    for(const item of gallery.items){
      if(item.state!=='idle')continue
      const p=item.obj.position
      if(ray.distanceToPoint(p)<Math.max(.11,item.radius))distance=Math.min(distance,ray.origin.distanceTo(p))
    }
    const speed=getBowDrawProfile(power*.9).speed
    const velocity=distance<Infinity && distance<speed*speed/9.81 ?
      aimedVelocity(origin,ray.at(distance,new T.Vector3()),speed,.78) :
      ray.at(10,new T.Vector3()).sub(origin)
    fire(velocity)
    arrow.visible=false
    draw=null
  }
  return {get owner(){return owner},get ammo(){return ammo},desktop,tick,choose,cancel,names,get last(){return last},get selected(){return selected},mount,shots}
}

function aimedVelocity(origin,target,speed,length) {
  const displacement=target.clone().sub(origin);
  const range=Math.hypot(displacement.x,displacement.z);
  if (range<.01 || displacement.length()<=length) return displacement.normalize().multiplyScalar(speed);
  const velocity=displacement.clone().normalize().multiplyScalar(speed);
  const tip=velocity.clone();
  for (let i=0;i<10;i++) {
    const horizontal=Math.hypot(velocity.x,velocity.z);
    const time=Math.max(0,(range-tip.normalize().multiplyScalar(length).dot(displacement.clone().setY(0).normalize()))/horizontal);
    tip.copy(velocity); tip.y-=9.81*time;
    velocity.copy(displacement).addScaledVector(tip.normalize(),-length);
    velocity.y+=4.905*time*time;
    velocity.normalize().multiplyScalar(speed);
    if (time>4) return displacement.normalize().multiplyScalar(speed);
  }
  return velocity;
}
