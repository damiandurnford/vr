import * as T from 'three'
import {cosmos,vessel} from './sky.js'
import {world,batchArchitecture,box,cylinder,display,actor,bridge,lift,deck,cyan,orange,dark,steel} from './world.js'
const V=T.Vector3, scene=new T.Scene(),cam=new T.PerspectiveCamera(66,1,.035,250),rig=new T.Group()
const renderer=new T.WebGLRenderer({antialias:true})
renderer.xr.enabled=true
document.body.append(renderer.domElement)
const resize=()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
resize();onresize=resize
const sky=cosmos(),ship=await vessel(),alarm=new T.PointLight(0xff2608,0,12)
scene.add(sky,ship,rig,world,alarm,new T.HemisphereLight(0xc9e4ff,0x556699,2))
const sun=new T.DirectionalLight(0xffe1bd,2);sun.position.set(5,7,3);scene.add(sun)
rig.add(cam);cam.rotation.order='YXZ'
const $=id=>document.getElementById(id),keys=new Set(),xr=()=>renderer.xr.isPresenting
let stations=[],ambushed=false,doors=[],bridgeDoors=[]
let stage='menu',paused=false,elapsed=0,clock=0,charge=100,ammo=4,shield=100,hurt=0,spawnAt=0,boarders=0
let enemies=[],shots=[],effects=[],items=[],switches=[],gates=[],step=0,order=[],moving,screen,notice='',until=0,context,hum
let crouch=0,jumpY=0,jumpVy=0,grounded=true,sprinting=false
const finjDir=new V()
const eye=new V(),aim=new V(),forward=new V(),pos=rig.position
function audio(){
 if(context){context.resume();return}
 context=new AudioContext()
 hum=context.createOscillator();hum.frequency.value=52
 const gain=context.createGain();gain.gain.value=.035;hum.connect(gain).connect(context.destination);hum.start()
}
function beep(hz,end,length=.25,x=0){
 if(!context)return
 const o=context.createOscillator(),g=context.createGain(),t=context.currentTime,p=context.createStereoPanner()
 p.pan.value=T.MathUtils.clamp(x/4,-1,1);o.type='triangle';o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+length)
 g.gain.value=.19;g.gain.exponentialRampToValueAtTime(.001,t+length)
 o.connect(g).connect(p).connect(context.destination);o.start();o.stop(t+length)
}
function say(line){
 notice=line;until=clock+3.4
 if(window.speechSynthesis){speechSynthesis.cancel();const voice=new SpeechSynthesisUtterance(line);voice.pitch=stage==='bridge'&&elapsed<8?.5:1;voice.rate=1.1;speechSynthesis.speak(voice)}
}
function burst(v,c){
 const beam=cylinder(world,v.x,2,v.z,.42,4,c,true)
 effects.push({beam,life:.45})
 for(let i=0;i<12;i++){
 const beam=box(world,v.x,1.3,v.z,.04,.09,.04,c,true)
 effects.push({beam,life:.6,velocity:new V().randomDirection().multiplyScalar(3)})
 }
}
function spawn(z,x=0){
 const o=actor(x,z);o.freeze=0;enemies.push(o)
 burst(o.position,orange);beep(70,570,.7,x)
}
function station(z,sequence,title){
 stations=[];order=sequence;step=0;switches=[]
 screen=display(world,0,2.35,z,3.7,.95)
 screen.draw(title+'|'+order.join('   →   '))
 for(let i=1;i<=3;i++){
 const x=(i-2)*1.12
 stations.push(box(world,x,.65,z,.87,1.3,.4,dark))
 const s=display(world,x,1.35,z+.23,.89,.65);s.draw(String(i),'#ff8640');switches.push(s)
 }
}
function resetWorld(){
 world.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}})
 stations=[];doors=[];bridgeDoors=[];ambushed=false;target=lastTarget=-1;dwell=0;locked=false;world.clear();enemies=[];shots=[];items=[];effects=[];gates=[];switches=[];moving=null
 elapsed=0;until=0;crouch=0;jumpY=0;jumpVy=0;grounded=true;sprinting=false;finjDir.set(0,0,0);pos.set(0,0,0);cam.rotation.set(0,0,0);cam.position.set(0,xr()?0:1.65,0)
}
function enter(next){
 resetWorld();stage=next;ship.visible=false
 if(next==='bridge'){
 bridgeDoors=bridge();batchArchitecture();charge=100;ammo=4;shield=100;hurt=0;boarders=0
 screen=display(world,0,1.3,-4.8,3.2,.81);screen.draw('MERIDIAN  /  01|Cruise velocity')
 say('Captain, we are approaching the outer rim.')
 }else if(next==='lift'){
 moving=lift();batchArchitecture(moving);ship.visible=true;beep(260,50,3);say('Boarders detected. Reroute power in Engineering.')
 }else if(next==='deck'){
 deck(false);batchArchitecture();station(-11,[2,1,3],'ROUTE POWER')
 gates=[-1,1].map(s=>box(world,s*2,2,-12,4,4,.26,steel))
 for(const z of [-6,-15,-21,-28,-34]){
 const o=box(world,z===-6?1:0,.58,z,.31,.31,.31,cyan,true,new T.OctahedronGeometry())
 items.push(o)}
 spawn(-7);spawnAt=13
 }else if(next==='core'){
 moving=deck(true);batchArchitecture();station(-15,[3,1,2],'PURGE CORE');spawn(-8,-1);spawn(-12,1);spawnAt=15
 say('Warning. Grenades send enemies back to Meridian.')
 }
}
function finish(win){
 stage='menu';paused=false;resetWorld();document.exitPointerLock?.()
 if(xr())renderer.xr.getSession().end()
 $('hud').style.display='none';$('menu').style.display='flex'
 $('tag').textContent=win?'MISSION COMPLETE':'SIGNAL LOST'
 $('intro').textContent=win?'Core disabled. The Meridian is secure.':shield<=0?'Your suit failed. The crew needs you.':'Breach at 100%. The ship has fallen.'
 $('start').textContent='↻   REPLAY MISSION';beep(win?220:180,win?880:32,1)
}
function interact(){
 if(stage==='bridge'&&elapsed>=9){enter('lift');return}
 if(!switches.length)return
 const s=switches[target]
 if(!s)return
 if(target+1!==order[step]){step=0;beep(150,45)}else{step++;beep(460,960)}
 switches.forEach((o,i)=>o.draw(String(i+1),order.slice(0,step).includes(i+1)?'#66ffae':'#ff8640'))
 if(step<3)return
 switches.forEach(o=>o.visible=false);switches=[]
 if(stage==='core'){finish(true);return}
 if(gates.length){
 screen.visible=false;stations.forEach(o=>o.visible=false);doors=gates;gates=[];beep(85,225,.8)
 spawn(-13,1);say('Power restored. Reach the transporter.')
 station(-38,[1,3,2],'ALIGN TRANSPORTER')
 }else{boarders=enemies.length;enter('core')}
}
const breach=()=>Math.min(100,10*(stage==='core'?boarders:enemies.length))
function weapon(throwing,origin,velocity){
 if(paused||!['deck','core'].includes(stage))return
 const start=origin||eye.clone().addScaledVector(aim,.38).add(new V(.12,-.13,0))
 if(throwing){
 if(!ammo)return
 ammo--;beep(400,100)
 const o=box(world,...start.toArray(),.12,.12,.12,orange,true,new T.IcosahedronGeometry())
 shots.push({o,v:velocity||aim.clone().multiplyScalar(14).add(new V(0,2,0)),life:2})
 }else{
 if(charge<30)return
 charge-=30;beep(1500,110)
 let len=22,victim
 for(const o of enemies){
 const diff=o.position.clone().add(new V(0,1.25,0)).sub(eye),d=diff.dot(aim)
 if(d>0&&d<len&&diff.addScaledVector(aim,-d).length()<.73){victim=o;len=d}
 }
 if(victim)victim.freeze=7
 const end=eye.clone().addScaledVector(aim,len)
 const beam=box(world,...start.clone().lerp(end,.5).toArray(),.033,.033,start.distanceTo(end),cyan,true)
 beam.lookAt(end);effects.push({beam,life:.14})
 }
}
function combat(dt){
 for(const door of doors)door.position.x+=Math.sign(door.position.x)*dt*3
 if(stage==='deck'&&!ambushed&&eye.z< -17){ambushed=true;spawn(-20);beep(90,35,.5);say('Contact in Medical!')}
 charge=Math.min(100,charge+dt*13);hurt-=dt
 if(elapsed>=spawnAt){
 spawnAt+=stage==='deck'?12:16
 if(stage==='core')boarders++
 else spawn(Math.max(gates.length?-11:-37,eye.z-7),Math.random()*3-1.5)
 }
 for(const o of enemies){
 const delta=eye.clone().sub(o.position);delta.y=0
 o.lookAt(eye.x,0,eye.z);o.freeze-=dt
 if(o.freeze>0){
 if(!o.ice){o.ice=box(o,0,1,0,1,2,.65,cyan);o.ice.material=new T.MeshBasicMaterial({color:cyan,transparent:true,opacity:.32})}
 o.ice.visible=true;continue
 }
 if(o.ice)o.ice.visible=false
 if(delta.length()>.96){
 o.position.addScaledVector(delta.normalize(),dt*.65)
 o.legs.forEach((l,i)=>l.rotation.x=Math.sin(clock*6+i*Math.PI)*.4)
 }else if(hurt<=0){shield-=15;hurt=1.5;beep(100,30,.45,delta.x)}
 }
 for(const shot of [...shots]){
 const {o,v}=shot;v.y-=dt*8;o.position.addScaledVector(v,dt);shot.life-=dt
 const hit=enemies.find(e=>Math.hypot(e.position.x-o.position.x,e.position.z-o.position.z)<.69&&o.position.y>-.05&&o.position.y<2.2)
 if(hit){
 enemies.splice(enemies.indexOf(hit),1);world.remove(hit);burst(hit.position,cyan);beep(200,1800,.6)
 if(stage==='core')boarders++
 }
 if(hit||shot.life<0||o.position.y<0||Math.abs(o.position.x)>3.8){
 if(!hit)beep(280,75);world.remove(o);shots.splice(shots.indexOf(shot),1)
 }
 }
 for(const item of [...items]){
 item.rotation.y+=dt*2
 if(Math.hypot(item.position.x-eye.x,item.position.z-eye.z)<1.4){
 ammo+=2;world.remove(item);items.splice(items.indexOf(item),1);beep(680,1300)
 }}
 if(shield<=0||breach()>=100)finish(false)
}
const hands=[0,1].map(i=>{
 const hand=renderer.xr.getHand(i);rig.add(hand)
 const panel=display(rig,0,0,0,.235,.095);panel.visible=false
 const ball=box(rig,0,0,0,.043,.043,.043,orange,true,new T.IcosahedronGeometry())
 const gun=box(rig,0,0,0,.04,.05,.19,cyan,true)
 ball.visible=gun.visible=false
 const h={hand,panel,gun,ball,history:[],dots:{},prevY:null,vy:0,crouchBaseY:null,pinched:false}
 hand.addEventListener('connected',e=>h.side=e.data.handedness)
 hand.addEventListener('disconnected',()=>{h.side=null;h.armed=h.fist=false;h.prevY=null;h.crouchBaseY=null;h.pinched=false})
 return h
})
const ctrls=[0,1].map(i=>{
 const ctrl=renderer.xr.getController(i);rig.add(ctrl)
 const panel=display(rig,0,0,0,.235,.095);panel.visible=false
 const ball=box(rig,0,0,0,.043,.043,.043,orange,true,new T.IcosahedronGeometry())
 const gun=box(rig,0,0,0,.04,.05,.19,cyan,true)
 ball.visible=gun.visible=false
 const c={ctrl,panel,gun,ball,source:null,side:null,history:[],prevY:null,vy:0,crouchBaseY:null,holdingTrigger:false,grenadeArmed:false,fired:false}
 ctrl.addEventListener('connected',e=>{c.source=e.data;c.side=e.data.handedness})
 ctrl.addEventListener('disconnected',()=>{c.source=null;c.side=null;c.prevY=null;c.crouchBaseY=null;c.holdingTrigger=false;c.grenadeArmed=false;c.fired=false})
 return c
})
const jointGeo=new T.IcosahedronGeometry()
let speed=0,target=-1,dwell=0,lastTarget=-1,locked=false
function gestures(info,inventory,dt){
 speed=0;sprinting=false;finjDir.set(0,0,0)
 let wantCrouch=false,leftHandPos=null,rightHandPos=null,leftVy=0,rightVy=0,anyHand=false
 for(const h of hands){
 const {hand,panel,gun,ball}=h,j=hand.joints
 panel.visible=gun.visible=ball.visible=false
 for(const d of Object.values(h.dots))d.visible=false
 if(!xr()||!hand.visible||!h.side||!j['index-finger-tip']?.visible||!j.wrist.visible){h.history=[];h.fist=h.armed=false;h.prevY=null;h.crouchBaseY=null;h.pinched=false;continue}
 anyHand=true
 for(const [name,joint] of Object.entries(j)){
 const dot=h.dots[name]??=box(rig,0,0,0,.009,.009,.009,cyan,true,jointGeo)
 dot.position.copy(joint.position);dot.visible=joint.visible
 }
 const w=j.wrist.position,t=j['index-finger-tip'].position,mcp=j['index-finger-metacarpal']?.position||w
 const thumbTip=j['thumb-tip']?.position,thumbMcp=j['thumb-metacarpal']?.position||w
 const left=h.side==='left'
 if(left)leftHandPos=w;else rightHandPos=w
 if(h.prevY!==null&&dt>0){
 const vy=(w.y-h.prevY)/dt;h.vy=h.vy*.5+vy*.5
 if(left)leftVy=h.vy;else rightVy=h.vy
 }
 h.prevY=w.y
 const pinched=!!(thumbTip&&thumbTip.distanceTo(t)<.038)
 if(pinched){
 if(!h.pinched)h.crouchBaseY=w.y
 h.pinched=true
 }else{h.pinched=false;h.crouchBaseY=null}
 panel.visible=true;panel.position.copy(w);panel.position.y+=.095;panel.lookAt(eye);panel.draw(left?info:inventory,breach()>=70?'#ff7744':'#76efff')
 const fingers=['middle','ring','pinky'].every(n=>j[n+'-finger-tip']?.position.distanceTo(w)<.127)
 const length=t.distanceTo(w),fist=fingers&&length<.102
 const thumbUp=!!(thumbTip&&thumbTip.y>thumbMcp.y+.035)
 const gunShape=fingers&&length>.135&&thumbUp
 const fVec=t.clone().sub(mcp)
 const upDot=T.MathUtils.clamp(fVec.clone().normalize().y,-1,1)
 const tiltDeg=Math.acos(upDot)*(180/Math.PI)
 if(left){
 // FinJ: move in the direction your index finger points; 45° = slow, 90° = fast
 const horiz=new V(fVec.x,0,fVec.z)
 if(fingers&&!fist&&tiltDeg>22&&horiz.length()>.018){
 h.armed=true
 finjDir.copy(horiz).normalize()
 speed=T.MathUtils.clamp((tiltDeg-22)/(90-22),0,1)
 }else if(t.y>w.y+.12&&length>.145&&fingers){
 h.armed=true;speed=0
 }else{h.armed=false}
 continue
 }
 h.history.push([clock,w.clone()]);if(h.history.length>6)h.history.shift()
 if(fist){ball.visible=ammo>0;ball.position.copy(w);h.armed=false}
 if(h.fist&&!fist&&h.history.length>1){
 const [time,old]=h.history[0],vel=w.clone().sub(old).divideScalar(Math.max(.015,clock-time))
 if(vel.length()>.35)weapon(true,w.clone().add(pos),vel.multiplyScalar(3).clampLength(2,16))
 }
 h.fist=fist
 if(gunShape&&!fist)h.armed=true
 else if(!fingers||fist)h.armed=false
 const bend=T.MathUtils.clamp((.166-length)*24,0,1)
 if(h.armed&&!fist){
 gun.visible=true;gun.position.copy(w).addScaledVector(aim,.12);gun.lookAt(eye.clone().addScaledVector(aim,8))
 if(bend>.55&&!h.fired){weapon(false,gun.position.clone().add(pos));h.fired=true}
 }
 if(!h.armed||bend<.2)h.fired=false
 }
 if(anyHand){
 const lh=hands.find(h=>h.side==='left'),rh=hands.find(h=>h.side==='right')
 if(leftHandPos&&rightHandPos&&leftHandPos.distanceTo(rightHandPos)<.26)sprinting=true
 if(lh?.pinched&&rh?.pinched){
 const dropL=lh.crouchBaseY!==null?lh.crouchBaseY-leftHandPos.y:0
 const dropR=rh.crouchBaseY!==null?rh.crouchBaseY-rightHandPos.y:0
 if((dropL+dropR)*.5>.14)wantCrouch=true
 }
 if(grounded&&leftVy>1.35&&rightVy>1.35){jumpVy=4.6;grounded=false;beep(240,520,.18)}
 }
 // Controller Mode (works alongside or without hand tracking)
 let ctrlL=null,ctrlR=null,ctrlLeftVy=0,ctrlRightVy=0
 for(const c of ctrls){
 const {ctrl,panel,gun,ball,source}=c
 panel.visible=gun.visible=ball.visible=false
 if(!xr()||!source||!source.gamepad||source.hand){c.prevY=null;c.crouchBaseY=null;c.holdingTrigger=false;continue}
 const gp=source.gamepad,p=ctrl.position,left=c.side==='left'
 if(left)ctrlL=c;else ctrlR=c
 if(c.prevY!==null&&dt>0){
 const vy=(p.y-c.prevY)/dt;c.vy=c.vy*.5+vy*.5
 if(left)ctrlLeftVy=c.vy;else ctrlRightVy=c.vy
 }
 c.prevY=p.y
 const trigger=gp.buttons[0]?.pressed||gp.buttons[0]?.value>.5
 const grip=gp.buttons[1]?.pressed||gp.buttons[1]?.value>.5
 if(trigger){
 if(!c.holdingTrigger)c.crouchBaseY=p.y
 c.holdingTrigger=true
 }else{c.holdingTrigger=false;c.crouchBaseY=null}
 panel.visible=true;panel.position.copy(p);panel.position.y+=.095;panel.lookAt(eye);panel.draw(left?info:inventory,breach()>=70?'#ff7744':'#76efff')
 if(left){
 // Left thumbstick movement
 const ax=gp.axes[2]??gp.axes[0]??0,ay=gp.axes[3]??gp.axes[1]??0
 if(Math.hypot(ax,ay)>.15){
 const right=new V(-forward.z,0,forward.x)
 finjDir.copy(forward).multiplyScalar(-ay).addScaledVector(right,ax)
 speed=Math.min(1,finjDir.length())
 if(speed>.01)finjDir.normalize()
 }
 if(gp.buttons[3]?.pressed)sprinting=true
 continue
 }
 // Right controller: Grip = gun materialises; Grip + Trigger = grenade materialises
 c.history.push([clock,p.clone()]);if(c.history.length>6)c.history.shift()
 if(grip&&trigger){
 ball.visible=ammo>0;ball.position.copy(p);c.grenadeArmed=true
 }else{
 if(c.grenadeArmed&&c.history.length>1){
 const [time,old]=c.history[0],vel=p.clone().sub(old).divideScalar(Math.max(.015,clock-time))
 weapon(true,p.clone().add(pos),vel.length()>.3?vel.multiplyScalar(3).clampLength(2,16):aim.clone().multiplyScalar(14).add(new V(0,2,0)))
 }
 c.grenadeArmed=false
 }
 if(grip&&!trigger){
 gun.visible=true;gun.position.copy(p).addScaledVector(aim,.12);gun.lookAt(eye.clone().addScaledVector(aim,8))
 if(c.fired&&!trigger)c.fired=false
 }else if(!grip&&trigger&&!c.fired){
 weapon(false,p.clone().add(pos));c.fired=true
 }
 if(!trigger)c.fired=false
 }
 if(ctrlL&&ctrlR){
 if(ctrlL.ctrl.position.distanceTo(ctrlR.ctrl.position)<.26)sprinting=true
 if(ctrlL.holdingTrigger&&ctrlR.holdingTrigger){
 const dL=ctrlL.crouchBaseY!==null?ctrlL.crouchBaseY-ctrlL.ctrl.position.y:0
 const dR=ctrlR.crouchBaseY!==null?ctrlR.crouchBaseY-ctrlR.ctrl.position.y:0
 if((dL+dR)*.5>.14)wantCrouch=true
 }
 if(grounded&&ctrlLeftVy>1.35&&ctrlRightVy>1.35){jumpVy=4.6;grounded=false;beep(240,520,.18)}
 }
 crouch+=(Number(wantCrouch)*-.55-crouch)*Math.min(1,dt*8)
 if(!grounded||jumpY>0){
 jumpVy-=12.5*dt;jumpY+=jumpVy*dt
 if(jumpY<=0){jumpY=0;jumpVy=0;grounded=true}
 }
}
function launch(){
 audio();keys.clear();$('menu').style.display='none';$('hud').style.display=xr()?'none':'block'
 if(!paused)enter('bridge')
 $('start').textContent='▶ START MISSION'
 paused=false
 if(!xr())renderer.domElement.requestPointerLock()?.catch(()=>{})
}
$('start').onclick=launch
$('help').onclick=()=>$('guide').showModal()
$('vr').onclick=async()=>{
 try{
 audio()
 const session=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor'],optionalFeatures:['hand-tracking']})
 await renderer.xr.setSession(session);launch()
 }catch{$('ready').textContent='USE A WEBXR HEADSET OVER HTTPS';$('guide').showModal()}
}
renderer.xr.addEventListener('sessionend',()=>{if(stage!=='menu')finish(false)})
function pause(){
 if(stage==='menu'||xr()||paused)return
 paused=true;keys.clear();$('hud').style.display='none';$('menu').style.display='flex';$('start').textContent='▶ RESUME';$('tag').textContent='MISSION PAUSED'
}
document.onpointerlockchange=()=>{if(!document.pointerLockElement)pause()}
onblur=()=>keys.clear()
onkeydown=e=>{
 if(e.repeat||stage==='menu'||paused)return
 keys.add(e.code)
 if(e.code==='KeyE')interact()
 if(e.code==='KeyG')weapon(true)
 if(e.code==='Space')weapon(false)
 if(e.code==='Escape')pause()
}
onkeyup=e=>keys.delete(e.code)
onmousemove=e=>{if(document.pointerLockElement&&!paused&&!xr()){
 cam.rotation.y-=e.movementX*.002
 cam.rotation.x=T.MathUtils.clamp(cam.rotation.x-e.movementY*.002,-1.4,1.4)
}}
renderer.domElement.onmousedown=e=>{if(!paused&&stage!=='menu')weapon(e.button===2)}
oncontextmenu=e=>e.preventDefault()
const key=k=>Number(keys.has(k))
let last=0
renderer.setAnimationLoop(ms=>{
 const dt=Math.min(.05,Math.max(0,(ms-last)/1000));last=ms
 if(paused)return
 clock+=dt;elapsed+=dt
 if(stage==='menu'){
 alarm.intensity=0;cam.position.set(0,0,0);ship.visible=true
 const scale=Math.min(2.3,cam.aspect*1.43)
 ship.position.set(cam.aspect*1.43,.02,-5);ship.scale.setScalar(scale)
 ship.rotation.set(-.18,.36+Math.sin(clock*.21)*.18,-.22+Math.sin(clock*.12)*.07)
 sky.position.set(0,0,0);renderer.render(scene,cam);return
 }
 if(!xr()){
 cam.rotation.y+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.6
 cam.rotation.x=T.MathUtils.clamp(cam.rotation.x+(key('ArrowUp')-key('ArrowDown'))*dt,-1.4,1.4)
 }
 const view=xr()?renderer.xr.getCamera():cam
 view.getWorldPosition(eye);view.getWorldDirection(aim)
 forward.copy(aim);forward.y=0;forward.normalize()
 sky.position.copy(eye)
 const area=stage==='core'?'ALIEN CORE':stage==='deck'?(eye.z>-12?'ENGINEERING':eye.z>-23?'MEDICAL':eye.z>-31?'CARGO':'TRANSPORTER'):stage.toUpperCase()
 const route=Array.from({length:10},(_,i)=>enemies.some(o=>Math.floor(-o.position.z/4)===i)?'!':Math.max(0,Math.floor(-eye.z/4))===i?'▲':'─').join('')
 const info=area+'   '+breach()+'%|SUIT '+shield+'%  /  '+(stage==='core'?boarders:enemies.length)+' HOSTILE|'+(stage==='deck'?route+' PAD '+Math.round(38+eye.z)+' M':stage==='core'?'PURGE CORE':'MERIDIAN')
 const inventory='PHASER '+Math.floor(charge)+'%|GRENADES '+ammo+'|'+(stage==='core'?'⚠ RETURNS TO SHIP':stage==='deck'?'ADVANCE TO PANEL':'STANDBY')
 gestures(info,inventory,dt)
 if(stage!=='lift'){
 const move=xr()?(finjDir.lengthSq()>0?finjDir.clone().multiplyScalar(speed):new V()):forward.clone().multiplyScalar(key('KeyW')-key('KeyS'))
 if(!xr())move.addScaledVector(new V(-forward.z,0,forward.x),key('KeyD')-key('KeyA'))
 const baseSpeed=xr()?1.75*(sprinting?1.85:1):3.6
 pos.addScaledVector(move.clampLength(0,1),dt*baseSpeed)
 const limit=stage==='bridge'?1.1:2.15
 pos.x=T.MathUtils.clamp(pos.x,-limit,limit)
 pos.z=T.MathUtils.clamp(pos.z,stage==='bridge'?-4:stage==='core'?-14:gates.length?-10:-37,stage==='bridge'?5.6:2.5)
 pos.y=jumpY+crouch
 }
 let prompt=''
 alarm.position.copy(eye);alarm.intensity=0
 if(stage==='bridge'){
 ship.visible=elapsed>2;ship.position.set(0,3,-29);ship.scale.setScalar(Math.min(10,Math.max(.01,(elapsed-2)*7)))
 ship.rotation.set(.1,elapsed*.17,elapsed*.05)
 if(elapsed>=3.6&&elapsed-dt<3.6){say('Surrender your ship. Submit all minds to the collective.');screen.draw('INCOMING TRANSMISSION|SURRENDER ALL SYSTEMS','#ff9344')}
 if(elapsed>=8&&elapsed-dt<8){say('Red alert! Turn around — take the lift behind you!');burst(new V(-2,1,-3),orange);beep(800,95,1);screen.draw('RED ALERT  /  LIFT|TURN AROUND (AFT)','#ff6633')}
 if(elapsed>=8){
 alarm.intensity=19+14*Math.sin(clock*9)
 bridgeDoors.forEach((d,i)=>{const dir=i===0?-1:1,targetX=pos.z>2||elapsed>=9.5?dir*1.9:dir*.68;d.position.x+=(targetX-d.position.x)*Math.min(1,dt*4)})
 }
 prompt=elapsed>=9?'Turn around to lift behind you  /  E':'Observe the anomaly'
 if(elapsed>=9&&pos.z>4.9)enter('lift')
 }else if(stage==='lift'){
 moving.position.y=elapsed*4;ship.position.set(0,elapsed*3-7,-35);ship.scale.setScalar(14);ship.rotation.y+=dt*.4
 prompt='Descending  /  Deck 02'
 if(elapsed>5)enter('deck')
 }else{
 combat(dt)
 if(stage==='menu')return
 if(moving)moving.rotation.y+=dt
 alarm.intensity=hurt>1.1?40:3+breach()*.11*(1+Math.sin(clock*5))
 target=-1
 const close=switches.length&&Math.abs(eye.z-switches[0].position.z)<3.4
 if(!close){lastTarget=-1;locked=false;dwell=0}
 if(close){
 let best=.89
 switches.forEach((s,i)=>{
 const dot=s.position.clone().sub(eye).normalize().dot(aim)
 if(dot>best){target=i;best=dot}
 })
 switches.forEach((o,i)=>{o.scale.setScalar(i===target?1.16:1);o.draw(String(i+1),order.slice(0,step).includes(i+1)?'#66ffae':i===target?'#ffffff':'#ff8640')})
 if(target!==lastTarget){dwell=0;locked=false;lastTarget=target}
 if(target>=0&&!locked){
 dwell+=dt
 if(xr()&&dwell>.65){locked=true;interact();if(stage==='menu')return}
 }
 prompt='Sequence '+order.join(' → ')+'   /   '+step+' of 3   /   '+(target<0?'Aim at a number':'E · select '+(target+1))
 }else prompt=stage==='core'?'Purge the core  /  Grenades return enemies to Meridian':gates.length?'Route power ahead  /  Freeze then throw':'Reach the transporter'
 }
 for(const fx of [...effects]){
 fx.life-=dt
 if(fx.velocity)fx.beam.position.addScaledVector(fx.velocity,dt)
 else fx.beam.scale.x*=.91
 if(fx.life<=0){world.remove(fx.beam);effects.splice(effects.indexOf(fx),1)}
 }
 $('msg').textContent=clock<until?notice:prompt
 $('status').textContent=info.replaceAll('|','   •   ')+'    /    '+inventory.split('|').slice(0,2).join('   •   ')
 $('aim').style.color=target>=0?'#ff833d':'white'
 renderer.render(scene,cam)
})
