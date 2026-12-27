import * as T from 'three';

export const cycleSeconds=240;

export function createDaylight(scene,sky,renderer){
  const ambient=new T.HemisphereLight(0xffedd3,0x8297a8,2);
  // Only the body above the horizon needs a directional shadow map.
  const key=new T.DirectionalLight();
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:110});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.0004;
  key.shadow.normalBias=.035;
  const flame=new T.PointLight(0xffa953,0,10,1.6);
  scene.add(ambient,key,key.target,flame);
  function disc(radius,color){
    const mesh=new T.Mesh(new T.SphereGeometry(radius,24,16),
      new T.MeshBasicMaterial({color,fog:false,depthWrite:false}));
    mesh.renderOrder=-90;
    scene.add(mesh);
    return mesh;
  }
  const sun=disc(8,0xffefb0),moon=disc(6,0xddeaff);
  const dir=new T.Vector3(),day=new T.Color(0xffffff),night=new T.Color(0x172443);
  const dusk=new T.Color(0xff9660),fog=new T.Color(0xb8c9cd);
  let angle=.46,shadowTime=0;
  return {
    get night(){return Math.sin(angle)<0;},
    morning(){angle=.28;shadowTime=0;},
    update(dt,head,torch){
      angle=(angle+dt*2*Math.PI/cycleSeconds)%(2*Math.PI);
      const altitude=Math.sin(angle),dark=altitude<0;
      const light=T.MathUtils.smoothstep(altitude,-.16,.32);
      const twilight=1-T.MathUtils.smoothstep(Math.abs(altitude),0,.28);
      dir.set(.82*Math.cos(angle),altitude,-.57*Math.cos(angle)).normalize();
      sun.position.copy(head).addScaledVector(dir,265);
      moon.position.copy(head).addScaledVector(dir,-265);
      sun.visible=altitude>-.035;moon.visible=altitude<.03;
      sky.material.color.copy(night).lerp(day,light).lerp(dusk,twilight*.55);
      scene.fog.color.copy(night).lerp(fog,light).lerp(dusk,twilight*.5);
      ambient.intensity=.085+1.87*light;
      key.color.set(dark?0x8ab6ff:0xffe2b6);
      if(!dark)key.color.lerp(dusk,twilight);
      key.intensity=(dark?.42:2.55)*T.MathUtils.smoothstep(Math.abs(altitude),0,.28);
      shadowTime-=dt;
      if(shadowTime<=0){
        key.target.position.copy(head);
        key.position.copy(head).addScaledVector(dir,dark?-55:55);
        renderer.shadowMap.needsUpdate=true;
        shadowTime=renderer.xr.isPresenting?.16:.075;
      }
      if(torch)flame.position.copy(torch);
      flame.intensity=torch?14+Math.sin(angle*410)*.55:0;
    }
  };
}
