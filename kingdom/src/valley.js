import {createMarket} from './market.js';
import {createMarches} from './marches.js';
import {createSettlement} from './settlement.js';
import * as T from 'three';

// North runs along -Z. Coordinates here use positive distance north.
export const towns=[{name:'Brackenford',x:-22,z:-66},{name:'Mistwatch',x:32,z:-111}];
export const trails=[
  [[0,25],[0,40],[-4,46],[-22,51],[-22,66],[-22,80],[-13,85],[0,87],[22,87],[32,95],[32,111],[29,125],[20,140],[20,145]],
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
  if(d>=142&&Math.abs(x-20)<6)return 0;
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
  const waves=new T.InstancedMesh(cube,new T.MeshLambertMaterial({color:0x90d4cd}),500);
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
    if(d>18)continue;
    const h=22+rand()*54,r=22+rand()*37, snow=.18+rand()*.24;
    // Clear the whole castle and its sight lines, including the widest bases.
    const spin=rand()*3, south=Math.min(d,-48-r);
    add(pine,x,h*.5-5,south,r,h,r*.87,i%2?0x536579:0x677b88,0,spin);
    add(pine,x,h*(1-snow/2)-4.8,south,r*snow+.5,h*snow,r*.87*snow+.5,0xe5eded,0,spin);
  }
  const settlement=createSettlement(root,towns,surfaces);
  const marches=createMarches(root,surfaces,add,box,block,pine,rock,rand,settlement);
  for(let i=0;i<20;i++) box(6.3+i*.6,.05,87,.57,.18,4.4,i%2?0x7b4e34:0x986a43);
  for(const d of [84.95,89.05]) {
    box(12,.92,d,12,.13,.15,0x583922);block(12,d,12,.14);
    for(let x=6;x<=18;x+=2) box(x,.44,d,.2,1.27,.2,0x60442e);
  }
  for(const [i,town] of towns.entries()){
    const x=town.x+(i?5:-5),d=-town.z;
    for(const s of [-1,1]) box(x,1.15,d+1.8*s,.19,2.3,.19,0x62402c);
    for(let j=0;j<9;j++) box(x,2.32,d-1.8+.45*j,3,.16,.46,j%2?0xacc9b3:0x307576,0,0,.12);
    box(x,.48,d,1,.96,3.6,0x895a39);block(x,d,1,3.6);
    // Preserve the seeded landscape after replacing the decorative produce.
    for(let j=0;j<64;j++)rand();
  }
  for(let i=0;i<1250;i++){
    const x=rand()*177-88,d=30+rand()*140;
    if(d>139&&Math.abs(x-20)<6||water(x,d)||pathDistance(x,d)<3.55||towns.some(t=>Math.abs(x-t.x)<13 && Math.abs(d+t.z)<23)) continue;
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
    if(d>142&&Math.abs(x-20)<5||water(x,d)||pathDistance(x,d)<2) continue;
    if(settlement.buildings.some(b=>Math.abs(x-b.group.position.x)<b.depth/2+.35 &&
      Math.abs(d+b.group.position.z)<b.width/2+.35))continue;
    const y=terrain(x,d);
    for(let j=-1;j<=1;j++) add(grass,x+j*.08,y+.12,d,.065,.21+rand()*.26,.066,i%15===0?0xada2f7:0x73853b,0,0,j*.38);
  }
  const tufts=[];
  for(const [key,parts] of grassCells){
    const [x,d]=key.split(',').map(Number);
    const mesh=new T.InstancedMesh(grass,new T.MeshLambertMaterial({side:T.DoubleSide}),parts.length);
    parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    root.add(mesh);tufts.push({mesh,x:32*x+16,z:-32*d-16});
  }
  for(const [g,parts] of batches){
    const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({flatShading:true}),parts.length);
    parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    root.add(mesh);surfaces.push(mesh);
  }
  const valley={
    towns,surfaces,settlement,market:createMarket(root,towns),passOpen:false,
    floorHeight(x,z){if(-z>=145&&-z<184&&Math.abs(x-20)<3)return .07;if(-z>=184||Math.abs(x)>90)return marches.floor(x,-z);return bridge(x,-z)?.14:terrain(x,-z);},
    blocked(x,z,feet,r=.27) {
      const d=-z;
      if(d>=144 && d<185 && Math.abs(x-20)<5){
        return Math.abs(x-20)>2.15-r || (d>144.8-r && marches.raised<.85);
      }
      if(d>=184 || Math.abs(x)>90) {
        if(marches.blocked(x,d,r)||settlement.buildings.some(b=>b.blocked(x,z,r)))return true;
        return solids.some(b=>Math.abs(x-b.x)<b.w+r && Math.abs(d-b.d)<b.l+r);
      }
      if(d>144&&Math.abs(x-20)<6)return true;
      if(d<26.1+r && Math.abs(x)>2.5-r || Math.abs(x)>85-r || d>165-r) return true;
      if(!bridge(x,d) && water(x,d) || terrain(x,d)>feet+.23) return true;
      return settlement.buildings.some(b=>b.blocked(x,z,r)) || solids.some(b=>Math.abs(x-b.x)<b.w+r && Math.abs(d-b.d)<b.l+r);
    },
    update(time,head,dt=0){
      settlement.update(dt,head);
      marches.update(time,dt,this.passOpen);
      waves.position.z=Math.sin(time*.0007)*.42;
      for (const t of tufts) t.mesh.visible=Math.hypot(t.x-head.x,t.z-head.z)<48;
    }
  };
  settlement.pathBlocked=(x,z)=>valley.blocked(x,z,0,.19);
  return valley;
}
