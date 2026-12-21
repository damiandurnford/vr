import * as T from 'three';

// Use the Blender UVs. Generate once per material and share across all mounts.
export function textureWeapons(scene) {
  const seen=new Set();
  let seed=738;
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  scene.traverse(({material:m})=>{
    if (!m || seen.has(m)) return;
    seen.add(m);
    const size=256, pixels=new Uint8Array(size*size*4);
    for (let y=0;y<size;y++) {
      const brush=noise();
      for (let x=0;x<size;x++) {
        const u=x/size*Math.PI*2,v=y/size*Math.PI*2;
        const grain=Math.sin(23*u+2*Math.sin(2*v+Math.sin(u))+Math.sin(5*u+v));
        const n=noise();
        let tone;
        switch(m.name) {
          case 'Yew': tone=.8+.15*grain+.05*Math.sin(62*u+grain)-.12*n; break;
          case 'Cordovan': tone=.55+.32*n+.12*Math.cos(32*v+u); break;
          case 'Feather': tone=.87+.1*Math.sin(31*v+8*u); break;
          case 'Enamel': tone=.86+.06*n+.06*Math.cos(9*u)*Math.sin(9*v); break;
          default: tone=.76+.14*brush+.09*n;
        }
        const i=(y*size+x)*4;
        pixels[i]=pixels[i+1]=pixels[i+2]=255*tone;
        pixels[i+3]=255;
      }
    }
    const map=new T.DataTexture(pixels,size,size);
    map.generateMipmaps=true;
    map.minFilter=T.LinearMipmapLinearFilter; map.magFilter=T.LinearFilter;
    map.needsUpdate=true;
    m.map=map;
    m.bumpMap=map; m.bumpScale=m.name==='Yew' ? .002 : .0005;
    m.needsUpdate=true;
  });
}
