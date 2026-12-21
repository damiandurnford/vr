import test from 'node:test';
import assert from 'node:assert/strict';
import { Group } from 'three';
import { createVrDiagnostics } from '../src/vr-diagnostics.js';

test('VR diagnostic follows the viewer pose and hides when cleared', () => {
  const written=[];
  const context={fillRect() {},fillText(text) { written.push(text); }};
  const original=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>context})};
  try {
    const parent=new Group(), diagnostic=createVrDiagnostics(parent);
    const pose={transform:{position:{x:1,y:1.6,z:2},orientation:{x:0,y:0,z:0,w:1}}};
    diagnostic.update(pose,['VR connected','Courtyard rendering']);
    assert.equal(parent.children[0].visible,true);
    assert.deepEqual(parent.children[0].position.toArray(),[1,1.6,2]);
    assert.deepEqual(written,['VR connected','Courtyard rendering']);
    diagnostic.update(null,[]);
    assert.equal(parent.children[0].visible,false);
  } finally { globalThis.document=original; }
});
