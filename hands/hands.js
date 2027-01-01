const T = AFRAME.THREE
const vec = p => new T.Vector3().copy(p)
const forward = q => new T.Vector3(0,0,-1).applyQuaternion(q)
const rigPoint = pose => vec(pose.transform.position)

function button(width,height) {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = Math.round(768*height/width)
  const ctx = canvas.getContext('2d')
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const mesh = new T.Mesh(new T.PlaneGeometry(width,height),
    new T.MeshBasicMaterial({map,transparent:true,depthTest:true,depthWrite:false}))
  mesh.renderOrder = 10
  mesh.paint = (label,hover) => {
    if(mesh.key === label+hover) return
    mesh.key = label+hover
    const h = canvas.height
    ctx.clearRect(0,0,768,h)
    ctx.beginPath()
    ctx.roundRect(6,6,756,h-12,h*.22)
    ctx.fillStyle = mesh.red ? (hover?'#ff483f':'#bc1e30') : hover ? '#b0efd6' : '#112327'
    ctx.fill()
    ctx.lineWidth = 9
    ctx.strokeStyle = mesh.red?'#ff8c85':'#a3dcc9'
    ctx.stroke()
    ctx.fillStyle = hover && !mesh.red ? '#112327' : '#ffffff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold '+Math.floor(h*.46)+'px system-ui'
    ctx.fillText(label,384,h/2,690)
    map.needsUpdate = true
  }
  return mesh
}

AFRAME.registerComponent('hands-room',{
  init() {
    const scene = this.el
    const intro = document.querySelector('#intro')
    const enter = document.querySelector('#enter')
    const status = document.querySelector('#status')
    const rig = this.rig = document.querySelector('#rig').object3D
    enter.onclick = async () => {
      try {
        if(!await navigator.xr?.isSessionSupported('immersive-vr')) throw Error()
        await scene.enterVR()
      } catch {
        status.textContent = 'Open this page in a WebXR headset browser over trusted HTTPS.'
      }
    }
    scene.addEventListener('enter-vr',()=>{intro.hidden=true})
    scene.addEventListener('exit-vr',()=>{location.href='../index.html'})
    const grid = new T.GridHelper(48,48,0x466567,0x536a6c)
    grid.position.y=.002
    scene.object3D.add(grid)
    this.gallery=gallery(scene.object3D)
    this.archery=archery(scene.object3D,rig,this.gallery)
    this.finish=finishes.findIndex(f=>f[0]===localStorage.getItem('hands.finish'))
    if(this.finish<0) this.finish=0
    this.models=['left','right'].map(side=>loadHand(side,rig,()=>this.finish))
    this.desktop=desktopMode(this)
    this.panel=new T.Group()
    const block=(w,h,d,x,y,z,color)=>{
      const shape=new T.Shape(),r=Math.min(.009,h*.42)
      shape.moveTo(-w/2+r,-h/2)
      shape.lineTo(w/2-r,-h/2); shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r)
      shape.lineTo(w/2,h/2-r); shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2)
      shape.lineTo(-w/2+r,h/2); shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r)
      shape.lineTo(-w/2,-h/2+r); shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2)
      const m=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelSize:.001,bevelThickness:.001,bevelSegments:2}),new T.MeshStandardMaterial({color}))
      m.position.set(x,y,z)
      this.panel.add(m)
      return m
    }
    block(.247,.302,.015,0,0,-.018,0x15303b)
    block(.226,.043,.006,0,.114,-.002,0x264854)
    this.toggle=block(.067,.029,.006,.071,.114,.005,0x496775)
    this.knob=block(.026,.026,.009,.052,.114,.012,0xfff7da)
    block(.198,.006,.005,0,.022,0,0x58988f)
    this.slider=block(.021,.033,.012,0,.022,.005,0x83ffdc)
    block(.198,.006,.005,0,-.058,0,0x58988f)
    this.bowSlider=block(.021,.033,.012,0,-.058,.005,0xffbf67)
    this.exit=block(.217,.044,.011,0,-.114,-.002,0x951125)
    this.buttons=[[.135,.038,-.042,.114],[.216,.036,0,.063],[.215,.043,0,-.114],[.216,.036,0,-.017]].map(([w,h,x,y],i)=>{
      const b=button(w,h)
      b.position.set(x,y,i===2?.011:.006)
      b.red=i===2
      this.panel.add(b)
      return b
    })
    this.dot=new T.Mesh(new T.SphereGeometry(.004,12,8),
      new T.MeshBasicMaterial({color:0xff934d,depthTest:false}))
    this.dot.renderOrder=12
    for(const obj of [this.panel,this.dot]){
      obj.visible=false
      rig.add(obj)
    }
    this.ray=new T.Raycaster()
    this.seated=false
  },

  tick(time,ms){
    if(this.desktop(ms))return
    const scene=this.el, frame=scene.frame, xr=scene.renderer.xr
    const session=xr.getSession(), space=xr.getReferenceSpace()
    if(!session || !frame || !space) return
    const {rig,panel,dot,ray}=this
    dot.visible=false
    const view=frame.getViewerPose(space)
    if(!view || session.visibilityState!=='visible'){
      this.archery.cancel()
      this.models.forEach(m=>m.group.visible=false)
      panel.visible=false
      return
    }
    const eye=rigPoint(view), facing=forward(view.transform.orientation)
    facing.y=0
    facing.normalize()
    const inputs=Array.from(session.inputSources)
    let left=inputs.find(s=>s.handedness==='left')
    let right=inputs.find(s=>s.handedness==='right')
    // Reject missing, collapsed and emulated poses before interaction or drawing.
    const valid=p=>p && !p.emulatedPosition && Number.isFinite(rigPoint(p).lengthSq()) &&
      rigPoint(p).distanceTo(eye)>.095 && rigPoint(p).distanceTo(eye)<1.65
    const poses=new Map()
    const joint=(s,name)=>{
      const j=s?.hand?.get(name)
      if(!j) return null
      if(!poses.has(j)) poses.set(j,frame.getJointPose(j,space))
      const pose=poses.get(j)
      if(!pose || pose.emulatedPosition)return null
      if(name!=='wrist'){
        const wrist=joint(s,'wrist')
        if(!wrist || !(rigPoint(pose).distanceTo(wrist.transform.position)<.26))return null
      }
      return pose
    }
    const pinch=s=>{
      const a=joint(s,'index-finger-tip'), b=joint(s,'thumb-tip')
      return !!(a && b && rigPoint(a).distanceTo(rigPoint(b))<.023)
    }
    const grips=[left,right].map(s=>s?.gripSpace && frame.getPose(s.gripSpace,space))
    const sources=[left,right].map((s,i)=>{
      if(!s)return null
      const w=s.hand?joint(s,'wrist'):grips[i]
      if(!valid(w))return null
      if(s.hand){
        const knuckle=joint(s,'middle-finger-phalanx-proximal')
        if(!knuckle || rigPoint(knuckle).distanceTo(w.transform.position)<.035)return null
      }
      return s
    })
    left=sources[0]
    right=sources[1]
    this.models.forEach((m,i)=>{
      if(!sources[i])grips[i]=null
      m.draw(sources[i],grips[i],joint,ms)
      if(sources[i]?.hand && ['thumb-tip','index-finger-tip','middle-finger-tip'].some(name=>{const p=joint(sources[i],name);return p && rigPoint(p).distanceTo(eye)<.065}))m.group.visible=false
    })
    function point(s){
      const tip=joint(s,'index-finger-tip'), base=joint(s,'index-finger-phalanx-proximal')
      const wrist=joint(s,'wrist')
      if(!tip || !base || !wrist) return null
      const dir=rigPoint(tip).sub(rigPoint(base))
      // Require a folded chain for all three fingers, scaled to each finger.
      const clenched=['middle','ring','pinky'].every(f=>{
        const at=k=>joint(s,f+'-finger-'+k)
        const end=at('tip'), knuckle=at('phalanx-proximal'), bend=at('phalanx-intermediate')
        if(!end || !knuckle || !bend)return false
        const root=rigPoint(knuckle), last=rigPoint(end), mid=rigPoint(bend)
        const palm=root.distanceTo(wrist.transform.position)
        const folded=last.clone().sub(mid).normalize().dot(mid.sub(root).normalize())
        return last.distanceTo(wrist.transform.position)<palm*1.06 &&
          last.distanceTo(root)<palm*.61 && folded<.25
      })
      return clenched && dir.length()>.048 ? {dir,wrist:rigPoint(wrist)} : null
    }
    const lp=point(left)
    const thumbL=joint(left,'thumb-tip'), little=joint(left,'pinky-finger-tip')
    const anchorL=left?.hand ? joint(left,'middle-finger-phalanx-proximal') || joint(left,'wrist') : grips[0]
    const held=left?.hand ? thumbL && little &&
      rigPoint(thumbL).distanceTo(little.transform.position)<(panel.visible?.038:.024) :
      left?.gamepad?.buttons[4]?.pressed
    const opening=!panel.visible && held
    panel.visible=!!(held && anchorL)
    if(panel.visible){
      panel.position.copy(anchorL.transform.position)
      panel.position.y+=.192
      panel.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(eye,panel.position,new T.Vector3(0,1,0)))
      if(opening){this.down=true;this.drag=false}
    }
    const grab=[left,right].map((s,i)=>{
      if(!s)return null
      const index=joint(s,'index-finger-tip'), thumb=joint(s,'thumb-tip')
      const anchor=s.hand ? joint(s,'wrist') : grips[i]
      if(!anchor)return null
      const q=new T.Quaternion().copy(anchor.transform.orientation)
      const palm=joint(s,'middle-finger-phalanx-proximal')
      const fist=!(i===0 ? lp : point(s)) && palm && ['index','middle','ring','pinky'].filter(f=>{
        const end=joint(s,f+'-finger-tip')
        return end && rigPoint(end).distanceTo(anchor.transform.position)<.105
      }).length>=3 && (!index || rigPoint(index).distanceTo(anchor.transform.position)<.12)
      const p=fist ? rigPoint(anchor).lerp(palm.transform.position,.72).add(new T.Vector3(0,-.032,0).applyQuaternion(q)) :
        index && thumb ? rigPoint(index).lerp(thumb.transform.position,.5) :
        new T.Vector3(0,0,-.085).applyQuaternion(q).add(anchor.transform.position)
      const gap=s.hand ? (fist?0:index && thumb?rigPoint(index).distanceTo(thumb.transform.position):1) :
        (s.gamepad?.buttons.slice(0,2).some(b=>b.pressed || b.value>.55) ? 0 : 1)
      return {fist,p:rig.localToWorld(p),q:q.premultiply(rig.quaternion),gap}
    })
    this.archery.tick(Math.min(ms,50)/1000,time,left,right,grips,joint,grab,panel.visible,eye,facing)
    this.gallery.update(Math.min(ms,50)/1000,grab,panel.visible)
    if(panel.visible){
      rig.updateMatrixWorld(true)
      const tip=joint(right,'index-finger-tip')
      const local=tip && panel.worldToLocal(rig.localToWorld(rigPoint(tip)))
      const inside=p=>p && Math.abs(p.x)<.119 && Math.abs(p.y)<.144
      const touch=inside(local) && local.z>-.018 && local.z<.03
      let cursor=touch?local:null
      const aim=right && frame.getPose(right.targetRaySpace,space)
      if(!touch && aim){
        ray.set(rig.localToWorld(rigPoint(aim)),forward(aim.transform.orientation).applyQuaternion(rig.quaternion))
        const plane=new T.Plane().setFromNormalAndCoplanarPoint(panel.getWorldDirection(new T.Vector3()),panel.getWorldPosition(new T.Vector3()))
        const p=ray.ray.intersectPlane(plane,new T.Vector3())
        if(p && inside(panel.worldToLocal(p))){
          cursor=p
          dot.visible=true
          dot.position.copy(p)
          dot.position.z=.024
          dot.position.applyQuaternion(panel.quaternion).add(panel.position)
        }
      }
      const i=!cursor?-1:cursor.y>.089?0:cursor.y<-.087?2:cursor.y>-.002?1:3
      const down=!!touch || (right?.hand ? pinch(right) : !!right?.gamepad?.buttons[0]?.pressed)
      const click=down && !this.down
      this.down=down
      if(!down)this.drag=false
      if(click && i===0){
        this.seated=!this.seated
        rig.position.y=this.seated ? Math.max(0,1.62-eye.y) : 0
      }
      if(click && i===2)session.end()
      if(click && (i===1 || i===3))this.drag=i
      if(this.drag===3 && cursor){
        const n=this.archery.names.length-1
        const next=Math.round(T.MathUtils.clamp(cursor.x/.198+.5,0,1)*n)
        if(next!==this.archery.selected)this.archery.choose(next)
      }
      if(this.drag===1 && cursor){
        const next=Math.round(T.MathUtils.clamp(cursor.x/.198+.5,0,1)*(finishes.length-1))
        if(next!==this.finish){
          this.finish=next
          this.models.forEach(m=>m.refresh())
          localStorage.setItem('hands.finish',finishes[next][0])
        }
      }
      this.toggle.material.color.setHex(this.seated?0x19be92:0x496775)
      this.knob.position.x=this.seated?.09:.052
      this.slider.position.x=.198*(this.finish/(finishes.length-1)-.5)
      this.bowSlider.position.x=.198*(this.archery.selected/(this.archery.names.length-1)-.5)
      this.bowSlider.position.z=this.drag===3?.002:.005
      this.buttons[3].paint('Bow · '+this.archery.names[this.archery.selected],i===3)
      this.slider.position.z=this.drag===1?.002:.005
      this.exit.position.z=down && i===2?-.006:-.002
      this.buttons[0].paint('Seated · '+(this.seated?'On':'Off'),i===0)
      this.buttons[1].paint('Hand · '+finishes[this.finish][0],i===1)
      this.buttons[2].paint('Exit Game',i===2)
      return
    }
    const travel={x:0,z:0,sprint:false}

    if(lp && !(grab[0]?.gap<.043)){
      const d=lp.dir.normalize()
      const horizontal=Math.hypot(d.x,d.z)
      const speed=T.MathUtils.clamp((Math.atan2(horizontal,d.y)-.21)/1.36,0,1)
      if(horizontal>.05 && d.y>-.72){
        travel.x=d.x*speed/horizontal
        travel.z=d.z*speed/horizontal
        const rw=joint(right,'wrist')
        travel.sprint=!!rw && lp.wrist.distanceTo(rw.transform.position)<.14
      }
    }
    const axes=left?.gamepad?.axes
    const x=left?.hand ? travel?.x||0 : axes?.at(-2)||0
    const y=left?.hand ? travel?.z||0 : axes?.at(-1)||0
    const turn=right?.hand ? 0 : right?.gamepad?.axes.at(-2)||0
    if(Math.abs(turn)<.35) this.turned=false
    if(Math.abs(turn)>.7 && !this.turned){
      const before=vec(eye).applyQuaternion(rig.quaternion)
      rig.rotateY(-Math.sign(turn)*Math.PI/6)
      rig.position.add(before.sub(vec(eye).applyQuaternion(rig.quaternion)))
      this.turned=true
    }
    const speed=Math.hypot(x,y)
    if(speed>(left?.hand?0:.16)){
      const move=left?.hand ? new T.Vector3(x,0,y) : new T.Vector3(-facing.z,0,facing.x).multiplyScalar(x).addScaledVector(facing,-y)
      move.applyQuaternion(rig.quaternion).normalize()
      const rate=left?.hand ? speed*(travel.sprint?2.9:1.45) : Math.min(1,(speed-.16)/.84)*1.45
      rig.position.addScaledVector(move,rate*Math.min(ms,50)/1000)
      // Limit the actual headset position, including room-scale offsets.
      const head=vec(eye).applyQuaternion(rig.quaternion).add(rig.position)
      const radius=Math.hypot(head.x,head.z)
      if(radius>11.68){
        rig.position.x-=head.x*(1-11.68/radius)
        rig.position.z-=head.z*(1-11.68/radius)
      }
    }
  }
})
