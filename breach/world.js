import * as T from 'three'
export const world=new T.Group(), cyan=0x52edff, orange=0xff5825, steel=0x354761, dark=0x101b30
const cube=new T.BoxGeometry(),materials=new Map()
export function box(parent,x,y,z,w,h,d,color,lit=false,geometry=cube){
 const key=color+'-'+lit
 if(!materials.has(key))materials.set(key,new (lit?T.MeshBasicMaterial:T.MeshStandardMaterial)({color}))
 const o=new T.Mesh(geometry,materials.get(key))
 o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o
}
const disc=new T.CylinderGeometry(1,1,1,32)
export function cylinder(parent,x,y,z,r,h,c,l){return box(parent,x,y,z,r,h,r,c,l,disc)}
export function display(parent,x,y,z,w,h){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=256
 const ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 parent.add(mesh);mesh.position.set(x,y,z)
 let prev
 mesh.draw=(str,color='#79edff')=>{
 if(prev===str+color)return
 prev=str+color;ctx.fillStyle='#031023';ctx.fillRect(0,0,768,256)
 ctx.fillStyle=color;ctx.fillRect(0,0,768,9);ctx.textAlign='center'
 const lines=str.split('|');lines.forEach((s,i)=>{ctx.font='bold '+(i?45:56)+'px monospace';ctx.fillText(s,384,150+(i-(lines.length-1)/2)*65,735)})
 map.needsUpdate=true
 }
 return mesh
}
export function actor(x,z){
 const o=new T.Group();world.add(o);o.position.set(x,0,z)
 const c=0x222e43
 box(o,0,1.08,0,.5,.62,.34,c)
 box(o,0,1.52,0,.22,.18,.19,dark)
 box(o,0,1.69,0,.31,.34,.31,steel)
 box(o,0,1.79,0,.34,.15,.35,dark)
 box(o,0,1.65,.17,.33,.09,.04,0x040715)
 box(o,.07,1.65,.2,.14,.045,.02,orange,true)
 box(o,.16,1.39,-.18,.28,.46,.26,dark)
 for(let i=0;i<5;i++)box(o,0,.9+i*.085,.18,.33-i*.02,.04,.06,steel)
 o.legs=[]
 for(const s of [-1,1]){
 box(o,s*.32,1.29,0,.21,.23,.41,c)
 box(o,s*.33,.96,.04,.16,.52,.19,dark).rotation.x=-.2
 box(o,s*.33,.77,.11,.19,.22,.24,steel)
 const leg=new T.Group();o.add(leg);leg.position.set(s*.145,.81,0);o.legs.push(leg)
 box(leg,0,-.37,0,.205,.77,.25,dark)
 box(leg,0,-.51,.09,.21,.29,.14,steel)
 box(leg,0,-.73,.05,.22,.16,.35,dark)
 }
 return o
}
import {GLTFLoader} from './node_modules/three/examples/jsm/loaders/GLTFLoader.js'
import shell,{bayPitch,viewportEdge} from './bridge-shell.js'
const loader=new GLTFLoader()
const [chair,station,cabin,comms,helm,bulkhead,rib,array]=await Promise.all(['captain-chair','workstation','turbolift','comms-officer','helm-officer','bulkhead','viewport-rib','overhead-array'].map(async name=>{
 const {scene}=await loader.loadAsync('./assets/bridge/'+name+'.glb')
 scene.name=name
 if(name==='overhead-array'||name.endsWith('officer')){
 scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.emissiveMap=o.material.map
 o.material.emissive.setScalar(name==='overhead-array'?.58:.19)
 })
 }
 return scene
}))
function place(asset,x,y,z,yaw=0,scale=1){
 const model=asset.clone()
 model.position.set(x,y,z)
 model.rotation.y=yaw
 model.scale.setScalar(scale)
 world.add(model)
 return model
}
function fit(model,w,h,d){
 const size=new T.Box3().setFromObject(model.children[0]).getSize(new T.Vector3())
 model.scale.set(w/size.x,h/size.y,d/size.z)
}
export function bridge(){
 place(chair,-1.94,.09,.9,Math.PI-.42,1.16)
 cylinder(world,-1.94,.04,.9,.84,.1,steel)
 cylinder(world,-1.94,.04,.9,.85,.045,cyan,true)
 place(cabin,0,-.158,7.02)
 world.add(shell)
 const hub=place(array,0,4.42,-2.18)
 hub.rotation.x=Math.PI/2
 fit(hub,4.72,4.36,.78)
 for(const s of [-1,1]){
 for(let i=0;i<5;i++){
 const angle=s*(viewportEdge+bayPitch*(i+.5))
 const bay=place(bulkhead,5.89*Math.sin(angle),0,-5.89*Math.cos(angle),-angle)
 fit(bay,2.15,4.22,.91)
 }
 for(const angle of [s*.67,s*viewportEdge,s*(viewportEdge+5*bayPitch)]){
 const strut=place(rib,5.67*Math.sin(angle),0,-5.67*Math.cos(angle),-angle)
 fit(strut,.46,4.35,.65)
 }
 }
 // Aft turbolift frame behind the player (+Z)
 for(const s of [-1,1]){
 const consoleModel=place(station,s*2.4,.01,-3.31,-s*.66,.91)
 const panel=display(consoleModel,0,1.29,-.012,.59,.32)
 panel.draw(s<0?'HAILING|CH 07   /   RX':'NAVIGATION|HDG   082°',s<0?'#64edff':'#ffad60')
 const sign=display(world,s*2.4,2.02,-3.31,1.46,.29)
 sign.rotation.y=-s*.66
 sign.draw(s<0?'02   /   COMMS':'03   /   HELM')
 place(s<0?comms:helm,s*1.75,.01,-2.47,Math.PI-s*.66)
 box(world,s*1.42,1.62,5.36,.18,3.24,.3,steel)
 box(world,s*1.42,1.66,5.2,.042,2.68,.02,cyan,true)
 for(let n=0;n<4;n++)box(world,s*1.42,.18+n*.072,5.2,.14,.03,.02,orange,true)
 box(world,s*1.73,2.1,5.6,.8,4.2,.3,dark)
 }
 box(world,0,3.7,5.6,2.8,1,.32,dark)
 box(world,0,0,5.86,2.62,.02,.72,steel)
 const liftSign=display(world,0,3.55,5.42,2.2,.52);liftSign.rotation.y=Math.PI;liftSign.draw('TURBOLIFT  /  AFT')
 const bridgeDoors=[-1,1].map(s=>{
 const d=box(world,s*.68,1.6,5.58,1.34,3.2,.14,steel)
 d.userData.sliding=true
 // Door details use local units relative to the panel.
 box(d,-s*.44,0,-.53,.028,.96,.11,cyan,true)
 box(d,0,0,-.54,.72,.86,.12,dark)
 box(d,0,0,-.62,.68,.83,.08,steel)
 for(const y of [-.36,.36])box(d,0,y,-.68,.58,.008,.06,dark)
 for(let i=0;i<3;i++)box(d,-s*(.3-i*.052),.02,-.7,.024,.046,.09,orange,true).rotation.z=-.32
 return d
 })
 return bridgeDoors
}
export function lift(){
 place(cabin,0,-.18,0)
 const hull=new T.Group();world.add(hull)
 for(let i=0;i<12;i++){
 box(hull,0,-i*3,9,42,2.96,12,steel)
 for(const s of [-1,1]){
 box(hull,s*13,-i*3,0,9,2.95,24,dark)
 box(hull,s*8.48,-i*3,0,.08,.14,21,i%3?cyan:orange,true)
 }}
 return hull
}
export function deck(alien){
 const light=alien?0x39ffad:cyan
 for(let i=0;i<(alien?6:11);i++){
 const z=2-i*4
 box(world,0,-.13,z,8,.25,3.98,alien?0x102427:steel)
 box(world,0,4,z,8,.24,4,dark)
 box(world,0,.002,z,3,.015,3.97,dark)
 box(world,0,3.85,z,1.7,.12,2.7,light,true)
 for(const s of [-1,1]){
 box(world,s*3.96,2,z,.17,4,4,alien?0x112522:dark)
 box(world,s*3.8,2,z,.34,4,.38,steel)
 box(world,s*3.21,3.32,z,.36,1.75,.44,steel).rotation.z=s*.73
 box(world,s*3.6,1.85,z,.06,2,.13,i%3?light:orange,true)
 box(world,s*1.43,.02,z,.035,.02,3.6,light,true)
 box(world,s*3.81,.5,z,.2,.09,4,light,true)
 if(alien)box(world,s*2.92,2,z,.14,4.8,.18,light,true).rotation.z=s*.5
 else if(i===2||i===5){
 cylinder(world,s*3,1.95,z-1,.51,3.9,i===2?cyan:0x93ffc7,true)
 for(let k=0;k<8;k++)cylinder(world,s*3,k*.5,z-1,.63,.15,steel)
 }else if(i>5&&i<9){
 for(let k=0;k<i-5;k++){
 box(world,s*3,.55+k*1.1,z,1.26,1.07,1.3,steel)
 box(world,s*3,.55+k*1.1,z+.66,1,.7,.04,dark)
 box(world,s*3,.8+k*1.1,z+.69,.5,.06,.02,orange,true)
 }}
 }}
 box(world,0,2,4,8,4,.2,dark)
 box(world,0,2,alien?-20:-40,8,4,.2,dark)
 if(!alien){
 for(const [z,name] of [[-4,'02 / ENGINEERING'],[-16,'03 / MEDICAL'],[-24,'04 / CARGO'],[-32,'05 / TRANSPORTER']]){
 display(world,0,3.2,z,3,.75).draw(name)
 }
 cylinder(world,0,.04,-37,2,.08,cyan,true);cylinder(world,0,.09,-37,1.85,.05,dark)
 }else{
 const core=box(world,0,1.9,-18,1.3,1.7,1.3,light,true,new T.OctahedronGeometry())
 for(let i=0;i<3;i++)box(world,0,1.9,-18,1,1,1,steel,false,new T.TorusGeometry(1.6,.065,6,32)).rotation.y=i
 return core
 }
}

// Batch repeated static architecture before adding animated actors and doors.
export function batchArchitecture(root=world){
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert(),groups=new Map()
 root.traverse(o=>{
 if(o.material?.map && o.parent.name!=='bulkhead' && o.parent.name!=='viewport-rib')return
 if(o.userData.sliding||o.parent?.userData.sliding||!o.isMesh||o.material.transparent||o.isInstancedMesh)return
 const key=o.geometry.uuid+o.material.uuid
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(o)
 })
 for(const group of groups.values()){
 if(group.length<4)continue
 const mesh=new T.InstancedMesh(group[0].geometry,group[0].material,group.length)
 group.forEach((o,i)=>{mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));o.removeFromParent()})
 root.add(mesh)
 }
}
