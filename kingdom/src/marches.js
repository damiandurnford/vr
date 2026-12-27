import * as T from 'three';
import {routes} from './journey.js';

const stone=0x928a7a,oak=0x654632,roof=0x873e30,cream=0xe7d09a,slate=0x334452;
const fen=(x,d)=>x<-100&&d<108;
const sea=(x,d)=>x>100&&(d<64||x>179&&d<100);
const dock=(x,d)=>Math.abs(x-164)<1.7&&d>=48&&d<67;
function road(x,d){
  let best=Infinity;
  for(const route of routes)for(let i=1;i<route.length;i++){
    const [a,b]=route[i-1],u=route[i][0]-a,v=route[i][1]-b;
    const t=T.MathUtils.clamp(((x-a)*u+(d-b)*v)/(u*u+v*v),0,1);
    best=Math.min(best,Math.hypot(x-a-u*t,d-b-v*t));
  }
  return best;
}
const homes=[
  [134,198,1,'Raven Arms','tavern'],[150,198,-1,'East Gate Stores','shop'],
  [134,214,1,'Watch House'],[150,214,-1,'The Rookery'],
  [124,103,1,'The Wheatsheaf','tavern'],[140,103,-1,'Market Hall','shop'],
  [124,117,1,'Flax House'],[140,117,-1,'The Granary'],
  [72,204,1,'Sheaf Farm'],[97,230,-1,'Old Mill'],
  [154,78,1,'The Blue Sail','tavern'],[174,78,-1,'Chandlery','shop'],
  [155,69,1,'Net Loft'],[172,70,-1,'Harbour House'],
  [-162,175,1,'Moss Cottage'],[-140,161,-1,'Pine Lodge']
];
function height(x,d){
  if(fen(x,d)||sea(x,d))return -.65;
  if(homes.some(([a,b])=>Math.abs(a-x)<7&&Math.abs(b-d)<7))return 0;
  const relief=T.MathUtils.smoothstep(road(x,d),5,33)*T.MathUtils.smoothstep(d,100,160);
  return relief*(3+2*Math.cos(x*.11)+2*Math.sin(d*.09));
}
export function createMarches(root,surfaces,add,box,block,pine,rock,rand,settlement){
  const wall=(x,y,d,w,h,l,c)=>{box(x,y+h/2,d,w,h,l,c);block(x,d,w,l);};
  function field(x,d,w,h){
    const geo=new T.PlaneGeometry(w,h,w/2,h/2);
    geo.rotateX(-Math.PI/2);geo.translate(x,0,-d);
    const p=geo.attributes.position,colors=[];
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=-p.getZ(i),r=road(a,b);
      p.setY(i,height(a,b));
      const c=new T.Color(fen(a,b)?0x4c654e:sea(a,b)?0xd7b67e:r<2.8?0xd5b677:a<0?0x527343:0x93ac54);
      c.multiplyScalar(.85+rand()*.28);
      colors.push(c.r,c.g,c.b);
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));
    mesh.receiveShadow=true;root.add(mesh);surfaces.push(mesh);
  }
  field(0,224,440,96);
  for(const s of [-1,1])field(155*s,100,130,152);
  box(157,-.21,66,126,.2,88,0x247895);
  box(-157,-.21,66,126,.2,88,0x375550);
  // A level tunnel joins the original valley to the high road.
  for(let i=0;i<19;i++){
    const d=146+2*i;
    for(const s of [-1,1]){
      box(20+3*s,2,d,1.6,5,2.1,0x302f36);
      box(20+2*s,3.19,d,1.24,.87,2.1,0x29272d,0,0,s*.77);
      if(i%4===0){
        box(20+2.11*s,1.6,d,.3,.64,.25,oak);
        add(rock,20+2.04*s,2,d,.17,.36,.17,new T.Color(4,1.62,.16));
      }
    }
    box(20,4,d,6,1.2,2.1,0x242735);
    box(20,.004,d,4.6,.13,1.99,0x414046);
    if(i%3===0){
      box(20,3.27,d,4.6,.39,.32,0x17171d);
      for(const s of [-1,1])box(20+s*2.06,1.58,d,.27,3.25,.34,0x1b1a22);
    }
  }
  for(const side of [-1,1]){
    for(let i=0;i<5;i++)add(rock,20+side*(6+i*2),2,150+i*2,4+i*.7,6+i*2,6,0x676477);
    for(let j=0;j<8;j++)box(20+side*2.67,.29+j*.56,145,1.1,.535,1.57,stone);
  }
  for(let j=-5;j<=5;j++)box(20+j*.56,4.33-.028*j*j,145,.54,1,1.64,j?stone:cream,0,0,-j*.062);
  const seal=new T.Group();root.add(seal);seal.position.set(20,0,-145);
  function part(g,c,y,z){
    const m=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));
    m.position.set(0,y,z);seal.add(m);surfaces.push(m);
  }
  part(new T.BoxGeometry(4.5,3.9,.33),slate,1.83,0);
  part(new T.CircleGeometry(.72,16),0xe1af52,1.57,.2);
  part(new T.CircleGeometry(.55,16),0x424352,1.57,.22);
  part(new T.OctahedronGeometry(.44),0xffce6e,1.57,.24);
  function mountain(x,d,r,h){
    add(pine,x,h/2-2,d,r,h,r,0x656777);
    add(pine,x,h*.87-2,d,r*.27,h*.26,r*.27,0xe9eff3);
  }
  for(let i=0;i<26;i++){
    for(const s of [-1,1])mountain(s*93,31+i*5.5,10+rand()*6,24+rand()*30);
    const ridge=-85+i*7;
    if(Math.abs(ridge-20)>20)mountain(ridge,164,16+rand()*3,34+rand()*32);
    else {
      add(pine,ridge,29,164,19,50,19,0x676477);
      add(pine,ridge,48,164,4.7,12,4.7,0xdce5ee);
    }
    mountain(-210+i*17,274,34,35+rand()*39);
    for(const s of [-1,1])mountain(s*224,36+i*9,23,31+rand()*46);
  }
  homes.forEach(([x,d,sign,name,kind='home'],i)=>{
    const round=i>=14;
    settlement.addHouse(x,d,sign,name,kind,i%14,round?7.7:6.6+i%3*.25,round?7.7:6.5,round,i===6);
  });
  // Two open gates on each axis keep the crossroads traversable.
  for(const s of [-1,1])for(const t of [-1,1]){
    const x=142+15*s,d=206+15*t;
    wall(x,0,d,4,7,4,stone);
    add(pine,x,8.6,d,3.5,3.5,3.5,slate);
    wall(x,0,206+t*11,1,4,8,stone);
    wall(142+s*11,0,d,8,4,1,stone);
    for(let j=8;j<=14;j+=2){
      box(x,4.4,206+t*j,1,.88,1,stone);
      box(142+j*s,4.4,d,1,.88,1,stone);
    }

  }
  for(let i=0;i<28;i++){
    const x=65+i*1.6;
    for(const d of [195,234])box(x,height(x,d)+.15,d,1.2,.62,12,i%2?0xc3993e:0xe1b954);
  }
  function temple(x,d){
    for(const s of [-1,1])for(let i=0;i<5;i++){
      const h=3+rand()*4;
      wall(x+s*5,0,d+i*4-8,1.3,h,1.3,stone);
      box(x+s*5,h,d+i*4-8,1.9,.46,1.9,cream);
    }
    wall(x+2,0,d,2,2.7,1,slate);
    for(let j=0;j<5;j++)box(x+2,1+j*.27,d-.52,1.18-j*.12,.07,.07,0xffcc64);
  }
  temple(150,144);temple(-150,170);
  // Coastal beacon, fishing boats and plank pier.
  for(let j=0;j<6;j++)wall(176,j*2,65,4-j*.36,2,4-j*.36,j%2?cream:roof);
  box(176,12.7,65,2,1.4,2,new T.Color(4,2,.5));
  add(pine,176,14.5,65,2.6,2.2,2.6,slate);
  for(let j=0;j<31;j++)box(164,.01,48+j*.58,3.55,.16,.55,oak);
  for(const x of [154,169,185]){
    add(rock,x,.33,54,1.6,.85,4,oak);
    box(x,3,54,.14,6,.14,oak);
    box(x,3.8,55,.09,3.4,2,cream);
  }
  // Marsh boardwalk follows the atlas route exactly.
  for(let j=0;j<=104;j++)box(-142-j*12/56,.015,58+j*.5,4.3,.17,.48,j%2?oak:0x855935);
  for(const s of [-1,1]){
    box(-142+s*6,0,58,10,.2,3,oak);
    wall(-142+s*10,0,58,1,3,3,stone);
    box(-142+s*10,3,58,4,.26,4,slate,0,0,s*.35);
  }
  for(let j=0;j<420;j++){
    const x=-204+rand()*96,d=35+rand()*71;
    if(road(x,d)>3)add(pine,x,.25,d,.14,.9+rand(),.14,0x86954f);
  }
  const wisps=[];
  for(let j=0;j<6;j++){
    const w=new T.Mesh(new T.OctahedronGeometry(.24),new T.MeshBasicMaterial({color:0x88ffdd}));
    root.add(w);wisps.push(w);
  }
  for(let j=0;j<1200;j++){
    const x=j<910?-207+rand()*96:112+rand()*93,d=110+rand()*138;
    if(homes.some(([a,b])=>Math.abs(a-x)<6&&Math.abs(b-d)<6)||road(x,d)<9 || x>0&&d<232&&x<175 || Math.hypot(x+150,d-170)<19)continue;
    const y=height(x,d),h=5+rand()*10;
    box(x,y+h*.26,d,.7,h*.54,.7,oak);block(x,d,.7,.7);
    add(pine,x,y+h*.72,d,h*.25,h,h*.25,j%2?0x214b3b:0x356047);
    add(pine,x,y+h*.98,d,h*.18,h*.72,h*.18,0x46714b);
  }
  return {
    raised:0,
    floor(x,d){return (dock(x,d)||fen(x,d)) ? .1 : height(x,d);},
    blocked(x,d,r){
      if(d>258-r||Math.abs(x)>207-r||d<32+r)return true;
      if(d<184+r&&Math.abs(x)<102+r)return true;
      if(sea(x,d))return !dock(x,d);
      if(fen(x,d))return road(x,d)>1.86-r && !(Math.abs(d-58)<1.45-r&&Math.abs(x+142)<10);
      return false;
    },
    update(time,dt,open){
      if(open)this.raised=Math.min(1,this.raised+dt*.82);
      seal.position.y=4*T.MathUtils.smoothstep(this.raised,0,1);
      wisps.forEach((w,i)=>w.position.set(-142-i*1.7+Math.cos(time*.001+i)*5,1.4+Math.sin(time*.002+i)*.6,-60-i*8));
    }
  };
}

