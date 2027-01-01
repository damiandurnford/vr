function desktopMode(room){
  const {el,rig,gallery,models}=room
  const keys=new Set(), pointer=new T.Vector2(), ray=new T.Raycaster()
  const hint=document.querySelector('#desktopHint'), intro=document.querySelector('#intro')
  const head=el.querySelector('a-camera')
  let active=false,held=null,history=[],yaw=0,pitch=0,canvas
  let lead=1,grip=1,reach=null,pass=null
  const palms=[new T.Vector3(-.21,-.18,-.41),new T.Vector3(.21,-.18,-.53)]
  const input=pose=>grip===0?[pose,null]:[null,pose]
  const clamp=T.MathUtils.clamp
  function message(text){
    if(hint.textContent!==text)hint.textContent=text
  }
  const cursor=document.createElement('div')
  cursor.style.cssText='position:fixed;left:50%;top:50%;pointer-events:none;z-index:6;filter:drop-shadow(0 1px 2px #0008)'
  cursor.hidden=true
  cursor.innerHTML=`<svg width="26" height="30" viewBox="0 0 26 30" fill="white" stroke="#102124" stroke-width="1.8" stroke-linejoin="round">
    <path d="M1 1L2 24L8 18L13 28L18 25L13 16L22 16Z"/>
    <path display="none" fill="#afe9cf" d="M7 16V3a2 2 0 0 1 4 0v8a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v6l-3 8H9L2 17q-1-5 5-1Z"/>
  </svg>`
  document.body.append(cursor)
  const [arrow,hand]=cursor.querySelectorAll('path')
  const locked=()=>document.pointerLockElement===canvas
  let returning=null
  const menu=document.querySelector('#deskMenu')
  const bow=room.archery, slider=document.querySelector('#bowChoice')
  const sight=document.querySelector('#bowSight')
  let drawing=null
  const power=()=>drawing===null?0:clamp((performance.now()-drawing)/900,0,1)
  // Animate in camera space so the hands and gear stay together while aiming.
  let bowHand=lead, phase='off', elapsed=0, starts=[], pressed=false
  function begin(next){
    phase=next
    elapsed=0
    starts=palms.map(p=>p.clone())
  }
  let pendingStow=false
  const stowing=()=>phase==='stowArrow' || phase==='stowBow' || phase==='returnHands'
  function putAway(){
    pressed=false
    drawing=null
    if(stowing())return
    // Finish a handoff before deciding which shoulder receives each item.
    if(phase==='swap' || phase==='equip'){pendingStow=true;return}
    begin(phase==='reload' && elapsed<.37?'stowBow':'stowArrow')
  }
  function restHand(i){
    const front=i===lead
    return new T.Vector3((i?1:-1)*(front?.19:.21),front?-.16:-.185,front?-.54:-.4)
  }
  function equip(index){
    pendingStow=false
    drawing=null
    pressed=false
    if(!index)begin('off')
    else if(!bow.selected){
      bowHand=lead
      begin('equip')
    }
    bow.choose(index)
  }
  function poseBow(dt,strength){
    if(!bow.selected)return null
    elapsed+=dt
    const side=bowHand?1:-1
    const ease=(a,b)=>T.MathUtils.smoothstep(elapsed,a,b)
    const gripPos=new T.Vector3(side*.096,-.115,-.78)
    const nock=new T.Vector3(side*.07,-.075,-.64+strength*.48)
    const offset=i=>new T.Vector3(i?-.025:.025,.065,-.055)
    const hand=palms[bowHand],other=palms[1-bowHand]
    const gripTarget=gripPos.clone().add(offset(bowHand))
    const arrowTarget=nock.clone().add(offset(1-bowHand))
    const pose={position:gripPos,nock,showBow:true,showArrow:true,roll:0,tilt:0,side}
    // Sweep out around the head, lifting the wrist before reaching behind it.
    function shoulder(i,goal){
      const sign=i?1:-1
      const back=new T.Vector3(sign*.235,.044,.16)
      const returning=elapsed>=.37
      const t=returning?ease(.37,.86):ease(0,.34)
      const p=palms[i].lerpVectors(returning?back:starts[i],returning?goal:back,t)
      const arc=Math.sin(Math.PI*t)
      p.x+=sign*.14*arc
      p.y+=.095*arc
      return returning
    }
    if(phase==='stowArrow'){
      // Lift the nock off the string and carry it behind the draw shoulder.
      const t=ease(0,.46)
      const back=new T.Vector3(-side*.235,.044,.16)
      other.lerpVectors(starts[1-bowHand],back,t)
      other.x-=side*.23*Math.sin(Math.PI*t)
      other.y+=.10*Math.sin(Math.PI*t)
      pose.nock.copy(other).sub(offset(1-bowHand))
      pose.tilt=.94*t
      if(elapsed>=.46){pose.showArrow=false;begin('stowBow')}
    }else if(phase==='stowBow'){
      pose.showArrow=false
      const t=ease(0,.48)
      hand.lerpVectors(starts[bowHand],new T.Vector3(side*.235,.044,.16),t)
      hand.x+=side*.18*Math.sin(Math.PI*t)
      hand.y+=.10*Math.sin(Math.PI*t)
      pose.position.copy(hand).sub(offset(bowHand))
      pose.roll=-side*.72*t
      if(elapsed>=.48){pose.showBow=false;begin('returnHands')}
    }else if(phase==='returnHands'){
      pose.showBow=pose.showArrow=false
      palms.forEach((p,i)=>{
        const delay=i===bowHand?.08:0
        const t=ease(delay,delay+.43)
        p.lerpVectors(starts[i],restHand(i),t)
        p.x+=(i?1:-1)*.12*Math.sin(Math.PI*t)
        p.y+=.055*Math.sin(Math.PI*t)
      })
      if(elapsed>=.51)equip(0)
    }else if(phase==='equip'){
      pose.showArrow=false
      pose.showBow=shoulder(bowHand,gripTarget)
      pose.position.copy(hand).sub(offset(bowHand))
      pose.roll=-side*.72*(1-ease(.37,.86))
      if(elapsed>=.86)begin(pendingStow?'stowBow':'reload')
    }else if(phase==='reload'){
      hand.copy(gripTarget)
      pose.showArrow=shoulder(1-bowHand,arrowTarget)
      pose.nock.copy(other).sub(offset(1-bowHand))
      pose.tilt=.9*(1-ease(.37,.86))
      if(elapsed>=.86)begin('ready')
    }else if(phase==='swap'){
      // Both hands meet at the handle before the new string hand pulls back.
      const t=ease(0,.54), meet=new T.Vector3(0,-.085,-.79)
      pose.position.x*=1-2*t
      pose.nock.x*=1-2*t
      pose.side=side*(1-2*t)
      for(const i of [0,1]){
        const at=meet.clone().add(offset(i))
        if(elapsed<.27)palms[i].lerpVectors(starts[i],at,ease(0,.27))
        else palms[i].lerpVectors(at,(i===bowHand?nock:gripPos).clone().add(offset(i)),ease(.27,.54))
      }
      if(elapsed>=.54){bowHand=1-bowHand;begin('ready')}
    }else{
      hand.copy(gripTarget)
      other.copy(arrowTarget)
    }
    if(phase==='ready'){
      if(pendingStow)begin('stowArrow')
      else if(lead!==bowHand)begin('swap')
      else if(pressed && drawing===null)drawing=performance.now()
    }
    return pose
  }
  function syncBow(){
    slider.value=bow.selected
    slider.disabled=!!(held || reach || returning || stowing() || pendingStow)
    slider.setAttribute('aria-valuetext',bow.names[bow.selected])
    document.querySelector('#bowName').textContent=bow.names[bow.selected]
  }
  slider.oninput=()=>{equip(Number(slider.value));syncBow()}
  const choices=document.querySelector('#textures')
  const markChoice=()=>Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===room.finish)))
  finishes.forEach(([name,color],i)=>{
    const b=document.createElement('button')
    b.textContent=name
    b.style.setProperty('--tone',color)
    b.onclick=()=>{
      room.finish=i
      models.forEach(m=>m.refresh())
      localStorage.setItem('hands.finish',name)
      markChoice()
    }
    choices.append(b)
  })
  function toggleMenu(){
    keys.clear()
    pressed=false
    drawing=null
    syncBow()
    menu.hidden=!menu.hidden
    hint.hidden=!menu.hidden
    if(menu.hidden){
      if(!held && !returning)lock()
    }else{
      cursor.hidden=true
      markChoice()
      if(locked())document.exitPointerLock()
    }
  }
  document.querySelector('#resume').onclick=toggleMenu
  document.querySelector('#deskExit').onclick=exit
  function lock(){
    if(!active || held || returning || !menu.hidden)return
    pointer.set(0,0)
    if(!canvas.requestPointerLock)return
    canvas.requestPointerLock()?.catch(()=>{}) // Offer click-to-resume if denied.
  }
  document.addEventListener('pointerlockchange',()=>{
    if(!active || held || returning || !menu.hidden){
      if(locked())document.exitPointerLock()
      return
    }
    if(!locked()){pressed=false;drawing=null;keys.clear();cursor.hidden=true}
  })
  function locate(e){
    const r=canvas.getBoundingClientRect()
    pointer.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height)

    if(held){
      history.push({x:e.clientX,y:e.clientY,t:e.timeStamp})
      while(history.length>1 && e.timeStamp-history[0].t>115)history.shift()
    }
  }
  function target(){
    if(!locked() && !returning)return
    const camera=el.camera
    camera.updateWorldMatrix(true,false)
    ray.setFromCamera(pointer,camera)
    let best=.17, result
    for(const item of gallery.items){
      if(returning && item!==returning)continue
      if(item.state!=='idle' && item.state!=='fall')continue
      const p=item.obj.position
      if(ray.ray.origin.distanceTo(p)>1.65 || !ray.ray.intersectsSphere(new T.Sphere(p,best)))continue
      best=ray.ray.distanceToPoint(p)
      result=item
    }
    return result
  }
  function release(e){
    if(!held)return
    const velocity=new T.Vector3()
    if(e && history.length){
      locate(e)
      const start=history[0], dt=Math.max(35,e.timeStamp-start.t)
      const dx=(e.clientX-start.x)/dt, dy=(start.y-e.clientY)/dt
      const speed=Math.hypot(dx,dy)
      if(speed>.075){
        velocity.set(dx*3.1,dy*2.4,-speed*3.6).applyQuaternion(el.camera.getWorldQuaternion(new T.Quaternion())).clampLength(0,14)
      }
    }
    gallery.update(0,input({gap:1,velocity}),false)
    pass=null
    returning=held
    held=null
    history=[]
    canvas.style.cursor='default'
  }
  function reset(){
    pressed=false
    drawing=null
    keys.clear()
    reach=null
    release()
    cursor.hidden=true
  }
  function exit(){
    reset()
    sight.hidden=true
    equip(0)
    active=false
    returning=null
    menu.hidden=true
    if(locked())document.exitPointerLock()
    canvas.style.cursor='default'
    models.forEach(m=>m.group.visible=false)
    rig.position.set(0,0,0)
    head.object3D.rotation.set(0,0,0)
    head.setAttribute('look-controls','enabled',true)
    hint.hidden=true
    intro.hidden=false
  }
  document.querySelector('#desktop').onclick=()=>{
    canvas=el.canvas
    head.setAttribute('look-controls','enabled',false)
    yaw=pitch=0
    active=true
    intro.hidden=true
    hint.hidden=false
    canvas.style.cursor='default'
    document.activeElement.blur()
    lock()
  }
  window.addEventListener('keydown',e=>{
    if(!active)return
    if(e.code==='KeyM' && !e.metaKey && !e.ctrlKey && !e.altKey){
      e.preventDefault()
      if(!e.repeat)toggleMenu()
      return
    }
    if(!menu.hidden){
      if(e.code==='Escape')toggleMenu()
      return
    }
    if(e.code==='KeyB' && !e.metaKey && !e.ctrlKey && !e.altKey){
      if(!e.repeat && !held && !reach && !returning){
        drawing=null
        if(bow.selected)putAway()
        else equip(bow.last)
      }
      return
    }
    if(!e.metaKey && !e.ctrlKey && !e.altKey && ['KeyQ','KeyE'].includes(e.code)){
      if(e.repeat || reach || stowing() || pendingStow)return
      lead=e.code==='KeyQ'?0:1
      if(bow.selected && lead!==bowHand){
        drawing=null
        if(phase==='ready')begin('swap')
      }
      if(held && lead!==grip && !pass){
        pass={t:0,start:palms.map(p=>p.clone()),meet:palms[grip].clone().lerp(new T.Vector3(0,-.045,-.5),.65)}
      }else if(lead===grip)pass=null
      return
    }
    if(e.code==='KeyF' && !e.metaKey && !e.ctrlKey && !e.altKey){
      e.preventDefault()
      if(e.repeat)return
      const root=document.documentElement
      const toggle=document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()
      toggle.then(()=>{
        if(active && !held && !locked())lock()
      }).catch(console.warn)
      return
    }
    if(e.code==='Escape')exit()
    else if(!e.metaKey && !e.ctrlKey)keys.add(e.code)
  })
  window.addEventListener('keyup',e=>{ keys.delete(e.code); if(active && e.code==='KeyF')e.stopImmediatePropagation() },true)
  window.addEventListener('blur',reset)
  window.addEventListener('mousemove',e=>{
    if(!active)return
    if(!menu.hidden)return
    if(reach)return
    if(held || returning){if(!locked())locate(e);return}
    if(locked()){
      yaw-=e.movementX*.0035
      pitch=clamp(pitch-e.movementY*.0035,-1.38,1.38)
      head.object3D.rotation.set(pitch,yaw,0,'YXZ')
    }
  })
  window.addEventListener('mousedown',e=>{
    if(!active || e.button!==0 || e.target!==canvas || held)return
    if(!menu.hidden)return
    if(returning)locate(e)
    else if(!locked()){lock();return}
    if(bow.selected){
      if(stowing() || pendingStow)return
      pressed=true
      if(phase==='ready')drawing=performance.now()
      e.preventDefault()
      return
    }
    const item=target()
    if(!item || reach)return
    grip=lead
    if(item.state==='idle'){
      const end=item.obj.position.clone().setY(0)
      const delta=end.sub(rig.position)
      delta.setLength(Math.max(0,delta.length()-.52))
      reach={item,t:0,start:palms[lead].clone(),origin:rig.position.clone(),delta}
      e.preventDefault()
      return
    }
    held=item
    returning=null
    e.preventDefault()
    cursor.hidden=true
    if(locked()){pointer.set(0,0);document.exitPointerLock()}
    gallery.update(0,input({gap:0,p:held.obj.position.clone(),q:new T.Quaternion()}),false)
  })
  window.addEventListener('mouseup',e=>{
    if(e.button===0)pressed=false
    if(active && e.button===0 && drawing!==null){
      if(locked() && menu.hidden && bow.selected && phase==='ready'){
        const strength=power()
        bow.desktop(0,head.object3D.position,head.object3D.quaternion,strength,true,poseBow(0,strength))
        begin('reload')
      }
      drawing=null
      return
    }
    if(e.button===0)reach=null
    if(!active || e.button!==0 || !held)return
    release(e)
  })
  return ms=>{
    if(!active)return false
    const dt=Math.min(ms,50)/1000
    const q=head.object3D.quaternion.setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'))
    const move=new T.Vector3(keys.has('KeyD')-keys.has('KeyA'),0,keys.has('KeyS')-keys.has('KeyW'))
    move.normalize().applyAxisAngle(new T.Vector3(0,1,0),yaw)
    if(reach && menu.hidden){
      reach.t+=dt
      const u=T.MathUtils.smoothstep(reach.t,0,.34)
      rig.position.copy(reach.origin).addScaledVector(reach.delta,u).clampLength(0,11.68)
      const end=reach.item.obj.position.clone().sub(rig.position).sub(head.object3D.position).applyQuaternion(q.clone().invert())
      palms[grip].lerpVectors(reach.start,end,u)
      palms[grip].y+=.045*Math.sin(Math.PI*u)
      if(u>=1){
        held=reach.item
        reach=null
        pointer.set(0,0)
        cursor.hidden=true
        if(locked())document.exitPointerLock()
      }
    }else if(!reach)rig.position.addScaledVector(move,dt*3.5).clampLength(0,11.68)
    const strength=power()
    const gear=poseBow(menu.hidden?dt:0,strength)
    const armed=!!bow.selected
    bow.desktop(dt,head.object3D.position,q,strength,false,gear)
    sight.hidden=!armed || phase!=='ready' || !menu.hidden || !locked()
    sight.style.setProperty('--draw',Math.round(strength*100)+'%')
    const aim=held || armed?null:target()
    cursor.hidden=armed || !menu.hidden || !!returning || !!held || !locked()
    arrow.style.display=aim?'none':'inline'
    hand.style.display=aim?'inline':'none'
    cursor.style.transform=aim?'translate(-9px,-1px)':'translate(-1px,-1px)'
    canvas.style.cursor=held?'grabbing':returning && aim?'pointer':'default'
    message(reach?'Reaching · Keep holding left click':held?'Q/E pass  ·  Flick and release to throw  ·  Release still to drop':returning?'Click the object to catch  ·  Look resumes when it reappears':!locked()?'Click to resume mouse look  ·  Esc to leave':stowing()?({stowArrow:'Returning arrow',stowBow:'Stowing bow',returnHands:'Hands free'}[phase]):armed?bow.names[bow.selected]+'  ·  '+({equip:'Equipping bow',reload:'Nocking arrow',swap:'Switching hands',ready:'Hold left click to draw, release to fire'}[phase])+'  ·  Q/E hands  ·  B stow':aim?'Hold left click to pick up':'WASD walk  ·  Q/E hands  ·  B bow  ·  M menu  ·  F fullscreen  ·  Esc to leave')
    // Bring both palms to the same grip point before transferring ownership.
    if(pass){
      pass.t+=dt
      const u=T.MathUtils.smoothstep(pass.t,0,.29)
      palms.forEach((p,i)=>{
        p.lerpVectors(pass.start[i],pass.meet,u)
        p.y+=.035*Math.sin(Math.PI*u)
      })
    }
    models.forEach((model,i)=>{
      const side=i===0?-1:1, holding=held && i===grip
      const local=palms[i]
      if(!armed && !pass && !(reach && i===grip)){
        const goal=restHand(i)
        if(holding){
          const scale=Math.tan(el.camera.fov*Math.PI/360)*.54
          goal.set(clamp(pointer.x,-.85,.85)*scale*el.camera.aspect,clamp(pointer.y,-.85,.85)*scale,-.54)
        }
        local.lerp(goal,1-Math.exp(-dt*(holding?17:11)))
      }
      const palm=local.clone().add(new T.Vector3(side*.025,-.065,.055)).applyQuaternion(q).add(head.object3D.position)
      const rotation=q.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(.52,-side*.12,side*.55)))
      const curl=armed?(i===bowHand?(gear.showBow?.85:.18):(gear.showArrow?.52:.15)):holding?.65:pass?.16+.49*T.MathUtils.smoothstep(pass.t,.14,.29):.16
      const buttons=[0,1].map(()=>({value:curl}))
      model.draw({gamepad:{buttons}},{transform:{position:palm,orientation:rotation}},null,ms)
    })
    const p=palms[grip].clone().applyQuaternion(q).add(head.object3D.position).add(rig.position)
    const pose={gap:0,p,q:new T.Quaternion()}
    if(pass && pass.t>=.29){
      // The gallery recognises the new grip while the original is still closed.
      gallery.update(dt,[pose,pose],false)
      grip=lead
      pass=null
    }else gallery.update(dt,held?input(pose):[null,null],false)
    if(returning && returning.obj.visible && ['return','idle'].includes(returning.state)){
      returning=null
      lock()
    }
    return true
  }
}
