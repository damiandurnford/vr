import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1100,height:700}})
page.on('pageerror',e=>console.log(e));page.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await page.goto('http://127.0.0.1:8080');await page.waitForTimeout(1200)
const snap=async name=>page.screenshot({path:'/private/tmp/'+name+'.jpg'})
await snap('menu')
await page.click('#start');await page.waitForTimeout(4200);await snap('bridge')
console.log(await page.locator('#msg').textContent())
}finally{await browser.close()}
