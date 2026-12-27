import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3,Quaternion} from 'three';
import {mapGrips,packFold,wristBinding,foldedWidth,packWidth,packHit,layOutPack,sides,opposite} from '../src/pack.js';
import {createJourney} from '../src/journey.js';

test('the same 16 physical cards follow either hand at the grip midpoint',()=>{
  const pose={transform:{orientation:new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.63)}};
  const panel=new Group(),anchor=new Vector3(-.25,1.35,-.5);
  for(const holder of sides){
    layOutPack(panel,holder,anchor,pose.transform.orientation);
    const free=opposite(holder);
    assert.equal(packHit(panel,holder,anchor),'handle');
    const far=panel.localToWorld(new Vector3((holder==='left'?1:-1)*packWidth/2,0,0));
    assert.equal(packHit(panel,free,far),'handle');
    for(let i=0;i<16;i++){
      const p=new Vector3((i%4-1.5)*.105,(1.5-Math.floor(i/4))*.0735,0);
      assert.equal(packHit(panel,free,panel.localToWorld(p.clone())),i);
      assert.equal(packHit(panel,free,panel.localToWorld(p.setZ(.1))),-1);
    }
  }
});

test('the map requires contact at the free edge, refolds and closes on primary release',()=>{
  const pose={transform:{orientation:new Quaternion()}};
  const hands=mapGrips(),points={left:new Vector3(),right:new Vector3(.6,0,0)};
  const both={left:true,right:true};
  hands.start('left');
  let map=hands.update(points,both,both,pose);
  assert.equal(map.ends.right.x,.15);
  points.right.x=.15;
  hands.update(points,both,{right:true},pose);
  points.right.x=.68;
  assert.equal(hands.update(points,both,{},pose).ends.right.x,.68);
  assert.equal(hands.update(points,{left:true},{},pose).ends.right.x,.15);
  points.right.x=.15;
  hands.update(points,both,{right:true},pose);
  assert.equal(hands.update(points,{right:true},{},pose),null);
  assert.equal(hands.update(points,{},{},pose),null);
});

test('bow and arrow occupy one slot alongside separate melee weapons',()=>{
  assert.deepEqual(createJourney().items,['Map','Torch','Bow & Arrow','Shield','Sword','Apple']);
});

test('pack retains wrist tilt around the grip and refolds without flickering',()=>{
  const binding=wristBinding(),start=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.7);
  const level=new Quaternion();
  assert.ok(binding.track(start,level).angleTo(level)<1e-6);
  const tilt=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),.45);
  const rotated=binding.track(tilt.clone().multiply(start),start);
  assert.ok(rotated.angleTo(tilt)<1e-6);
  const fold=packFold(),panel=new Group(),anchor=new Vector3(.3,1,-.45);
  fold.start(true);
  layOutPack(panel,'right',anchor,rotated,fold.span);
  assert.equal(packHit(panel,'left',panel.localToWorld(new Vector3(-foldedWidth/2,0,0)),fold.span),'handle');
  assert.equal(packHit(panel,'left',panel.position,fold.span),-1);
  fold.grab();fold.stretch(.46);fold.stretch(.37);fold.release();
  assert.equal(fold.span,packWidth);
  fold.grab();fold.stretch(.19);fold.release();
  assert.equal(fold.span,foldedWidth);
});

test('overstretch snaps to the original map holder and requires a new grab',()=>{
  const pose={transform:{orientation:new Quaternion()}};
  for(const side of sides){
    const grip=mapGrips(),both={left:true,right:true};
    const points={left:new Vector3(),right:new Vector3(.15,0,0)};
    grip.start(side);grip.update(points,both,both,pose);
    points.right.x=.78;
    assert.equal(grip.update(points,both,{},pose).ends.right.x,.78);
    points.right.x=.84;
    const {ends,main}=grip.update(points,both,{},pose);
    assert.equal(main,side);
    assert.ok(Math.abs(ends.left.distanceTo(ends.right)-.15)<1e-6);
    points.right.x=.5;
    const folded=grip.update(points,both,{},pose).ends;
    assert.ok(Math.abs(folded.left.distanceTo(folded.right)-.15)<1e-6);
  }
});

test('native XR orientation fields produce a finite wrist binding and selectable cards',()=>{
  const viewer=Object.freeze({x:0,y:Math.SQRT1_2,z:0,w:Math.SQRT1_2});
  const q=wristBinding().track(new Quaternion(),viewer);
  assert.ok(q.toArray().every(Number.isFinite));
  const panel=new Group(),anchor=new Vector3(-.3,1.35,-.45);
  layOutPack(panel,'left',anchor,q);
  assert.equal(packHit(panel,'right',anchor.clone().add(new Vector3(0,.11,-.1025))),0);
});

test('the three bottom tabs are distinct from the last row of cards',()=>{
  const pack=new Group();
  for(const [index,x] of [-.14,0,.14].entries()){
    const point=new Vector3(x,-.18,0);
    assert.equal(packHit(pack,'right',point),16+index);
    assert.equal(packHit(pack,'right',point,foldedWidth),-1);
  }
});
