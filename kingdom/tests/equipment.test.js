import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Group,Vector3,Quaternion} from 'three';
import {createGrab,createEquipment,atShoulder,createHandoff} from '../src/equipment.js';
import {createTorch} from '../src/torch.js';

test('tracked return needs one shoulder visit and cannot redraw during that visit',()=>{
  const grab=createGrab();
  const step=(time,shoulder,equipped,pressed)=>grab.update({time,shoulder,equipped,pressed,tracked:true});
  assert.equal(step(0,true,false,true),true);
  assert.equal(step(50,true,true,false),null);
  assert.equal(step(280,false,true,false),null);
  assert.equal(step(300,false,true,true),null);
  assert.equal(step(350,true,true,false),false);
  assert.equal(step(410,true,false,true),null);
  assert.equal(step(620,false,false,true),null);
  assert.equal(step(710,true,false,true),true);
});

test('controllers draw and stow only on a fresh shoulder grip',()=>{
  const grab=createGrab(),base={shoulder:true,pressed:true};
  assert.equal(grab.update({...base,equipped:false}),true);
  assert.equal(grab.update({...base,equipped:true}),null);
  assert.equal(grab.update({...base,pressed:false,equipped:true}),null);
  assert.equal(grab.update({...base,equipped:true}),false);
});

test('shoulder draw uses the same side, seated height and a short tracking grace period',()=>{
  const viewer={transform:{position:new Vector3(1,1.2,3),orientation:new Quaternion().setFromAxisAngle(new Vector3(0,1,0),Math.PI/2)}};
  const p=new Vector3(1,1.04,2.76);
  assert.ok(atShoulder('right',p,viewer));
  assert.ok(!atShoulder('left',p,viewer));
  assert.ok(!atShoulder('right',p.setX(.4),viewer));
  const grab=createGrab(),press={tracked:true,pressed:true};
  grab.update({time:5,shoulder:true,tracked:true});
  // No samples while the hand is behind the head.
  assert.equal(grab.update({...press,time:300}),true);
  grab.update({time:310,release:true,shoulder:true});
  assert.equal(grab.update({...press,time:750}),null);
});

test('archery pairs the slots and an occupied bracket excludes duplicate torches',()=>{
  const {slots,cycle}=createEquipment();
  cycle('left');assert.deepEqual(slots,{left:'Bow',right:'Arrow'});
  cycle('left');assert.deepEqual(slots,{left:'Torch',right:'Sword'});
  cycle('right');assert.equal(slots.right,'Empty');
  cycle('left');cycle('left');cycle('left');cycle('left',true);
  assert.equal(slots.left,'Empty');
});

test('one flame follows the hand, stays at its bracket and can be retrieved',()=>{
  const scene=new Scene(),torch=createTorch(scene),hand=new Group();
  scene.add(hand);
  const palm=new Vector3(4.65,1.39,-24.89);
  const first=torch.update(hand,0,.01).clone();
  hand.position.x=1;
  assert.equal(torch.update(hand,10,.01).x,first.x+1);
  let carrying=true;
  const change=placed=>carrying=!placed;
  torch.near(palm,null,carrying,change).interact();
  assert.equal(carrying,false);
  const wall=torch.update(null,20,.01).clone();
  hand.position.x=3;
  assert.ok(torch.update(hand,30,.01).equals(wall));
  assert.equal(torch.near(new Vector3(-4.65,1.39,-24.89),null,false,change),null);
  torch.near(palm,null,false,change).interact();
  assert.ok(carrying);
  assert.equal(torch.update(hand,40,.01).x,3);
  assert.equal(torch.update(null,50,.01),null);
});

test('an open approach then grip transfers immediately regardless of giver grip',()=>{
  for(const from of ['left','right'])for(const grip of [false,true]){
    const to=from==='left'?'right':'left',pass=createHandoff();
    const receiver={center:new Vector3(.12,0,0),grip:true};
    const hands={[from]:{center:new Vector3(),grip},[to]:receiver};
    assert.equal(pass.update(hands,from),null);
    receiver.grip=false;receiver.open=true;
    assert.equal(pass.update(hands,from),null);
    receiver.grip=true;receiver.open=false;
    assert.deepEqual(pass.update(hands,from),{from,to});
    assert.equal(pass.update(hands,to),null);
  }
});

test('lost pose or separation cancels the open approach',()=>{
  for(const lost of [false,true]){
    const pass=createHandoff(),left={center:new Vector3()},right={center:new Vector3(.1,0,0),open:true};
    pass.update({left,right},'left');
    right.center.x=.4;
    pass.update(lost?{left}:{left,right},'left');
    right.center.x=.1;right.open=false;right.grip=true;
    assert.equal(pass.update({left,right},'left'),null);
  }
});

test('staggering hands cancels a pass until a fresh side-by-side approach',()=>{
  const pass=createHandoff(),left={center:new Vector3()},right={center:new Vector3(.12,0,0),open:true};
  const step=()=>pass.update({left,right},'left');
  step();
  right.center.set(.02,0,.13);
  right.open=false;right.grip=true;
  assert.equal(step(),null);
  right.center.set(.12,0,.03);
  assert.equal(step(),null);
  right.open=true;right.grip=false;step();
  right.open=false;right.grip=true;
  assert.deepEqual(step(),{from:'left',to:'right'});
});
