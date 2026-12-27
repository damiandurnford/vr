import * as T from 'three';
export const sides=['left','right'];
export const opposite=side=>side==='left'?'right':'left';
export const edgeColor={left:'#ffcf38',right:'#439bff'};
const sign=side=>side==='left'?-1:1;
export const packWidth=.52,packHeight=.44;

// All points are in XR reference space. The holder's palm sits at the edge midpoint.
export const foldedWidth=.15;
export function layOutPack(mesh,holder,point,rotation,width=packWidth){
  mesh.quaternion.copy(rotation);
  mesh.position.set(-sign(holder)*width/2,0,0).applyQuaternion(mesh.quaternion).add(point);
}
export function wristBinding(){
  let offset=null;
  return {
    reset(){offset=null;},
    track(wrist,initial){
      // WebXR orientations expose x/y/z/w. Three's multiply reads private fields.
      if(!wrist)return new T.Quaternion().copy(initial);
      offset??=new T.Quaternion().copy(wrist).invert().multiply(new T.Quaternion().copy(initial));
      return new T.Quaternion().copy(wrist).multiply(offset);
    }
  };
}

// A deliberate pull opens the pack. Closing needs a smaller span to avoid jitter.
export function packFold(){
  let folded=true,pulling=false,span=foldedWidth;
  return {
    start(closed){folded=closed;pulling=false;span=closed?foldedWidth:packWidth;},
    get folded(){return folded;},get pulling(){return pulling;},get span(){return span;},
    grab(){pulling=true;},
    stretch(distance){
      if(!pulling)return;
      span=T.MathUtils.clamp(distance,foldedWidth,packWidth);
      if(span>=.43)folded=false;
      if(span<=.21)folded=true;
    },
    release(){pulling=false;span=folded?foldedWidth:packWidth;}
  };
}

export function foldPanel(mesh,width){
  const p=mesh.geometry.attributes.position;
  const depth=Math.sqrt(Math.max(0,packWidth**2-width**2))/8;
  for(let i=0;i<p.count;i++){
    p.setX(i,(i%9/8-.5)*width);
    p.setZ(i,(i%9)%2?-depth:0);
  }
  p.needsUpdate=true;
}
export function packHit(mesh,side,point,width=packWidth){
  if(!point)return -1;
  const p=point.clone().sub(mesh.position).applyQuaternion(mesh.quaternion.clone().invert());
  if(Math.abs(p.z)>.065)return -1;
  if(Math.hypot(p.x-sign(side)*width/2,p.y)<.048)return 'handle';
  if(width<packWidth)return -1;
  if(p.y<-.15&&p.y>=-.22&&Math.abs(p.x)<.21)return 16+Math.floor((p.x+.21)/.14);
  const col=Math.floor((p.x+.21)/.105),row=Math.floor((.147-p.y)/.0735);
  return col>=0&&col<4&&row>=0&&row<4?row*4+col:-1;
}

export function paintPack(c,{items,coins,quick,hover,placed,health,page,notes,logPage}){
  c.fillStyle='#142925';c.fillRect(0,0,1040,880);
  c.strokeStyle='#bb9c63';c.lineWidth=6;c.strokeRect(7,7,1026,866);
  c.textAlign='center';
  function text(label,x,y,size,color='#fff1ca',width=850){
    c.fillStyle=color;c.font='bold '+size+'px Georgia';c.fillText(label,x,y,width);
  }
  const tabs=['Inventory','Quests','Help'];
  text(page?tabs[page]:'Inventory   '+items.length+' / 16',286,66,42);
  c.fillStyle='#472f2a';c.fillRect(570,33,360,39);
  c.fillStyle='#ac4339';c.fillRect(570,33,360*health/100,39);
  text('Health   '+health+' / 100',750,62,29);
  for(const side of sides){
    const x=side==='left'?0:1040;
    c.beginPath();c.arc(x,440,89,0,Math.PI*2);c.fillStyle=edgeColor[side];c.fill();
    text(side==='left'?'L':'R',x-sign(side)*38,455,42,'#182622');
    text((side==='left'?'Left':'Right')+' shoulder · '+(quick[side]||'Empty'),520+sign(side)*210,117,31,edgeColor[side],400);
  }
  if(page){
    const lines=[];
    for(const entry of notes){
      let line='';
      for(const word of entry.split(' ')){
        if((line+word).length>46){lines.push(line);line='';}
        line+=word+' ';
      }
      lines.push(line,'');
    }
    const count=Math.ceil(lines.length/12),start=logPage%count*12;
    lines.slice(start,start+12).forEach((line,i)=>text(line,520,194+i*43,32));
    text(count>1?'Grab text for next page   ·   '+(start/12+1)+' / '+count:'',520,716,27);
  }else for(let i=0;i<16;i++){
    const x=100+i%4*210,y=146+Math.floor(i/4)*147,item=items[i];
    c.fillStyle=i===hover?'#885e2d':item?'#304f49':'#1e3532';
    c.fillRect(x+4,y+4,202,139);
    if(!item)continue;
    const ready=sides.filter(s=>quick[s]===item&&items.indexOf(item)===i);
    text(item,x+105,y+70,34,'#fff1ca',190);
    text(item==='Torch'&&placed?'On wall':ready.length?'In reach':'Take',x+105,y+111,26,edgeColor[ready[0]]||'#bbd2bf',186);
  }
  tabs.forEach((tab,i)=>{
    c.fillStyle=hover===16+i?'#996635':page===i?'#98632b':'#294940';
    c.fillRect(105+i*280,755,270,83);
    text(tab,240+i*280,807,34);
  });
  text(coins+' gold',520,864,22);
}

export function createFood(rig){
  const group=new T.Group();group.visible=false;rig.add(group);
  function add(geo,color,y){
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,flatShading:true}));
    mesh.position.y=y;group.add(mesh);return mesh;
  }
  const apple=add(new T.IcosahedronGeometry(.047,2),0xc6331d,0);
  apple.scale.y=.93;
  add(new T.CylinderGeometry(.003,.004,.025,6),0x624024,.048).rotation.z=.25;
  const leaf=add(new T.OctahedronGeometry(.018),0x72a338,.053);
  leaf.scale.set(1,.25,.55);leaf.position.x=.016;leaf.rotation.z=.42;
  add(new T.IcosahedronGeometry(.043,1),0x9e5eca,0);
  add(new T.CylinderGeometry(.016,.019,.042,9),0xf3bd61,.043);
  add(new T.CylinderGeometry(.011,.009,.018,8),0x794523,.071);
  return {group,show(item,point){
    group.visible=!!point;
    if(!point)return;
    group.position.copy(point);
    group.children.forEach((m,i)=>m.visible=(i<3)===(item==='Apple'));
  }};
}

export function mapGrips(){
  const held=new Set();
  let primary;
  return {
    start(side){held.clear();held.add(side);primary=side;},
    update(points,down,fresh,pose){
      const left=held.has('left'),holder=left?'left':'right',other=opposite(holder);
      const edge=p=>new T.Vector3(-sign(p)*.15,0,0).applyQuaternion(pose.transform.orientation).add(points[p]);
      if(held.size===1&&points[holder]&&fresh[other]&&points[other]?.distanceTo(edge(holder))<.095)held.add(other);
      for(const side of held)if(!down[side]||!points[side])held.delete(side);
      if(!held.has(primary))return null;
      if(held.size===2&&points.left.distanceTo(points.right)>.82)held.delete(opposite(primary));
      const main=primary;
      const ends={...points};
      if(held.size===1)ends[opposite(main)]=edge(main);
      return {ends,main};
    }
  };
}

export function paintCover(c){
  c.fillStyle='#18302f';c.fillRect(0,0,300,880);
  c.strokeStyle='#d1af70';c.lineWidth=6;c.strokeRect(8,8,284,864);
  c.lineWidth=2;c.strokeRect(18,18,264,844);
  c.textAlign='center';c.fillStyle='#ffe5b2';c.font='bold 34px Georgia';
  c.fillText('INVENTORY',150,176);
  for(const side of sides){
    c.fillStyle=edgeColor[side];c.beginPath();
    c.arc(side==='left'?0:300,440,85,0,Math.PI*2);c.fill();
  }
  c.fillStyle='#ffe5b2';c.font='56px Georgia';c.fillText('↔',150,456);
  c.font='28px Georgia';c.fillText('Grab the edge',150,677);
  c.fillText('and pull',150,716);
}
