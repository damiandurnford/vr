import {windmill} from './windmill.mjs'
import * as T from 'three'
const tau=Math.PI*2, {sin,cos}=Math
export function build(id,scene){
 const space=id==='space',city=id==='city',day=id==='meadow'
 let seed=118
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const updates=[],tick=t=>updates.forEach(f=>f(t))
 const cream=0xffedca,red=0xd2354a,gold=0xffb744,blue=0x267997,wood=0x673934
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,16,12)
 function put(parent,obj,x=0,y=0,z=0){
  parent.add(obj);obj.position.set(x,y,z);return obj
 }
 const group=(p,...pos)=>put(p,new T.Group(),...pos)
 const mats=new Map()
 function mesh(p,geo,c,x,y,z,w=1,h=1,d=1){
  if(!mats.has(c))mats.set(c,typeof c==='string'?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c}))
  const obj=put(p,new T.Mesh(geo,mats.get(c)),x,y,z)
  obj.scale.set(w,h,d);return obj
 }
 const box=(p,c,...v)=>mesh(p,cube,c,...v)
 const orb=(p,c,...v)=>mesh(p,ball,c,...v)
 const drum=(p,c,x,y,z,r,h,top=r)=>mesh(p,new T.CylinderGeometry(top,r,h,40),c,x,y,z)
 const ring=(p,c,r,t,z)=>mesh(p,new T.TorusGeometry(r,t,10,96),c,0,0,z)
 function around(n,fn){for(let i=0;i<n;i++)fn(tau*i/n,i)}
 const sky=space?0x020613:city?0x101531:day?0x93d9fb:0x723f75
 scene.background=new T.Color(sky)
 scene.add(new T.HemisphereLight(0xfffaff,0xb89189,space?.52:1.45))
 put(scene,new T.DirectionalLight(0xffe3b1,space?3:1.9),-9,14,6)
 if(!space)scene.fog=new T.Fog(day?0xffefc3:city?0x353569:0xff9672,20,day?62:60)
 if(!day){
  const stars=new T.BufferGeometry()
  stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:5400},()=>random()*150-75),3))
  scene.add(new T.Points(stars,new T.PointsMaterial({color:0xfffaff,size:.095,fog:false})))
 }
 if(space){
  const hub=group(scene)
  const planet=orb(scene,0x165197,24,-45,-49,44,44,44)
  planet.material.emissive.set(0x092a58)
  const halo=group(scene,24,-45,-49)
  halo.lookAt(0,0,28);ring(halo,'#91e7ff',44,.24,0)
  for(const z of [-3,1]){
   ring(hub,0xdce2e6,8,.85,z)
   for(const dz of [-.56,.56])ring(hub,0x32405c,8.02,.38,z+dz)
   around(48,(a,i)=>{
    const sector=group(hub);sector.rotation.z=a
    box(sector,i%6?0xe4e6e0:0xdf652a,8,0,z,1.83,.85,1.75)
    box(sector,'#b5eeff',8,0,z+.91,.26,.68,.04)
    if(i%8===0){
     box(sector,0xd2d5e1,4,0,z,7,.49,.65)
     box(sector,0x355076,4,0,z+.36,4,.24,.1)
     box(sector,0x939aae,8,0,-1,.6,.65,4)
    }
   })
  }
  drum(hub,0xbcc7cf,0,0,-1,1.92,7).rotation.x=Math.PI/2
  ring(hub,0x38405a,1.6,.43,2.5)
  ring(hub,'#ffc670',1.28,.048,2.83)
  box(hub,0x101827,0,0,2.57,2.22,1.15,.15)
  for(const s of [-1,1])box(hub,'#77ffff',0,s*.51,2.67,2,.045,.05)
  updates.push(t=>hub.rotation.z=t*.12)
  return {tick,eye:[12,6,28],target:[0,0,0],ride(t,c,target,preview){
   const u=preview?0:Math.min(t/32,1),k=1-u*u*(3-2*u)
   c.position.set(12*k*k,6*k*k,4.35+24*k);target.set(0,0,0)
  }}
 }
 if(day){
  box(scene,0x879c42,0,-.32,0,120,.6,120)
  around(22,a=>orb(scene,0x719744,34*cos(a),-1,34*sin(a),11,4+random()*6,10))
  const mill=group(scene,-3,0,-3)
  mill.rotation.y=.32
  updates.push(windmill(mill))
  const stream=z=>2.7+1.6*sin(z*.42)
  const foam=[]
  for(let z=-28;z<27;z+=.32){
   box(scene,0x49aabe,stream(z),0,z,2.45,.07,.34)
   const x=stream(z)+(random()>.5?1.25:-1.25)
   orb(scene,random()>.5?0x857766:0x688736,x,.02,z,.33,.21,.29)
   foam.push(box(scene,'#aff9ff',0,.049,z,.04,.01,.35))
  }
  const wheat=new T.InstancedMesh(new T.CylinderGeometry(.036,.016,1,4),new T.MeshStandardMaterial({color:0xffce50}),11000)
  const stem=new T.Object3D()
  const stalks=[]
  for(let i=0;i<11000;i++){
   const x=random()*32-16,z=random()*29-18
   if(Math.abs(x-stream(z))<1.52||Math.hypot(x+3,z+3)<2.2)continue
   wheat.setColorAt(stalks.length,new T.Color().setHSL(.093+.04*random(),.83,.45+random()*.23))
   stalks.push([x,z,.56+random()*.47])
  }
  wheat.count=stalks.length;scene.add(wheat)
  updates.push(t=>{

   foam.forEach((m,i)=>{m.position.z=(i*.32+t*2)%55-28;m.position.x=stream(m.position.z)+sin(i*41)*.93})
   stalks.forEach(([x,z,h],i)=>{
    const lean=.22*sin(t*2+x*.83+z*.42)+.15
    stem.position.set(x-lean*h*.5,h*.48,z);stem.scale.set(1,h,1);stem.rotation.z=lean;stem.updateMatrix()
    wheat.setMatrixAt(i,stem.matrix)
   })
   wheat.instanceMatrix.needsUpdate=true
  })
  return {tick,eye:[6,4.5,16],target:[-1,5.6,-2]}
 }
 const lamps=['#ffca56','#ff6992','#70faff','#fff2cd']
 const wheel=group(scene,city?0:5,7,-3),rotor=group(wheel),pods=[]
 for(const s of [-1,1]){
  box(wheel,cream,s*1.6,-3.5,-.7,.38,7.8,.42).rotation.z=s*.43
  ring(rotor,cream,6,.095,s*.46)
  ring(rotor,city?'#6edaff':'#ffdc76',5.82,.047,s*.46)
 }
 around(24,(a,i)=>{
  const arm=group(rotor);arm.rotation.z=a
  box(arm,cream,3,0,0,6,.045,.05)
  const pod=group(arm,6,0,0);pods.push([pod,a])
  box(pod,city?0x152039:blue,0,-.29,0,.97,.63,1.1)
  box(pod,lamps[city?2:i%4],0,-.25,.56,.78,.34,.03)
  box(pod,city?cream:red,0,.07,0,1.1,.13,1.25)
 })
 orb(rotor,gold,0,0,0,.72,.72,.75)
 updates.push(t=>{rotor.rotation.z=t*.105;pods.forEach(([p,a])=>p.rotation.z=-a-rotor.rotation.z)})
 box(scene,city?0x172647:0x72454a,0,-.27,0,120,.5,120)
 if(city){
  box(scene,0x34364a,0,0,-7,80,.2,18)
  const windows=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),16000)
  const dummy=new T.Object3D()
  let n=0
  for(let i=-9;i<=9;i++)for(const z of [-26,-19,-12,17]){
   const h=3+random()*16,x=i*4.3
   if(z>0 && i>=-1 && i<=5)continue
   box(scene,0x24253c,x,h/2,z,3.8,h,4)
   for(let y=1;y<h-.3;y+=1)for(let j=-2;j<=2;j++){
    if(random()<.35)continue
    dummy.position.set(x+j*.67,y,z+(z>0?-2.01:2.01));dummy.scale.set(.4,.49,.05);dummy.updateMatrix()
    windows.setMatrixAt(n,dummy.matrix);windows.setColorAt(n++,new T.Color(lamps[i%3===0?2:3]).multiplyScalar(.3+random()*.7))
   }
   const beacon=orb(scene,'#ff537e',x,h+.18,z,.11,.11,.11)
   updates.push(t=>beacon.visible=sin(t*3+x)>0)
  }
  windows.count=n;scene.add(windows)
  for(let i=0;i<180;i++)box(scene,lamps[i%4],random()*45-22,0,2+random()*12,.035,.035,random()*.85)
  const cabin=group(scene)
  cabin.visible=false
  box(cabin,0x324566,0,-.44,.89,3,.06,.06)
  for(const side of [-1,1])box(cabin,0x435574,side*.76,-.42,.89,.055,2,.055)
  updates.push(()=>cabin.visible=false)
  return {tick,eye:[11,8,21],target:[0,7,-3],ride(t,c,target,preview){
   if(preview)return
   const a=t*.105-tau/4
   c.position.set(6*cos(a),7.5+6*sin(a),-2.1)
   target.set(-14,c.position.y-2,14)
   cabin.visible=true
   cabin.position.copy(c.position)
   cabin.rotation.y=Math.atan2(target.x-c.position.x,target.z-c.position.z)
  }}
 }
 const spinner=group(scene,-10,0,-5)
 drum(spinner,gold,0,2.7,0,.23,5.4)
 drum(spinner,red,0,5.5,0,3,1.35,.25)
 around(10,(a,i)=>{
  const chain=group(spinner,2.66*cos(a),5,2.66*sin(a))
  chain.rotation.y=-a;chain.rotateZ(.44)
  box(chain,cream,0,-1.52,0,.046,3,.046)
  box(chain,lamps[i%4],0,-3,0,.67,.32,.65)
 })
 updates.push(t=>spinner.rotation.y=t*.74)
 const carousel=group(scene,-3,0,2)
 drum(carousel,red,0,.29,0,4,.54)
 drum(carousel,gold,0,.56,0,4,.1)
 drum(carousel,red,0,2.5,0,.85,4)
 around(24,(a,i)=>{
  mesh(carousel,new T.CylinderGeometry(.25,4.4,1.85,4,1,false,a,tau/24),i%2?cream:red,0,5.2,0)
  orb(carousel,'#fff6a0',4.24*cos(a),4.25,4.24*sin(a),.115,.115,.115)
 })
 orb(carousel,gold,0,6.32,0,.35,.35,.35)
 around(9,(a,i)=>{
  const pole=group(carousel,3*cos(a),0,3*sin(a));pole.rotation.y=-a-Math.PI/2
  drum(pole,gold,0,2.4,0,.055,3.8)
  const horse=group(pole),coat=[cream,0xbb6439,0xf2b880][i%3]
  orb(horse,coat,0,0,0,.8,.34,.31)
  orb(horse,coat,.52,.36,0,.22,.52,.21).rotation.z=-.48
  orb(horse,coat,.82,.72,0,.38,.19,.18).rotation.z=-.28
  orb(horse,wood,.49,.58,0,.14,.37,.22).rotation.z=-.54
  orb(horse,blue,0,.24,0,.38,.16,.34)
  orb(horse,wood,-.82,-.15,0,.14,.52,.15).rotation.z=-.55
  for(const s of [-1,1]){
   orb(horse,wood,.84,.78,s*.17,.035,.035,.035)
   box(horse,coat,.68,.94,s*.11,.09,.23,.07)
   for(const b of [-1,1])box(horse,coat,.52*b,-.42,s*.15,.14,.74,.13).rotation.z=b*.45
  }
  updates.push(t=>horse.position.y=1.94+.34*sin(2*t+a))
 })
 for(let i=-3;i<=3;i++){
  drum(scene,i%2?red:blue,i*6,1.4,-13,2.7,2.8)
  drum(scene,cream,i*6,3.9,-13,3,2.3,0)
 }
 updates.push(t=>carousel.rotation.y=t*.34)
 return {tick,eye:[7,5,21],target:[0,5,0]}
}
