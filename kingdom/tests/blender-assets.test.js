import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const project=fileURLToPath(new URL('../',import.meta.url));

test('Blender hand source and runtime GLB contain both hands, weapon parts and action clips',()=>{
  assert.ok(existsSync(`${project}/assets/blender/kingdom-hands.blend`));
  const bytes=readFileSync(`${project}/public/assets/kingdom-hands.glb`);
  assert.equal(bytes.toString('ascii',0,4),'glTF');
  assert.equal(bytes.readUInt32LE(4),2);
  const jsonLength=bytes.readUInt32LE(12);
  const document=JSON.parse(bytes.toString('utf8',20,20+jsonLength));
  const names=new Set(document.nodes.map(node=>node.name));
  for (const name of ['Hand_Left','Hand_Right','Bow stave','Bow string','Arrow shaft','Arrow head','Arrow fletching','Sword blade','Sword guard','Sword hilt','Shield face','Shield boss']) {
    assert.ok(names.has(name),`${name} is exported`);
  }
  assert.deepEqual(document.animations.map(clip=>clip.name).sort(),['BowDraw','BowFire','ShieldBlock','SwordSlash'].sort());
});
