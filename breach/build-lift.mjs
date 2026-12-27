import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {writeFile} from 'node:fs/promises'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const cabin=new T.Group(), parts=new Map()
const alloy=color=>new T.MeshStandardMaterial({color,metalness:.42,roughness:.38})
const navy=alloy(0x142339),silver=alloy(0x8196ab)
const light=color=>new T.MeshBasicMaterial({color})
const ice=light(0x78efff),amber=light(0xff883a)
const glass=new T.MeshStandardMaterial({color:0x69dcff,transparent:true,opacity:.085,side:T.DoubleSide,depthWrite:false})
function add(m,g,x,y,z,a=0){
 if(!parts.has(m))parts.set(m,[])
 parts.get(m).push(g.rotateY(a).translate(x,y,z).toNonIndexed())
}
function rim(m,r,y,h,open=false){
 const arc=open?Math.PI*1.5:Math.PI*2
 const path=new T.Shape()
 path.absarc(0,0,r,0,arc,false)
 path.absarc(0,0,r-.075,arc,0,true)
 path.closePath()
 const g=new T.ExtrudeGeometry(path,{depth:h,bevelEnabled:false,curveSegments:48})
 if(!parts.has(m))parts.set(m,[])
 parts.get(m).push(g.rotateX(-Math.PI/2).rotateY(open?3*Math.PI/4:0).translate(0,y,0))
}
for(const y of [.09,3.27])add(navy,new T.CylinderGeometry(2,1.96,.18,64),0,y,0)
for(const [m,r,y,h] of [[ice,1.71,.181,.004],[silver,1.59,.181,.005],[silver,1.94,.18,.14],[ice,1.95,.32,.024],[silver,1.89,1.15,.055],[silver,1.94,3,.18],[ice,1.95,2.97,.03],[ice,1.54,3.16,.02],[silver,1.4,3.14,.04]])rim(m,r,y,h,y>.19&&y<3)
add(glass,new T.CylinderGeometry(1.92,1.92,2.8,48,1,true,-.75*Math.PI,1.5*Math.PI),0,1.67,0)
for(let i=-12;i<=12;i++){
 const a=i*Math.PI/16
 const bar=(m,r,y,w,h,d)=>add(m,new T.BoxGeometry(w,h,d),r*Math.sin(a),y,r*Math.cos(a),a)
 bar(i%4? silver:amber,1.44,.185,.035,.009,.14)
 if(i%4)continue
 bar(navy,1.91,1.68,.126,3,.16)
 bar(silver,1.82,1.68,.085,2.94,.035)
 bar(ice,1.799,2.63,.036,.55,.012)
 bar(amber,1.799,.55,.036,.29,.012)
 if(Math.abs(i)===8){
 bar(navy,1.74,1.35,.34,.76,.17)
 for(let j=0;j<5;j++)bar(j?ice:amber,1.645,1.59-j*.12,.21,.055,.025)
 }
}
for(const [material,geos] of parts)cabin.add(new T.Mesh(mergeGeometries(geos),material))
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
await writeFile('assets/bridge/turbolift.glb',new Uint8Array(await new GLTFExporter().parseAsync(cabin,{binary:true})))
