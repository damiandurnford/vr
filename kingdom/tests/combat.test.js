import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3,Group,Mesh,SphereGeometry,Scene} from 'three';
import {inventoryFacing,supportGrip} from '../src/hand-weapon-gestures.js';
import {aimedVelocity} from '../src/bow-draw.js';
import {arrowImpacts} from '../src/arrow-impacts.js';

test('two palms open inventory and the right can then select',()=>{
  const eye=new Vector3(), left={open:true,gesture:'OPEN',center:new Vector3(0,0,-1),palm:new Vector3(0,0,1)};
  assert.equal(inventoryFacing({left},eye,false),false);
  assert.equal(inventoryFacing({left,right:left},eye,false),true);
  assert.equal(inventoryFacing({left,right:{...left,gesture:'PINCH'}},eye,false),false);
  assert.equal(inventoryFacing({left},eye,true),true);
});
test('sword support requires contact and releases on separation',()=>{
  const p=new Vector3(.04,.32,0);
  assert.equal(supportGrip(p,null,false),null);
  const grip=supportGrip(p,null,true);
  assert.equal(grip.sign,1);
  assert.equal(supportGrip(p,grip,false),grip);
  assert.equal(supportGrip(p.multiplyScalar(2),grip,true),null);
});
test('full draw hits a 5 cm radius target at courtyard distances',()=>{
  for(const d of [3,10,20,34]) {
    const scene=new Scene(), target=new Mesh(new SphereGeometry(.05)),group=new Group();
    target.position.set(0,1.6,-d); group.position.set(-.15,1.54,-.4);
    scene.add(group,target); scene.updateMatrixWorld();
    const step=arrowImpacts([target]);
    const arrow={group,age:0,shared:true,velocity:aimedVelocity(group.position,target.position,22,.85)};
    for(let i=0;i<220 && !step(arrow,1/72);i++) {}
    assert.equal(group.parent===target,true,'distance '+d);
  }
});
