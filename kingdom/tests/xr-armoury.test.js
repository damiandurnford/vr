import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3,Object3D} from 'three';
import {readInputBalls} from '../src/prayer-travel.js';
import {drawPose,gripPose} from '../src/xr-armoury.js';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

test('left palm and fingertip use the same reference space',()=>{
  const points={wrist:[0,0,-.4],'index-finger-phalanx-proximal':[-.04,.1,-.4],
    'pinky-finger-phalanx-proximal':[.04,.1,-.4],'middle-finger-phalanx-proximal':[0,.1,-.4],
    'index-finger-tip':[-.04,.19,-.4]};
  const frame={getJointPose:key=>points[key] && {transform:{position:new Vector3(...points[key])}}};
  const {hands}=readInputBalls(frame,{},[{hand:{get:key=>key},handedness:'left'}]);
  assert.ok(hands.left.palm.z>.99);
  assert.equal(hands.left.indexTip.y,.19);
  const mount=new Object3D();
  gripPose(mount,hands.left,true);
  assert.ok(new Vector3(0,1,0).applyQuaternion(mount.quaternion).x<-.99);
});
test('only a nocked arrow can draw and lateral movement detaches it',()=>{
  const full=new Vector3(.026,.04,.62);
  assert.equal(drawPose(full,false).engaged,false);
  assert.ok(drawPose(new Vector3(0,0,.14),false).engaged);
  assert.equal(drawPose(full,true).draw,1);
  assert.equal(drawPose(full.setX(.5),true).engaged,false);
});
test('Blender export loads all four grip-centred weapons',async()=>{
  const bytes=readFileSync('public/assets/armoury.glb');
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer,'');
  for(const name of ['Longbow','Arrow','Sword','Shield']) assert.equal(scene.getObjectByName(name).position.length(),0);
});

test('downward controller mark rotates toward the player on both grips',()=>{
  const orientation={x:Math.SQRT1_2,y:0,z:0,w:Math.SQRT1_2};
  const frame={getPose:()=>({transform:{orientation,position:new Vector3()}})};
  const {controllers}=readInputBalls(frame,{},['left','right'].map(handedness=>({handedness,gripSpace:{}})));
  for(const pose of Object.values(controllers)) {
    const mount=new Object3D();
    gripPose(mount,pose,false);
    assert.ok(new Vector3(0,0,1).applyQuaternion(mount.quaternion).z>.999);
  }
});

test('each weapon material receives a UV texture shared by its clones',async()=>{
  const {textureWeapons}=await import('../src/weapon-textures.js');
  const bytes=readFileSync('public/assets/armoury.glb');
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer,'');
  textureWeapons(scene);
  scene.traverse(part=>{
    if(!part.isMesh) return;
    assert.ok(part.geometry.attributes.uv);
    assert.ok(part.material.map.isDataTexture);
    assert.equal(part.clone().material.map,part.material.map);
  });
});
