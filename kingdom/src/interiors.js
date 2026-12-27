import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const cube = new T.BoxGeometry().toNonIndexed();
const cylinder = new T.CylinderGeometry(1, 1, 1, 10).toNonIndexed();
const cone = new T.ConeGeometry(1, 1, 8).toNonIndexed();
const gem = new T.OctahedronGeometry(1);
const pebble = new T.IcosahedronGeometry(1);
const brass = 0xe4ab50, iron = 0x41454b, steel = 0xb1b9bc, ash = 0x332730;
const oak = 0x985637, walnut = 0x5c3324, pine = 0xcc8950, ivory = 0xffe6ab;
const cloth = [0x933b38, 0x246b62, 0x416a8d, 0xa96437, 0x87546c, 0x6d834f];
const material = new T.MeshStandardMaterial({vertexColors:true, flatShading:true, roughness:.85});
const light = new T.Color(4, 1.85, .31), amber = new T.Color(3, .44, .025);
const floor = .08;
const sides = [-1, 1];
const quarter = Math.PI / 2;

// Bake the fittings and their colours together, so each furnished room costs one draw call.
// Keep room coordinates identical to the shell, with the entrance on the +Z side.
export function buildInterior({id, kind, width, depth, round, name}) {
  const group = new T.Group();
  group.name = name + ' · furnishings';
  const parts = [], blocks = [];
  const block = (x, z, w, d) => blocks.push({x, z, w, d});
  const back = -depth / 2 + .25;
  const accent = cloth[id % cloth.length];
  function part(shape, x, y, z, w, h, d, color, rx=0, ry=0, rz=0) {
    const g = shape.clone();
    g.deleteAttribute('uv');
    g.scale(w,h,d);
    if (rx) g.rotateX(rx);
    if (ry) g.rotateY(ry);
    if (rz) g.rotateZ(rz);
    g.translate(x,y,z);
    const c = new T.Color(color);
    const tint = new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    for (let i=0; i<tint.count; i++) tint.setXYZ(i,c.r,c.g,c.b);
    g.setAttribute('color',tint);
    parts.push(g);
  }
  const box = (...args) => part(cube, ...args);
  function disc(x,y,z,r,h,color,rx=0) {
    part(cylinder,x,y,z,r,h,r,color,rx);
  }
  function candle(x,y,z) {
    disc(x,y+.016,z,.08,.032,brass);
    disc(x,y+.104,z,.035,.16,ivory);
    part(gem,x,y+.23,z,.026,.06,.026,light);
  }
  function bottle(x,y,z,color) {
    disc(x,y+.094,z,.083,.188,color);
    disc(x,y+.10,z,.084,.07,ivory);
    disc(x,y+.233,z,.035,.102,color);
    disc(x,y+.29,z,.029,.027,pine);
  }
  function books(x,y,z,n) {
    for (let j=0; j<n; j++) {
      const angle = Math.sin(j+id)*.21;
      box(x,y+.03,z,.28,.058,.21,cloth[(id+j)%cloth.length],0,angle);
      box(x,y+.03,z+.008,.273,.035,.21,ivory,0,angle);
      y+=.059;
    }
  }
  function barrel(x,z,small=false) {
    const y=floor; block(x,z,.68,.68);
    const r=small?.257:.335, h=small?.66:.88;
    disc(x,y+h/2,z,r,h,oak);
    for (const v of [.1,.87]) disc(x,y+v*h,z,r+.012,.07,iron);
    disc(x,y+h,z,r-.03,.015,pine);
  }
  function stool(x,z) {
    block(x,z,.46,.46);
    disc(x,.535,z,.23,.08,oak);
    for (let j=0; j<3; j++) {
      const a=j*Math.PI*2/3;
      box(x+.145*Math.cos(a),.29,z+.145*Math.sin(a),.07,.42,.07,walnut);
    }
  }
  // Tables and counters use a common joinery pattern with solid trestle legs.
  function table(x,z,w,d,top=.87) {
    block(x,z,w,d);
    box(x,top-.052,z,w,.104,d,oak);
    box(x,top-.149,z,w-.13,.12,d-.13,walnut);
    for (const a of sides) for (const b of sides)
      box(x+a*(w/2-.1), (top+floor-.17)/2, z+b*(d/2-.1), .105,top-floor-.17,.105,walnut);
  }
  function runner() {
    box(0,.091,.3,2.03,.018,2.85,accent);
    for (const s of sides) {
      box(.94*s,.102,.3,.034,.006,2.75,brass);
      box(0,.102,.3+1.28*s,1.78,.006,.045,brass);
      for(let j=-3;j<=3;j++) box(j*.255,.103,.3+s*1.07,.115,.008,.115,ivory,0,quarter/2);
    }
    for (const [i,size] of [1.04,.87,.58,.41].entries())
      box(0,.103+i*.005,.3,size,.005,size,[brass,walnut,ivory,accent][i],0,quarter/2);
  }
  function hearth(forge) {
    const z=back+.43, stone=forge?0x515058:0x8e7665;
    const ledge=forge?.83:.32;
    block(0,z,1.92,.96);
    box(0,(floor+ledge)/2,z,1.90,ledge-floor,.93,stone);
    box(0,ledge+.52,back+.06,1.58,1.05,.12,ash);
    for (const s of sides) for (let row=0;row<4;row++)
      box(.76*s,ledge+.13+.26*row,z,.3,.247,.77,row%2?stone:0x75665c);
    box(0,ledge+1.15,z,1.94,.23,.89,forge?iron:walnut);
    box(0,ledge+1.41,z-.055,1.46,.33,.69,stone);
    box(0,ledge+1.62,back+.32,1.06,.11,.62,stone);
    box(0,(3.9+ledge+1.66)/2,back+.27,.86,3.9-ledge-1.66,.53,stone);
    for (const s of sides) {
      part(cylinder,0,ledge+.097,z+s*.09,.09,.93,.09,forge?ash:walnut,0,0,quarter+s*.11);
      if (!forge) candle(.77*s,ledge+1.27,z+.19);
    }
    // Bright linear vertex colours avoid adding a realtime light for every fireplace.
    for(let j=-2;j<=2;j++) {
      const h=.56-.105*Math.abs(j);
      part(gem,j*.165,ledge+.16+h*.43,z,.153,h*.60,.11,amber,0,0,.24*Math.sin(j+id));
      part(gem,j*.151,ledge+.13+h*.27,z+.093,.091,h*.39,.075,light);
    }
  }
  const beds=[];
  function bed(x,z,color) {
    beds.push({x,z});
    block(x,z,1.07,2.12);
    box(x,.324,z,1.04,.2,2.04,walnut);
    box(x,.553,z-.98,1,.74,.09,oak);
    for (const a of sides) for(const b of sides) {
      const h=b===1?.58:.93;
      box(x+.482*a,floor+h/2,z+.995*b,.1,h,.116,walnut);
      part(gem,x+.482*a,floor+h,z+.995*b,.073,.1,.073,brass);
    }
    box(x,.49,z,.97,.19,1.93,ivory);
    box(x,.637,z-.665,.718,.144,.41,0xfff2c8,0,x*.064);
    box(x,.546,z+.284,1.016,.15,1.381,color);
    for (const s of sides) {
      box(x,.626,z+.284+.565*s,1.017,.012,.046,brass);
      box(x,.626,z+.284+.47*s,1.017,.012,.018,ivory);
    }
    box(x,.628,z+.284,.32,.012,.32,brass,0,quarter/2);
    box(x,.635,z+.284,.19,.009,.19,ivory,0,quarter/2);
  }
  let lid,scroll;
  function chest(x,z) {
    block(x,z,1.02,.58);
    if(name==='Moon Lodge'){
      // The lid hinges away from the player, exposing the rolled chart.
      box(x,.17,z,1,.16,.56,walnut);
      for(const s of sides){
        box(x,.375,z+s*.255,1,.35,.055,oak);
        box(x+s*.47,.375,z,.06,.35,.5,oak);
        box(x+s*.35,.33,z,.068,.48,.59,brass);
      }
      box(x,.55,z-.3,.18,.25,.04,brass);
      lid=new T.Group();lid.position.set(x,.55,z+.29);group.add(lid);
      for(let i=0;i<7;i++){
        const a=(i-3)*.4;
        const panel=new T.Mesh(new T.BoxGeometry(1.025,.055,.135),
          new T.MeshLambertMaterial({color:i%2?walnut:oak}));
        panel.position.set(0,Math.cos(a)*.22,-.29+Math.sin(a)*.29);
        panel.rotation.x=a;lid.add(panel);
      }
      for(const s of sides){
        const end=new T.Mesh(new T.CircleGeometry(.29,16,0,Math.PI),new T.MeshLambertMaterial({color:brass,side:T.DoubleSide}));
        end.rotation.y=quarter;end.position.set(s*.51,0,-.29);lid.add(end);
      }
      scroll=new T.Mesh(new T.CylinderGeometry(.079,.079,.69,12),new T.MeshLambertMaterial({color:ivory}));
      scroll.position.set(x,.4,z);scroll.rotation.z=quarter;group.add(scroll);
      const tie=new T.Mesh(new T.CylinderGeometry(.083,.083,.076,12),new T.MeshLambertMaterial({color:0xa32e23}));
      scroll.add(tie);
      return;
    }
    box(x,.327,z,1,.495,.56,oak);
    box(x,.603,z,1.018,.116,.58,walnut);
    for (const s of sides) box(x+.345*s,.4,z,.075,.538,.592,iron);
    box(x,.544,z+.29,.119,.158,.029,brass);
    box(x,.534,z+.308,.027,.047,.012,ash);
  }
  function home() {
    runner();
    hearth(false);
    const bedX=width/2-(round?1.04:.83);
    bed(-bedX,round?0:-.45,cloth[(id+1)%cloth.length]);
    bed(bedX,round?-.06:-.30,accent);
    const x=(id%3===0?-1:1)*1.88, z=round?1.79:depth/2-.74;
    chest(-x,z);
    table(x,z,1.065,.64);
    candle(x+.364,.87,z-.13);
    if(id===5 || id===12) {
      for(let j=0;j<3;j++) bottle(x-.32+j*.195,.87,z,cloth[(j+1)%cloth.length]);
    } else if(id===3 || id===10) {
      hammer(x-.04,.87,z);
      box(x-.387,.946,z,.145,.15,.31,steel);
    } else if(id===6 || id===13) {
      mug(x-.25,.87,z);
      supper(x+.071,.87,z+.043);
    } else {
      books(x-.23,.87,z,id===9?5:3);
      box(x+.086,.877,z+.067,.252,.014,.25,ivory,0,.15);
      disc(x+.131,.89,z+.089,.035,.014,0xad332b);
    }
  }
  function mug(x,y,z) {
    disc(x,y+.09,z,.085,.18,oak);
    disc(x,y+.18,z,.088,.015,ivory);
    box(x+.105,y+.09,z,.052,.096,.04,brass);
  }
  function supper(x,y,z) {
    disc(x,y+.02,z,.18,.04,ivory);
    part(pebble,x,y+.08,z,.14,.075,.09,pine);
  }
  function hammer(x,y,z) {
    box(x,y+.044,z,.48,.06,.065,pine);
    box(x+.18,y+.079,z,.14,.14,.29,steel);
  }
  if(kind==='home') home();
  else {
    runner();
    hearth(kind==='smith');
    const side=width/2-1.12;
    if(kind==='tavern') {
      for(const s of sides) {
        if(s===-1 && id<14){bed(-side,0,accent);continue;}
        table(s*side,0,1.26,2.48);
        for(const end of sides) {
          stool(s*side,1.64*end);
          mug(s*side+.34,.87,end*.75);
          supper(s*side-.16,.87,end*.74);
        }
        candle(s*side,.87,0);
        barrel(s*side,back+.56);
      }
    } else {
      table(side,0,1.18,3.1,1);
      candle(side,1,1.25);
      barrel(-side,back+.52);
      if(kind==='shop') {
        for(let j=0;j<8;j++) bottle(side+(j%2)*.31,1,-1.18+Math.floor(j/2)*.28,cloth[j%6]);
        books(side,1,.54,4);
        for(let k=0;k<3;k++) {
          const y=.68+k*.58;
          box(-side,y,0,.75,.09,2.8,walnut);
          for(let j=0;j<7;j++) bottle(-side,y+.045,-1+j*.33,cloth[(k+j)%6]);
        }
        for(const s of sides) box(-side,.99,s*1.35,.66,1.85,.1,oak);
        block(-side,0,.75,2.8);
      } else {
        hammer(side,1,.6);
        if(kind==='smith') {
          disc(-side,.41,0,.42,.66,walnut);
          box(-side,.9,0,.36,.37,.34,iron);
          box(-side,1.12,0,.48,.15,.88,steel);
          part(cone,-side,1.1,.66,.17,.52,.17,steel,quarter);
          block(-side,0,.88,1.8);
          for(let i=0;i<4;i++) box(side,1.07,-1+i*.25,.53,.14,.19,steel);
        } else {
          for(let i=0;i<6;i++) box(-side,.16+i*.15,0,.7,.147,3.16,i%2?pine:oak,0,i*.018);
          block(-side,0,1,3.2);
          box(side,1.07,-.67,.25,.14,1.3,pine);
          for(let i=0;i<7;i++) part(gem,side+.22,1.042,-1+i*.12,.055,.04,.08,oak);
        }
      }
    }
  }
  const mesh=new T.Mesh(mergeGeometries(parts),material);
  group.add(mesh);
  return {group,blocks,beds,openChest:lid?dt=>{
    if(!scroll.visible)return;
    lid.rotation.x=Math.min(1.8,lid.rotation.x+dt*2.4);
    scroll.position.y+=dt*.82;
    scroll.visible=scroll.position.y<1.5;
  }:null};
}
