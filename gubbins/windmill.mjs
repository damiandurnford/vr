import * as T from 'three'
import {mergeGeometries} from '../kingdom/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js'

export function windmill(root){
 const atlas=new T.TextureLoader().load('./windmill.jpeg')
 atlas.colorSpace=T.SRGBColorSpace
 atlas.anisotropy=4
 const tau=Math.PI*2
 const timber=0x67432b, iron=0x353432
 function group(parent,x=0,y=0,z=0){
  const g=new T.Group()
  parent.add(g);g.position.set(x,y,z);return g
 }
 // Atlas coordinates are measured on the supplied 512px sheet.
 const plank=[21,439,106,10], canvas=[269,198,104,29], shingles=[27,212,84,42]
 const batches=new Map()
 function part(parent,geo,surface,x,y,z,angle=0){
  if(Array.isArray(surface)){
   const [u,v,w,h]=surface,uv=geo.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,(u+w*uv.getX(i))/512,1-(v+h*(1-uv.getY(i)))/512)
   surface='atlas'
  }
  geo.rotateZ(angle).translate(x,y,z)
  if(!batches.has(parent))batches.set(parent,new Map())
  const batch=batches.get(parent)
  if(!batch.has(surface))batch.set(surface,[])
  batch.get(surface).push(geo)
 }
 const beam=(p,c,x,y,z,w,h,d,a)=>part(p,new T.BoxGeometry(w,h,d),c,x,y,z,a)
 const drum=(p,c,y,r,R,h)=>part(p,new T.CylinderGeometry(R,r,h,40),c,0,y,0)
 // Map each trapezoid to a quarter of the tower, following its taper.
 const walls=[[40,122,23,140],[308,367,296,380],[171,260,155,278],[410,475,397,488]]
 walls.forEach(([l,r,L,R],i)=>{
  const wall=new T.CylinderGeometry(1.32,2.18,6,24,1,true,(i-.5)*tau/4,tau/4)
  const uv=wall.attributes.uv
  for(let j=0;j<uv.count;j++){
   const top=uv.getY(j),u=uv.getX(j)
   uv.setXY(j,(top?l+(r-l)*u:L+(R-L)*u)/512,1-(top?47:151)/512)
  }
  part(root,wall,'atlas',0,3,0)
 })
 const door=group(root,0,.92,2.08);door.rotation.x=-.142
 beam(door,[216,305,37,70],0,0,0,1.04,1.88,.1)
 beam(root,plank,0,.08,2.33,1.28,.16,.52)
 drum(root,iron,5.98,1.48,1.48,.15)
 drum(root,shingles,6.42,1.52,1.42,.84)
 drum(root,shingles,7.17,1.51,.24,.68)
 drum(root,timber,7.55,.17,.1,.23)
 for(let j=0;j<3;j++)drum(root,timber,6.1+j*.34,1.55-j*.045,1.55-j*.045,.054)
 // Rear service platform and braced tailpole.
 for(let i=-5;i<=5;i++){
  const post=group(root);post.rotation.y=Math.PI+i*.31
  beam(post,plank,0,2.12,2.36,.94,.13,1.15)
  beam(post,timber,.43,2.52,2.86,.075,.86,.075)
  for(const y of [2.55,2.94])beam(post,plank,0,y,2.86,.93,.07,.09)
  const brace=group(post,0,1.57,2.34);brace.rotation.x=.81
  beam(brace,timber,0,0,0,.11,1.47,.11)
 }
 const tail=group(root,0,4.66,-2.13);tail.rotation.x=.44
 beam(tail,timber,0,0,0,.16,5.55,.16)
 const fan=group(root,0,7.48,-2.1)
 beam(root,timber,0,7.45,-1.14,.12,.13,2.1)
 for(let i=0;i<10;i++){
  const a=tau*i/10
  beam(fan,plank,-.54*Math.sin(a),.54*Math.cos(a),0,.18,.82,.07,a)
 }
 const sails=group(root,0,6.42,2.38)
 const axle=new T.CylinderGeometry(.22,.26,1.66,16).rotateX(Math.PI/2)
 part(root,axle,iron,0,6.42,1.89)
 for(let i=0;i<4;i++){
  const arm=group(sails);arm.rotation.z=i*tau/4
  beam(arm,plank,0,2.53,0,5.23,.15,.16,Math.PI/2)
  for(let j=1;j<=4;j++)beam(arm,timber,j*.24,3.25,0,3.8,.041,.05,Math.PI/2)
  for(let j=0;j<15;j++)beam(arm,timber,.48,1.35+j*.27,0,1.05,.045,.055)
  beam(arm,canvas,.49,2.62,.044,2.48,.91,.026,Math.PI/2)
  for(const y of [1.4,3.84])beam(arm,timber,.48,y,.065,1,.045,.044)
 }
 part(sails,new T.TorusGeometry(.32,.075,8,24),iron,0,0,.12)
 for(const [parent,batch] of batches)for(const [surface,parts] of batch){
  const mat=new T.MeshStandardMaterial(surface==='atlas'?{map:atlas,color:0xffffff}:{color:surface})
  parent.add(new T.Mesh(mergeGeometries(parts),mat))
 }
 return t=>{sails.rotation.z=.76-t*.33;fan.rotation.z=t*.92}
}
