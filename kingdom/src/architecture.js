import * as T from 'three';

// One draw for each rigid shell, one for the hinged leaf and one for all its panes.
// Build every wall in the same local frame (+Z out), including the round houses.
const timber = 0x513425, iron = 0x25303a, brass = 0xe8b15c, stone = 0x827974;
const solid = new T.MeshLambertMaterial({vertexColors:true});
const glazing = new T.MeshLambertMaterial({
  color:0x9be8f7, emissive:0x254458, opacity:.24, transparent:true,
  depthWrite:false, side:T.DoubleSide, forceSinglePass:true
});
const {PI, sin, cos} = Math;
const sides = [-1,1];
const palettes = [
  // limewash, tiles, painted wood
  [0xffe4b2,0xad4934,0x1c6362], [0xf6c57d,0x336f72,0x91412c],
  [0xe5ae99,0x564361,0x502e45], [0xe2d6ba,0x397166,0x395744],
  [0xb49885,0x354253,0x712c21], [0xdb9464,0x7a392f,0x534037],
  [0x9fbbb2,0x49566d,0x3f4d63], [0xe7bd86,0x315c69,0x8f392e],
  [0xfde6bc,0x78394e,0x584475], [0xadd0c8,0x315074,0x205369],
  [0xd79679,0x773536,0x733223], [0xe3b27d,0x49644a,0x355743],
  [0xb5bf95,0x533f36,0x395044], [0xe2b7af,0x69445b,0x663647]
];

function batch() {
  const positions=[], colors=[], rgb=new T.Color();
  let s=0, c=1, offset=0;
  function face(angle=0, distance=0) {
    s=sin(angle); c=cos(angle); offset=distance;
  }
  function emit([x,y,z]) {
    positions.push(x*c+(offset+z)*s,y,(offset+z)*c-x*s);
    colors.push(rgb.r,rgb.g,rgb.b);
  }
  function quad(a,b,d,e,color) {
    rgb.set(color); emit(a);emit(b);emit(d);emit(a);emit(d);emit(e);
  }
  // Profiles are counterclockwise. The inside of each hole has an exposed reveal.
  function prism(profile,z,thickness,color,holes=[]) {
    const loops=[profile,...holes.map(h=>h.slice().reverse())];
    const front=[], back=[];
    for(const loop of loops) {
      const start=front.length;
      for(const [x,y] of loop) {
        front.push([x,y,z+thickness/2]);
        back.push([x,y,z-thickness/2]);
      }
      if(thickness) for(let j=0;j<loop.length;j++) {
        const a=start+j,b=start+(j+1)%loop.length;
        quad(back[a],back[b],front[b],front[a],color);
      }
    }
    const vectors=loops.map(loop=>loop.map(([x,y])=>new T.Vector2(x,y)));
    rgb.set(color);
    for(const [a,b,d] of T.ShapeUtils.triangulateShape(vectors[0],vectors.slice(1))) {
      emit(front[a]);emit(front[b]);emit(front[d]);
      if(thickness) { emit(back[d]);emit(back[b]);emit(back[a]); }
    }
  }
  function box(x,y,z,w,h,d,color,roll=0) {
    const profile=rect(0,0,w,h).map(([u,v])=>[x+u*cos(roll)-v*sin(roll),y+u*sin(roll)+v*cos(roll)]);
    prism(profile,z,d,color);
  }
  function beam(x,y,x2,y2,z,size,depth,color) {
    box((x+x2)/2,(y+y2)/2,z,Math.hypot(x2-x,y2-y),size,depth,color,Math.atan2(y2-y,x2-x));
  }
  function finish(name,parent,material=solid) {
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    if(material.vertexColors) geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,material);
    mesh.name=name; parent.add(mesh); return mesh;
  }
  return {face,box,beam,prism,quad,finish};
}

const rect=(x,y,w,h)=>[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]];
const circle=(x,y,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),y+r*sin(i*2*PI/n)]);
function arch(x,bottom,w,h,rise,steps=12) {
  if(!rise) return rect(x,bottom+h/2,w,h);
  const top=Array.from({length:steps+1},(_,j)=>[x+w/2*cos(j*PI/steps),bottom+h-rise+rise*sin(j*PI/steps)]);
  return [[x-w/2,bottom],[x+w/2,bottom],...top];
}

// A circular door with its bottom chord cut level with the floor.
function wheelDoor(wall,group,depth,paint) {
  const hinge=new T.Group(),leaf=batch(),r=1.21,y=1.09;
  hinge.name='Door hinge';
  hinge.position.set(-r,0,depth/2);
  group.add(hinge);
  function profile(x,radius,bottom) {
    const angle=Math.asin((y-bottom)/radius);
    return Array.from({length:33},(_,i)=>{
      const a=-angle+i*(PI+2*angle)/32;
      return [x+radius*cos(a),y+radius*sin(a)];
    });
  }
  const inset=profile(0,r,.075);
  wall.prism(profile(0,r+.11,.055),0,.23,timber,[inset]);
  leaf.prism(profile(r,r-.009,.09),0,.092,paint);
  for(const s of sides) {
    for(let j=-5;j<=5;j++) {
      const x=j*.21,half=Math.sqrt((r-.02)**2-x*x),bottom=Math.max(.1,y-half);
      leaf.box(r+x,(bottom+y+half)/2,s*.048,.012,y+half-bottom,.008,iron);
    }
    for(const dy of [-.54,.54]) {
      leaf.box(r,y+dy,s*.055,2.1,.1,.034,iron);
      for(const x of [-.93,-.53,.53,.93])leaf.prism(circle(r+x,y+dy,.031,8),s*.08,.024,brass);
    }
    leaf.prism(circle(r,y,.33,24),s*.072,.06,brass);
    leaf.prism(circle(r,y,.23,16),s*.104,.024,iron);

  }
  leaf.finish('Round door',hinge);
  return {hinge,inset};
}

function entry(wall,group,{id,depth,roundDoor,wheel},paint) {
  if(wheel)return wheelDoor(wall,group,depth,paint);
  const hinge=new T.Group(), leaf=batch();
  hinge.name='Door hinge'; hinge.position.set(-.85,0,depth/2); group.add(hinge);
  const rise=roundDoor?.72:id%3===0?.26:0, steps=roundDoor?14:2;
  const h=2.21+rise;
  const inset=arch(0,.07,1.7,h,rise,steps);
  wall.prism(arch(0,.055,1.90,h+.11,rise,steps),0,.245,timber,[inset]);
  // The movable leaf and wall opening use the same curve, including the planks.
  leaf.prism(arch(.85,.085,1.694,h-.02,rise,steps),0,.092,paint);
  for(const side of sides) {
    for(let j=1;j<8;j++) {
      const x=j*1.7/8, u=Math.abs(x-.85)/.85;
      const top=2.26+rise*(roundDoor?Math.sqrt(1-u*u):1-u);
      leaf.box(x,(top+.1)/2,.048*side,.012,top-.1,.008,iron);
    }
    for(const y of [.4,2.02]) {
      leaf.box(.84,y,side*.059,1.67,.105,.025,iron);
      for(const x of [.12,.48,1.18,1.55]) leaf.box(x,y,side*.08,.052,.052,.027,brass,PI/4);
    }
    leaf.box(1.44,1.18,side*.073,.17,.27,.046,iron);

    leaf.box(.85,1.42,.058*side,.37,.37,.03,iron,PI/4);
    leaf.box(.85,1.42,.078*side,.29,.29,.02,brass,PI/4);
    leaf.box(.85,1.42,.093*side,.2,.2,.02,paint,PI/4);
  }
  leaf.finish('Oak door',hinge);
  return {hinge,inset};
}

function windowBay(wall,glass,x,w,style,paint) {
  const round=style===0;
  const h=round?w:style===1?1.18:1.48;
  const y=1.15+h/2+(style%2)*.14;
  const rise=style===2?w*.43:0;
  const shape=pad=>round?circle(x,y,w/2+pad):arch(x,y-h/2-pad,w+pad*2,h+pad*2,rise);
  const opening=shape(0);
  glass.prism(opening,0,0,0xffffff);
  wall.prism(shape(.084),0,.217,timber,[shape(-.012)]);
  const cols=[2,3,2,1,2][style], rows=[2,2,1,2,3][style];
  for(let i=1;i<cols;i++) wall.box(x+w*(i/cols-.5),y,0,.047,h,.083,timber);
  for(let i=1;i<rows;i++) wall.box(x,y+h*(i/rows-.5),0,w,.048,.083,timber);
  if(round) {
    wall.box(x,y,0,.125,.125,.107,brass,PI/4);
  } else {
    wall.box(x,y-h/2-.076,.092,w+.3,.106,.225,stone);
    if(style===3 || style===1) {
      for(const side of sides) {
        const sx=x+side*(w/2+.2);
        wall.box(sx,y,.12,.194,h+.11,.07,paint);
        for(const sign of sides) wall.box(sx,y+sign*h*.31,.166,.21,.055,.035,iron);
      }
    }
  }
  return opening;
}

// Gable crests let players tell businesses apart even at street level.
function crest(wall,kind,y,paint) {
  wall.prism(circle(0,y,.59,8),.128,.11,brass);
  wall.prism(circle(0,y,.54,8),.193,.055,paint);
  const mark=(x,dy,w,h,a=0)=>wall.box(x,y+dy,.24,w,h,.045,0xffdda0,a);
  if(kind==='tavern') {
    mark(-.06,-.035,.4,.44);
    mark(-.06,.242,.47,.061);
    mark(.306,.007,.064,.266);
    for(const s of sides) mark(.214,.007+.107*s,.176,.06);
  } else if(kind==='shop') {
    mark(0,.022,.045,.51); mark(0,.189,.658,.056); mark(0,-.236,.285,.065);
    for(const s of sides) {
      mark(.263*s,.061,.026,.23);
      mark(.263*s,-.075,.21,.066);
    }
  } else if(kind==='smith') {
    mark(0,-.072,.112,.58,-.53); mark(.101,.15,.519,.206,-.53);
  } else {
    mark(.055,-.047,.123,.686,-.69);
    mark(-.119,.069,.225,.664,-.69);
    for(let j=0;j<5;j++) mark(-.36+j*.078,-.055+j*.096,.08,.08,.075);
  }
}

function lantern(wall,x) {
  wall.box(x,2.22,.23,.07,.065,.49,iron);
  wall.box(x,1.995,.382,.17,.313,.17,new T.Color(3.1,1.26,.28));
  for(const sign of sides) {
    wall.box(x,1.995+sign*.167,.382,.258,.055,.258,iron);
    wall.box(x+.071*sign,1.995,.469,.02,.31,.025,brass);
  }
  wall.box(x,2.177,.382,.131,.131,.129,iron,PI/4);
}

function facade(wall,glass,group,spec,palette,height) {
  const {id,width,depth,round,kind}=spec;
  const [plaster,,paint]=palette;
  const count=round?12:4;
  let door;
  for(let i=0;i<count;i++) {
    const offset=(i%2?width:depth)/2;
    const span=round?depth*Math.tan(PI/12):i%2?depth:width;
    const angle=i*2*PI/count;
    wall.face(angle,offset); glass.face(angle,offset);
    const holes=[];
    if(i===0) {
      const {hinge,inset}=entry(wall,group,spec,paint);
      holes.push(inset); door=hinge;
      lantern(wall,spec.wheel?1.45:round?.98:1.105);
      if(kind!=='home') lantern(wall,-1.105);
    }
    if(round) {
      if(i!==0 && i!==6 && i%3!==0) holes.push(windowBay(wall,glass,0,1.01,(id+i)%5,paint));
    } else {
      const outer=span/2;
      if(i%2===0) {
        const w=Math.min(1.50,(outer-1.75)*.89);
        const style=kind==='shop'?1:kind==='tavern'?4:(id+i)%5;
        for(const s of sides) holes.push(windowBay(wall,glass,s*(outer+1.11)/2,w,style,paint));
      } else {
        const n=1+(id+i)%3, spacing=(span-.26)/n;
        for(let k=0;k<n;k++) holes.push(windowBay(wall,glass,(k-(n-1)/2)*spacing,Math.min(1.34,spacing-.7),(id+i+2)%5,paint));
      }
      for(const s of sides) {
        wall.beam(s*(outer-.09),2.74,s*(outer-.93),height-.16,.087,.126,.085,timber);
        if(i%2===0 && outer>2.88 && !spec.wheel) wall.box(s*1.276,height/2,.077,.1,height,.098,timber);
      }
    }
    wall.prism(rect(0,height/2,span,height),0,.14,plaster,holes);
    wall.box(span/2-.025,height/2,0,.193,height,.235,timber);
    wall.box(0,height-.105,0,span,.215,.246,timber);
    // Break the plinth at the threshold.
    const segments=i===0?sides:[0];
    for(const side of segments) {
      const w=side?span/2-(spec.wheel?1.22:.87):span;
      if(w<.12) continue;
      const x=side*(span-w)/2;
      wall.box(x,.275,.013,w,.539,.187,stone);
      wall.box(x,.589,.026,w,.105,.22,timber);
    }
  }
  wall.face();
  return door;
}

export function buildShell(group,spec) {
  const {width,depth,round,id,kind,name}=spec;
  const palette=palettes[id], tiles=palette[1];
  const wall=batch(), glass=batch(), h=3.42+.12*(id%4);
  const hinge=facade(wall,glass,group,spec,palette,h);
  if(round) {
    // Circumscribe the floor and eaves about the same twelve wall planes.
    for(let i=0;i<12;i++) {
      const a=i*PI/6;
      wall.face(a);
      const r=depth/2, half=r*Math.tan(PI/12);
      wall.quad([-half,.08,r],[half,.08,r],[0,.08,0],[0,.08,0],timber);
      for(let tier=0;tier<5;tier++) {
        const radius=(r+.44)*(1-tier/5);
        const top=(r+.44)*(.8-tier/5);
        const v=radius*Math.tan(PI/12), u=top*Math.tan(PI/12);
        const y=h+tier*.45;
        wall.quad([-v,y,radius],[v,y,radius],[u,y+.48,top],[-u,y+.48,top],tiles);
        wall.box(0,y-.05,radius,2*v,.11,.055,timber);
      }
    }
    wall.face();
    wall.box(0,h+2.28,0,.18,.38,.18,brass);
  } else {
    wall.box(0,.04,0,width,.08,depth,timber);
    const rise=1.52+.23*(id%4), slope=Math.atan2(rise,width/2);
    for(const s of sides) {
      wall.prism([[-width/2,h],[width/2,h],[0,h+rise]],s*depth/2,.15,palette[0]);
      wall.box(s*width/4,h+rise/2,0,(width/2+.75)/cos(slope),.19,depth+.86,tiles,-s*slope);
      for(let j=1;j<=6;j++) {
        const x=(width/2+.3)*j/6;
        wall.box(s*x,h+rise-x*Math.tan(slope)+.115,0,.078,.07,depth+.88,tiles);
      }
    }
    wall.box(0,h+rise+.11,0,.23,.2,depth+.96,timber);
    if(kind!=='home') {
      wall.face(0,depth/2);
      crest(wall,kind,h+.58,palette[2]);
      wall.face();
    }
  }
  // An interior ceiling also seals the underside of the tiled roof.
  if(round) {
    for(let i=0;i<12;i++) {
      wall.face(i*PI/6);
      const x=depth/2*Math.tan(PI/12);
      wall.quad([x,h-.07,depth/2],[-x,h-.07,depth/2],[0,h-.07,0],[0,h-.07,0],timber);
    }
    wall.face();
  } else {
    wall.box(0,h-.06,0,width,.1,depth,timber);
    for(const s of sides) wall.box(0,h-.19,s*depth/4,width,.19,.16,timber);
  }
  wall.box(0,h+.48,-depth/2+.58,.79,2.93,.77,stone);
  wall.box(0,h+1.94,-depth/2+.58,.96,.2,.94,timber);
  wall.finish(name,group);
  glass.finish('Glass',group,glazing);
  const handle=batch();
  for(const s of sides){
    handle.prism(circle(0,0,.053,12),s*.12,.14,brass);
    handle.box(-.125,0,s*.18,.29,.043,.046,brass);
    handle.box(-.246,0,s*.16,.044,.048,.083,brass);
  }
  const lever=handle.finish('Lever',hinge);
  lever.position.set(spec.wheel?2.05:1.44,1.18,0);
  return hinge;
}
