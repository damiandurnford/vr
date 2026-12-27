import test from 'node:test';
import assert from 'node:assert/strict';
import {controllerGesture,controllerJoints} from '../src/gauntlets.js';

test('controller input produces four distinct wrist-length glove poses',()=>{
  for(const side of [-1,1]){
    const tips=new Set();
    for(const [trigger,grip,expected] of [[false,false,'OPEN'],[false,true,'GRIP'],[true,false,'PINCH'],[true,true,'FIST']]){
      const gesture=controllerGesture({buttons:[{pressed:trigger},{pressed:grip}]});
      assert.equal(gesture,expected);
      const {joints}=controllerJoints(side,gesture);
      const tip=joints['index-finger-tip'];
      tips.add(tip.toArray().join());
      assert.equal(tip.equals(joints['thumb-tip']),expected==='PINCH');
      assert.ok(Object.values(joints).every(p=>p.distanceTo(joints.wrist)<.21));
    }
    assert.equal(tips.size,4);
  }
});
