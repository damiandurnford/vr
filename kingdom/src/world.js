import {createSunGate} from './sun-gate.js';
import {createValley} from './valley.js';
import * as THREE from 'three';

// All dimensions are in metres. The same bounds drive rendering and collision.
export function createCourtyard(scene) {
  const solids = [];
  const group = new THREE.Group();
  scene.add(group);
  const materials = new Map();
  function material(color, extra = {}) {
    if (Object.keys(extra).length) return new THREE.MeshStandardMaterial({ color, ...extra });
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .86 }));
    return materials.get(color);
  }
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const boxBatches = new Map();
  function box(x, y, z, w, h, d, color, solid = false) {
    if (!boxBatches.has(color)) boxBatches.set(color, []);
    boxBatches.get(color).push([x,y,z,w,h,d]);
    if (solid) solids.push({ minX: x-w/2, maxX: x+w/2, minY: y-h/2, maxY: y+h/2, minZ: z-d/2, maxZ: z+d/2 });
  }
  const stone = 0x887f70, trim = 0xb5a58b, dark = 0x59554e;
  let seed = 12345;
  function random() { seed = (seed * 16807) % 2147483647; return (seed-1)/2147483646; }
  box(0, -.22, 0, 32, .4, 52, dark);
  // Batched paving keeps draw calls low on a headset.
  const tiles = new THREE.InstancedMesh(unitBox, material(0xffffff), 16 * 26);
  const dummy = new THREE.Object3D();
  const tileColors = [0x938b7d, 0x9c9384, 0x898376, 0xa09889];
  let index = 0;
  for (let x=0; x<16; x++) for (let z=0; z<26; z++) {
    dummy.position.set(-15+x*2, -.035, -25+z*2);
    dummy.scale.set(1.975, .07, 1.975);
    dummy.updateMatrix();
    tiles.setMatrixAt(index, dummy.matrix);
    tiles.setColorAt(index++, new THREE.Color(tileColors[Math.floor(random()*tileColors.length)]));
  }
  tiles.receiveShadow = true;
  group.add(tiles);

  // Courtyard walls and their decorative coping.
  box(-15.6, 2.8, 0, .8, 5.6, 52, stone, true);
  box(15.6, 2.8, 0, .8, 5.6, 52, stone, true);
  box(0, 2.8, 25.6, 30.4, 5.6, .8, stone, true);
  box(-9.1, 2.8, -25.6, 12.6, 5.6, .8, stone, true);
  box(9.1, 2.8, -25.6, 12.6, 5.6, .8, stone, true);
  box(0, 4.9, -25.6, 5.6, 1.4, .8, stone, true);
  box(-15.6, 5.6, 0, 1.05, .22, 52, trim);
  box(15.6, 5.6, 0, 1.05, .22, 52, trim);
  box(0, 5.6, 25.6, 31, .22, 1.05, trim);
  box(0, 5.6, -25.6, 31, .22, 1.05, trim);
  // Repeated battlements share geometry and material.
  const merlons = [];
  for (let z=-25; z<=25; z+=2) for (const x of [-15.6,15.6]) merlons.push([x, 5.97, z, .8, .65, .95]);
  for (let x=-14; x<=14; x+=2) for (const z of [-25.6,25.6]) merlons.push([x,5.97,z,.95,.65,.8]);
  const crenels = new THREE.InstancedMesh(unitBox, material(stone), merlons.length);
  merlons.forEach(([x,y,z,w,h,d], i) => {
    dummy.position.set(x,y,z); dummy.scale.set(w,h,d); dummy.updateMatrix(); crenels.setMatrixAt(i,dummy.matrix);
  });
  crenels.castShadow = true; group.add(crenels);
  // Horizontal courses and pillars give the walls a readable scale.
  for (const x of [-15.15, 15.15]) {
    for (const y of [.3, 3.8]) box(x,y,0,.12,.14,50,trim);
    for (let z=-22; z<=22; z+=8) box(x,2.6,z,.55,5.2,.75,trim,true);
  }
  // Shallow stone faces add detail while remaining in a few batches.
  const masonry = [0x82796a,0x8c8272,0x938878];
  for (let row=0; row<7; row++) {
    const y=.65+row*.68;
    for (let z=-24+(row%2)*1.15; z<24; z+=2.3) {
      for (const x of [-15.18,15.18]) box(x,y,z,.035,.65,2.24,masonry[Math.floor(random()*3)]);
    }
    for (let x=-14+(row%2)*1.1; x<14; x+=2.2) {
      if (Math.abs(x)>3.7 || y>4.3) box(x,y,-25.18,2.14,.65,.035,masonry[Math.floor(random()*3)]);
      box(x,y,25.18,2.14,.65,.035,masonry[Math.floor(random()*3)]);
    }
  }
  for (const x of [-3.25, 3.25]) box(x,2.1,-25.05,.8,4.2,1.05,trim,true);
  box(0,4.25,-25.05,7.2,.35,1.05,trim);
  const gate=createSunGate(scene);
  const valley=createValley(scene);
  for (let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    const stoneBlock=new THREE.Mesh(unitBox,material(i%2 ? trim : stone));
    stoneBlock.position.set(2.95*Math.cos(a),1.55+2.65*Math.sin(a),-24.92);
    stoneBlock.scale.set(.62,.48,.34); stoneBlock.rotation.z=a-Math.PI/2;
    stoneBlock.castShadow=true; group.add(stoneBlock);
  }
  // Inlaid borders mark the main walking route.
  for (const x of [-2.5,2.5]) box(x,.004,7.2,.055,.008,32,0xb1a086);
  const bannerCanvas=document.createElement('canvas'); bannerCanvas.width=256; bannerCanvas.height=512;
  const bc=bannerCanvas.getContext('2d');
  bc.fillStyle='#326164'; bc.fillRect(0,0,256,512);
  bc.strokeStyle='#c6a974'; bc.lineWidth=9; bc.strokeRect(15,10,226,480);
  bc.translate(128,215); bc.lineWidth=8; bc.beginPath(); bc.arc(0,0,50,0,Math.PI*2); bc.stroke();
  for (let i=0;i<12;i++) { bc.rotate(Math.PI/6); bc.beginPath(); bc.moveTo(0,62); bc.lineTo(0,82); bc.stroke(); }
  const bannerTexture=new THREE.CanvasTexture(bannerCanvas); bannerTexture.colorSpace=THREE.SRGBColorSpace;
  const bannerMaterial=new THREE.MeshStandardMaterial({map:bannerTexture,side:THREE.DoubleSide,roughness:1});
  for (const x of [-15.08,15.08]) for (const z of [-18,-2,14]) {
    const banner=new THREE.Mesh(new THREE.PlaneGeometry(1.15,2.35),bannerMaterial);
    banner.position.set(x,2.55,z); banner.rotation.y=x<0 ? Math.PI/2 : -Math.PI/2; group.add(banner);
  }
  // A low central planter and two columns provide collision practice.
  box(-7,.32,-3,4,.64,4,trim,true);
  box(-7,.65,-3,3.55,.08,3.55,0x53664b);
  const foliage = new THREE.MeshStandardMaterial({color:0x526f51, roughness:1, flatShading:true});
  for (let i=0; i<9; i++) {
    const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(.5 + random()*.28, 0), foliage);
    shrub.position.set(-7+(random()-.5)*2.6,.95+random()*.25,-3+(random()-.5)*2.6);
    shrub.castShadow = true; group.add(shrub);
  }
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.13,.21,1.8,7),material(0x72543b));
  trunk.position.set(-7,1.55,-3); trunk.castShadow=true; group.add(trunk);
  for (let i=0;i<7;i++) {
    const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.85+random()*.23,1),foliage);
    crown.position.set(-7+(random()-.5)*1.55,2.55+random()*1.05,-3+(random()-.5)*1.55);
    crown.castShadow=true; group.add(crown);
  }
  for (const x of [-10, 0]) {
    box(x,.18,-15,1.7,.36,1.7,trim,true);
    box(x,1.65,-15,1,2.95,1,stone,true);
    box(x,3.15,-15,1.35,.3,1.35,trim);
  }
  // Raised platform and a ramp rising toward negative Z.
  box(8.5,.6,-8,5,1.2,8,stone,true);
  box(8.5,1.19,-8,5,.08,8,trim);
  const rampGeometry = new THREE.BufferGeometry();
  const v = [6,0,2, 11,0,2, 11,1.2,-4, 6,1.2,-4, 6,0,-4, 11,0,-4];
  rampGeometry.setAttribute('position', new THREE.Float32BufferAttribute(v,3));
  rampGeometry.setIndex([0,1,2,0,2,3,0,3,4,1,5,2]);
  rampGeometry.computeVertexNormals();
  const ramp = new THREE.Mesh(rampGeometry, material(0xa29886, {side:THREE.DoubleSide, roughness:1}));
  ramp.receiveShadow = true; group.add(ramp);
  function floorHeight(x,z) {
    if(z<-26)return valley.floorHeight(x,z);
    if (x>=6 && x<=11 && z>=-12 && z<=-4) return 1.2;
    if (x>=6 && x<=11 && z> -4 && z<=2) return (2-z)*.2;
    return 0;
  }
  function blocked(x,z,feet,r=.27,height=1.65) {
    if (gate.blocked(x,z,r)) return true;
    if (z<-26) return valley.blocked(x,z,feet,r,height);
    if (x < -14.9+r || x > 14.9-r || (z < -24.9+r && Math.abs(x)>2.5-r) || z > 24.9-r) return true;
    for (const b of solids) {
      if (feet >= b.maxY-.045 || feet+height <= b.minY) continue;
      if (b.maxY===1.2 && feet>=.96) continue; // Ramp meets the platform edge.
      const dx = x - Math.max(b.minX, Math.min(x,b.maxX));
      const dz = z - Math.max(b.minZ, Math.min(z,b.maxZ));
      if (dx*dx+dz*dz < r*r) return true;
    }
    // Prevent entering the side of the ramp above ground level.
    if (floorHeight(x,z) > feet+.24) return true;
    return false;
  }
  // A simple interactive marker in the courtyard.
  box(0,.19,-10,1.5,.38,1.5,trim,true);
  box(0,.72,-10,.8,.75,.8,stone,true);
  const beaconMat = material(0x69b6aa, {emissive:0x1c514a, emissiveIntensity:.65, roughness:.35});
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(.4), beaconMat);
  beacon.position.set(0,1.45,-10); group.add(beacon);
  // A freestanding bullseye gives the courtyard a clear archery practice target.
  const targetX=4.2, targetZ=-18.2, targetY=1.65;
  box(targetX,.18,targetZ,1.5,.36,1.1,trim,true);
  box(targetX,.92,targetZ,.14,1.5,.14,0x65472f,true);
  function targetDisk(radius,depth,color,zOffset) {
    const disk=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,depth,32),material(color,{roughness:.72}));
    disk.rotation.x=Math.PI/2; disk.position.set(targetX,targetY,targetZ+zOffset); disk.castShadow=true; group.add(disk);
  }
  targetDisk(.82,.09,0x332d29,0);
  targetDisk(.66,.035,0x286a9a,.063);
  targetDisk(.46,.035,0xc34135,.099);
  targetDisk(.25,.035,0xe5bd43,.135);
  targetDisk(.08,.035,0x8e2526,.171);
  function sign(text, sub, x,y,z, width=2.3) {
    const canvas = document.createElement('canvas'); canvas.width=512; canvas.height=256;
    const c = canvas.getContext('2d');
    c.fillStyle='#253635'; c.fillRect(0,0,512,256);
    c.strokeStyle='#bda675'; c.lineWidth=8; c.strokeRect(8,8,496,240);
    c.textAlign='center'; c.fillStyle='#f1dfb6'; c.font='500 40px Georgia'; c.fillText(text,256,108);
    c.fillStyle='#d3c7ad'; c.font='23px system-ui'; c.fillText(sub,256,161);
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace=THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width,width/2), new THREE.MeshBasicMaterial({map:tex, side:THREE.DoubleSide}));
    mesh.position.set(x,y,z); group.add(mesh); return mesh;
  }

  sign('BEACON', 'Interact to change light', 0,1.0,-9.57,1.05);
  sign('RAMP', 'Slope practice', 8.5,1.75,-11.8,1.6);
  let lit = false;
  function toggleBeacon() {
    lit = !lit;
    beaconMat.color.setHex(lit ? 0xf4c36a : 0x69b6aa);
    beaconMat.emissive.setHex(lit ? 0xff9e35 : 0x1c514a);
    beaconMat.emissiveIntensity = lit ? 1.8 : .65;
    return lit;
  }
  const orb = new THREE.Mesh(new THREE.SphereGeometry(.13,16,12), material(0xcca363));
  orb.position.set(-2, .14, 10); orb.castShadow=true; scene.add(orb);
  scene.add(new THREE.HemisphereLight(0xf8e5c4,0x8297a8,2.0));
  const sun = new THREE.DirectionalLight(0xffe2b6,2.5);
  sun.position.set(-10,22,9); sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:75});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.0004; sun.shadow.normalBias=.035;
  scene.add(sun);
  for (const [color, transforms] of boxBatches) {
    const batch=new THREE.InstancedMesh(unitBox,material(color),transforms.length);
    transforms.forEach(([x,y,z,w,h,d],i) => {
      dummy.position.set(x,y,z); dummy.scale.set(w,h,d); dummy.updateMatrix(); batch.setMatrixAt(i,dummy.matrix);
    });
    batch.castShadow=true; batch.receiveShadow=true; group.add(batch);
  }
  return { floorHeight, blocked, toggleBeacon, orb, gate, valley, surfaces:[...group.children,orb,...gate.surfaces,...valley.surfaces] };
}
