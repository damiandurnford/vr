import {edgeColor} from './pack.js';
import * as T from 'three';
import {sites,routes} from './journey.js';
import {trails} from './valley.js';

// Keep the survey, quest route and player pin in the same metre coordinate system.
export function drawAtlas(canvas,journey,position){
  const c=canvas.getContext('2d'),ink='#422c1a',gold='#deb970';
  canvas.width=1440;canvas.height=944;
  let seed=579;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const X=x=>720+3.23*x,Y=d=>880-3.14*d;
  function path(points,fill,stroke,width=2){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  function oval(x,y,a,b,color){
    c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function wash(x,y,r,color){
    const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function label(text,x,y,size=23,color=ink,italic=false){
    c.textAlign='center';c.font=(italic?'italic ':'')+'bold '+size+'px Georgia';
    c.lineJoin='round';c.lineWidth=6;c.strokeStyle='#f4deb0';c.strokeText(text,x,y);
    c.fillStyle=color;c.fillText(text,x,y);
  }
  function road(points,color='#a16b36',w=4){
    const line=points.map(([a,b])=>[X(a),Y(b)]);
    path(line,null,'#f6de9f',w+4);path(line,null,color,w);
  }
  function tree(x,y){
    const h=12+rand()*18;
    path([[x,y],[x,y-h]],null,ink,2);
    for(let j=0;j<2;j++){
      const t=y-h+j*h*.25;
      path([[x,t],[x+h*.32,t+h*.61],[x,t+h*.55],[x-h*.32,t+h*.61]],j?'#47654a':'#74834a','#354530',1.1);
    }
  }
  function peak(x,y,h){
    const a=x-h*.7,b=x+h*.72;
    path([[a,y],[x-6,y-h*.83],[x,y-h],[b,y],[x,y-6]],'#afa17f','#594837');
    path([[x,y-h],[x+4,y-h*.54],[x-5,y-10],[b,y]],'#776b5a');
    path([[x-15,y-h+22],[x,y-h],[x+17,y-h+24],[x+3,y-h+15],[x-4,y-h+22],[x-5,y-h+15]],'#fff4cf');
    for(let j=1;j<5;j++)path([[x+j*4,y-h+j*8],[x+j*4-4,y-h+j*8+9]],null,'#514635',1);
  }
  function town(x,d,name,castle=false){
    const a=X(x),b=Y(d);
    oval(a,b,37,9,'#6e502b66');
    for(const s of [-1,1,0]){
      const u=a+s*21,h=castle?35:20,v=b-h+(s?0:-7);
      path([[u-10,b],[u-10,v],[u+10,v],[u+10,b]],castle?'#aaa492':'#f1d59a',ink);
      path([[u-14,v],[u,v-17],[u+14,v]],castle?'#3d5660':'#a34424',ink);
      c.fillStyle=ink;c.fillRect(u-3,b-12,6,12);
      if(castle)c.fillRect(u-2,v+5,4,8);
    }
    label(name,a,b+24);
  }
  const paper=c.createRadialGradient(712,456,95,720,472,864);
  paper.addColorStop(0,'#f6e5b9');paper.addColorStop(.84,'#dfbf80');paper.addColorStop(1,'#906337');
  c.fillStyle=paper;c.fillRect(0,0,1440,944);
  c.globalAlpha=.16;
  for(let i=0;i<500;i++)wash(rand()*1440,rand()*944,18+rand()*85,i%2?'#b78437':'#f1d9a0');
  c.globalAlpha=1;
  for(let i=0;i<45000;i++){
    c.fillStyle=i%2?'#45281213':'#fff7ce38';c.fillRect(rand()*1440,rand()*944,rand()*3,1);
  }
  const seen=journey.seen;
  wash(710,580,310,'#93a662');
  if(seen.has('Eastern Marches'))wash(1150,242,304,'#a0ae64');
  if(seen.has('Western Woods'))wash(210,352,226,'#58714a');
  if(seen.has('South Fen'))wash(252,695,175,'#668d79');
  if(seen.has('Seabrook')){
    path([[1070,919],[1125,757],[1190,670],[1270,685],[1310,605],[1412,553],[1412,919]],'#629396','#3b6971',4);
    for(let i=0;i<85;i++){const a=1165+rand()*220,b=755+rand()*150;path([[a,b],[a+4,b+2],[a+10,b]],null,'#b6d2bf');}
  }
  for(let i=0;i<295;i++){
    const x=rand()*152-76,d=35+rand()*111;
    if(x> -9&&x<20||Math.hypot(x+37,d-130)<24)continue;
    tree(X(x),Y(d));
  }
  if(seen.has('Western Woods'))for(let i=0;i<300;i++)tree(80+rand()*276,254+rand()*265);
  if(seen.has('South Fen'))for(let i=0;i<60;i++)oval(122+rand()*258,583+rand()*207,5+rand()*16,4,'#467b77');
  oval(X(-37),Y(130),72,61,'#50848b');oval(X(-37),Y(130),67,56,'#78a5a1');
  oval(X(47),Y(59),36,35,'#51888d');
  road(Array.from({length:28},(_,i)=>[12+3*Math.sin((i*5-62)*.092),25+i*5]),'#51888d',13);
  for(const trail of trails)road(trail);
  for(let j=0;j<2;j++){
    for(let i=0;i<15;i++)peak(427+i*40+rand()*11,346+j*31+rand()*14,48+rand()*53);
    for(const s of [-1,1])for(let i=0;i<14;i++)peak(720+s*(289+j*22)+rand()*19,378+i*31,38+rand()*39);
  }
  if(journey.map){
    c.setLineDash([6,9]);c.lineCap='round';
    road([[32,111],[29,125],[20,140],[20,185]],'#a12e1c',6);c.setLineDash([]);
    label('Hidden Passage',X(20),Y(155),22);
  }
  if(journey.stage>=4){
    road(routes[0].slice(0,4));
    if(seen.has('Ravenfield'))road(routes[0].slice(3,6));
    if(seen.has('Ancient Ruins'))road(routes[0].slice(5));
    road(routes[1].slice(0,seen.has('Western Woods')?undefined:5));
  }
  town(-22,66,'Brackenford');town(32,111,'Mistwatch');town(0,12,'Dawnwatch',true);
  if(journey.stage>=1){
    oval(X(40),Y(129),8,8,'#97331b');label('Moon Lodge',909,Y(129)-9,18);
    const u=X(40),v=Y(129);
    path([[u-12,v+6],[u-12,v-9],[u-8,v-14],[u+8,v-14],[u+12,v-9],[u+12,v+6]],'#92511f',ink);
    path([[u-12,v-5],[u+12,v-5]],null,'#ffc448',3);
  }
  for(let j=-4;j<=4;j++){
    c.fillStyle=j%2?'#754623':'#b37c3d';
    c.fillRect(X(12)+j*4,Y(87)-7,4,14);
  }
  label('Timber Bridge',X(12),Y(87)+25,18);
  label('Mirror Lake',X(-37),Y(130),18,'#244b56',true);
  for(const [name,x,d] of [['Western Woods',-153,170],['South Fen',-147,58],['Eastern Marches',112,238]]){
    label(seen.has(name)?name:'⁕   Uncharted   ⁕',X(x),Y(d),seen.has(name)?33:22,seen.has(name)?ink:'#987546',true);
  }
  for(const name of ['Ravenfield','Seabrook','Highmarket'])if(seen.has(name))town(...sites[name],name,name==='Ravenfield');
  if(seen.has('Ancient Ruins')){
    for(let i=0;i<4;i++){const x=X(150)+i*13-20,y=Y(144);c.fillStyle='#625c49';c.fillRect(x,y-34+i*4,8,34-i*4);}
    label('Ancient Ruins',X(150),Y(144)+24);
  }
  if(seen.has('Seabrook')){
    const x=X(176),y=Y(65);
    path([[x-6,y],[x-3,y-35],[x+3,y-35],[x+6,y]],'#fdf0c5',ink);
    path([[x-6,y-26],[x+6,y-26]],null,'#b03920',6);
    oval(x,y-37,6,6,'#ffc64f');
    for(const side of [-1,1]){
      const a=x-52+side*35,b=y+48;
      path([[a-19,b],[a+18,b],[a+10,b+9],[a-11,b+9]],'#84512f',ink);
      path([[a,b],[a,b-27],[a-15,b-3]],'#fff1cf',ink);
    }
  }
  if(seen.has('Eastern Marches')){
    for(let j=0;j<10;j++){
      const x=X(65)+j*8;
      path([[x,Y(204)],[x+9,Y(197)]],null,j%2?'#8b7130':'#cbaa54',6);
    }
  }
  for(const x of [360,720,1080]){
    const g=c.createLinearGradient(x-20,0,x+20,0);g.addColorStop(0,'#0000');g.addColorStop(.49,'#582e111c');g.addColorStop(.51,'#fff6d447');g.addColorStop(1,'#fff0');
    c.fillStyle=g;c.fillRect(x-20,0,40,944);
  }
  for(const pad of [13,20,29]){c.lineWidth=pad===20?5:2;c.strokeStyle='#664320';c.strokeRect(pad,pad,1440-2*pad,944-2*pad);}
  c.save();c.translate(1325,131);
  for(let i=0;i<8;i++){
    const l=i%2?32:56;
    path([[0,-l],[8,0],[-8,0]],gold,ink);path([[0,-l],[8,0],[0,0]],ink);c.rotate(Math.PI/4);
  }
  c.restore();label('N',1325,68,21);
  label('The Lost Kingdom',248,103,43);
  label(journey.map?'Alden’s chart':'Survey of the valley',248,141,25,ink,true);
  label('◆  You are here',174,870,22,'#8c281c');
  const x=X(position.x),y=Y(-position.z);
  oval(x,y,16,16,'#fff1b9');path([[x,y-15],[x+12,y],[x,y+15],[x-12,y]],'#b72919',ink,2);
}

// Accordion folds preserve the width of each paper leaf as the hands come together.
export function createPaper(rig,canvas){
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const geo=new T.PlaneGeometry(1,1,8,1),p=geo.attributes.position;
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));
  rig.add(mesh);mesh.visible=false;mesh.frustumCulled=false;
  const tabs=['left','right'].map((side,i)=>{
    const tab=new T.Mesh(new T.CircleGeometry(.044,24,i?Math.PI/2:-Math.PI/2,Math.PI),
      new T.MeshBasicMaterial({color:edgeColor[side],side:T.DoubleSide,depthTest:false}));
    tab.renderOrder=5;mesh.add(tab);return tab;
  });
  return {mesh,texture,update(balls,pose){
    const grip=side=>balls.hands[side]?.pinchPoint??balls.hands[side]?.center??balls.controllers[side]?.center;
    const l=grip('left'),r=grip('right');
    mesh.visible=!!(l&&r);if(!mesh.visible)return;
    mesh.position.copy(l).lerp(r,.5);
    const x=r.clone().sub(l),width=T.MathUtils.clamp(x.length(),.08,.68);
    if(x.lengthSq()<.001){mesh.visible=false;return;}
    x.normalize();
    const eye=new T.Vector3().copy(pose.transform.position).sub(mesh.position);
    const y=eye.cross(x).normalize(),z=x.clone().cross(y);
    mesh.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
    tabs[0].position.set(-width/2,0,.003);
    tabs[1].position.set(width/2,0,.003);
    const fold=Math.sqrt(.68**2-width**2)/8;
    for(let i=0;i<p.count;i++)p.setXYZ(i,(i%9/8-.5)*width,(i<9?1:-1)*.223,(i%9)%2?fold:0);
    p.needsUpdate=true;
  }};
}
