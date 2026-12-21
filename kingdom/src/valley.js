import * as T from 'three';

// North runs along -Z. Coordinates here use positive distance north.
export const towns=[{name:'Brackenford',x:-22,z:-66},{name:'Mistwatch',x:32,z:-111}];
const trails=[
  [[0,25],[0,40],[-4,46],[-22,51],[-22,66],[-22,80],[-13,85],[0,87],[22,87],[32,95],[32,111],[29,125],[20,140]],
  [[-4,46],[2,56],[0,73],[0,87]],
  [[-22,66],[-42,68],[-50,85],[-40,102],[-22,111],[-15,128]],
  [[32,111],[54,111],[60,87],[46,82],[22,87]]
];
const river=d=>12+3*Math.sin((d-87)*.092);
const lake=(x,d)=>Math.hypot((x+37)/23,(d-130)/21);
function water(x,d) {
  return lake(x,d)<1 || Math.hypot(x-47,d-59)<12 || Math.abs(x-river(d))<3.25;
}
function pathDistance(x,d) {
  let nearest=Infinity;
  for(const path of trails) for(let i=1;i<path.length;i++) {
    const [a,b]=path[i-1],dx=path[i][0]-a,dy=path[i][1]-b;
    const t=T.MathUtils.clamp(((x-a)*dx+(d-b)*dy)/(dx*dx+dy*dy),0,1);
    nearest=Math.min(nearest,Math.hypot(x-a-dx*t,d-b-dy*t));
  }
  return nearest;
}
const bridge=(x,d)=>x>6 && x<18 && Math.abs(d-87)<1.95;
function terrain(x,d) {
  const edge=T.MathUtils.smoothstep(Math.abs(x),56,91)+T.MathUtils.smoothstep(d,144,174);
  return edge*(7+2*Math.sin(x*.23)+3*Math.cos(d*.2));
}
export function createValley(scene) {
  const root=new T.Group(); root.name='The North Road'; scene.add(root);
  let seed=7329;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const grass=new T.ConeGeometry(1,1,3,1,true), grassCells=new Map();
  const batches=new Map(), dummy=new T.Object3D(),solids=[],surfaces=[];
  const cube=new T.BoxGeometry(),pine=new T.ConeGeometry(1,1,8),rock=new T.IcosahedronGeometry(1,0);
  function add(g,x,y,d,w,h,l,color,rx=0,ry=0,rz=0) {
    const batch=g===grass?grassCells:batches;
    const key=g===grass?Math.floor(x/32)+','+Math.floor(d/32):g;
    if(!batch.has(key)) batch.set(key,[]);
    dummy.position.set(x,y,-d); dummy.scale.set(w,h,l);
    dummy.rotation.set(rx,ry,rz); dummy.updateMatrix();
    batch.get(key).push([dummy.matrix.clone(),new T.Color(color)]);
  }
  const box=(...args)=>add(cube,...args);
  function block(x,d,w,l){solids.push({x,d,w:w/2,l:l/2});}
  // Vertex-tinted meadow with eroded banks. A single water plane shows through the cutouts.
  const ground=new T.PlaneGeometry(184,150,184,150);
  ground.rotateX(-Math.PI/2); ground.translate(0,0,-101);
  const pos=ground.attributes.position, colors=[];
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),d=-pos.getZ(i), wet=water(x,d), road=pathDistance(x,d);
    const patch=Math.sin(x*.23+d*.12)*Math.cos(d*.17);
    const c=new T.Color(wet?0x457777:road<1.8+rand()*.55?0xb19768:road<2.85?0x968858:patch>.3?0x879855:patch<-.4?0x496943:0x6f844f);
    c.multiplyScalar(.85+rand()*.24);
    colors.push(c.r,c.g,c.b);
    pos.setY(i,terrain(x,d)+(wet?-.75:road<2?0:rand()*.054));
  }
  ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals();
  const land=new T.Mesh(ground,new T.MeshStandardMaterial({vertexColors:true,flatShading:true}));
  land.receiveShadow=true; root.add(land);surfaces.push(land);
  const lakeMesh=new T.Mesh(new T.PlaneGeometry(165,150),new T.MeshStandardMaterial({color:0x298b9e,roughness:.25}));
  lakeMesh.rotation.x=-Math.PI/2; lakeMesh.position.set(0,-.112,-101); root.add(lakeMesh);surfaces.push(lakeMesh);
  const waves=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0x90d4cd}),500);
  for(let i=0;i<500;i++) {
    const d=28+rand()*143, x=river(d)+(rand()-.5)*4.6;
    dummy.position.set(i%3 ? x:-37+(rand()-.5)*32,-.106,i%3 ? -d:-130+(rand()-.5)*22);
    dummy.rotation.set(0,rand()*.18,0);dummy.scale.set(.16+rand()*.8,.005,.025+rand()*.05);
    dummy.updateMatrix();waves.setMatrixAt(i,dummy.matrix);
  }
  root.add(waves);
  // Overlapping snow caps, a low foothill belt and a distant high ridge.
  for(let i=0;i<82;i++) {
    const a=i*2.4, x=Math.sin(a)*(123+rand()*42),d=92+Math.cos(a)*(119+rand()*45);
    const h=22+rand()*54,r=22+rand()*37, snow=.18+rand()*.24;
    const spin=rand()*3;
    add(pine,x,h*.5-5,d,r,h,r*.87,i%2?0x536579:0x677b88,0,spin);
    add(pine,x,h*(1-snow/2)-4.8,d,r*snow+.5,h*snow,r*.87*snow+.5,0xe5eded,0,spin);
  }
  for(let i=0;i<20;i++) box(6.3+i*.6,.05,87,.57,.18,4.4,i%2?0x7b4e34:0x986a43);
  for(const d of [84.95,89.05]) {
    box(12,.92,d,12,.13,.15,0x583922);block(12,d,12,.14);
    for(let x=6;x<=18;x+=2) box(x,.44,d,.2,1.27,.2,0x60442e);
  }
  function house(x,d,sign,i) {
    const roof=[0x435462,0x864739,0x355453,0x664734][i%4], timber=0x503425;
    box(x,1.6,d,6,3.2,6,i%2?0xbea474:0xe0cba3);
    box(x,.35,d,6.2,.7,6.2,0x62665d);block(x,d,6.2,6.2);
    for(const s of [-1,1]){
      box(x,3.98,d+s*1.78,7.35,.29,4.52,roof,-s*.63);
      box(x,2.92,d+s*3.02,6.5,.23,.25,timber);
      box(x,1.75,d+s*3.04,1.25,1.2,.12,0xf4b455);
      for(const k of [-1,1]) box(x+k*2.98,1.62,d+3*s,.24,3.25,.24,timber);
    }
    for(let j=0;j<11;j++) box(x,3.23+j*.2,d,6.07,.205,6.3-j*.56,j%2?0x90583a:0x744129);
    box(x-1,4.86,d+1.6,.76,2.3,.72,0x706c67);
    box(x-1,6.05,d+1.6,.94,.22,.92,0x494341);
    const face=x+sign*3.06;
    box(face,1.22,d,.2,2.45,1.45,timber);
    for(const side of [-1,1]){
      box(face,1.72,d+side*2,.15,1.38,1.25,timber);
      box(face+sign*.09,1.7,d+side*2,.08,1.16,1.02,0xffbb51);
      box(face+sign*.15,1.7,d+side*2,.07,1.2,.09,timber);
      box(face+sign*.15,1.7,d+side*2,.07,.1,1.1,timber);
    }
    box(face+sign*.16,1.2,d+.47,.12,.14,.14,0xf4ca61);
    box(face+sign*.1,3,d,.15,.26,6.35,timber);
  }
  for(const [i,town] of towns.entries()){
    for(const s of [-1,1]) for(const j of [-1,0,1]) {
      if(j===0 && s===(i===0?-1:1)) continue;
      house(town.x+s*8,-town.z+j*9,-s,i*2+j+1+(s>0?1:0));
    }
    const x=town.x+(i?5:-5),d=-town.z;
    for(const s of [-1,1]) box(x,1.15,d+1.8*s,.19,2.3,.19,0x62402c);
    for(let j=0;j<9;j++) box(x,2.32,d-1.8+.45*j,3,.16,.46,j%2?0xacc9b3:0x307576,0,0,.12);
    box(x,.48,d,1,.96,3.6,0x895a39);block(x,d,1,3.6);
    for(let j=0;j<32;j++) add(rock,x+rand()*.75-.38,1.04,d+rand()*3-1.5,.13,.12,.12,j%3?0xb9331d:0xe5ad27);
  }
  for(let i=0;i<1250;i++){
    const x=rand()*177-88,d=30+rand()*140;
    if(water(x,d)||pathDistance(x,d)<3.55||towns.some(t=>Math.abs(x-t.x)<13 && Math.abs(d+t.z)<16)) continue;
    const y=terrain(x,d),h=3+rand()*7;
    if(i%7===0) {
      add(rock,x,y+.16,d,h*.23,h*.16,h*.19,0x747b72,rand(),rand());block(x,d,h*.34,h*.34);continue;
    }
    const birch=i%6===0;
    box(x,y+h*.25,d,.25,h*.56,.25,birch?0xcac8a7:0x593c2c);
    block(x,d,.4,.4);
    if(birch) {
      for(let j=0;j<3;j++) add(rock,x+rand()-.5,y+h*(.54+.14*j),d+rand()-.5,h*.19,h*.235,h*.17,j===0?0xa27c28:0xe4b541,0,rand());
    } else {
      for(let j=0;j<3;j++) {
        const r=h*(.24-j*.045);
        add(pine,x,y+h*(.47+.18*j),d,r,h*.51,r,[0x163f38,0x235447,0x326851][j],0,rand());
      }
    }
  }
  for(let i=0;i<4000;i++) {
    const x=rand()*133-66,d=27+rand()*125;
    if(water(x,d)||pathDistance(x,d)<2) continue;
    const y=terrain(x,d);
    for(let j=-1;j<=1;j++) add(grass,x+j*.08,y+.12,d,.065,.21+rand()*.26,.066,i%15===0?0xada2f7:0x73853b,0,0,j*.38);
  }
  const tufts=[];
  for(const [key,parts] of grassCells){
    const [x,d]=key.split(',').map(Number);
    const mesh=new T.InstancedMesh(grass,new T.MeshBasicMaterial({side:T.DoubleSide}),parts.length);
    parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    root.add(mesh);tufts.push({mesh,x:32*x+16,z:-32*d-16});
  }
  for(const [g,parts] of batches){
    const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({flatShading:true}),parts.length);
    parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    root.add(mesh);surfaces.push(mesh);
  }
  return {
    towns,surfaces,
    floorHeight(x,z){return bridge(x,-z)?.14:terrain(x,-z);},
    blocked(x,z,feet,r=.27) {
      const d=-z;
      if(d<26.1+r && Math.abs(x)>2.5-r || Math.abs(x)>85-r || d>165-r) return true;
      if(!bridge(x,d) && water(x,d) || terrain(x,d)>feet+.23) return true;
      return solids.some(b=>Math.abs(x-b.x)<b.w+r && Math.abs(d-b.d)<b.l+r);
    },
    update(time,head){
      waves.position.z=Math.sin(time*.0007)*.42;
      for (const t of tufts) t.mesh.visible=Math.hypot(t.x-head.x,t.z-head.z)<48;
    }
  };
}
