import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createSettlement} from '../src/settlement.js';
import {createMarket} from '../src/market.js';
import {createJourney} from '../src/journey.js';

test('a knock leaves the latch closed, then lowering the lever and pushing opens from either side',()=>{
  for(const side of [1,-1]){
    const settlement=createSettlement(new Scene(),[],[]);
    const b=settlement.addHouse(0,0,1,'Test','home',1,7,7);
    const player=new Vector3(3.5+side*.65,1.6,0);
    const point=new Vector3(3.5+side*.1,1.4,0);
    let knocks=0,turns=0;
    const hand={point,down:true,previous:new Vector3(3.5+side*.21,1.4,0)};
    const update=()=>b.door.hands({right:hand},player,()=>knocks++,()=>{
      turns++;b.interact(player,'lever');
    });
    update();
    assert.equal(knocks,1);assert.ok(!b.door.free);
    point.set(3.5+side*.18,1.18,-.46);hand.fresh=true;update();
    assert.ok(!b.door.free);
    hand.fresh=false;point.y-=.09;update();
    assert.equal(turns,1);assert.ok(b.door.free);
    assert.ok(b.hinge.getObjectByName('Lever').rotation.z>.4);
    assert.equal(b.hinge.rotation.y,0);
    point.x=3.5;update();
    settlement.update(.15,player);
    assert.ok(b.hinge.rotation.y*side>.1);
    const angle=b.hinge.rotation.y;
    settlement.update(.12,player);
    assert.ok(Math.abs(b.hinge.rotation.y)>Math.abs(angle));
    settlement.update(9,new Vector3(10,1,0));
    assert.equal(b.hinge.rotation.y,0);
  }
});

test('only night permits picking fruit, one per apple, respecting capacity and dawn restock',()=>{
  const market=createMarket(new Scene(),[{x:5,z:0}]),j=createJourney();
  const point=new Vector3(-.32,1.01,-1.365);
  assert.equal(market.near(point,null),null);
  market.update(true);
  const fruit=market.near(point,null);
  assert.ok(fruit.take(j).packed);
  assert.equal(fruit.take(j),undefined);
  assert.equal(market.near(point,null),null);
  assert.equal(j.apples,2);assert.equal(j.coins,5);
  market.update(false);market.update(true);
  while(j.items.length<16)j.takeApple();
  assert.match(market.near(point,null).take(j).text,/full/);
  j.selectApple();j.eat();
  assert.ok(market.near(point,null).take(j).packed);
  assert.equal(j.items.length,16);
});
