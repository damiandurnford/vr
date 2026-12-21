import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeStick, createTouchControls } from '../src/touch-controls.js';

test('touch sticks have a dead zone and clamp diagonal input', () => {
  assert.deepEqual(normalizeStick(2,1,40),{x:0,y:0});
  const diagonal=normalizeStick(100,100,40);
  assert.ok(Math.abs(Math.hypot(diagonal.x,diagonal.y)-1)<1e-8);
  assert.deepEqual(normalizeStick(1,1,0),{x:0,y:0});
});

class Element {
  constructor(dataset={}) {
    this.dataset=dataset; this.handlers={}; this.style={}; this.firstElementChild={style:{}};
    this.label={textContent:dataset.action==='interact' ? 'Interact' : ''};
    this.attributes={}; this.classes=new Set();
    this.classList={add:name=>this.classes.add(name),remove:name=>this.classes.delete(name),toggle:(name,value)=>value ? this.classes.add(name) : this.classes.delete(name)};
  }
  addEventListener(type,fn) { this.handlers[type]=fn; }
  setAttribute(name,value) { this.attributes[name]=value; }
  querySelector(selector) { return selector==='.button-label' ? this.label : null; }
  setPointerCapture() {}
  getBoundingClientRect() { return {left:0,top:0,width:100,height:100}; }
  send(type,id,x=50,y=50,kind='touch') {
    this.handlers[type]?.({pointerId:id,clientX:x,clientY:y,pointerType:kind,preventDefault() {}});
  }
}
test('multitouch sticks, held buttons and view dragging reset independently', () => {
  const left=new Element({stick:'left'}), right=new Element({stick:'right'});
  const sprint=new Element({action:'sprint'}), canvas=new Element(), actions=[], looks=[];
  const root={hidden:false,querySelectorAll:selector=>selector==='[data-stick]' ? [left,right] : [sprint]};
  const controls=createTouchControls(root,canvas,{onLook:(x,y)=>looks.push([x,y]),onAction:(a,p)=>actions.push([a,p])});
  left.send('pointerdown',1,85,50); right.send('pointerdown',2,50,15);
  sprint.send('pointerdown',3); canvas.send('pointerdown',4,10,10); canvas.send('pointermove',4,17,6);
  assert.ok(controls.sticks.left.x>.9 && controls.sticks.right.y<-.9);
  assert.ok(controls.pressed.has('sprint')); assert.deepEqual(looks,[[7,-4]]);
  left.send('pointercancel',1); assert.equal(controls.sticks.left.x,0);
  controls.setVisible(false);
  assert.equal(root.hidden,true); assert.equal(controls.sticks.right.y,0);
  assert.deepEqual(actions,[['sprint',true],['sprint',false]]);
});

test('mouse can drag either on-screen joystick',()=>{
  const left=new Element({stick:'left'}), right=new Element({stick:'right'});
  const root={hidden:false,querySelectorAll:selector=>selector==='[data-stick]'?[left,right]:[]};
  const controls=createTouchControls(root,new Element(),{onLook() {},onAction() {}});
  left.send('pointerdown',11,85,50,'mouse'); left.send('pointermove',11,15,50,'mouse');
  right.send('pointerdown',12,50,85,'mouse'); right.send('pointermove',12,50,15,'mouse');
  assert.ok(controls.sticks.left.x<-.9);
  assert.ok(controls.sticks.right.y<-.9);
});

test('toggle buttons persist after release and switch off on the next press', () => {
  const sprint=new Element({action:'sprint',toggle:'true'}), root={hidden:false,querySelectorAll:()=>[sprint]};
  const calls=[], controls=createTouchControls(root,new Element(),{onLook() {},onAction:(action,pressed)=>calls.push([action,pressed])});
  sprint.send('pointerdown',1); sprint.send('pointerup',1);
  assert.equal(controls.pressed.has('sprint'),true);
  sprint.send('pointerdown',2); sprint.send('pointerup',2);
  assert.equal(controls.pressed.has('sprint'),false);
  assert.deepEqual(calls,[['sprint',true],['sprint',false]]);
});

test('mouse or touch clicks on weapon buttons equip and preserve the active highlight',()=>{
  const weapon=new Element({action:'weapon-left'}), root={hidden:false,querySelectorAll:()=>[weapon]};
  let equipped=false, controls;
  const presentation=()=>({
    left:{icon:'bow',active:equipped,status:equipped?'bow equipped':'empty',arrows:18},
    right:{icon:'arrow',active:false,status:'empty'}
  });
  controls=createTouchControls(root,new Element(),{onLook() {},onAction(action,pressed) {
    if (action==='weapon-left' && pressed) { equipped=!equipped; controls.setWeaponState(presentation()); }
  }});
  weapon.send('click',1);
  assert.equal(weapon.classes.has('is-pressed'),true);
  weapon.send('click',2);
  assert.equal(weapon.classes.has('is-pressed'),false);
});

test('the target-aware Interact label updates and highlights both button locations', () => {
  const left=new Element({action:'interact'}), right=new Element({action:'interact'});
  const root={hidden:false,querySelectorAll:()=>[left,right]};
  const controls=createTouchControls(root,new Element(),{onLook() {},onAction() {}});
  controls.setInteractLabel('Pick up Orb',true);
  for (const button of [left,right]) {
    assert.equal(button.label.textContent,'Pick up Orb');
    assert.equal(button.attributes['aria-label'],'Pick up Orb');
    assert.equal(button.classes.has('target-active'),true);
  }
  controls.setInteractLabel('',false);
  assert.equal(left.label.textContent,'Interact'); assert.equal(left.classes.has('target-active'),false);
});

test('keyboard state can latch controls and flash both Interact buttons', async () => {
  const sprint=new Element({action:'sprint'}), inventory=new Element({action:'inventory',toggle:'true'});
  const left=new Element({action:'interact'}), right=new Element({action:'interact'});
  const buttons=[sprint,inventory,left,right], root={hidden:false,querySelectorAll:selector=>selector==='[data-stick]' ? [] : buttons};
  const controls=createTouchControls(root,new Element(),{onLook() {},onAction() {}});
  controls.setActionState('sprint',true);
  assert.equal(sprint.classes.has('is-pressed'),true);
  controls.setActionState('sprint',false);
  assert.equal(sprint.classes.has('is-pressed'),false);
  controls.flashAction('interact',10);
  assert.equal(left.classes.has('is-flashing'),true);
  assert.equal(right.classes.has('is-flashing'),true);
  await new Promise(resolve=>setTimeout(resolve,20));
  assert.equal(left.classes.has('is-flashing'),false);
  assert.equal(right.classes.has('is-flashing'),false);
  controls.setActionState('inventory',true,true);
  assert.equal(controls.pressed.has('inventory'),true);
  inventory.send('pointerdown',3);
  assert.equal(controls.pressed.has('inventory'),false);
});

test('a held Shift can light Sprint without overwriting its shared toggle latch', () => {
  const sprint=new Element({action:'sprint',toggle:'true'}), calls=[];
  const root={hidden:false,querySelectorAll:()=>[sprint]};
  const controls=createTouchControls(root,new Element(),{onLook() {},onAction:(action,active)=>calls.push([action,active])});
  controls.setActionState('sprint',true,true,false);
  assert.equal(sprint.classes.has('is-pressed'),true);
  assert.equal(controls.pressed.has('sprint'),false);
  sprint.send('pointerdown',1);
  assert.equal(controls.pressed.has('sprint'),true);
  assert.deepEqual(calls,[['sprint',true]]);
  controls.setActionState('sprint',true,true,true);
  sprint.send('pointerdown',2);
  assert.equal(controls.pressed.has('sprint'),false);
  assert.deepEqual(calls,[['sprint',true],['sprint',false]]);
});

test('joystick indicators light during input without changing joystick movement state', () => {
  const stick=new Element({stick:'left'}), root={hidden:false,querySelectorAll:selector=>selector==='[data-stick]' ? [stick] : []};
  const controls=createTouchControls(root,new Element(),{onLook() {},onAction() {}});
  controls.setStickIndicator('left',.6,.8);
  assert.equal(stick.classes.has('is-active'),true);
  assert.deepEqual(controls.sticks.left,{x:0,y:0});
  const keyboardTransform=stick.firstElementChild.style.transform;
  stick.send('pointerdown',1,90,50);
  const pointerTransform=stick.firstElementChild.style.transform;
  controls.setStickIndicator('left',0,0);
  assert.equal(stick.firstElementChild.style.transform,pointerTransform);
  assert.notEqual(pointerTransform,keyboardTransform);
  stick.send('pointerup',1,90,50);
  assert.equal(stick.classes.has('is-active'),false);
});

test('left and right Interact buttons can be tapped without sharing held-pointer state', () => {
  const left=new Element({action:'interact',hand:'left'}), right=new Element({action:'interact',hand:'right'}), calls=[];
  const root={hidden:false,querySelectorAll:()=>[left,right]};
  createTouchControls(root,new Element(),{onLook() {},onAction:(action,pressed,hand)=>calls.push([action,pressed,hand])});
  left.send('pointerdown',1); left.send('pointerup',1);
  right.send('pointerdown',2); right.send('pointerup',2);
  assert.deepEqual(calls,[['interact',true,'left'],['interact',false,'left'],['interact',true,'right'],['interact',false,'right']]);
});

test('desktop mouse dragging on the game view drives look input', () => {
  const root={hidden:false,querySelectorAll:()=>[]}, canvas=new Element(), look=[];
  createTouchControls(root,canvas,{onLook:(x,y)=>look.push([x,y]),onAction() {}});
  canvas.send('pointerdown',4,100,120,'mouse'); canvas.send('pointermove',4,130,105,'mouse');
  canvas.send('pointerup',4,130,105,'mouse');
  assert.deepEqual(look,[[30,-15]]);
});
