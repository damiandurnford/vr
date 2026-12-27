import {walkTo} from './footpaths.js';
import {readingTime} from './greeting.js';
import {routine,retireHunter} from './routines.js';
import {createJourney,sites} from './journey.js';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const sphere=new T.IcosahedronGeometry(1,1);
const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.87,flatShading:true});
// Bake rigid details into a single mesh for each moving part.
function build(parent,x=0,y=0,z=0) {
  const list=[];
  function part(color,x,y,z,w,h,d,tilt=0,shape=sphere,roll=0){
    const g=shape.index ? shape.toNonIndexed() : shape.clone();
    g.deleteAttribute('uv');g.scale(w,h,d);g.rotateX(tilt);g.rotateZ(roll);g.translate(x,y,z);
    const rgb=new T.Color(color),attr=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    for(let i=0;i<attr.count;i++) attr.setXYZ(i,rgb.r,rgb.g,rgb.b);
    g.setAttribute('color',attr);list.push(g);
  }
  function finish(){
    const obj=new T.Mesh(mergeGeometries(list),cloth);
    obj.castShadow=true;parent.add(obj);obj.position.set(x,y,z);
    list.forEach(g=>g.dispose());return obj;
  }
  return {part,finish};
}
const names=['Una','Fenna','Roan','Mara','Oren','Elin','Bryn','Asta','Tor','Runa','Dag','Iris','Kell','Freya','Ivar','Linn','Edda','Alden','Nessa','Sorin','Maeve','Hale','Rune'];
const lines=[
  ['Hunter','Three wolves stalk the fork. Bring them down and return to me. Aim when the ring turns green.'],
  ['Weaver','See that gold on my hem? Birch bark from across the river. We dye the yarn here in autumn.'],
  ['Smith','The guard on your blade is brass. Strike twice to down a wolf, or bash it with a shield first.'],
  ['Courier','Will you take my letter to Runa in Mistwatch? Cross the timber bridge and follow the north road.'],
  ['Fisher','Take the west path past our market. It curls around the shore of Mirror Lake.'],
  ['Shopkeeper','A warm oatcake for the road? Rest here for a moment.'],
  ['Warden','The old trail beyond the bridge splits at the pines. Keep left for Mistwatch.'],
  ['Innkeeper','Welcome to the Copper Hart. Sit by the fire and try our warm spiced cider.'],
  ['Orchard keeper','Meet me behind the striped market stall for an apple. A coin buys a full recovery.'],
  ['Archivist','Have you met Mara in Brackenford? I have been waiting for news from her.'],
  ['Healer','Take this starwort salve. It will soothe those bites before you head back into the hills.'],
  ['Innkeeper','Come in from the wind. Warm broth and a seat by the fire are yours.'],
  ['Shepherd','The wolves chase anything that runs. Stand your ground and face them with a shield.'],
  ['Shopkeeper','There is a verse for every traveller on this road. What shall yours be?'],
  ['Carpenter','I laid the last board of the bridge. The high water nearly took my hammer.'],
  ['Scout','The road east loops south to the smaller lake. Watch the trees at the bend.'],
  ['Fruit seller','Look for me at the striped market stall. A fresh apple will restore your health.']
];
function villager(scene,i,x,z) {
  const group=new T.Group();scene.add(group);group.position.set(x,0,z);
  const woman=i===0||i===16||i===18||(i%2===1&&i!==17), skin=[0xc78d69,0xe3af8d,0x965f45,0xd99b73][(i*5+Math.floor(i/3))%4];
  const dress=[0x2a5954,0x9d394e,0x244160,0x386477,0x43453b,0x74446d,0x304336,0x8d5032,0x34505a][i%9];
  const hair=i===17?0xe3d8be:[0x422419,0xa34622,0x271c1b,0xd7a553,0x67412e,0x302535,0x777370][i%7];
  const belt=0x442a24, trim=0xe6b562, bare=woman && i!==0;
  const body=build(group),p=body.part,boots=[];
  for(const s of [-1,1]) {
    const leg=build(group,s*.105,.81,0);
    leg.part(belt,0,-.55,0,.088,.29,.095);
    leg.part(0x332522,0,-.74,.044,.098,.078,.15);
    leg.part(dress,0,-.16,0,.102,.29,.12);
    boots.push(leg.finish());
  }
  const skirt=new T.CylinderGeometry(.17,woman?.32:.24,woman?.73:.29,12);
  p(dress,0,woman?.61:.83,0,1,1,.83,0,skirt);
  p(trim,0,woman?.255:.69,0,1,1,.83,0,new T.CylinderGeometry(woman?.318:.24,woman?.324:.246,.024,12));
  p(dress,0,1.12,0,woman?.20:.252,.305,.145);
  p(belt,0,.97,0,.205,.055,.158);
  p(trim,0,.97,.151,.045,.042,.013);
  p(bare?skin:dress,0,1.345,0,woman?.232:.27,.088,.115);
  p(skin,0,1.43,0,.076,.138,.08);
  for(const s of [-1,1]) {
    p(bare?skin:dress,.224*s,1.301,0,.068,.122,.075,0,sphere,.12*s);
    p(dress,.247*s,1.18,0,.083,.121,.083);
    p(skin,.26*s,1.005,.055,.051,.152,.058,-.37);
    p(trim,.26*s,.908,.094,.056,.024,.06);
    p(skin,.26*s,.844,.112,.05,.075,.047);
    p(trim,s*.076,1.313,.118,.092,.009,.012,0,sphere,.51*s);
  }
  p(0x35d5c8,0,1.266,.148,.023,.037,.018);
  const torso=body.finish();
  const face=build(torso,0,1.592,0),f=face.part;
  f(skin,0,0,.012,.129,.173,.135);
  f(hair,0,.032,-.051,.151,.184,.144);
  f(hair,0,.114,.031,.143,.086,.123,0,sphere,.16);
  f(skin,0,-.022,.143,.021,.032,.028);
  f(0x903e36,0,-.077,.133,.036,.009,.01);
  for(const s of [-1,1]) {
    f(0xf5e6c9,s*.047,.011,.139,.027,.013,.01);
    f(0x212229,s*.046,.01,.147,.012,.014,.008);
    f(hair,s*.049,.038,.138,.034,.006,.009,0,sphere,.1*s);
    f(skin,s*.126,-.002,0,.021,.039,.024);
    f(hair,s*.123,.014,.033,.028,woman?.124:.078,.067);
    if(woman) f(trim,s*.137,-.065,.03,.012,.027,.012);
  }
  if(!woman) f(hair,0,-.127,.059,.112,.09,.096);
  const head=face.finish();
  const braid=build(head,.065,-.037,-.138);
  for(let j=0;j<7;j++) braid.part(j===5?trim:hair,.015*(j%2),-j*.049,0,.049-j*.003,.055,.047-j*.003);
  const tail=braid.finish(); tail.visible=woman;
  group.scale.setScalar(.95+.022*(i%6));
  group.rotation.y=x>0?-1.5:1.5;
  return {boots,group,torso,head,tail,turn:group.rotation.y,sway:0,speed:0,i};
}

// A trip starts inside the assigned building, passes through its doorway,
// follows the street to market and returns by the same path.
function schedule(c,settlement) {
  const t=c.i>8?1:0;
  const index=(c.i-1)%8;
  const plot=(t?[3,4,0,5,1,2,6,1]:[3,2,4,5,1,6,0,1])[index];
  const b=settlement.buildings[7*t+plot],market=t?1:-1;
  const cx=b.group.position.x+8*b.sign,cz=settlement.buildings[7*t+2].doorZ;
  const lane=cx-b.sign*(2.1+.24*(index%5));
  const vendor=index===7;
  const stops=[
    {x:b.group.position.x,z:b.doorZ,wait:10+index,door:true},
    {x:b.doorX+b.sign*1.25,z:b.doorZ,door:true},
    {x:lane,z:b.doorZ},
    {x:lane,z:cz+(vendor?2.6:(index-3)*.48)}
  ];
  if(vendor) stops.push({x:cx+market*6,z:cz+2.6},{x:cx+market*6,z:cz,wait:42,sell:true});
  else stops.push({x:cx+market*3.85,z:cz+(index-3)*.48,wait:5+index});
  const route=stops.concat(stops.slice(1,-1).reverse());
  let step=vendor?stops.length-1:index%3===0?0:2;
  let wait=vendor?32:2+index*1.6;
  const pos=c.group.position;
  pos.set(route[step].x,0,route[step].z);
  c.selling=vendor;
  c.turn=vendor?-market*Math.PI/2:b.sign*Math.PI/2;
  c.group.rotation.y=c.turn;
  if(!step)b.occupants.add(c.i);
  c.walk=dt=>{
    wait-=dt;
    if(wait>0)return false;
    const next=(step+1)%route.length,target=route[next];
    if(route[step].door && target.door) {
      b.timer=Math.max(b.timer,1);
      if(b.progress<.95)return false;
    }
    c.selling=false;
    if(walkTo(c,target,dt*(1.02+.045*index))){
      step=next;wait=target.wait||0;c.selling=!!target.sell;
      if(c.selling)c.turn=-market*Math.PI/2;
      if(!step)c.turn=b.sign*Math.PI/2;
    }
    if(b.inside(pos.x,pos.z))b.occupants.add(c.i);
    else b.occupants.delete(c.i);
    return true;
  };
}

export function createPeople(scene,settlement,journey=createJourney()) {
  const cast=[villager(scene,0,-1.55,-32)];
  for(const [cx,cz] of [[-22,-66],[32,-111]]) {
    for(const side of [-1,1]) for(const z of [-9,-4,4,9]) cast.push(villager(scene,cast.length,cx+side*(Math.abs(z)>6?3.2:2.65),cz+z));
  }
  if(settlement)for(const c of cast.slice(1))schedule(c,settlement);
  const guests=[
    [sites.elder,()=>journey.elder()],
    [[141,208],()=>journey.guard()],
    [[-151,170],()=>({title:'Sorin · Keeper of the wood',text:'The temple bells used to warn us of nightfall. The last bell sank into the fen.'})],
    [[163,75],()=>journey.buy('Maeve · Seabrook')],
    [[132,111],()=>({title:'Hale · Highmarket',text:'Take the southern road to the lighthouse. Boats are still moored for the winter.'})],
    [[85,221],()=>({title:'Rune · Traveller',text:'Ravenfield lies east, between the golden fields.'})]
  ];
  guests.forEach(([[x,d]],j)=>{
    const c=villager(scene,17+j,x, -d);
    if(j===0){
      settlement?.buildings[12].occupants.add(17);
      c.turn=-Math.PI/2;
    }else if(j===5){
      let elapsed=0;
      c.walk=dt=>{
        elapsed+=dt;
        walkTo(c,{x:x+Math.sin(elapsed*.14)*9,z:-d},dt*1.4);
        return true;
      };
    }
    cast.push(c);
  });
  for(const c of cast){
    c.neighbours=cast;
    c.blocked=settlement?.pathBlocked;
  }
  let kills=0,letter=0,paid=false;
  function talk(i) {
    if(i>=17)return guests[i-17][1]();
    let [role,text]=lines[i];
    const clue=journey.hear(role);
    if(clue)return {...clue,title:names[i]+' · '+clue.title};
    if(i===0 && kills>=3) {
      if(paid)text='Thank you for keeping the road to Brackenford safe.';
      else if(!journey.reward())text='Make room in your pack and come back for Wolfbane.';
      else {
        text='Wolfbane, a healing draught, is in your pack. I’m heading home to Brackenford.';
        paid=true;retireHunter(cast[0]);
      }
    }
    else if(i===0 && kills) text='Keep watch at the fork and on the west road. Wolves defeated: '+kills+' / 3.';
    if(i===3 && !letter) letter=1;
    if(i===9 && letter>=2)text="You have my thanks for delivering the letter. Take my reply to Mara in Brackenford.";
    if(i===9 && letter===1){letter=2;text='My sister is safe! Thank you. Tell Mara the archives are open to her again.';}
    if(i===3 && letter>=2){letter=3;text='The archives are open? At last! Have some honeybread for the return journey.';}
    return {title:names[i]+' · '+role,text,heal:[5,7,10,11].includes(i)||i===3&&letter===3};
  }
  function near(pos,dir,range,greeting=false) {
    let best=null;
    for(const c of cast) {
      const {group,i,selling,trip,origin}=c;
      if(trip||origin)continue;
      const point=group.position.clone();point.y=1.35;
      const delta=point.clone().sub(pos),dist=delta.length();
      if(dist>range || (dir && delta.dot(dir)<dist-.16)) continue;
      if(settlement?.buildings.some(b=>b.inside(pos.x,pos.z)!==b.inside(point.x,point.z)))continue;
      range=dist;
      if(!greeting&&(selling||i===20))best={group,label:'Apple · 1 coin',interact:()=>journey.buy(names[i]+' · Market')};
      else {
        const role=lines[i]?.[0];
        const clue=journey.stage===0&&['Shopkeeper','Innkeeper','Smith'].includes(role);
        best={group,label:clue?'Ask '+role:'Talk to '+names[i],interact(){
          const reply=i===20?{title:names[i],text:'Good day! A fresh apple costs one coin.'}:talk(i);
          if(greeting)reply.text='Hello! '+reply.text;
          c.conversing=readingTime(reply.text);
          return reply;
        }};
      }
    }
    return best;
  }
  return {
    near,
    wolfKilled(){kills++;journey.bounty();return {title:'The North Road',text:kills===3?'Return to Una at the gate for your reward.':'Wolves defeated · '+kills};},
    update(dt,player,time,night=false,wolves){
      for(const c of cast) {
        const {group,head,tail,torso,i}=c;
        c.conversing=Math.max(0,(c.conversing||0)-dt);
        if(c.conversing&&(night||wolves?.threat(group.position)||group.position.distanceToSquared(player)>36))c.conversing=0;
        c.dt=dt;c.waiting=false;c.detour=Math.max(0,(c.detour||0)-dt);
        const walking=!c.conversing&&routine(c,dt,night,settlement,paid,wolves)&&!c.waiting;
        const delta=player.clone().sub(group.position);
        group.visible=delta.lengthSq()<42*42;
        if(!group.visible||c.trip?.pose>0)continue;
        const swing=walking ? (c.origin?.68:.38)*Math.sin(time*(c.origin?.016:.009)+i) : 0;
        c.boots[0].rotation.x=swing;c.boots[1].rotation.x=-swing;
        torso.position.y=.065*swing*swing;
        const facing=!c.origin&&!c.trip&&!walking&&!c.waiting&&delta.lengthSq()<42?Math.atan2(delta.x,delta.z):c.turn;
        const error=facing-group.rotation.y, rate=Math.atan2(Math.sin(error),Math.cos(error))*3;
        group.rotation.y+=rate*dt;
        const phase=time*.002+i*3;
        torso.scale.y=1+.005*Math.sin(phase);
        head.rotation.x=.04*Math.sin(phase*1.15);
        head.rotation.y=.09*Math.sin(phase*.61);
        c.speed+=(-44*c.sway-8*c.speed-rate*1.4+.65*Math.cos(phase))*dt;
        c.sway+=c.speed*dt;tail.rotation.z=c.sway;
      }
    }
  };
}

function wolf(scene,x,z,i) {
  const group=new T.Group();scene.add(group);group.position.set(x,0,z);
  const coat=[0x545059,0x797573,0x474951][i%3],light=0xb4afa2,dark=0x28272c;
  const body=build(group),p=body.part;
  p(coat,0,.65,0,.225,.258,.535);
  p(light,0,.55,.21,.17,.19,.28);
  p(coat,0,.83,.355,.25,.34,.271,.43);
  p(coat,0,1,.553,.206,.192,.211);
  p(light,0,.945,.708,.137,.095,.193);
  p(dark,0,.978,.876,.078,.059,.053);
  p(dark,0,.878,.73,.114,.022,.14);
  for(const s of [-1,1]){
    p(coat,s*.13,1.215,.49,.083,.139,.076,0,pineEar(),-s*.16);
    p(dark,s*.089,1.04,.713,.055,.034,.024,0,sphere,s*.2);
    p(0xffb92c,s*.093,1.038,.731,.023,.019,.014);
    p(light,s*.077,.849,.808,.013,.043,.013,0,pineEar(),Math.PI);
  }
  p(coat,0,.53,-.672,.102,.111,.355,-.56);
  const mesh=body.finish(),legs=[];
  for(const s of [-1,1]) for(const a of [-1,1]){
    const leg=build(group,s*.137,.653,a*.317);
    leg.part(coat,0,-.13,0,.088,.239,.118);
    leg.part(light,0,-.421,-.016,.051,.186,.064);
    leg.part(dark,0,-.59,.036,.067,.059,.107);
    legs.push(leg.finish());
  }
  return {group,mesh,legs,home:group.position.clone(),hp:40,cool:0,clock:0,retreat:0,offset:i*2,phase:i,dead:0};
}
function pineEar(){return new T.ConeGeometry(1,2,7);}
export function createWolves(scene,world,onKill,onDamage){
  const pack=[[1,-46],[-10,-50],[-16,-53],[-44,-79],[3,-76],[31,-93],[47,-84],[-37,-100]]
    .map(([x,z],i)=>wolf(scene,x,z,i));
  const targets=new Map();
  for(const w of pack) for(const piece of [w.mesh,...w.legs]) targets.set(piece,w);
  function strike(w,n) {
    if(w.hp<=0) return false;
    w.hp-=n;
    if(w.hp<=0){w.floor=w.group.position.y;w.fold=w.legs.map(l=>l.rotation.x);onKill();}
    else {w.cool=.65;w.group.position.z+=.16;}
    return true;
  }
  return {
    surfaces:[...targets.keys()],
    blocked:(x,z)=>world.blocked(x,z,0,.2,1.7),
    threat(p){
      let closest=null,range=6*6;
      for(const w of pack){
        const d=p.distanceToSquared(w.group.position);
        if(w.hp>0&&d<range){closest=w.group.position;range=d;}
      }
      return closest;
    },
    hit(obj,v){const w=targets.get(obj);return w && strike(w,v.length()*2.2);},
    melee(origin,dir,range,damage){
      for(const w of pack){
        const delta=w.group.position.clone().sub(origin);delta.y=0;
        if(w.hp>0 && delta.length()<range && delta.normalize().dot(dir)>.45) return strike(w,damage);
      }
      return false;
    },
    update(dt,head){
      for(const w of pack){
        const {group,legs,mesh,home}=w, pos=group.position;
        if(w.hp<=0){
          if(w.dead>7)continue;
          w.dead+=dt;
          const fall=T.MathUtils.smoothstep(w.dead,.12,.84);
          const fold=T.MathUtils.smoothstep(w.dead,0,.45);
          group.rotation.order='YXZ';
          group.rotation.z=1.52*fall+.08*Math.sin(fall*Math.PI);
          pos.y=w.floor+.19*fall-.22*Math.sin(fall*Math.PI);
          mesh.position.y=0;
          legs.forEach((leg,j)=>leg.rotation.x=T.MathUtils.lerp(w.fold[j],j%2?.88:-.85,fold));
          if(w.dead>7) {group.visible=false;group.position.y=-60;}
          continue;
        }
        const delta=head.clone().sub(pos);delta.y=0;
        const distance=delta.length();
        w.cool-=dt;
        group.visible=distance<48;
        if(!group.visible) continue;
        const chase=head.z<-29 && distance<14 && head.distanceTo(home)<21 &&
          !townsSafe(head);
        w.clock+=dt;
        const retreat=w.retreat>0;
        w.retreat-=dt;
        if(!chase&&!retreat){
          const t=w.clock*.53+w.offset;
          delta.set(home.x+4.2*Math.sin(t)-pos.x,0,home.z+2.8*Math.sin(t*2)-pos.z);
        }
        const moving=retreat||delta.length()>(chase?1.28:.08);
        if(delta.length()>.01)group.rotation.y=Math.atan2(delta.x,delta.z);
        if(moving){
          if(retreat)delta.copy(w.escape);
          else if(chase&&distance>2.5)delta.applyAxisAngle(T.Object3D.DEFAULT_UP,.65*Math.sin(w.clock*3+w.home.x));
          const speed=retreat?3.8:chase?(distance<3?4.3:2.95):1.95;
          delta.normalize().multiplyScalar(dt*speed);
          for(const angle of [0,.9,-.9]){
            const step=delta.clone().applyAxisAngle(T.Object3D.DEFAULT_UP,angle);
            if(!world.blocked(pos.x+step.x,pos.z+step.z,pos.y,.2,1)){pos.add(step);break;}
          }
          w.phase+=dt*speed*4;
        }else if(chase && w.cool<=0){
          w.cool=1.8;w.retreat=.86;
          w.escape=delta.lengthSq()?delta.normalize().negate():new T.Vector3(0,0,-1);
          onDamage(14,pos);
        }
        mesh.rotation.x=chase?.09+.06*Math.cos(w.phase):.045*Math.sin(w.phase);
        pos.y=world.floorHeight(pos.x,pos.z);
        mesh.position.y=.021*Math.sin(w.phase*2);
        legs.forEach((leg,j)=>leg.rotation.x=moving?Math.sin(w.phase)*(j===0||j===3?1:-1)*.45:0);
      }
    }
  };
}
function townsSafe(head){return Math.hypot(head.x+22,head.z+66)<10 || Math.hypot(head.x-32,head.z+111)<10;}
