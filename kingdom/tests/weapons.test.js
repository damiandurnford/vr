import test from 'node:test';
import assert from 'node:assert/strict';
import { createWeaponState, toggleLeftWeapon, toggleRightWeapon, weaponPresentation, consumeEquippedArrow } from '../src/weapons.js';

test('weapon buttons equip the bow and arrow, then put away the bow',()=>{
  const state=createWeaponState();
  assert.equal(weaponPresentation(state).left.icon,'bow');
  assert.equal(weaponPresentation(state).right.icon,'sword');
  toggleLeftWeapon(state);
  assert.equal(state.bow,true);
  assert.deepEqual(weaponPresentation(state).left,{icon:'bow',active:true,status:'bow equipped, unlimited arrows',arrows:Infinity});
  assert.deepEqual(weaponPresentation(state).right,{icon:'arrow',active:false,status:'arrow ready'});
  toggleRightWeapon(state);
  assert.equal(state.arrow,true);
  assert.equal(weaponPresentation(state).right.active,true);
  toggleRightWeapon(state);
  assert.equal(state.bow,true);
  assert.equal(state.arrow,false);
  toggleLeftWeapon(state);
  assert.deepEqual(state,{set:null,bow:false,arrow:false,sword:false,shield:false,arrows:Infinity});
});

test('bow and arrow can be put away separately',()=>{
  const state=createWeaponState();
  toggleLeftWeapon(state); toggleRightWeapon(state);
  toggleLeftWeapon(state);
  assert.equal(state.bow,false);
  assert.equal(state.arrow,true);
  assert.equal(weaponPresentation(state).right.active,true);
  toggleRightWeapon(state);
  assert.equal(state.set,null);
});

test('sword and shield can be equipped and returned independently',()=>{
  const state=createWeaponState();
  toggleRightWeapon(state);
  assert.deepEqual(weaponPresentation(state).right,{icon:'sword',active:true,status:'sword equipped'});
  assert.deepEqual(weaponPresentation(state).left,{icon:'shield',active:false,status:'shield ready'});
  toggleLeftWeapon(state);
  assert.equal(state.shield,true);
  toggleRightWeapon(state);
  assert.equal(state.sword,false);
  assert.equal(state.shield,true);
  toggleLeftWeapon(state);
  assert.deepEqual(state,{set:null,bow:false,arrow:false,sword:false,shield:false,arrows:Infinity});
});

test('firing an equipped arrow clears the nock and leaves the bow ready',()=>{
  const state=createWeaponState();
  toggleLeftWeapon(state); toggleRightWeapon(state);
  assert.equal(consumeEquippedArrow(state),true);
  assert.equal(state.arrows,Infinity);
  assert.equal(state.arrow,false);
  assert.equal(weaponPresentation(state).left.status,'bow equipped, unlimited arrows');
  assert.equal(consumeEquippedArrow(state),false);
});

test('unlimited arrows can be nocked again after every shot',()=>{
  const state=toggleLeftWeapon(createWeaponState());
  for(let i=0;i<100;i++) {
    toggleRightWeapon(state);
    assert.ok(consumeEquippedArrow(state));
    assert.equal(state.arrows,Infinity);
  }
});
