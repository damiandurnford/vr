import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage({viewport:{width:950,height:600}}),errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.route('**/main.js',async route=>{
 const res=await route.fetch()
 await route.fulfill({response:res,body:await res.text()+`
 window.testGame={get state(){return [stage,step,breach(),ammo,enemies[0]?.freeze,shield]},forward(z){pos.z=z},look(n){cam.lookAt(switches[n-1].position)},fast(t){elapsed=t},loss(){enter('core');boarders=10}}
 `})
})
await p.goto('http://127.0.0.1:8080');await p.waitForFunction(()=>window.testGame)
const tick=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
const state=()=>p.evaluate(()=>testGame.state)
const snap=name=>p.screenshot({path:'/private/tmp/'+name+'.jpg'})
const press=async code=>{await p.keyboard.press(code);await tick()}
const walk=async z=>{await p.evaluate(z=>testGame.forward(z),z);await tick()}
async function puzzle(z,seq){
 await walk(z)
 for(const n of seq){
 await p.evaluate(n=>testGame.look(n),n);await tick()
 await press('e');console.log(n,await state())
 }}
await p.click('#start');await p.evaluate(()=>testGame.fast(9));await press('e')
assert.equal((await state())[0],'lift')
await p.evaluate(()=>testGame.fast(5));await tick();await snap('deck')
await press('Space');assert.ok((await state())[4]>0)
await press('g');await p.waitForFunction(()=>testGame.state[2]===0,null,{timeout:4000})
await puzzle(-9,[2,1,3]);await puzzle(-36,[1,3,2])
assert.equal((await state())[0],'core');await snap('core')
await puzzle(-13,[3,1,2])
assert.equal(await p.locator('#tag').textContent(),'MISSION COMPLETE');await p.click('#start');await tick()
await p.evaluate(()=>testGame.loss());await tick()
assert.equal(await p.locator('#tag').textContent(),'SIGNAL LOST')
assert.deepEqual(errors,[])
}finally{await browser.close()}
