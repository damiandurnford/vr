import * as T from 'three'
import {OrbitControls} from '../kingdom/node_modules/three/examples/jsm/controls/OrbitControls.js'
const scene=new T.Scene(), camera=new T.PerspectiveCamera(43,1,.1,140)
const renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
import {mill} from './mill.mjs'
import {build} from './worlds.mjs'
import {VRButton} from '../kingdom/node_modules/three/examples/jsm/webxr/VRButton.js'
const params=new URLSearchParams(location.search)
const names={mill:'Willow Mill',space:'Space Station Approach',city:'City Wheel',fair:'The Fair',meadow:'The Meadow'}
const id=Object.hasOwn(names,params.get('scene'))?params.get('scene'):'mill'
const preview=params.has('preview')
document.body.classList.toggle('preview',preview)
document.querySelector('header').textContent=document.title=names[id]
document.querySelector('a').href='./#'+id
const controls=new OrbitControls(camera,renderer.domElement)
controls.maxPolarAngle=1.55
controls.maxDistance=55
controls.minDistance=2
controls.enableDamping=true
const rig=new T.Group()
scene.add(rig);rig.add(camera)
if(!preview&&navigator.xr && await navigator.xr.isSessionSupported('immersive-vr').catch(()=>false)){
 renderer.xr.enabled=true
 document.body.append(VRButton.createButton(renderer))
 renderer.xr.addEventListener('sessionstart',()=>{
  if(auto && world.ride)reset()
  rig.position.copy(camera.position);rig.position.y-=1.6
  rig.rotation.y=camera.rotation.clone().reorder('YXZ').y
  camera.position.set(0,0,0);camera.rotation.set(0,0,0)
 })
 renderer.xr.addEventListener('sessionend',()=>{rig.position.set(0,0,0);rig.rotation.y=0;reset()})
}
function resize(){
 renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight
 if(preview&&camera.aspect>1.2)camera.setViewOffset(innerWidth,innerHeight,-innerWidth*.19,0,innerWidth,innerHeight)
 else camera.clearViewOffset()
 camera.updateProjectionMatrix()
}
onresize=resize;resize()
const world=id==='mill'?{eye:[12,8,20],target:[-1,3.6,2.6],tick:await mill(scene)}:build(id,scene)
let start,auto
function reset(){
 start=performance.now()
 auto=true
 controls.target.set(...world.target)
 camera.position.set(...world.eye).sub(controls.target).multiplyScalar(Math.max(1,Math.min(2,1.35/camera.aspect))).add(controls.target)
 controls.update()
}
reset()
controls.addEventListener('start',()=>auto=false)
document.querySelector('button').onclick=reset
renderer.setAnimationLoop(ms=>{
 const t=Math.max(0,(ms-start)/1000)
 world.tick(t)
 if(renderer.xr.isPresenting && auto && world.ride){
  world.ride(t,rig,controls.target,false)
  rig.position.y-=1.6
 }else if(!renderer.xr.isPresenting){
  if(auto)world.ride?.(t,camera,controls.target,preview)
  controls.update()
 }
 renderer.render(scene,camera)
})

if(id==='meadow'&&!preview){
 const toggle=document.createElement('button')
 toggle.style.cssText='top:calc(4% + 52px);bottom:auto'
 toggle.textContent='Brook sound · Off'
 document.body.append(toggle)
 let audio
 toggle.onclick=async()=>{
  if(!audio){
   audio=new AudioContext()
   const noise=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   const water=audio.createBufferSource()
   water.buffer=noise;water.loop=true
   for(const hz of [320,760,1340,2100]){
    const filter=audio.createBiquadFilter(),level=audio.createGain()
    filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=hz/110
    level.gain.value=.12
    const ripple=audio.createOscillator(),depth=audio.createGain()
    ripple.frequency.value=hz/550;depth.gain.value=hz*.22
    ripple.connect(depth).connect(filter.frequency);ripple.start()
    water.connect(filter).connect(level).connect(audio.destination)
   }
   water.start();await audio.resume()
  }else if(audio.state==='running')await audio.suspend()
  else await audio.resume()
  toggle.textContent='Brook sound · '+(audio.state==='running'?'On':'Off')
 }
}
