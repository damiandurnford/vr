// Both sources drive the same WebXR joint mesh. The GLBs store sibling bones.
const finishes = [
  ['Porcelain','#d9ddd9','#e5eae4','#a6b6b6',0,.5],
  ['Tactical','#22292e','#394047','#ee893a',.15,.86],
  ['Cyberpunk','#e8f1fc','#263746','#00ebff',.28,.27],
  ['Industrial','#9b968b','#423c33','#ffbd37',.53,.43],
  ['Hologram','#685bd6','#378ac8','#56ffff',.1,.3],
  ['Stylized','#19b7ae','#363357','#ff9248',.06,.5],
  ['Biomechanical','#252e39','#10161d','#dfb671',.37,.38],
  ['Natural skin','#e6ae89','#d99a78','#eb9f87',0,.61]
]
function surface(mesh,index){
  const [name,base,secondary,accent,metalness,roughness]=finishes[index]
  const g=mesh.geometry, ids=g.attributes.skinIndex
  const colors=new THREE.BufferAttribute(new Float32Array(ids.count*3),3)
  const palette=[base,secondary,accent].map(c=>new THREE.Color(c))
  for(let i=0;i<ids.count;i++){
    const n=mesh.skeleton.bones[ids.getX(i)].name
    const part=/tip|distal/.test(n)?2:/intermediate|metacarpal/.test(n)?1:0
    const c=palette[part].clone()
    if(name==='Natural skin'){
      c.setRGB(0,0,0)
      for(let k=0;k<4;k++){
        const bone=mesh.skeleton.bones[ids.getComponent(i,k)].name
        const tone=/tip|distal/.test(bone)?2:/intermediate/.test(bone)?1:0
        c.add(palette[tone].clone().multiplyScalar(g.attributes.skinWeight.getComponent(i,k)))
      }
    }
    colors.setXYZ(i,c.r,c.g,c.b)
  }
  g.setAttribute('color',colors)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#fff'
  ctx.fillRect(0,0,256,256)
  if(name==='Natural skin'){
    const pores=ctx.createImageData(256,256)
    for(let i=0;i<pores.data.length;i+=4){
      const shade=244+Math.random()*11
      pores.data.set([shade,shade,shade,255],i)
    }
    ctx.putImageData(pores,0,0)
  }else if(index){
    ctx.strokeStyle=['','#777','#919191','#aaa','#424242','#bbb','#555'][index]
    ctx.lineWidth=[0,2,2,4,3,2,3][index]
    const step=[0,8,64,32,32,64,16][index]
    for(let x=-256;x<512;x+=step){
      ctx.beginPath()
      ctx.moveTo(x,0)
      ctx.lineTo(x+([1,3,6].includes(index)?256:0),256)
      if(index!==3){ctx.moveTo(0,x);ctx.lineTo(256,x)}
      ctx.stroke()
    }
  }
  const map=new THREE.CanvasTexture(canvas)
  map.wrapS=map.wrapT=THREE.RepeatWrapping
  map.repeat.set(3,3)
  mesh.material.map?.dispose()
  mesh.material.dispose()
  mesh.material=new THREE.MeshStandardMaterial({name,map,vertexColors:true,metalness,roughness,
    transparent:index===4,opacity:index===4?.68:1,depthWrite:index!==4,
    emissive:index===4?0x075569:0})
  if(name==='Natural skin')skinDetail(mesh)
}

function loadHand(side,rig,choice){
  const sign=side==='left'?1:-1
  const group=new THREE.Group()
  group.visible=false
  rig.add(group)
  let mesh,bones,chains,rest
  new THREE.GLTFLoader().load('./controllers/oculus-hands/v4/'+side+'.glb',gltf=>{
    group.add(gltf.scene)
    gltf.scene.traverse(o=>{if(o.isSkinnedMesh) mesh=o})
    mesh.frustumCulled=false
    bones=Object.fromEntries(mesh.skeleton.bones.map(b=>[b.name,b]))
    const w=bones.wrist, inv=w.quaternion.clone().invert()
    rest=new Map(mesh.skeleton.bones.map(b=>[b,{
      p:b.position.clone().sub(w.position).applyQuaternion(inv),
      q:inv.clone().multiply(b.quaternion)
    }]))
    chains=['thumb','index-finger','middle-finger','ring-finger','pinky-finger'].map((name,i)=>
      ['metacarpal','phalanx-proximal',...(i?['phalanx-intermediate']:[]),'phalanx-distal','tip']
        .map(s=>bones[name+'-'+s]))
    surface(mesh,choice())
  },undefined,console.error)
  const curl=[0,0,0,0,0]
  function draw(input,grip,joint,ms){
    group.visible=false
    if(!bones || !input) return
    if(input.hand){
      group.position.set(0,0,0)
      group.quaternion.identity()
      for(const b of mesh.skeleton.bones){
        const pose=joint(input,b.name)
        if(!pose) return
        b.position.copy(pose.transform.position)
        b.quaternion.copy(pose.transform.orientation)
      }
    }else{
      if(!grip) return
      group.quaternion.copy(grip.transform.orientation)
      group.position.set(0,-.035,.076).applyQuaternion(group.quaternion).add(grip.transform.position)
      group.rotateZ(sign*Math.PI/2)
      const pad=input.gamepad, buttons=pad?.buttons||[]
      const value=i=>Math.max(buttons[i]?.value||0,buttons[i]?.pressed?1:0)
      const contact=i=>buttons[i]?.touched||value(i)>0
      const squeeze=value(1), stick=pad?.axes||[]
      // XR-standard trigger, squeeze, touchpad, stick, A/X, B/Y, thumbrest.
      const thumb=[3,4,5,6,2].find(contact)
      const bend=thumb===undefined ? 0 : ({2:.35,3:.48,4:.64,5:.38,6:.78}[thumb]+.19*value(thumb))
      const target=[bend,Math.max(contact(0)?.25:0,value(0)),... [1,.97,.94].map(k=>Math.max(contact(1)?.15:0,squeeze*k))]
      const wrist=bones.wrist
      wrist.position.set(0,0,0)
      wrist.quaternion.identity()
      chains.forEach((chain,i)=>{
        curl[i]+=(target[i]-curl[i])*(1-Math.exp(-ms/38))
        const rot=new THREE.Quaternion()
        chain.forEach((b,k)=>{
          const bind=rest.get(b)
          b.position.copy(bind.p)
          if(k){
            const prev=chain[k-1]
            b.position.sub(rest.get(prev).p).applyQuaternion(rot).add(prev.position)
          }
          if(i) rot.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-[0,1.28,1.52,.85,0][k]*curl[i]))
          else {
            const dx=thumb===3?stick[2]||0:0, dy=thumb===3?stick[3]||0:0
            rot.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(
              -.2*curl[i]-.08*dy,sign*[.72,.54,.36,0][k]*curl[i]-.09*dx,
              -sign*.17*curl[i])))
          }
          b.quaternion.copy(rot).multiply(bind.q)
        })
      })
    }
    group.visible=true
  }
  return {draw,group,refresh(){if(mesh) surface(mesh,choice())}}
}

// Coordinates in millimetres relative to each finger's resting joint frame.
// Stored on the mesh so nail beds and folds follow the skinned vertices.
function skinDetail(mesh){
  const g=mesh.geometry, bones=mesh.skeleton.bones
  if(!g.attributes.fingerFrame){
    const frames=mesh.skeleton.boneInverses
    const attr=new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*4),4)
    const ends=new Map(), fingers=[]
    const joints=Object.fromEntries(bones.map((b,i)=>[b.name,i]))
    for(let i=0;i<attr.count;i++){
      const p=new THREE.Vector3().fromBufferAttribute(g.attributes.position,i).applyMatrix4(mesh.bindMatrix)
      const name=bones[g.attributes.skinIndex.getX(i)].name
      const f=name.split('-')[0]
      const prefix=f==='thumb'?'thumb':f+'-finger'
      const tip=joints[prefix+'-tip']
      if(tip===undefined){attr.setXYZW(i,0,0,90,50);continue}
      const v=p.clone().applyMatrix4(frames[tip]).multiplyScalar(1000)
      const jointZ=['proximal','intermediate','distal'].map(part=>joints[prefix+'-phalanx-'+part])
        .filter(k=>k!==undefined).map(k=>p.clone().applyMatrix4(frames[k]).z*1000)
      const bend=jointZ.reduce((a,b)=>Math.abs(a)<Math.abs(b)?a:b)
      const size=f==='thumb'?1.2:f==='pinky'?.83:1
      fingers[i]=tip
      ends.set(tip,Math.min(ends.get(tip)??Infinity,v.z/size))
      attr.setXYZW(i,v.x/size,v.y/size,v.z/size,bend)
    }
    // Measure from the end of each skinned fingertip, beyond its joint origin.
    fingers.forEach((tip,i)=>attr.setZ(i,attr.getZ(i)-ends.get(tip)))
    g.setAttribute('fingerFrame',attr)
  }
  const mat=mesh.material
  mat.bumpMap=mat.map
  mat.bumpScale=.00018
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec4 fingerFrame; varying vec4 digit;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n digit=fingerFrame;')
    shader.fragmentShader='varying vec4 digit;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float x=digit.x, z=digit.z;
      float dorsal=smoothstep(1.0,5.0,digit.y);
      float fold=abs(digit.w)+0.65*cos(x*.72);
      float tint=exp(-.03*fold*fold);
      float line=pow(.5+.5*cos(fold*3.6),5.0)*tint;
      diffuseColor.rgb*=vec3(1.,1.-.12*tint,1.-.11*tint)*(1.-.12*line);
      vec2 nailUV=abs(vec2(x/5.1,(z-6.4)/5.65));
      float edge=pow(dot(nailUV*nailUV,nailUV*nailUV),.25);
      float nail=dorsal*(1.-smoothstep(.91,1.04,edge));
      float rim=1.-smoothstep(1.2,2.6,z);
      vec3 polish=mix(vec3(.85,.48,.40),vec3(.99,.81,.69),rim);
      diffuseColor.rgb=mix(diffuseColor.rgb,polish,nail);
      diffuseColor.rgb*=1.-.18*dorsal*exp(-150.*(edge-1.05)*(edge-1.05));
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.32,nail);')
  }
}
