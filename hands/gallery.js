// All exhibit poses and animation are in room coordinates, independent of the rig.
function gallery(room){
  const items=[], slots=[{},{}], bursts=[]
  const gold=new T.MeshStandardMaterial({color:0xffbc57,metalness:.42,roughness:.27})
  const stone=new T.MeshStandardMaterial({color:0x486267})
  const rim=new T.CylinderGeometry(.225,.225,.023,32)
  function add(parent,geo,mat,x=0,y=0,z=0){
    const mesh=new T.Mesh(geo,mat)
    mesh.position.set(x,y,z)
    parent.add(mesh)
    return mesh
  }
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16, x=12*Math.sin(a), z=12*Math.cos(a), h=1.04+.16*Math.sin(i*2.4)
    const color=new T.Color().setHSL((i*.618)%1,.83,.57)
    const gem=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.23,roughness:.23,metalness:.24,flatShading:true})
    add(room,new T.CylinderGeometry(.218,.26,h,24),stone,x,h/2,z)
    add(room,rim,gold,x,h,z)
    const obj=new T.Group(), variant=Math.floor(i/8)
    const ring=(r,t=.005)=>add(obj,new T.TorusGeometry(r,t,8,48),gold)
    switch(i%8){
      case 0: // miniature ringed planet
        add(obj,new T.IcosahedronGeometry(.078,2),gem)
        ring(.107,.009).rotation.x=1.15
        ring(.13,.003).rotation.x=1.15
        add(obj,new T.SphereGeometry(.017,12,8),gold,.125,.04)
        break
      case 1:
        add(obj,new T.TorusKnotGeometry(.068,.016,120,8,2+variant,3+variant),gem)
        break
      case 2: // crystal cluster
        for(let k=-1;k<=1;k++){
          const shard=add(obj,new T.OctahedronGeometry(.052),k===0?gold:gem,k*.052,-Math.abs(k)*.033)
          shard.scale.y=k===0?2.5:1.7
          shard.rotation.z=-k*.36
        }
        break
      case 3:
        add(obj,new T.DodecahedronGeometry(.077),gem)
        for(let k=0;k<3;k++)ring(.093+k*.014).rotation.set(k*.78,k*.91,0)
        break
      case 4: // compass star
        for(let k=0;k<6+variant;k++){
          const angle=k*Math.PI*2/(6+variant)
          const spike=add(obj,new T.ConeGeometry(.032,.09,5),gold,-.079*Math.sin(angle),.079*Math.cos(angle))
          spike.rotation.z=angle
        }
        add(obj,new T.IcosahedronGeometry(.066,1),gem)
        break
      case 5:
        add(obj,new T.OctahedronGeometry(.085),gem)
        obj.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.166,.166,.166)),new T.LineBasicMaterial({color:0xffdc8e})))
        break
      case 6: // flower
        for(let k=0;k<7+variant;k++){
          const angle=k*Math.PI*2/(7+variant)
          const petal=add(obj,new T.IcosahedronGeometry(.032,1),gem,-.068*Math.sin(angle),.068*Math.cos(angle))
          petal.scale.y=1.9
          petal.rotation.z=angle
        }
        add(obj,new T.SphereGeometry(.042,16,10),gold)
        break
      case 7:
        for(let k=-2;k<=2;k++){
          const r=.096-.013*Math.abs(k)
          add(obj,new T.CylinderGeometry(r,r,.029,6),k%2?gold:gem,0,k*.041).rotation.y=k*.38
        }
    }
    const home=new T.Vector3(x,h+.012-new T.Box3().setFromObject(obj).min.y,z)
    obj.position.copy(home)
    room.add(obj)
    items.push({obj,home,top:h+.012,radius:home.y-h-.012,state:'idle',age:0})
  }

  function spark(at){
    const g=new T.BufferGeometry(), v=[]
    for(let i=0;i<32;i++)v.push(new T.Vector3().randomDirection().multiplyScalar(.25+Math.random()*.64))
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(96),3))
    const cloud=new T.Points(g,new T.PointsMaterial({size:.018,color:0xffce61,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
    cloud.position.copy(at)
    cloud.frustumCulled=false
    room.add(cloud)
    bursts.push({cloud,v,t:0})
  }
  let clock=0
  function launch(item,samples){
    const first=samples[0], last=samples[samples.length-1]
    item.v=new T.Vector3()
    item.spin=new T.Vector3()
    if(first && last.t-first.t>.015){
      const seconds=last.t-first.t
      item.v.subVectors(last.p,first.p).divideScalar(seconds).clampLength(0,14)
      if(item.v.length()<.17)item.v.setScalar(0)
      const dq=last.q.clone().multiply(first.q.clone().invert()).normalize()
      const angle=2*Math.acos(Math.min(1,Math.abs(dq.w)))
      item.spin.set(dq.x,dq.y,dq.z).normalize().multiplyScalar(Math.sign(dq.w)*Math.min(30,angle/seconds))
    }
    item.state='fall'
    item.age=0
    item.contact=0
  }
  const up=new T.Vector3(0,1,0)
  function step(item,dt){
    const {obj,v,spin,radius}=item, p=obj.position
    const old=p.y
    p.addScaledVector(v,dt)
    p.y-=4.905*dt*dt
    v.y-=9.81*dt
    if(spin.lengthSq()>.001)obj.rotateOnWorldAxis(spin.clone().normalize(),spin.length()*dt)
    let floor=radius
    for(const post of items){
      const dx=p.x-post.home.x, dz=p.z-post.home.z
      const d=Math.hypot(dx,dz)
      if(d>.235+radius)continue
      if(d<.233 && old>=post.top+radius-.003){
        floor=post.top+radius
      }else if(p.y<post.top && d>.001){
        const normal=new T.Vector3(dx/d,0,dz/d)
        p.addScaledVector(normal,.235+radius-d)
        if(v.dot(normal)<0)v.addScaledVector(normal,-1.44*v.dot(normal))
      }
    }
    if(p.y<=floor && v.y<=0){
      p.y=floor
      v.y=v.y<-.65 ? -v.y*.32 : 0
      const friction=v.y?.72:Math.exp(-6*dt)
      v.x*=friction
      v.z*=friction
      spin.lerp(up.clone().cross(v).divideScalar(radius),.45)
      if(!item.contact)item.contact=item.age
    }
  }
  function update(dt,hands,paused){
    if(paused){
      for(const slot of slots)slot.samples=[]
      return
    }
    clock+=dt
    // Resolve releases first so a simultaneous handoff works in either order.
    slots.forEach((slot,i)=>{
      const hand=hands[i]
      const closed=!!hand && hand.gap<(slot.closed?.043:.027)
      slot.pressed=closed && !slot.closed
      if(slot.pressed)slot.catchUntil=clock+.15
      slot.closed=closed
      if(!closed && slot.item){
        launch(slot.item,hand && !hand.velocity?slot.samples:[])
        if(hand?.velocity)slot.item.v.copy(hand.velocity)
        slot.item=null
      }
    })
    function take(i,item){
      const slot=slots[i], hand=hands[i], other=slots[1-i]
      if(other.item===item){
        other.item=null
        other.samples=[]
        other.catchUntil=0
      }
      slot.item=item
      slot.catchUntil=0
      slot.samples=[]
      slot.offset=hand.q.clone().invert().multiply(item.obj.quaternion)
      item.state='held'
      item.contact=0
      item.obj.scale.setScalar(1)
      item.obj.position.copy(hand.p)
    }
    slots.forEach((slot,i)=>{
      if(!slot.pressed)return
      const other=slots[1-i]
      let best=.185, target=null
      for(const item of items){
        const passing=item===other.item && !other.pressed
        if(!passing && item.state!=='idle' && item.state!=='fall')continue
        const d=(passing?hands[1-i].p:item.obj.position).distanceTo(hands[i].p)
        if(d<best){best=d;target=item}
      }
      if(target)take(i,target)
    })
    function follow(slot,i){
      const item=slot.item, hand=hands[i]
      if(!item)return
      item.obj.position.copy(hand.p)
      item.obj.quaternion.copy(hand.q).multiply(slot.offset)
      // Keep only recent held poses. Opening fingers can move the grip point abruptly.
      const history=slot.samples
      const prev=history[history.length-1]
      if(prev && prev.p.distanceTo(hand.p)>Math.max(.22,dt*16))history.length=0
      history.push({t:clock,p:hand.p.clone(),q:hand.q.clone()})
      while(history.length>2 && clock-history[0].t>.085)history.shift()
    }
    slots.forEach(follow)
    for(const item of items){
      const {obj,home,state}=item
      const t=item.age+=dt
      if(state==='idle')obj.rotation.y+=dt*.52
      if(state==='fall'){
        const steps=Math.max(1,Math.ceil(dt*180))
        // Check each physics step so fast throws cannot skip the catching hand.
        for(let k=0;k<steps;k++){
          step(item,dt/steps)
          const i=slots.findIndex((slot,j)=>slot.closed && !slot.item &&
            slot.catchUntil>=clock && item.obj.position.distanceTo(hands[j].p)<.17)
          if(i<0)continue
          take(i,item)
          follow(slots[i],i)
          break
        }
        if(item.state==='held')continue
        const elapsed=item.contact?t-item.contact:0
        obj.scale.setScalar(T.MathUtils.clamp((.76-elapsed)/.16,0,1))
        if(elapsed>=.76){
          obj.visible=false
          item.state='away'
          item.age=0
        }
      }else if(state==='away' && t>.24){
        obj.position.copy(home)
        obj.position.y+=.49
        obj.rotation.set(0,0,0)
        spark(obj.position)
        item.state='return'
        item.age=0
      }else if(state==='return'){
        obj.visible=true
        obj.scale.setScalar(Math.min(1,t*9))
        obj.position.y=home.y+.49*(1-T.MathUtils.smoothstep(t,0,.94))
        if(t>=.94)item.state='idle'
      }
    }
    for(let i=bursts.length-1;i>=0;i--){
      const b=bursts[i], t=b.t+=dt, g=b.cloud.geometry
      b.v.forEach((v,k)=>g.attributes.position.setXYZ(k,v.x*t,v.y*t+.22*t-1.3*t*t,v.z*t))
      g.attributes.position.needsUpdate=true
      b.cloud.material.opacity=Math.max(0,1-t*2)
      if(t>.5){
        room.remove(b.cloud)
        g.dispose()
        b.cloud.material.dispose()
        bursts.splice(i,1)
      }
    }
  }
  function strike(start,end,velocity){
    const segment=new T.Line3(start,end), closest=new T.Vector3()
    for(const item of items){
      if(item.state!=='idle')continue
      segment.closestPointToPoint(item.obj.position,true,closest)
      if(closest.distanceTo(item.obj.position)>Math.max(.1,item.radius+.012))continue
      launch(item,[])
      item.v.copy(velocity).multiplyScalar(.32)
      item.v.y=Math.max(1.1,item.v.y+1.75)
      item.spin.crossVectors(up,item.v).multiplyScalar(2)
      return 'object'
    }
    for(const post of items){
      if(end.y<post.top && Math.hypot(end.x-post.home.x,end.z-post.home.z)<.23)return 'post'
    }
  }
  return {items,update,strike,occupied:i=>!!slots[i].item,
    near:p=>items.some(item=>item.state==='idle' && item.obj.position.distanceTo(p)<.19)}
}
