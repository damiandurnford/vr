import test from 'node:test';
import assert from 'node:assert/strict';
import {Mesh,BoxGeometry,Group,Vector3,Scene} from 'three';
import {arrowImpacts} from '../src/arrow-impacts.js';

test('fast arrows lodge in thin moving surfaces, retaining only the last ten hits',()=>{
  const scene=new Scene(), target=new Mesh(new BoxGeometry(2,2,.01));
  target.position.z=-1.4;
  scene.add(target); scene.updateMatrixWorld();
  const step=arrowImpacts([target]), shots=[];
  for(let i=0;i<11;i++) {
    const group=new Group();
    scene.add(group); shots.push(group);
    assert.ok(step({group,velocity:new Vector3(0,0,-22),age:0,shared:true},.05));
  }
  assert.equal(shots[0].parent,null);
  assert.deepEqual(target.children,shots.slice(1));
  target.position.x=3;
  assert.equal(shots[10].getWorldPosition(new Vector3()).x,3);
});
