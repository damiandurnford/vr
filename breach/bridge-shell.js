import * as T from 'three'
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js'

// The forward 120 degrees stay open. Ten equipment bays wrap around to the aft portal.
export const bayPitch=Math.PI*21/180
export const viewportEdge=Math.PI/3
const shell=new T.Group()
shell.name='Meridian / Deck 01'
const metal=color=>new T.MeshStandardMaterial({color,metalness:.24,roughness:.61})
const light=color=>new T.MeshBasicMaterial({color})
const seam=metal(0x101928),plate=metal(0x344762),trim=metal(0x647991),deck=metal(0x202e43)
const ice=light(0x67deff),white=light(0xc7f1ff),gold=light(0xffac55)
const batches=new Map()
function add(material,g){
 if(!batches.has(material))batches.set(material,[])
 batches.get(material).push(g.index?g.toNonIndexed():g)
}
function band(mat,r,w,y,start=0,span=Math.PI*2){
 const g=new T.RingGeometry(r,r+w,Math.max(4,Math.ceil(span*24)),1,start,span)
 g.rotateX(y>3?Math.PI/2:-Math.PI/2).translate(0,y,0)
 add(mat,g)
}
function wall(mat,r,base,h,start=0,span=Math.PI*2){
 const g=new T.CylinderGeometry(r,r,h,Math.ceil(span*28),1,true,start,span)
 // Face the interior.
 g.scale(-1,1,1).translate(0,base+h/2,0)
 add(mat,g)
}
band(seam,0,6.22,-.016)
band(deck,0,1.55,0)
band(trim,1.56,.03,0)
band(seam,0,6.22,4.76)
for(let i=0;i<32;i++){
 const a=i*Math.PI/16,s=Math.PI/16
 band(deck,1.61,2.28,0,a+.002,s-.004)
 band(plate,3.91,2.25,0,a+.002,s-.004)
 band(i%8===0?gold:ice,3.93,.028,.004,a+.023,s-.046)
 band(plate,2.42,3.62,4.74,a+.003,s-.006)
 band(white,4.4,.13,4.728,a+.01,s-.02)
 band(trim,4.57,.09,4.728,a+.006,s-.012)
 band(ice,2.46,.06,4.72,a+.012,s-.024)
}
wall(seam,6.18,0,4.77,Math.PI/12,Math.PI*2/3-Math.PI/12)
wall(seam,6.18,0,4.77,-Math.PI*2/3,Math.PI*2/3-Math.PI/12)
wall(plate,5.9,0,.56,Math.PI-viewportEdge,2*viewportEdge)
wall(ice,5.89,.49,.038,Math.PI-viewportEdge,2*viewportEdge)
band(trim,5.78,.43,.56,Math.PI/6,2*Math.PI/3)
wall(seam,5.86,4.17,.6)
wall(ice,5.85,4.24,.05)
band(trim,5.82,.4,4.17)
for(const s of [-1,1]){
 for(let i=0;i<9;i++)add(i===8?gold:ice,new T.BoxGeometry(.042,.006,.33).translate(s*.99,.005,1.08+i*.49))
}
for(const [material,geometries] of batches)shell.add(new T.Mesh(mergeGeometries(geometries),material))
batches.clear()
export default shell
