import test from 'node:test';
import assert from 'node:assert/strict';
import { getBowDrawProfile, getBowWobble } from '../src/bow-draw.js';

test('bow draw builds from a low lob to full reticle-aligned speed',()=>{
  const tap=getBowDrawProfile(.08), full=getBowDrawProfile(.9);
  assert.ok(tap.draw<.2);
  assert.ok(tap.speed<full.speed);
  assert.equal(full.draw,1);
  assert.equal(full.misfire,false);
});

test('holding beyond full draw wobbles before the overdraw misfire',()=>{
  const steady=getBowDrawProfile(1), wobbling=getBowDrawProfile(1.5), misfire=getBowDrawProfile(1.9);
  assert.equal(steady.wobble,0);
  assert.ok(wobbling.wobble>0 && wobbling.wobble<1);
  assert.equal(misfire.misfire,true);
  assert.ok(Math.hypot(getBowWobble(1.5).x,getBowWobble(1.5).y)>0);
});
