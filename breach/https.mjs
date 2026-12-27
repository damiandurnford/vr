import {createServer} from 'node:https'
import {readFileSync} from 'node:fs'
import {networkInterfaces} from 'node:os'
import {execFileSync} from 'node:child_process'
import {mkdtempSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const ip=networkInterfaces().en0?.find(a=>a.family==='IPv4')?.address
if(!ip)throw Error('No Wi-Fi address on en0')
const dir=mkdtempSync('/private/tmp/breach-tls-')
process.umask(0o077)
const key=dir+'/key.pem',cert=dir+'/cert.pem'
execFileSync('mkcert',['-key-file',key,'-cert-file',cert,ip],{stdio:'inherit'})
const models=['captain-chair','workstation','turbolift','comms-officer','helm-officer','bulkhead','viewport-rib','overhead-array']
const files=new Map([
 ...models.map(name=>'assets/bridge/'+name+'.glb'),
 'bridge-shell.js',
 'node_modules/three/examples/jsm/loaders/GLTFLoader.js',
 'node_modules/three/examples/jsm/utils/BufferGeometryUtils.js',
 'index.html','main.js','world.js','sky.js','ship.json','node_modules/three/build/three.module.js','node_modules/three/build/three.core.js'].map(f=>['/'+f,readFileSync(f)]))
createServer({key:readFileSync(key),cert:readFileSync(cert)},(req,res)=>{
 const path=req.url.split('?')[0]||'/'
 const body=files.get(path==='/'?'/index.html':path)
 if(!body||!['GET','HEAD'].includes(req.method))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':path.endsWith('.glb')?'model/gltf-binary':path.endsWith('.js')?'text/javascript':path.endsWith('.json')?'application/json':'text/html; charset=utf-8','Cache-Control':'no-cache'})
 res.end(body)
}).listen(8443,ip,()=>console.log('Breach online at https://'+ip+':8443/'))
