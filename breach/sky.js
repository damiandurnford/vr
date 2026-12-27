import * as T from 'three'
export function cosmos(){
 const sky=new T.Mesh(new T.SphereGeometry(190,40,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 v;void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 v;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 f=fract(p); f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float cloud(vec2 p){float s=0.,w=.55;for(int i=0;i<7;i++){s+=noise(p)*w;p=mat2(1.7,1.2,-1.2,1.7)*p;w*=.52;}return s;}
 void main(){vec3 d=normalize(v);vec2 p=d.xy;float n=cloud(p*4.+cloud(p*6.));
 float band=exp(-4.*abs(p.y-.48*p.x+.13+n*.19));
 vec3 c=vec3(.012,.025,.058)+band*pow(n,3.)*vec3(.55,1.1,1.85);
 float h=length(p-vec2(.64,-1.39))-1.18;
 if(d.z<0.){
 c+=vec3(.34,.66,1.)*exp(-abs(h)*60.)+vec3(.72,.84,1.)*exp(-abs(h)*340.);
 if(h<0.)c=c*exp(h*31.)+vec3(.14,.27,.48)*pow(cloud(p*30.),2.)*exp(h*8.);
 c+=vec3(.8,.55,.35)*exp(-length(p-vec2(.74,-.21))*12.);
 }
 gl_FragColor=vec4(c,1.);}`}))
 const pts=[]
 for(let i=0;i<23000;i++){const v=new T.Vector3().randomDirection();if(v.z<0&&Math.hypot(v.x-.64,v.y+1.39)<1.18)continue;pts.push(...v.multiplyScalar(160).toArray())}
 sky.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),new T.PointsMaterial({size:.29,color:0xbddfff})))
 return sky
}
export async function vessel(){
 const [v,ids,palette]=await (await fetch('ship.json')).json()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 const colors=palette.map(c=>new T.Color('#'+c).toArray())
 g.setAttribute('color',new T.Float32BufferAttribute(ids.flatMap(i=>[...colors[i],...colors[i],...colors[i]]),3))
 const ship=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 for(const s of [.94,.925,.53,.48,.16]){
 const ring=new T.Mesh(new T.RingGeometry(s-.012,s,3,1,Math.PI/2),new T.MeshBasicMaterial({color:0xff6825,side:T.DoubleSide}))
 ring.scale.setScalar(1.15);ring.position.z=.034;ship.add(ring)
 }
 return ship
}
