import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:960,height:540}})
 p.on('pageerror',console.error)
 await p.route('**/main.js',route=>route.fulfill({contentType:'application/javascript',body:''}))
 await p.goto('http://127.0.0.1:8080')
 await p.evaluate(async()=>{
 const T=await import('three'),{bridge,world,batchArchitecture}=await import('./world.js')
 const {cosmos}=await import('./sky.js')
 const doors=bridge()
 batchArchitecture()
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(59,16/9,.03,250)
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 renderer.setSize(960,540)
 document.body.replaceChildren(renderer.domElement)
 const sun=new T.DirectionalLight(0xfff1dd,2.5)
 sun.position.set(4,7,3)
 scene.background=new T.Color(0x051024)
 scene.add(cosmos(),world,sun,new T.HemisphereLight(0xc9e4ff,0x556699,2))
 window.view=(x,y,z,a,b,c)=>{
 doors.forEach((d,i)=>d.position.x=i?2:-2)
 cam.position.set(x,y,z)
 cam.lookAt(a,b,c)
 renderer.render(scene,cam)
 }
 })
 for(const [name,...args] of [['bridge',0,2.3,3.35,0,1.62,-1.6],['aft',0,2,-.88,0,2,5],['helm',.49,1.54,-3.41,1.75,1.44,-2.47],['officer',-.61,1.54,-3.4,-1.75,1.44,-2.47],['overhead',0,1.55,1.25,0,4.5,0],['viewport',0,1.65,0,0,1.6,-5],['chair',-.65,1.28,-.87,-1.94,.71,.9],['lift',0,1.52,3.1,0,1.52,6],['comms',-.55,1.72,-1.98,-2.25,1.23,-3.17]]){
 await p.evaluate(args=>window.view(...args),args)
 await p.screenshot({path:'assets/bridge/'+name+'.jpg',quality:92})
 }
}finally{await browser.close()}
