import test from 'node:test';
import assert from 'node:assert/strict';
import { Group, Vector3 } from 'three';
import { createMotionDisplay } from '../src/motion-display.js';

test('hand display creates canvas contexts and draws gesture and move indicators', () => {
  const original=globalThis.document, labels=[];
  const ctx=new Proxy({fillText:text=>labels.push(text)}, {
    get(target,key) { return key in target ? target[key] : () => {}; },
    set(target,key,value) { target[key]=value; return true; }
  });
  globalThis.document={createElement:()=>({getContext:type=>type==='2d' ? ctx : null})};
  try {
    const rig=new Group(), display=createMotionDisplay(rig);
    const balls={hands:{left:{center:new Vector3(-.03,1.4,-.3),gesture:'PINCH'}},controllers:{}};
    const travel={active:true,center:new Vector3(0,1.4,-.3),mode:'forward',side:0,twist:0};
    display.update(balls,travel,{},new Vector3(0,1.6,0),.1);
    assert.deepEqual(labels,[]);
    display.update(balls,travel,{},new Vector3(0,1.6,0),.1,
      {held:false,orb:new Vector3(-.03,1.4,-.3),beacon:new Vector3(0,1.45,-10)});
    assert.deepEqual(labels,[]);
    const beacon=new Vector3(.05,1.4,-.3);
    display.update({hands:{},controllers:{right:{center:beacon}}},travel,
      {right:{labels:[],stickActive:false}},new Vector3(0,1.6,0),.1,
      {held:false,orb:new Vector3(4,1,-3),beacon});
    assert.deepEqual(labels,[]);
    const grip=new Vector3(.1,1,-.4);
    display.update(balls,travel,{},new Vector3(),.1,{mergedGrip:grip,crouched:true});
    const visibleBalls=()=>rig.children.filter(g=>g.visible && g.children[0]?.geometry?.type==='SphereGeometry');
    assert.equal(visibleBalls().length,1);
    const merged=visibleBalls()[0];
    assert.ok(merged.position.equals(grip));
    assert.ok(merged.children[0].scale.x>.035);
    assert.equal(merged.children[0].material.color.getHex(),0x35d477);
    display.update(balls,travel,{},new Vector3(),.1,{crouched:true});
    assert.equal(merged.visible,false);
    assert.ok(visibleBalls().some(g=>g.children[0].material.color.getHex()===0xff8800));
    display.update(balls,{active:false,staggered:true},{},new Vector3(),.001,{realistic:true});
    assert.equal(visibleBalls().length,0);
    display.hide();
  } finally { globalThis.document=original; }
});
