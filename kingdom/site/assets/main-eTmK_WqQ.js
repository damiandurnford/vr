const gu="attached",Vd="detached";const ht="srgb",dn="srgb-linear",Na="linear",dt="srgb";const _u="300 es";class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xu=1234567;const ao=Math.PI/180,gs=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Dc(i,e){return(i%e+e)%e}function Wd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Xd(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function qd(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function Yd(i,e=1){return e-Math.abs(Dc(i,e*2)-e)}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $d(i,e){return i+Math.random()*(e-i)}function Jd(i){return i*(.5-Math.random())}function Qd(i){i!==void 0&&(xu=i);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(i){return i*ao}function tp(i){return i*gs}function np(i){return(i&i-1)===0&&i!==0}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sp(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const He={DEG2RAD:ao,RAD2DEG:gs,generateUUID:ni,clamp:Ze,euclideanModulo:Dc,mapLinear:Wd,inverseLerp:Xd,lerp:lo,damp:qd,pingpong:Yd,smoothstep:Kd,smootherstep:jd,randInt:Zd,randFloat:$d,randFloatSpread:Jd,seededRandom:Qd,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:rp,setQuaternionFromProperEuler:sp,normalize:ct,denormalize:Qn};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),x=Math.atan2(E,p*S);m=Math.sin(m*x)/E,a=Math.sin(a*x)/E}const y=a*S;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+_*y,m===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _l=new I,vu=new pt;class Xe{constructor(e,t,n,r,s,o,a,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=r[0],m=r[3],p=r[6],S=r[1],M=r[4],y=r[7],E=r[2],x=r[5],b=r[8];return s[0]=o*_+a*S+c*E,s[3]=o*m+a*M+c*x,s[6]=o*p+a*y+c*b,s[1]=l*_+u*S+h*E,s[4]=l*m+u*M+h*x,s[7]=l*p+u*y+h*b,s[2]=f*_+d*S+g*E,s[5]=f*m+d*M+g*x,s[8]=f*p+d*y+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=f*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xl=new Xe;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){const i=yo("canvas");return i.style.display="block",i}const yu={};function Mo(i){i in yu||(yu[i]=!0,console.warn(i))}function ap(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Mu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),i}const nt=lp();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lr;class cp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=yo("canvas")),Lr.width=e.width,Lr.height=e.height;const r=Lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let up=0;class Nc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vl(r[o].image)):s.push(vl(r[o]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hp=0;const yl=new I;class Vt extends Es{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=Vt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ni(),this.name="",this.source=new Nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=300;Vt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(d+1)/2,E=(p+1)/2,x=(u+f)/4,b=(h+_)/4,w=(g+m)/4;return M>y&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=x/n,s=b/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=x/r,s=w/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=b/s,r=w/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends Es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Vt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends fp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gf extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),Go.subVectors(this.max,Ds),Dr.subVectors(e.a,Ds),Nr.subVectors(e.b,Ds),Ur.subVectors(e.c,Ds),Oi.subVectors(Nr,Dr),Bi.subVectors(Ur,Nr),ir.subVectors(Dr,Ur);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ir.z,ir.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ir.z,0,-ir.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ir.y,ir.x,0];return!Ml(t,Dr,Nr,Ur,Go)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,Dr,Nr,Ur,Go))?!1:(Ho.crossVectors(Oi,Bi),t=[Ho.x,Ho.y,Ho.z],Ml(t,Dr,Nr,Ur,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new I,new I,new I,new I,new I,new I,new I,new I],Kn=new I,zo=new Ni,Dr=new I,Nr=new I,Ur=new I,Oi=new I,Bi=new I,ir=new I,Ds=new I,Go=new I,Ho=new I,rr=new I;function Ml(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){rr.fromArray(i,s);const a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const pp=new Ni,Ns=new I,Sl=new I;class yi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ns,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Sl)),this.expandByPoint(Ns.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ti=new I,bl=new I,Vo=new I,ki=new I,Tl=new I,Wo=new I,wl=new I;class Do{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bl.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(bl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=ki.dot(this.direction),c=-ki.dot(Vo),l=ki.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bl).addScaledVector(Vo,f),d}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);const n=Ti.dot(this.direction),r=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,r,s){Tl.subVectors(t,e),Wo.subVectors(n,e),wl.crossVectors(Tl,Wo);let o=this.direction.dot(wl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);const c=a*this.direction.dot(Wo.crossVectors(ki,Wo));if(c<0)return null;const l=a*this.direction.dot(Tl.cross(ki));if(l<0||c+l>o)return null;const u=-a*ki.dot(wl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,g,_,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,_,m)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){const r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),zi.crossVectors(n,bn),zi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),zi.crossVectors(n,bn)),zi.normalize(),Xo.crossVectors(bn,zi),r[0]=zi.x,r[4]=Xo.x,r[8]=bn.x,r[1]=zi.y,r[5]=Xo.y,r[9]=bn.y,r[2]=zi.z,r[6]=Xo.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],y=n[11],E=n[15],x=r[0],b=r[4],w=r[8],T=r[12],v=r[1],A=r[5],R=r[9],L=r[13],N=r[2],B=r[6],k=r[10],F=r[14],D=r[3],V=r[7],q=r[11],ee=r[15];return s[0]=o*x+a*v+c*N+l*D,s[4]=o*b+a*A+c*B+l*V,s[8]=o*w+a*R+c*k+l*q,s[12]=o*T+a*L+c*F+l*ee,s[1]=u*x+h*v+f*N+d*D,s[5]=u*b+h*A+f*B+d*V,s[9]=u*w+h*R+f*k+d*q,s[13]=u*T+h*L+f*F+d*ee,s[2]=g*x+_*v+m*N+p*D,s[6]=g*b+_*A+m*B+p*V,s[10]=g*w+_*R+m*k+p*q,s[14]=g*T+_*L+m*F+p*ee,s[3]=S*x+M*v+y*N+E*D,s[7]=S*b+M*A+y*B+E*V,s[11]=S*w+M*R+y*k+E*q,s[15]=S*T+M*L+y*F+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+_*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,M=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,E=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,x=t*S+n*M+r*y+s*E;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=S*b,e[1]=(_*f*s-h*m*s-_*r*d+n*m*d+h*r*p-n*f*p)*b,e[2]=(a*m*s-_*c*s+_*r*l-n*m*l-a*r*p+n*c*p)*b,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*b,e[4]=M*b,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*b,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*b,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*b,e[8]=y*b,e[9]=(g*h*s-u*_*s-g*n*d+t*_*d+u*n*p-t*h*p)*b,e[10]=(o*_*s-g*a*s+g*n*l-t*_*l-o*n*p+t*a*p)*b,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*b,e[12]=E*b,e[13]=(u*_*r-g*h*r+g*n*f-t*_*f-u*n*m+t*h*m)*b,e[14]=(g*a*r-o*_*r-g*n*c+t*_*c+o*n*m-t*a*m)*b,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,_=o*u,m=o*h,p=a*h,S=c*l,M=c*u,y=c*h,E=n.x,x=n.y,b=n.z;return r[0]=(1-(_+p))*E,r[1]=(d+y)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(d-y)*x,r[5]=(1-(f+p))*x,r[6]=(m+S)*x,r[7]=0,r[8]=(g+M)*b,r[9]=(m-S)*b,r[10]=(1-(f+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Fr.set(r[0],r[1],r[2]).length();const o=Fr.set(r[4],r[5],r[6]).length(),a=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);const l=1/s,u=1/o,h=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===2e3)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===2001)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===2e3)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===2001)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fr=new I,jn=new Be,mp=new I(0,0,0),gp=new I(1,1,1),zi=new I,Xo=new I,bn=new I,bu=new Be,Tu=new pt;class si{constructor(e=0,t=0,n=0,r=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _p=0;const wu=new I,Or=new pt,wi=new Be,qo=new I,Us=new I,xp=new I,vp=new pt,Eu=new I(1,0,0),Au=new I(0,1,0),Ru=new I(0,0,1),Cu={type:"added"},yp={type:"removed"},Br={type:"childadded",child:null},El={type:"childremoved",child:null};class it extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=it.DEFAULT_UP.clone();const e=new I,t=new si,n=new pt,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new Xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=it.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Us,qo,this.up):wi.lookAt(qo,Us,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(wi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}it.DEFAULT_UP=new I(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new I,Ei=new I,Al=new I,Ai=new I,kr=new I,zr=new I,Pu=new I,Rl=new I,Cl=new I,Pl=new I,Il=new ot,Ll=new ot,Dl=new ot;class Vn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zn.subVectors(e,t),r.cross(Zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Zn.subVectors(r,t),Ei.subVectors(n,t),Al.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Ei),c=Zn.dot(Al),l=Ei.dot(Ei),u=Ei.dot(Al),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Il,s.x),o.addScaledVector(Ll,s.y),o.addScaledVector(Dl,s.z),o}static isFrontFacing(e,t,n,r){return Zn.subVectors(n,t),Ei.subVectors(e,t),Zn.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Vn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;kr.subVectors(r,n),zr.subVectors(s,n),Rl.subVectors(e,n);const c=kr.dot(Rl),l=zr.dot(Rl);if(c<=0&&l<=0)return t.copy(n);Cl.subVectors(e,r);const u=kr.dot(Cl),h=zr.dot(Cl);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(kr,o);Pl.subVectors(e,s);const d=kr.dot(Pl),g=zr.dot(Pl);if(g>=0&&d<=g)return t.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zr,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Pu.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Pu,a);const p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(kr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Dc(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Nl(o,s,e+1/3),this.g=Nl(o,s,e),this.b=Nl(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){const n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return nt.workingToColorSpace(rn.copy(this),e),Math.round(Ze(rn.r*255,0,255))*65536+Math.round(Ze(rn.g*255,0,255))*256+Math.round(Ze(rn.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(rn.copy(this),t);const n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=ht){nt.workingToColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,r=rn.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Yo);const n=lo(Gi.h,Yo.h,t),r=lo(Gi.s,Yo.s,t),s=lo(Gi.l,Yo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new _e;_e.NAMES=_f;let Mp=0;class Xn extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tt extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new I,Ko=new ve;let Sp=0;class kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class xf extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vf extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bp=0;const Un=new Be,Ul=new it,Gr=new I,Tn=new Ni,Fs=new Ni,Yt=new I;class zt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?vf:xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Tn.min,Fs.min),Tn.expandByPoint(Yt),Yt.addVectors(Tn.max,Fs.max),Tn.expandByPoint(Yt)):(Tn.expandByPoint(Fs.min),Tn.expandByPoint(Fs.max))}Tn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),Yt.add(Gr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;const l=new I,u=new I,h=new I,f=new ve,d=new ve,g=new ve,_=new I,m=new I;function p(w,T,v){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),f.fromBufferAttribute(s,w),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,v),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(A),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(A),a[w].add(_),a[T].add(_),a[v].add(_),c[w].add(m),c[T].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,T=S.length;w<T;++w){const v=S[w],A=v.start,R=v.count;for(let L=A,N=A+R;L<N;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new I,y=new I,E=new I,x=new I;function b(w){E.fromBufferAttribute(r,w),x.copy(E);const T=a[w];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),y.crossVectors(x,T);const A=y.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,A)}for(let w=0,T=S.length;w<T;++w){const v=S[w],A=v.start,R=v.count;for(let L=A,N=A+R;L<N;L+=3)b(e.getX(L+0)),b(e.getX(L+1)),b(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iu=new Be,sr=new Do,jo=new yi,Lu=new I,Zo=new I,$o=new I,Jo=new I,Fl=new I,Qo=new I,Du=new I,ea=new I;class xe extends it{constructor(e=new zt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Qo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Fl.fromBufferAttribute(h,e),o?Qo.addScaledVector(Fl,u):Qo.addScaledVector(Fl.sub(t),u))}t.add(Qo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),sr.copy(e.ray).recast(e.near),!(jo.containsPoint(sr.origin)===!1&&(sr.intersectSphere(jo,Lu)===null||sr.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Iu.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=M;y<E;y+=3){const x=a.getX(y),b=a.getX(y+1),w=a.getX(y+2);r=ta(this,p,e,n,l,u,h,x,b,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);r=ta(this,o,e,n,l,u,h,S,M,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=M;y<E;y+=3){const x=y,b=y+1,w=y+2;r=ta(this,p,e,n,l,u,h,x,b,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const S=m,M=m+1,y=m+2;r=ta(this,o,e,n,l,u,h,S,M,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Tp(i,e,t,n,r,s,o,a){let c;if(e.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===0,a),c===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Zo),i.getVertexPosition(c,$o),i.getVertexPosition(l,Jo);const u=Tp(i,e,t,n,Zo,$o,Jo,Du);if(u){const h=new I;Vn.getBarycoord(Du,Zo,$o,Jo,h),r&&(u.uv=Vn.getInterpolatedAttribute(r,a,c,l,h,new ve)),s&&(u.uv1=Vn.getInterpolatedAttribute(s,a,c,l,h,new ve)),o&&(u.normal=Vn.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Vn.getNormal(Zo,$o,Jo,f.normal),u.face=f,u.barycoord=h}return u}class tn extends zt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(_,m,p,S,M,y,E,x,b,w,T){const v=y/b,A=E/w,R=y/2,L=E/2,N=x/2,B=b+1,k=w+1;let F=0,D=0;const V=new I;for(let q=0;q<k;q++){const ee=q*A-L;for(let ue=0;ue<B;ue++){const ze=ue*v-R;V[_]=ze*S,V[m]=ee*M,V[p]=N,l.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=x>0?1:-1,u.push(V.x,V.y,V.z),h.push(ue/b),h.push(1-q/w),F+=1}}for(let q=0;q<w;q++)for(let ee=0;ee<b;ee++){const ue=f+ee+B*q,ze=f+ee+B*(q+1),lt=f+(ee+1)+B*(q+1),qe=f+(ee+1)+B*q;c.push(ue,ze,qe),c.push(ze,lt,qe),D+=6}a.addGroup(d,D,T),d+=D,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function hn(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const r in n)e[r]=n[r]}return e}function wp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Ep={clone:_s,merge:hn};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class er extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Mf extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new I,Nu=new ve,Uu=new ve;class on extends Mf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Uu),t.subVectors(Uu,Nu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hr=-90,Vr=1;class Cp extends it{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Hr,Vr,e,t);r.layers=this.layers,this.add(r);const s=new on(Hr,Vr,e,t);s.layers=this.layers,this.add(s);const o=new on(Hr,Vr,e,t);o.layers=this.layers,this.add(o);const a=new on(Hr,Vr,e,t);a.layers=this.layers,this.add(a);const c=new on(Hr,Vr,e,t);c.layers=this.layers,this.add(c);const l=new on(Hr,Vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sf extends Vt{constructor(e=[],t=301,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pp extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tn(5,5,5),s=new er({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const o=new xe(r,s),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Cp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Je extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ip={type:"move"};class Ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Fc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new Fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new I;class So{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new So(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bo extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Wr;const Os=new I,Xr=new I,qr=new I,Yr=new ve,Bs=new ve,wf=new Be,na=new I,ks=new I,ia=new I,Fu=new ve,Bl=new ve,Ou=new ve;class Ua extends it{constructor(e=new bo){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new So(n,3,0,!1)),Wr.setAttribute("uv",new So(n,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),wf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ra(na.set(-.5,-.5,0),qr,o,Xr,r,s),ra(ks.set(.5,-.5,0),qr,o,Xr,r,s),ra(ia.set(.5,.5,0),qr,o,Xr,r,s),Fu.set(0,0),Bl.set(1,0),Ou.set(1,1);let a=e.ray.intersectTriangle(na,ks,ia,!1,Os);if(a===null&&(ra(ks.set(-.5,.5,0),qr,o,Xr,r,s),Bl.set(0,1),a=e.ray.intersectTriangle(na,ia,ks,!1,Os),a===null))return;const c=e.ray.origin.distanceTo(Os);c<e.near||c>e.far||t.push({distance:c,point:Os.clone(),uv:Vn.getInterpolation(Os,na,ks,ia,Fu,Bl,Ou,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ra(i,e,t,n,r,s){Yr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Bs.x=s*Yr.x-r*Yr.y,Bs.y=r*Yr.x+s*Yr.y):Bs.copy(Yr),i.copy(e),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(wf)}const Bu=new I,ku=new ot,zu=new ot,Lp=new I,Gu=new Be,sa=new I,kl=new yi,Hu=new Be,zl=new Do;class Dp extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(r),e.ray.intersectsSphere(kl)!==!1&&(Hu.copy(r).invert(),zl.copy(e.ray).applyMatrix4(Hu),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;ku.fromBufferAttribute(r.attributes.skinIndex,e),zu.fromBufferAttribute(r.attributes.skinWeight,e),Bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=zu.getComponent(s);if(o!==0){const a=ku.getComponent(s);Gu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Lp.copy(Bu).applyMatrix4(Gu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ef extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}}class el extends Vt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=1003,u=1003,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vu=new Be,Np=new Be;class Oc{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Np;Vu.multiplyMatrices(a,t[s]),Vu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Oc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new el(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ef),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class fc extends kt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Kr=new Be,Wu=new Be,oa=[],Xu=new Ni,Up=new Be,zs=new xe,Gs=new yi;class _i extends xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Up)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Xu.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Gs.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Kr),Wu.multiplyMatrices(n,Kr),zs.matrixWorld=Wu,zs.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){const c=oa[o];c.instanceId=s,c.object=this,t.push(c)}oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gl=new I,Fp=new I,Op=new Xe;class dr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Gl.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Op.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new yi,Bp=new ve(.5,.5),aa=new I;class Bc{constructor(e=new dr,t=new dr,n=new dr,r=new dr,s=new dr,o=new dr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],S=s[12],M=s[13],y=s[14],E=s[15];if(r[0].setComponents(l-o,d-u,p-g,E-S).normalize(),r[1].setComponents(l+o,d+u,p+g,E+S).normalize(),r[2].setComponents(l+a,d+h,p+_,E+M).normalize(),r[3].setComponents(l-a,d-h,p-_,E-M).normalize(),n)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(l-c,d-f,p-m,E-y).normalize();else if(r[4].setComponents(l-c,d-f,p-m,E-y).normalize(),t===2e3)r[5].setComponents(l+c,d+f,p+m,E+y).normalize();else if(t===2001)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);const t=Bp.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(aa.x=r.normal.x>0?e.max.x:e.min.x,aa.y=r.normal.y>0?e.max.y:e.min.y,aa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Af extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new I,Oa=new I,qu=new Be,Hs=new Do,la=new yi,Hl=new I,Yu=new I;class kc extends it{constructor(e=new zt,t=new Af){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Fa.fromBufferAttribute(t,r-1),Oa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;qu.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(qu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){const p=u.getX(_),S=u.getX(_+1),M=ca(this,e,Hs,c,p,S,_);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(d),p=ca(this,e,Hs,c,_,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){const p=ca(this,e,Hs,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=ca(this,e,Hs,c,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ca(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,r),Oa.fromBufferAttribute(a,s),t.distanceSqToSegment(Fa,Oa,Hl,Yu)>n)return;Hl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:Yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ku=new I,ju=new I;class kp extends kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ku.fromBufferAttribute(t,r),ju.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ku.distanceTo(ju);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zp extends kc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Rf extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zu=new Be,dc=new Do,ua=new yi,ha=new I;class Gp extends it{constructor(e=new zt,t=new Rf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ua.radius+=s,e.ray.intersectsSphere(ua)===!1)return;Zu.copy(r).invert(),dc.copy(e.ray).applyMatrix4(Zu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);ha.fromBufferAttribute(h,m),$u(ha,m,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ha.fromBufferAttribute(h,g),$u(ha,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $u(i,e,t,n,r,s,o){const a=dc.distanceSqToPoint(i);if(a<t){const c=new I;dc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class oi extends Vt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cf extends Vt{constructor(e,t,n=1014,r,s,o,a=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pf extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xs extends zt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new I,u=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mt extends zt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function S(){const y=new I,E=new I;let x=0;const b=(t-e)/n;for(let w=0;w<=s;w++){const T=[],v=w/s,A=v*(t-e)+e;for(let R=0;R<=r;R++){const L=R/r,N=L*c+a,B=Math.sin(N),k=Math.cos(N);E.x=A*B,E.y=-v*n+m,E.z=A*k,h.push(E.x,E.y,E.z),y.set(B,b,k).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-v),T.push(g++)}_.push(T)}for(let w=0;w<r;w++)for(let T=0;T<s;T++){const v=_[T][w],A=_[T+1][w],R=_[T+1][w+1],L=_[T][w+1];(e>0||T!==0)&&(u.push(v,A,L),x+=3),(t>0||T!==s-1)&&(u.push(A,R,L),x+=3)}l.addGroup(p,x,0),p+=x}function M(y){const E=g,x=new ve,b=new I;let w=0;const T=y===!0?e:t,v=y===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;const A=g;for(let R=0;R<=r;R++){const N=R/r*c+a,B=Math.cos(N),k=Math.sin(N);b.x=T*k,b.y=m*v,b.z=T*B,h.push(b.x,b.y,b.z),f.push(0,v,0),x.x=B*.5+.5,x.y=k*.5*v+.5,d.push(x.x,x.y),g++}for(let R=0;R<r;R++){const L=E+R,N=A+R;y===!0?u.push(N,N+1,L):u.push(N+1,N,L),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Er extends Mt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Er(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tl extends zt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new I,y=new I,E=new I;for(let x=0;x<t.length;x+=3)d(t[x+0],M),d(t[x+1],y),d(t[x+2],E),c(M,y,E,S)}function c(S,M,y,E){const x=E+1,b=[];for(let w=0;w<=x;w++){b[w]=[];const T=S.clone().lerp(y,w/x),v=M.clone().lerp(y,w/x),A=x-w;for(let R=0;R<=A;R++)R===0&&w===x?b[w][R]=T:b[w][R]=T.clone().lerp(v,R/A)}for(let w=0;w<x;w++)for(let T=0;T<2*(x-w)-1;T++){const v=Math.floor(T/2);T%2===0?(f(b[w][v+1]),f(b[w+1][v]),f(b[w][v])):(f(b[w][v+1]),f(b[w+1][v+1]),f(b[w+1][v]))}}function l(S){const M=new I;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(S),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function u(){const S=new I;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];const y=m(S)/2/Math.PI+.5,E=p(S)/Math.PI+.5;o.push(y,1-E)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){const M=o[S+0],y=o[S+2],E=o[S+4],x=Math.max(M,y,E),b=Math.min(M,y,E);x>.9&&b<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,M){const y=S*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){const S=new I,M=new I,y=new I,E=new I,x=new ve,b=new ve,w=new ve;for(let T=0,v=0;T<s.length;T+=9,v+=6){S.set(s[T+0],s[T+1],s[T+2]),M.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),x.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),E.copy(S).add(M).add(y).divideScalar(3);const A=m(E);_(x,v+0,S,A),_(b,v+2,M,A),_(w,v+4,y,A)}}function _(S,M,y,E){E<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.vertices,e.indices,e.radius,e.details)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ve:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,r=[],s=[],o=[],a=new I,c=new Be;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class If extends Ui{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hp extends If{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const fa=new I,Vl=new zc,Wl=new zc,Xl=new zc;class Vp extends Ui{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(fa.subVectors(r[0],r[1]).add(r[0]),l=fa);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Vl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),Wl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),Xl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Wl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Xl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Vl.calc(c),Wl.calc(c),Xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ju(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Wp(i,e){const t=1-i;return t*t*e}function Xp(i,e){return 2*(1-i)*i*e}function qp(i,e){return i*i*e}function co(i,e,t,n){return Wp(i,e)+Xp(i,t)+qp(i,n)}function Yp(i,e){const t=1-i;return t*t*t*e}function Kp(i,e){const t=1-i;return 3*t*t*i*e}function jp(i,e){return 3*(1-i)*i*i*e}function Zp(i,e){return i*i*i*e}function uo(i,e,t,n,r){return Yp(i,e)+Kp(i,t)+jp(i,n)+Zp(i,r)}class $p extends Ui{constructor(e=new ve,t=new ve,n=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ve){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,r.x,s.x,o.x,a.x),uo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jp extends Ui{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,r.x,s.x,o.x,a.x),uo(e,r.y,s.y,o.y,a.y),uo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qp extends Ui{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class em extends Ui{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends Ui{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(co(e,r.x,s.x,o.x),co(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends Ui{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(co(e,r.x,s.x,o.x),co(e,r.y,s.y,o.y),co(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Ju(a,c.x,l.x,u.x,h.x),Ju(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var im=Object.freeze({__proto__:null,ArcCurve:Hp,CatmullRomCurve3:Vp,CubicBezierCurve:$p,CubicBezierCurve3:Jp,EllipseCurve:If,LineCurve:Qp,LineCurve3:em,QuadraticBezierCurve:tm,QuadraticBezierCurve3:Gc,SplineCurve:nm});function rm(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Lf(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=cm(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return To(s,o,t,a,c,l,0),o}function Lf(i,e,t,n,r){let s;if(r===ym(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Qu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Qu(o/n|0,i[o],i[o+1],s);return s&&vs(s,s.next)&&(Eo(s),s=s.next),s}function Ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,r,s,o){if(!i)return;!o&&s&&pm(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?om(i,n,r,s):sm(i)){e.push(c.i,i.i,l.i),Eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=am(Ar(i),e),To(i,e,t,n,r,s,2)):o===2&&lm(i,e,t,n,r,s):To(Ar(i),e,t,n,r,s,1);break}}}function sm(i){const e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&no(r,a,s,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function om(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Ct(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),p=pc(d,g,e,t,n),S=pc(_,m,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&no(a,u,c,h,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&no(a,u,c,h,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&no(a,u,c,h,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&no(a,u,c,h,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function am(i,e){let t=i;do{const n=t.prev,r=t.next.next;!vs(n,r)&&Nf(n,t,t.next,r)&&wo(n,r)&&wo(r,n)&&(e.push(n.i,t.i,r.i),Eo(t),Eo(t.next),t=i=r),t=t.next}while(t!==i);return Ar(t)}function lm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_m(o,a)){let c=Uf(o,a);o=Ar(o,o.next),c=Ar(c,c.next),To(o,e,t,n,r,s,0),To(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function cm(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Lf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(gm(l))}r.sort(um);for(let s=0;s<r.length;s++)t=hm(r[s],t);return t}function um(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function hm(i,e){const t=fm(i,e);if(!t)return e;const n=Uf(t,i);return Ar(n,n.next),Ar(t,t.next)}function fm(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(vs(i,t))return t;do{if(vs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Df(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);wo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&dm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function dm(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function pm(i,e,t,n){let r=i;do r.z===0&&(r.z=pc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,mm(r)}function mm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function pc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Df(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function no(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Df(i,e,t,n,r,s,o,a)}function _m(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xm(i,e)&&(wo(i,e)&&wo(e,i)&&vm(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||vs(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vs(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const r=pa(Ct(i,e,t)),s=pa(Ct(i,e,n)),o=pa(Ct(t,n,i)),a=pa(Ct(t,n,e));return!!(r!==s&&o!==a||r===0&&da(i,t,e)||s===0&&da(i,n,e)||o===0&&da(t,i,n)||a===0&&da(t,e,n))}function da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pa(i){return i>0?1:i<0?-1:0}function xm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function vm(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uf(i,e){const t=mc(i.i,i.x,i.y),n=mc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qu(i,e,t,n){const r=mc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ym(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Mm{static triangulate(e,t,n=2){return rm(e,t,n)}}class Hc{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Hc.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];eh(e),th(n,e);let o=e.length;t.forEach(eh);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,th(n,t[c]);const a=Mm.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function eh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ai extends tl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ai(e.radius,e.detail)}}class li extends tl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new li(e.radius,e.detail)}}class pn extends zt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const S=p*f-o;for(let M=0;M<l;M++){const y=M*h-s;g.push(y,-S,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const M=S+l*p,y=S+l*(p+1),E=S+1+l*(p+1),x=S+1+l*p;d.push(M,y,x),d.push(y,E,x)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ii extends zt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,f=new I,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const x=E/t;h.x=-e*Math.cos(r+x*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+x*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(x+y,1-M),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const M=u[p][S+1],y=u[p][S],E=u[p+1][S],x=u[p+1][S+1];(p!==0||o>0)&&d.push(M,y,x),(p!==n-1||c<Math.PI)&&d.push(y,E,x)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class No extends zt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,S=(r+1)*d+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vc extends zt{constructor(e=new Gc(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ve;let u=new I;const h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function _(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),S(),p()}function m(M){u=e.getPointAt(M/t,u);const y=o.normals[M],E=o.binormals[M];for(let x=0;x<=r;x++){const b=x/r*Math.PI*2,w=Math.sin(b),T=-Math.cos(b);c.x=T*y.x+w*E.x,c.y=T*y.y+w*E.y,c.z=T*y.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=r;y++){const E=(r+1)*(M-1)+(y-1),x=(r+1)*M+(y-1),b=(r+1)*M+y,w=(r+1)*(M-1)+y;g.push(E,x,w),g.push(x,b,w)}}function S(){for(let M=0;M<=t;M++)for(let y=0;y<=r;y++)l.x=M/t,l.y=y/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vc(new im[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class xt extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mi extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gi extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sm extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bm extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ma(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wm(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function nh(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function Ff(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class Uo{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Em extends Uo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,c=2*n-t;break;case 2402:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+S*o[l+E]+M*o[c+E]+y*o[h+E];return s}}class Am extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}}class Rm extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class ci{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Em(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Tm(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=2301;class As extends ci{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class Of extends ci{constructor(e,t,n,r){super(e,t,n,r)}}Of.prototype.ValueTypeName="color";class ys extends ci{constructor(e,t,n,r){super(e,t,n,r)}}ys.prototype.ValueTypeName="number";class Cm extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let u=l+a;l!==u;l+=4)pt.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Ms extends ci{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cm(this.times,this.values,this.getValueSize(),e)}}Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends ci{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=2300;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends ci{constructor(e,t,n,r){super(e,t,n,r)}}Ss.prototype.ValueTypeName="vector";class Pm{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lm(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(ci.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const u=wm(c);c=nh(c,1,u),l=nh(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ys(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(s);if(u&&u.length>1){const h=u[1];let f=r[h];f||(r[h]=f=[]),f.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,g,_){if(d.length!==0){const m=[],p=[];Ff(d,m,p,g),m.length!==0&&_.push(new h(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(const _ in d){const m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){const M=f[g];m.push(M.time),p.push(M.morphTarget===_?1:0)}r.push(new ys(".morphTargetInfluence["+_+"]",m,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(Ss,d+".position",f,"pos",r),n(Ms,d+".quaternion",f,"rot",r),n(Ss,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Im(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ss;case"color":return Of;case"quaternion":return Ms;case"bool":case"boolean":return As;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Im(i.type);if(i.times===void 0){const t=[],n=[];Ff(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dm{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Nm=new Dm;class Cs{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class Um extends Error{constructor(e,t){super(e),this.response=t}}class Bf extends Cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Li.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:r});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ri[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let _=0;const m=new ReadableStream({start(p){S();function S(){h.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let x=0,b=u.length;x<b;x++){const w=u[x];w.onProgress&&w.onProgress(E)}p.enqueue(y),S()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Um(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Li.add(`file:${e}`,l);const u=Ri[e];delete Ri[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Ri[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const jr=new WeakMap;class Fm extends Cs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=jr.get(o);h===void 0&&(h=[],jr.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=yo("img");function c(){u(),t&&t(this);const h=jr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}jr.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Li.remove(`image:${e}`);const f=jr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}jr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Om extends Cs{constructor(e){super(e)}load(e,t,n,r){const s=new Vt,o=new Fm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class nl extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bm extends nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ql=new Be,ih=new I,rh=new I;class Wc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bc,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class km extends Wc{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=gs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class zm extends nl{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new km}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sh=new Be,Vs=new I,Yl=new I;class Gm extends Wc{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),r.makeTranslation(-Vs.x,-Vs.y,-Vs.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,n.coordinateSystem,n.reversedDepth)}}class kf extends nl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Xc extends Mf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hm extends Wc{constructor(){super(new Xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zf extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new Hm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ho{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Kl=new WeakMap;class Vm extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Li.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Kl.has(o)===!0)r&&r(Kl.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Kl.set(c,l),Li.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Wm extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const qc="\\[\\]\\.:\\/",Xm=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",qm="[^"+qc.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Km=/(WCOD+)?/.source.replace("WCOD",qm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),$m=new RegExp("^"+Ym+Km+jm+Zm+"$"),Jm=["material","materials","bones","map"];class Qm{constructor(e,t,n){const r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){const t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Jm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=Qm;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const oh=new Be;class Gf{constructor(e,t,n=0,r=1/0){this.ray=new Do(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(e,t=!0,n=[]){return gc(e,this,n,t),n.sort(ah),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)gc(e[r],this,n,t);return n.sort(ah),n}}function ah(i,e){return i.distance-e.distance}function gc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)gc(s[o],e,t,!0)}}function lh(i,e,t,n){const r=e0(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function t0(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,m0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,g0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,K0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,l_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,u_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,g_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,E_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,D_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:r0,alphamap_pars_fragment:s0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:u0,batching_vertex:h0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:b0,color_vertex:T0,common:w0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:K0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:z0,fog_fragment:G0,fog_pars_fragment:H0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:j0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:ug,map_particle_pars_fragment:hg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:_g,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:yg,normal_pars_fragment:Mg,normal_pars_vertex:Sg,normal_vertex:bg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Lg,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:zg,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Zg,uv_pars_fragment:$g,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:e_,background_vert:t_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:r_,cube_vert:s_,cube_frag:o_,depth_vert:a_,depth_frag:l_,distanceRGBA_vert:c_,distanceRGBA_frag:u_,equirect_vert:h_,equirect_frag:f_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:__,meshlambert_frag:x_,meshmatcap_vert:v_,meshmatcap_frag:y_,meshnormal_vert:M_,meshnormal_frag:S_,meshphong_vert:b_,meshphong_frag:T_,meshphysical_vert:w_,meshphysical_frag:E_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:L_,sprite_vert:D_,sprite_frag:N_},he={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},pi={basic:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new _e(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new _e(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hn([he.points,he.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hn([he.common,he.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hn([he.sprite,he.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:hn([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:hn([he.lights,he.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pi.physical={uniforms:hn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ga={r:0,b:0,g:0},ar=new si,U_=new Be;function F_(i,e,t,n,r,s,o){const a=new _e(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function _(M){let y=!1;const E=g(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),y=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===306)?(u===void 0&&(u=new xe(new tn(1,1,1),new er({name:"BackgroundCubeMaterial",uniforms:_s(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(x,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ar.copy(y.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(ar)),u.material.toneMapped=nt.getTransfer(E.colorSpace)!==dt,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new xe(new pn(2,2),new er({name:"BackgroundMaterial",uniforms:_s(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(ga,yf(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:S}}function O_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(v,A,R,L,N){let B=!1;const k=h(L,R,A);s!==k&&(s=k,l(s.object)),B=d(v,L,R,N),B&&g(v,L,R,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(v,A,R,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,A,R){const L=R.wireframe===!0;let N=n[v.id];N===void 0&&(N={},n[v.id]=N);let B=N[A.id];B===void 0&&(B={},N[A.id]=B);let k=B[L];return k===void 0&&(k=f(c()),B[L]=k),k}function f(v){const A=[],R=[],L=[];for(let N=0;N<t;N++)A[N]=0,R[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:L,object:v,attributes:{},index:null}}function d(v,A,R,L){const N=s.attributes,B=A.attributes;let k=0;const F=R.getAttributes();for(const D in F)if(F[D].location>=0){const q=N[D];let ee=B[D];if(ee===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(v,A,R,L){const N={},B=A.attributes;let k=0;const F=R.getAttributes();for(const D in F)if(F[D].location>=0){let q=B[D];q===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(q=v.instanceColor));const ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),N[D]=ee,k++}s.attributes=N,s.attributesNum=k,s.index=L}function _(){const v=s.newAttributes;for(let A=0,R=v.length;A<R;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){const R=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;R[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),N[v]!==A&&(i.vertexAttribDivisor(v,A),N[v]=A)}function S(){const v=s.newAttributes,A=s.enabledAttributes;for(let R=0,L=A.length;R<L;R++)A[R]!==v[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function M(v,A,R,L,N,B,k){k===!0?i.vertexAttribIPointer(v,A,R,N,B):i.vertexAttribPointer(v,A,R,L,N,B)}function y(v,A,R,L){_();const N=L.attributes,B=R.getAttributes(),k=A.defaultAttributeValues;for(const F in B){const D=B[F];if(D.location>=0){let V=N[F];if(V===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),V!==void 0){const q=V.normalized,ee=V.itemSize,ue=e.get(V);if(ue===void 0)continue;const ze=ue.buffer,lt=ue.type,qe=ue.bytesPerElement,$=lt===i.INT||lt===i.UNSIGNED_INT||V.gpuType===1013;if(V.isInterleavedBufferAttribute){const te=V.data,X=te.stride,J=V.offset;if(te.isInstancedInterleavedBuffer){for(let ne=0;ne<D.locationSize;ne++)p(D.location+ne,te.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ne=0;ne<D.locationSize;ne++)m(D.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ne=0;ne<D.locationSize;ne++)M(D.location+ne,ee/D.locationSize,lt,q,X*qe,(J+ee/D.locationSize*ne)*qe,$)}else{if(V.isInstancedBufferAttribute){for(let te=0;te<D.locationSize;te++)p(D.location+te,V.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let te=0;te<D.locationSize;te++)m(D.location+te);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let te=0;te<D.locationSize;te++)M(D.location+te,ee/D.locationSize,lt,q,ee*qe,ee/D.locationSize*te*qe,$)}}else if(k!==void 0){const q=k[F];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(D.location,q);break;case 3:i.vertexAttrib3fv(D.location,q);break;case 4:i.vertexAttrib4fv(D.location,q);break;default:i.vertexAttrib1fv(D.location,q)}}}}S()}function E(){w();for(const v in n){const A=n[v];for(const R in A){const L=A[R];for(const N in L)u(L[N].object),delete L[N];delete A[R]}delete n[v]}}function x(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const R in A){const L=A[R];for(const N in L)u(L[N].object),delete L[N];delete A[R]}delete n[v.id]}function b(v){for(const A in n){const R=n[A];if(R[v.id]===void 0)continue;const L=R[v.id];for(const N in L)u(L[N].object),delete L[N];delete R[v.id]}}function w(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function B_(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==1023&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const w=b===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==1009&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==1015&&!w)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:E,maxSamples:x}}function z_(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new dr,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const S=s?0:n,M=S*4;let y=p.clippingState||null;c.value=y,y=u(g,f,M,d);for(let E=0;E!==M;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function G_(i){let e=new WeakMap;function t(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Pp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const is=4,ch=[.125,.215,.35,.446,.526,.582],gr=20,jl=new Xc,uh=new _e;let Zl=null,$l=0,Jl=0,Ql=!1;const pr=(1+Math.sqrt(5))/2,Zr=1/pr,hh=[new I(-pr,Zr,0),new I(pr,Zr,0),new I(-Zr,0,pr),new I(Zr,0,pr),new I(0,pr,-Zr),new I(0,pr,Zr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],H_=new I;class fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=H_}=s;Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zl,$l,Jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:dn,depthBuffer:!1},r=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(s)),this._blurMaterial=W_(s,e,t)}return r}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,r,s){const c=new on(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(uh),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new Tt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new xe(new tn,_);let p=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(uh),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const E=this._cubeSize;_a(r,y*E,M>2?E:0,E,E),h.setRenderTarget(r),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;_a(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=hh[(r-s-1)%hh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new xe(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*gr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):gr;m>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gr}`);const p=[];let S=0;for(let b=0;b<gr;++b){const w=b/_,T=Math.exp(-w*w/2);p.push(T),b===0?S+=T:b<m&&(S+=2*T)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const y=this._sizeLods[r],E=3*y*(r>M-is?r-M+is:0),x=4*(this._cubeSize-y);_a(t,E,x,3*y,2*y),c.setRenderTarget(t),c.render(h,jl)}}function V_(i){const e=[],t=[],n=[];let r=i;const s=i-is+1+ch.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-is?c=ch[o-i+is-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let x=0;x<d;x++){const b=x%3*2/3-1,w=x>2?0:-1,T=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];S.set(T,_*g*x),M.set(f,m*g*x);const v=[x,x,x,x,x,x];y.set(v,p*g*x)}const E=new zt;E.setAttribute("position",new kt(S,_)),E.setAttribute("uv",new kt(M,m)),E.setAttribute("faceIndex",new kt(y,p)),e.push(E),r>is&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){const n=new wr(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function W_(i,e,t){const n=new Float32Array(gr),r=new I(0,1,0);return new er({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ph(){return new er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function mh(){return new er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function X_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===303||c===304,u=c===301||c===302;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fh(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new fh(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Y_(i,e,t,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let M=0,y=S.length;M<y;M+=3){const E=S[M+0],x=S[M+1],b=S[M+2];f.push(E,x,x,b,b,E)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const E=M+0,x=M+1,b=M+2;f.push(E,x,x,b,b,E)}}else return;const m=new(mf(f)?vf:xf)(f,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function K_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function j_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Z_(i,e,t){const n=new WeakMap,r=new ot;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var d=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let E=a.attributes.position.count*y,x=1;E>e.maxTextureSize&&(x=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const b=new Float32Array(E*x*4*h),w=new gf(b,E,x,h);w.type=1015,w.needsUpdate=!0;const T=y*4;for(let A=0;A<h;A++){const R=p[A],L=S[A],N=M[A],B=E*x*4*A;for(let k=0;k<R.count;k++){const F=k*T;g===!0&&(r.fromBufferAttribute(R,k),b[B+F+0]=r.x,b[B+F+1]=r.y,b[B+F+2]=r.z,b[B+F+3]=0),_===!0&&(r.fromBufferAttribute(L,k),b[B+F+4]=r.x,b[B+F+5]=r.y,b[B+F+6]=r.z,b[B+F+7]=0),m===!0&&(r.fromBufferAttribute(N,k),b[B+F+8]=r.x,b[B+F+9]=r.y,b[B+F+10]=r.z,b[B+F+11]=N.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new ve(E,x)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function $_(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Vf=new Vt,gh=new Cf(1,1),Wf=new gf,Xf=new dp,qf=new Sf,_h=[],xh=[],vh=new Float32Array(16),yh=new Float32Array(9),Mh=new Float32Array(4);function Ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=_h[r];if(s===void 0&&(s=new Float32Array(r),_h[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=xh[e];t===void 0&&(t=new Int32Array(e),xh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function nx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Xt(t,n)}}function ix(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),Xt(t,n)}}function rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Xt(t,n)}}function sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function dx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=515,s=gh):s=Vf,t.setTexture2D(e||s,r)}function px(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xf,r)}function mx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qf,r)}function gx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wf,r)}function _x(i){switch(i){case 5126:return J_;case 35664:return Q_;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return rx;case 5124:case 35670:return sx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return ux;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(i,e){i.uniform1fv(this.addr,e)}function vx(i,e){const t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function yx(i,e){const t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){const t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Sx(i,e){const t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bx(i,e){const t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tx(i,e){const t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wx(i,e){i.uniform1iv(this.addr,e)}function Ex(i,e){i.uniform2iv(this.addr,e)}function Ax(i,e){i.uniform3iv(this.addr,e)}function Rx(i,e){i.uniform4iv(this.addr,e)}function Cx(i,e){i.uniform1uiv(this.addr,e)}function Px(i,e){i.uniform2uiv(this.addr,e)}function Ix(i,e){i.uniform3uiv(this.addr,e)}function Lx(i,e){i.uniform4uiv(this.addr,e)}function Dx(i,e,t){const n=this.cache,r=e.length,s=il(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vf,s[o])}function Nx(i,e,t){const n=this.cache,r=e.length,s=il(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xf,s[o])}function Ux(i,e,t){const n=this.cache,r=e.length,s=il(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qf,s[o])}function Fx(i,e,t){const n=this.cache,r=e.length,s=il(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wf,s[o])}function Ox(i){switch(i){case 5126:return xx;case 35664:return vx;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return Tx;case 5124:case 35670:return wx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}class Bx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_x(t.type)}}class kx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ox(t.type)}}class zx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function Sh(i,e){i.seq.push(e),i.map[e.id]=e}function Gx(i,e,t){const n=i.name,r=n.length;for(ec.lastIndex=0;;){const s=ec.exec(n),o=ec.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sh(t,l===void 0?new Bx(a,i,e):new kx(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new zx(a),Sh(t,h)),t=h}}}class Aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Gx(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function bh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hx=37297;let Vx=0;function Wx(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Th=new Xe;function Xx(i){nt._getMatrix(Th,nt.workingColorSpace,i);const e=`mat3( ${Th.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Wx(i.getShaderSource(e),a)}else return s}function qx(i,e){const t=Xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xa=new I;function Kx(){nt.getLuminanceCoefficients(xa);const i=xa.x.toFixed(4),e=xa.y.toFixed(4),t=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Zx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function io(i){return i!==""}function Eh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(Jx,e1)}const Qx=new Map;function e1(i,e){let t=je[e];if(t===void 0){const n=Qx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}const t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(t1,n1)}function n1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ch(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function r1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function o1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function a1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l1(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=i1(t),l=r1(t),u=s1(t),h=o1(t),f=a1(t),d=jx(t),g=Zx(s),_=r.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?je.tonemapping_pars_fragment:"",t.toneMapping!==0?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=_c(o),o=Eh(o,t),o=Ah(o,t),a=_c(a),a=Eh(a,t),a=Ah(a,t),o=Rh(o),a=Rh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+o,y=S+p+a,E=bh(r,r.VERTEX_SHADER,M),x=bh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,E),r.attachShader(_,x),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(A){if(i.debug.checkShaderErrors){const R=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(E)||"",N=r.getShaderInfoLog(x)||"",B=R.trim(),k=L.trim(),F=N.trim();let D=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,E,x);else{const q=wh(r,E,"vertex"),ee=wh(r,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+q+`
`+ee)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||F==="")&&(V=!1);V&&(A.diagnostics={runnable:D,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:p}})}r.deleteShader(E),r.deleteShader(x),w=new Aa(r,_),T=$x(r,_)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,Hx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=x,this}let c1=0;class u1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new h1(e),t.set(e,n)),n}}class h1{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}}function f1(i,e,t,n,r,s,o){const a=new Uc,c=new u1,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,v,A,R,L){const N=R.fog,B=L.geometry,k=T.isMeshStandardMaterial?R.environment:null,F=(T.isMeshStandardMaterial?t:e).get(T.envMap||k),D=F&&F.mapping===306?F.image.height:null,V=g[T.type];T.precision!==null&&(d=r.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=q!==void 0?q.length:0;let ue=0;B.morphAttributes.position!==void 0&&(ue=1),B.morphAttributes.normal!==void 0&&(ue=2),B.morphAttributes.color!==void 0&&(ue=3);let ze,lt,qe,$;if(V){const at=pi[V];ze=at.vertexShader,lt=at.fragmentShader}else ze=T.vertexShader,lt=T.fragmentShader,c.update(T),qe=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);const te=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),J=L.isInstancedMesh===!0,ne=L.isBatchedMesh===!0,Se=!!T.map,tt=!!T.matcap,O=!!F,Ye=!!T.aoMap,Te=!!T.lightMap,Ne=!!T.bumpMap,ye=!!T.normalMap,St=!!T.displacementMap,Re=!!T.emissiveMap,Ke=!!T.metalnessMap,qt=!!T.roughnessMap,Dt=T.anisotropy>0,U=T.clearcoat>0,C=T.dispersion>0,W=T.iridescence>0,Z=T.sheen>0,ie=T.transmission>0,j=Dt&&!!T.anisotropyMap,Le=U&&!!T.clearcoatMap,le=U&&!!T.clearcoatNormalMap,Ce=U&&!!T.clearcoatRoughnessMap,Pe=W&&!!T.iridescenceMap,oe=W&&!!T.iridescenceThicknessMap,ge=Z&&!!T.sheenColorMap,Oe=Z&&!!T.sheenRoughnessMap,Ie=!!T.specularMap,fe=!!T.specularColorMap,Ve=!!T.specularIntensityMap,z=ie&&!!T.transmissionMap,ae=ie&&!!T.thicknessMap,ce=!!T.gradientMap,be=!!T.alphaMap,re=T.alphaTest>0,Q=!!T.alphaHash,Ae=!!T.extensions;let Ge=0;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const _t={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:ze,fragmentShader:lt,defines:T.defines,customVertexShaderID:qe,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ne,batchingColor:ne&&L._colorsTexture!==null,instancing:J,instancingColor:J&&L.instanceColor!==null,instancingMorph:J&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:dn,alphaToCoverage:!!T.alphaToCoverage,map:Se,matcap:tt,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:D,aoMap:Ye,lightMap:Te,bumpMap:Ne,normalMap:ye,displacementMap:f&&St,emissiveMap:Re,normalMapObjectSpace:ye&&T.normalMapType===1,normalMapTangentSpace:ye&&T.normalMapType===0,metalnessMap:Ke,roughnessMap:qt,anisotropy:Dt,anisotropyMap:j,clearcoat:U,clearcoatMap:Le,clearcoatNormalMap:le,clearcoatRoughnessMap:Ce,dispersion:C,iridescence:W,iridescenceMap:Pe,iridescenceThicknessMap:oe,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:fe,specularIntensityMap:Ve,transmission:ie,transmissionMap:z,thicknessMap:ae,gradientMap:ce,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:re,alphaHash:Q,combine:T.combine,mapUv:Se&&_(T.map.channel),aoMapUv:Ye&&_(T.aoMap.channel),lightMapUv:Te&&_(T.lightMap.channel),bumpMapUv:Ne&&_(T.bumpMap.channel),normalMapUv:ye&&_(T.normalMap.channel),displacementMapUv:St&&_(T.displacementMap.channel),emissiveMapUv:Re&&_(T.emissiveMap.channel),metalnessMapUv:Ke&&_(T.metalnessMap.channel),roughnessMapUv:qt&&_(T.roughnessMap.channel),anisotropyMapUv:j&&_(T.anisotropyMap.channel),clearcoatMapUv:Le&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(T.sheenRoughnessMap.channel),specularMapUv:Ie&&_(T.specularMap.channel),specularColorMapUv:fe&&_(T.specularColorMap.channel),specularIntensityMapUv:Ve&&_(T.specularIntensityMap.channel),transmissionMapUv:z&&_(T.transmissionMap.channel),thicknessMapUv:ae&&_(T.thicknessMap.channel),alphaMapUv:be&&_(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||Dt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Se||be),fog:!!N,useFog:T.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Se&&T.map.isVideoTexture===!0&&nt.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:Re&&T.emissiveMap.isVideoTexture===!0&&nt.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&T.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(T){const v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(const A in T.defines)v.push(A),v.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(S(v,T),M(v,T),v.push(i.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function S(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function M(T,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const v=g[T.type];let A;if(v){const R=pi[v];A=Ep.clone(R.uniforms)}else A=T.uniforms;return A}function E(T,v){let A;for(let R=0,L=u.length;R<L;R++){const N=u[R];if(N.cacheKey===v){A=N,++A.usedTimes;break}}return A===void 0&&(A=new l1(i,v,T,s),u.push(A)),A}function x(T){if(--T.usedTimes===0){const v=u.indexOf(T);u[v]=u[u.length-1],u.pop(),T.destroy()}}function b(T){c.remove(T)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:x,releaseShaderCache:b,programs:u,dispose:w}}function d1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function p1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ih(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||p1),n.length>1&&n.sort(f||Ph),r.length>1&&r.sort(f||Ph)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function m1(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Ih,i.set(n,[o])):r>=s.length?(o=new Ih,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function g1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new _e};break;case"SpotLight":t={position:new I,direction:new I,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function _1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let x1=0;function v1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y1(i){const e=new g1,t=_1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const r=new I,s=new Be,o=new Be;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,M=0,y=0,E=0,x=0,b=0;l.sort(v1);for(let T=0,v=l.length;T<v;T++){const A=l[T],R=A.color,L=A.intensity,N=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],L);b++}else if(A.isDirectionalLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const F=A.shadow,D=t.get(A);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,S++}n.directional[d]=k,d++}else if(A.isSpotLight){const k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(R).multiplyScalar(L),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[_]=k;const F=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,F.updateMatrices(A),A.castShadow&&x++),n.spotLightMatrix[_]=F.matrix,A.castShadow){const D=t.get(A);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=B,y++}_++}else if(A.isRectAreaLight){const k=e.get(A);k.color.copy(R).multiplyScalar(L),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const F=A.shadow,D=t.get(A);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=k,g++}else if(A.isHemisphereLight){const k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(L),k.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==M||w.numSpotShadows!==y||w.numSpotMaps!==E||w.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+E-x,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=b,w.directionalLength=d,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=M,w.numSpotShadows=y,w.numSpotMaps=E,w.numLightProbes=b,n.version=x1++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const M=l[p];if(M.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(M.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Lh(i){const e=new y1(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function M1(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Lh(i),e.set(r,[a])):s>=o.length?(a=new Lh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function T1(i,e,t){let n=new Bc;const r=new ve,s=new ve,o=new ot,a=new Sm({depthPacking:3201}),c=new bm,l={},u=t.maxTextureSize,h={0:1,1:0,2:2},f=new er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:S1,fragmentShader:b1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(x,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const T=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(0),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=p!==3&&this.type===3,N=p===3&&this.type!==3;for(let B=0,k=x.length;B<k;B++){const F=x[B],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const V=D.getFrameExtents();if(r.multiply(V),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,D.mapSize.y=s.y)),D.map===null||L===!0||N===!0){const ee=this.type!==3?{minFilter:1003,magFilter:1003}:{};D.map!==null&&D.map.dispose(),D.map=new wr(r.x,r.y,ee),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const q=D.getViewportCount();for(let ee=0;ee<q;ee++){const ue=D.getViewport(ee);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),R.viewport(o),D.updateMatrices(F,ee),n=D.getFrustum(),y(b,w,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===3&&S(D,w),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,v,A)};function S(x,b){const w=e.update(_);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new wr(r.x,r.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(b,null,w,d,_,null)}function M(x,b,w,T){let v=null;const A=w.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(A!==void 0)v=A;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const R=v.uuid,L=b.uuid;let N=l[R];N===void 0&&(N={},l[R]=N);let B=N[L];B===void 0&&(B=v.clone(),N[L]=B,b.addEventListener("dispose",E)),v=B}if(v.visible=b.visible,v.wireframe=b.wireframe,T===3?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const R=i.properties.get(v);R.light=w}return v}function y(x,b,w,T,v){if(x.visible===!1)return;if(x.layers.test(b.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&v===3)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,x.matrixWorld);const L=e.update(x),N=x.material;if(Array.isArray(N)){const B=L.groups;for(let k=0,F=B.length;k<F;k++){const D=B[k],V=N[D.materialIndex];if(V&&V.visible){const q=M(x,V,T,v);x.onBeforeShadow(i,x,b,w,L,q,D),i.renderBufferDirect(w,null,L,q,x,D),x.onAfterShadow(i,x,b,w,L,q,D)}}}else if(N.visible){const B=M(x,N,T,v);x.onBeforeShadow(i,x,b,w,L,B,null),i.renderBufferDirect(w,null,L,B,x,null),x.onAfterShadow(i,x,b,w,L,B,null)}}const R=x.children;for(let L=0,N=R.length;L<N;L++)y(R[L],b,w,T,v)}function E(x){x.target.removeEventListener("dispose",E);for(const w in l){const T=l[w],v=x.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}const w1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function E1(i,e){function t(){let z=!1;const ae=new ot;let ce=null;const be=new ot(0,0,0,0);return{setMask:function(re){ce!==re&&!z&&(i.colorMask(re,re,re,re),ce=re)},setLocked:function(re){z=re},setClear:function(re,Q,Ae,Ge,_t){_t===!0&&(re*=Ge,Q*=Ge,Ae*=Ge),ae.set(re,Q,Ae,Ge),be.equals(ae)===!1&&(i.clearColor(re,Q,Ae,Ge),be.copy(ae))},reset:function(){z=!1,ce=null,be.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,ce=null,be=null,re=null;return{setReversed:function(Q){if(ae!==Q){const Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return ae},setTest:function(Q){Q?te(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(Q){ce!==Q&&!z&&(i.depthMask(Q),ce=Q)},setFunc:function(Q){if(ae&&(Q=w1[Q]),be!==Q){switch(Q){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Q}},setLocked:function(Q){z=Q},setClear:function(Q){re!==Q&&(ae&&(Q=1-Q),i.clearDepth(Q),re=Q)},reset:function(){z=!1,ce=null,be=null,re=null,ae=!1}}}function r(){let z=!1,ae=null,ce=null,be=null,re=null,Q=null,Ae=null,Ge=null,_t=null;return{setTest:function(at){z||(at?te(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(at){ae!==at&&!z&&(i.stencilMask(at),ae=at)},setFunc:function(at,Si,ui){(ce!==at||be!==Si||re!==ui)&&(i.stencilFunc(at,Si,ui),ce=at,be=Si,re=ui)},setOp:function(at,Si,ui){(Q!==at||Ae!==Si||Ge!==ui)&&(i.stencilOp(at,Si,ui),Q=at,Ae=Si,Ge=ui)},setLocked:function(at){z=at},setClear:function(at){_t!==at&&(i.clearStencil(at),_t=at)},reset:function(){z=!1,ae=null,ce=null,be=null,re=null,Q=null,Ae=null,Ge=null,_t=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,E=null,x=null,b=new _e(0,0,0),w=0,T=!1,v=null,A=null,R=null,L=null,N=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,F=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=F>=2);let V=null,q={};const ee=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ze=new ot().fromArray(ee),lt=new ot().fromArray(ue);function qe(z,ae,ce,be){const re=new Uint8Array(4),Q=i.createTexture();i.bindTexture(z,Q),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ce;Ae++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ae+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return Q}const $={};$[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(3),Ne(!1),ye(1),te(i.CULL_FACE),Ye(0);function te(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function X(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function J(z,ae){return h[z]!==ae?(i.bindFramebuffer(z,ae),h[z]=ae,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ne(z,ae){let ce=d,be=!1;if(z){ce=f.get(ae),ce===void 0&&(ce=[],f.set(ae,ce));const re=z.textures;if(ce.length!==re.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ae=re.length;Q<Ae;Q++)ce[Q]=i.COLOR_ATTACHMENT0+Q;ce.length=re.length,be=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,be=!0);be&&i.drawBuffers(ce)}function Se(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const tt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};tt[103]=i.MIN,tt[104]=i.MAX;const O={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(z,ae,ce,be,re,Q,Ae,Ge,_t,at){if(z===0){_===!0&&(X(i.BLEND),_=!1);return}if(_===!1&&(te(i.BLEND),_=!0),z!==5){if(z!==m||at!==T){if((p!==100||y!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,y=100),at)switch(z){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,E=null,x=null,b.set(0,0,0),w=0,m=z,T=at}return}re=re||ae,Q=Q||ce,Ae=Ae||be,(ae!==p||re!==y)&&(i.blendEquationSeparate(tt[ae],tt[re]),p=ae,y=re),(ce!==S||be!==M||Q!==E||Ae!==x)&&(i.blendFuncSeparate(O[ce],O[be],O[Q],O[Ae]),S=ce,M=be,E=Q,x=Ae),(Ge.equals(b)===!1||_t!==w)&&(i.blendColor(Ge.r,Ge.g,Ge.b,_t),b.copy(Ge),w=_t),m=z,T=!1}function Te(z,ae){z.side===2?X(i.CULL_FACE):te(i.CULL_FACE);let ce=z.side===1;ae&&(ce=!ce),Ne(ce),z.blending===1&&z.transparent===!1?Ye(0):Ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const be=z.stencilWrite;a.setTest(be),be&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ye(z){z!==0?(te(i.CULL_FACE),z!==A&&(z===1?i.cullFace(i.BACK):z===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),A=z}function St(z){z!==R&&(k&&i.lineWidth(z),R=z)}function Re(z,ae,ce){z?(te(i.POLYGON_OFFSET_FILL),(L!==ae||N!==ce)&&(i.polygonOffset(ae,ce),L=ae,N=ce)):X(i.POLYGON_OFFSET_FILL)}function Ke(z){z?te(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function qt(z){z===void 0&&(z=i.TEXTURE0+B-1),V!==z&&(i.activeTexture(z),V=z)}function Dt(z,ae,ce){ce===void 0&&(V===null?ce=i.TEXTURE0+B-1:ce=V);let be=q[ce];be===void 0&&(be={type:void 0,texture:void 0},q[ce]=be),(be.type!==z||be.texture!==ae)&&(V!==ce&&(i.activeTexture(ce),V=ce),i.bindTexture(z,ae||$[z]),be.type=z,be.texture=ae)}function U(){const z=q[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(z){ze.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ze.copy(z))}function Oe(z){lt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function Ie(z,ae){let ce=l.get(ae);ce===void 0&&(ce=new WeakMap,l.set(ae,ce));let be=ce.get(z);be===void 0&&(be=i.getUniformBlockIndex(ae,z.name),ce.set(z,be))}function fe(z,ae){const be=l.get(ae).get(z);c.get(ae)!==be&&(i.uniformBlockBinding(ae,be,z.__bindingPointIndex),c.set(ae,be))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},V=null,q={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,E=null,x=null,b=new _e(0,0,0),w=0,T=!1,v=null,A=null,R=null,L=null,N=null,ze.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:X,bindFramebuffer:J,drawBuffers:ne,useProgram:Se,setBlending:Ye,setMaterial:Te,setFlipSided:Ne,setCullFace:ye,setLineWidth:St,setPolygonOffset:Re,setScissorTest:Ke,activeTexture:qt,bindTexture:Dt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Pe,texImage3D:oe,updateUBOMapping:Ie,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:Ce,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Le,scissor:ge,viewport:Oe,reset:Ve}}function A1(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return d?new OffscreenCanvas(U,C):yo("canvas")}function _(U,C,W){let Z=1;const ie=Dt(U);if((ie.width>W||ie.height>W)&&(Z=W/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const j=Math.floor(Z*ie.width),Le=Math.floor(Z*ie.height);h===void 0&&(h=g(j,Le));const le=C?g(j,Le):h;return le.width=j,le.height=Le,le.getContext("2d").drawImage(U,0,0,j,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Le+")."),le}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,C,W,Z,ie=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=C;if(C===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),C===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){const Le=ie?Na:nt.getTransfer(Z);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Le===dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(U,C){let W;return U?C===null||C===1014||C===1020?W=i.DEPTH24_STENCIL8:C===1015?W=i.DEPTH32F_STENCIL8:C===1012&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?W=i.DEPTH_COMPONENT24:C===1015?W=i.DEPTH_COMPONENT32F:C===1012&&(W=i.DEPTH_COMPONENT16),W}function E(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function x(U){const C=U.target;C.removeEventListener("dispose",x),w(C),C.isVideoTexture&&u.delete(C)}function b(U){const C=U.target;C.removeEventListener("dispose",b),v(C)}function w(U){const C=n.get(U);if(C.__webglInit===void 0)return;const W=U.source,Z=f.get(W);if(Z){const ie=Z[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(U),Object.keys(Z).length===0&&f.delete(W)}n.remove(U)}function T(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const W=U.source,Z=f.get(W);delete Z[C.__cacheKey],o.memory.textures--}function v(U){const C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let ie=0;ie<C.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(C.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)i.deleteFramebuffer(C.__webglFramebuffer[Z]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=U.textures;for(let Z=0,ie=W.length;Z<ie;Z++){const j=n.get(W[Z]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[Z])}n.remove(U)}let A=0;function R(){A=0}function L(){const U=A;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),A+=1,U}function N(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function B(U,C){const W=n.get(U);if(U.isVideoTexture&&Ke(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){const Z=U.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,U,C);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function k(U,C){const W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){$(W,U,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function F(U,C){const W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){$(W,U,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function D(U,C){const W=n.get(U);if(U.version>0&&W.__version!==U.version){te(W,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}const V={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},q={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},ee={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function ue(U,C){if(C.type===1015&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,V[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,V[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,V[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,q[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ee[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ze(U,C){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",x));const Z=C.source;let ie=f.get(Z);ie===void 0&&(ie={},f.set(Z,ie));const j=N(C);if(j!==U.__cacheKey){ie[j]===void 0&&(ie[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[j].usedTimes++;const Le=ie[U.__cacheKey];Le!==void 0&&(ie[U.__cacheKey].usedTimes--,Le.usedTimes===0&&T(C)),U.__cacheKey=j,U.__webglTexture=ie[j].texture}return W}function lt(U,C,W){return Math.floor(Math.floor(U/W)/C)}function qe(U,C,W,Z){const j=U.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,W,Z,C.data);else{j.sort((oe,ge)=>oe.start-ge.start);let Le=0;for(let oe=1;oe<j.length;oe++){const ge=j[Le],Oe=j[oe],Ie=ge.start+ge.count,fe=lt(Oe.start,C.width,4),Ve=lt(ge.start,C.width,4);Oe.start<=Ie+1&&fe===Ve&&lt(Oe.start+Oe.count-1,C.width,4)===fe?ge.count=Math.max(ge.count,Oe.start+Oe.count-ge.start):(++Le,j[Le]=Oe)}j.length=Le+1;const le=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let oe=0,ge=j.length;oe<ge;oe++){const Oe=j[oe],Ie=Math.floor(Oe.start/4),fe=Math.ceil(Oe.count/4),Ve=Ie%C.width,z=Math.floor(Ie/C.width),ae=fe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ve,z,ae,ce,W,Z,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(U,C,W){let Z=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=i.TEXTURE_3D);const ie=ze(U,C),j=C.source;t.bindTexture(Z,U.__webglTexture,i.TEXTURE0+W);const Le=n.get(j);if(j.version!==Le.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);const le=nt.getPrimaries(nt.workingColorSpace),Ce=C.colorSpace===""?null:nt.getPrimaries(C.colorSpace),Pe=C.colorSpace===""||le===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let oe=_(C.image,!1,r.maxTextureSize);oe=qt(C,oe);const ge=s.convert(C.format,C.colorSpace),Oe=s.convert(C.type);let Ie=M(C.internalFormat,ge,Oe,C.colorSpace,C.isVideoTexture);ue(Z,C);let fe;const Ve=C.mipmaps,z=C.isVideoTexture!==!0,ae=Le.__version===void 0||ie===!0,ce=j.dataReady,be=E(C,oe);if(C.isDepthTexture)Ie=y(C.format===1027,C.type),ae&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ie,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ie,oe.width,oe.height,0,ge,Oe,null));else if(C.isDataTexture)if(Ve.length>0){z&&ae&&t.texStorage2D(i.TEXTURE_2D,be,Ie,Ve[0].width,Ve[0].height);for(let re=0,Q=Ve.length;re<Q;re++)fe=Ve[re],z?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,ge,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,re,Ie,fe.width,fe.height,0,ge,Oe,fe.data);C.generateMipmaps=!1}else z?(ae&&t.texStorage2D(i.TEXTURE_2D,be,Ie,oe.width,oe.height),ce&&qe(C,oe,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,oe.width,oe.height,0,ge,Oe,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ie,Ve[0].width,Ve[0].height,oe.depth);for(let re=0,Q=Ve.length;re<Q;re++)if(fe=Ve[re],C.format!==1023)if(ge!==null)if(z){if(ce)if(C.layerUpdates.size>0){const Ae=lh(fe.width,fe.height,C.format,C.type);for(const Ge of C.layerUpdates){const _t=fe.data.subarray(Ge*Ae/fe.data.BYTES_PER_ELEMENT,(Ge+1)*Ae/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ge,fe.width,fe.height,1,ge,_t)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,oe.depth,ge,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ie,fe.width,fe.height,oe.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,oe.depth,ge,Oe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ie,fe.width,fe.height,oe.depth,0,ge,Oe,fe.data)}else{z&&ae&&t.texStorage2D(i.TEXTURE_2D,be,Ie,Ve[0].width,Ve[0].height);for(let re=0,Q=Ve.length;re<Q;re++)fe=Ve[re],C.format!==1023?ge!==null?z?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,ge,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ie,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,ge,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,re,Ie,fe.width,fe.height,0,ge,Oe,fe.data)}else if(C.isDataArrayTexture)if(z){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ie,oe.width,oe.height,oe.depth),ce)if(C.layerUpdates.size>0){const re=lh(oe.width,oe.height,C.format,C.type);for(const Q of C.layerUpdates){const Ae=oe.data.subarray(Q*re/oe.data.BYTES_PER_ELEMENT,(Q+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,ge,Oe,Ae)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ge,Oe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,oe.width,oe.height,oe.depth,0,ge,Oe,oe.data);else if(C.isData3DTexture)z?(ae&&t.texStorage3D(i.TEXTURE_3D,be,Ie,oe.width,oe.height,oe.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ge,Oe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,oe.width,oe.height,oe.depth,0,ge,Oe,oe.data);else if(C.isFramebufferTexture){if(ae)if(z)t.texStorage2D(i.TEXTURE_2D,be,Ie,oe.width,oe.height);else{let re=oe.width,Q=oe.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ie,re,Q,0,ge,Oe,null),re>>=1,Q>>=1}}else if(Ve.length>0){if(z&&ae){const re=Dt(Ve[0]);t.texStorage2D(i.TEXTURE_2D,be,Ie,re.width,re.height)}for(let re=0,Q=Ve.length;re<Q;re++)fe=Ve[re],z?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge,Oe,fe):t.texImage2D(i.TEXTURE_2D,re,Ie,ge,Oe,fe);C.generateMipmaps=!1}else if(z){if(ae){const re=Dt(oe);t.texStorage2D(i.TEXTURE_2D,be,Ie,re.width,re.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ie,ge,Oe,oe);m(C)&&p(Z),Le.__version=j.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function te(U,C,W){if(C.image.length!==6)return;const Z=ze(U,C),ie=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+W);const j=n.get(ie);if(ie.version!==j.__version||Z===!0){t.activeTexture(i.TEXTURE0+W);const Le=nt.getPrimaries(nt.workingColorSpace),le=C.colorSpace===""?null:nt.getPrimaries(C.colorSpace),Ce=C.colorSpace===""||Le===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=C.isCompressedTexture||C.image[0].isCompressedTexture,oe=C.image[0]&&C.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!Pe&&!oe?ge[Q]=_(C.image[Q],!0,r.maxCubemapSize):ge[Q]=oe?C.image[Q].image:C.image[Q],ge[Q]=qt(C,ge[Q]);const Oe=ge[0],Ie=s.convert(C.format,C.colorSpace),fe=s.convert(C.type),Ve=M(C.internalFormat,Ie,fe,C.colorSpace),z=C.isVideoTexture!==!0,ae=j.__version===void 0||Z===!0,ce=ie.dataReady;let be=E(C,Oe);ue(i.TEXTURE_CUBE_MAP,C);let re;if(Pe){z&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ve,Oe.width,Oe.height);for(let Q=0;Q<6;Q++){re=ge[Q].mipmaps;for(let Ae=0;Ae<re.length;Ae++){const Ge=re[Ae];C.format!==1023?Ie!==null?z?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Ge.width,Ge.height,Ie,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ve,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Ge.width,Ge.height,Ie,fe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ve,Ge.width,Ge.height,0,Ie,fe,Ge.data)}}}else{if(re=C.mipmaps,z&&ae){re.length>0&&be++;const Q=Dt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,Ie,fe,ge[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,ge[Q].width,ge[Q].height,0,Ie,fe,ge[Q].data);for(let Ae=0;Ae<re.length;Ae++){const _t=re[Ae].image[Q].image;z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,_t.width,_t.height,Ie,fe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ve,_t.width,_t.height,0,Ie,fe,_t.data)}}else{z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ie,fe,ge[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Ie,fe,ge[Q]);for(let Ae=0;Ae<re.length;Ae++){const Ge=re[Ae];z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Ie,fe,Ge.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ve,Ie,fe,Ge.image[Q])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),j.__version=ie.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function X(U,C,W,Z,ie,j){const Le=s.convert(W.format,W.colorSpace),le=s.convert(W.type),Ce=M(W.internalFormat,Le,le,W.colorSpace),Pe=n.get(C),oe=n.get(W);if(oe.__renderTarget=C,!Pe.__hasExternalTextures){const ge=Math.max(1,C.width>>j),Oe=Math.max(1,C.height>>j);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ce,ge,Oe,C.depth,0,Le,le,null):t.texImage2D(ie,j,Ce,ge,Oe,0,Le,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Re(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ie,oe.__webglTexture,0,St(C)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ie,oe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(U,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const Z=C.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,j=y(C.stencilBuffer,ie),Le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=St(C);Re(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,j,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,U)}else{const Z=C.textures;for(let ie=0;ie<Z.length;ie++){const j=Z[ie],Le=s.convert(j.format,j.colorSpace),le=s.convert(j.type),Ce=M(j.internalFormat,Le,le,j.colorSpace),Pe=St(C);W&&Re(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ce,C.width,C.height):Re(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),B(C.depthTexture,0);const ie=Z.__webglTexture,j=St(C);if(C.depthTexture.format===1026)Re(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(C.depthTexture.format===1027)Re(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Se(U){const C=n.get(U),W=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const Z=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){const ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=Z}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Z=U.texture.mipmaps;Z&&Z.length>0?ne(C.__webglFramebuffer[0],U):ne(C.__webglFramebuffer,U)}else if(W){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=i.createRenderbuffer(),J(C.__webglDepthbuffer[Z],U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}else{const Z=U.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),J(C.__webglDepthbuffer,U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(U,C,W){const Z=n.get(U);C!==void 0&&X(Z.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Se(U)}function O(U){const C=U.texture,W=n.get(U),Z=n.get(C);U.addEventListener("dispose",b);const ie=U.textures,j=U.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=C.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let le=0;le<6;le++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[le]=[];for(let Ce=0;Ce<C.mipmaps.length;Ce++)W.__webglFramebuffer[le][Ce]=i.createFramebuffer()}else W.__webglFramebuffer[le]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let le=0;le<C.mipmaps.length;le++)W.__webglFramebuffer[le]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Le)for(let le=0,Ce=ie.length;le<Ce;le++){const Pe=n.get(ie[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Re(U)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){const Ce=ie[le];W.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[le]);const Pe=s.convert(Ce.format,Ce.colorSpace),oe=s.convert(Ce.type),ge=M(Ce.internalFormat,Pe,oe,Ce.colorSpace,U.isXRRenderTarget===!0),Oe=St(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ge,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,W.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ue(i.TEXTURE_CUBE_MAP,C);for(let le=0;le<6;le++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ce=0;Ce<C.mipmaps.length;Ce++)X(W.__webglFramebuffer[le][Ce],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce);else X(W.__webglFramebuffer[le],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let le=0,Ce=ie.length;le<Ce;le++){const Pe=ie[le],oe=n.get(Pe);let ge=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ge=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,oe.__webglTexture),ue(ge,Pe),X(W.__webglFramebuffer,U,Pe,i.COLOR_ATTACHMENT0+le,ge,0),m(Pe)&&p(ge)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),ue(le,C),C.mipmaps&&C.mipmaps.length>0)for(let Ce=0;Ce<C.mipmaps.length;Ce++)X(W.__webglFramebuffer[Ce],U,C,i.COLOR_ATTACHMENT0,le,Ce);else X(W.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,le,0);m(C)&&p(le),t.unbindTexture()}U.depthBuffer&&Se(U)}function Ye(U){const C=U.textures;for(let W=0,Z=C.length;W<Z;W++){const ie=C[W];if(m(ie)){const j=S(U),Le=n.get(ie).__webglTexture;t.bindTexture(j,Le),p(j),t.unbindTexture()}}}const Te=[],Ne=[];function ye(U){if(U.samples>0){if(Re(U)===!1){const C=U.textures,W=U.width,Z=U.height;let ie=i.COLOR_BUFFER_BIT;const j=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(U),le=C.length>1;if(le)for(let Pe=0;Pe<C.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Ce=U.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<C.length;Pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);const oe=n.get(C[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,W,Z,0,0,W,Z,ie,i.NEAREST),c===!0&&(Te.length=0,Ne.length=0,Te.push(i.COLOR_ATTACHMENT0+Pe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Te.push(j),Ne.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<C.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);const oe=n.get(C[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function St(U){return Math.min(r.maxSamples,U.samples)}function Re(U){const C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ke(U){const C=o.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function qt(U,C){const W=U.colorSpace,Z=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==dn&&W!==""&&(nt.getTransfer(W)===dt?(Z!==1023||ie!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function Dt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=tt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Re}function R1(i,e){function t(n,r=""){let s;const o=nt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Pf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new er({vertexShader:C1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L1 extends Es{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new I1,p={},S=t.getContextAttributes();let M=null,y=null;const E=[],x=[],b=new ve;let w=null;const T=new on;T.viewport=new ot;const v=new on;v.viewport=new ot;const A=[T,v],R=new Wm;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=E[$];return te===void 0&&(te=new Ol,E[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=E[$];return te===void 0&&(te=new Ol,E[$]=te),te.getGripSpace()},this.getHand=function($){let te=E[$];return te===void 0&&(te=new Ol,E[$]=te),te.getHandSpace()};function B($){const te=x.indexOf($.inputSource);if(te===-1)return;const X=E[te];X!==void 0&&(X.update($.inputSource,$.frame,l||o),X.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",F);for(let $=0;$<E.length;$++){const te=x[$];te!==null&&(x[$]=null,E[$].disconnect(te))}L=null,N=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(M),d=null,f=null,h=null,r=null,y=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,J=null,ne=null;S.depth&&(ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=S.stencil?1027:1026,J=S.stencil?1020:1014);const Se={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new wr(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Cf(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const X={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wr(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F($){for(let te=0;te<$.removed.length;te++){const X=$.removed[te],J=x.indexOf(X);J>=0&&(x[J]=null,E[J].disconnect(X))}for(let te=0;te<$.added.length;te++){const X=$.added[te];let J=x.indexOf(X);if(J===-1){for(let Se=0;Se<E.length;Se++)if(Se>=x.length){x.push(X),J=Se;break}else if(x[Se]===null){x[Se]=X,J=Se;break}if(J===-1)break}const ne=E[J];ne&&ne.connect(X)}}const D=new I,V=new I;function q($,te,X){D.setFromMatrixPosition(te.matrixWorld),V.setFromMatrixPosition(X.matrixWorld);const J=D.distanceTo(V),ne=te.projectionMatrix.elements,Se=X.projectionMatrix.elements,tt=ne[14]/(ne[10]-1),O=ne[14]/(ne[10]+1),Ye=(ne[9]+1)/ne[5],Te=(ne[9]-1)/ne[5],Ne=(ne[8]-1)/ne[0],ye=(Se[8]+1)/Se[0],St=tt*Ne,Re=tt*ye,Ke=J/(-Ne+ye),qt=Ke*-Ne;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(Ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ne[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Dt=tt+Ke,U=O+Ke,C=St-qt,W=Re+(J-qt),Z=Ye*O/U*Dt,ie=Te*O/U*Dt;$.projectionMatrix.makePerspective(C,W,Z,ie,Dt,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ee($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let te=$.near,X=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(X=m.depthFar)),R.near=v.near=T.near=te,R.far=v.far=T.far=X,(L!==R.near||N!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,N=R.far),R.layers.mask=$.layers.mask|6,T.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;const J=$.parent,ne=R.cameras;ee(R,J);for(let Se=0;Se<ne.length;Se++)ee(ne[Se],J);ne.length===2?q(R,T,v):R.projectionMatrix.copy(T.projectionMatrix),ue($,R,J)};function ue($,te,X){X===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(X.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return p[$]};let ze=null;function lt($,te){if(u=te.getViewerPose(l||o),g=te,u!==null){const X=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let J=!1;X.length!==R.cameras.length&&(R.cameras.length=0,J=!0);for(let O=0;O<X.length;O++){const Ye=X[O];let Te=null;if(d!==null)Te=d.getViewport(Ye);else{const ye=h.getViewSubImage(f,Ye);Te=ye.viewport,O===0&&(e.setRenderTargetTextures(y,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(y))}let Ne=A[O];Ne===void 0&&(Ne=new on,Ne.layers.enable(O),Ne.viewport=new ot,A[O]=Ne),Ne.matrix.fromArray(Ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Te.x,Te.y,Te.width,Te.height),O===0&&(R.matrix.copy(Ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),J===!0&&R.cameras.push(Ne)}const ne=r.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const O=h.getDepthInformation(X[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let O=0;O<X.length;O++){const Ye=X[O].camera;if(Ye){let Te=p[Ye];Te||(Te=new Pf,p[Ye]=Te);const Ne=h.getCameraImage(Ye);Te.sourceTexture=Ne}}}}for(let X=0;X<E.length;X++){const J=x[X],ne=E[X];J!==null&&ne!==void 0&&ne.update(J,te,l||o)}ze&&ze($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const qe=new Hf;qe.setAnimationLoop(lt),this.setAnimationLoop=function($){ze=$},this.dispose=function(){}}}const lr=new si,D1=new Be;function N1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(m.envMap.value=M,lr.copy(y),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),m.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(lr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function U1(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const y=M.program;n.uniformBlockBinding(S,y)}function l(S,M){let y=r[S.id];y===void 0&&(g(S),y=u(S),r[S.id]=y,S.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(S,E);const x=e.render.frame;s[S.id]!==x&&(f(S),s[S.id]=x)}function u(S){const M=h();S.__bindingPointIndex=M;const y=i.createBuffer(),E=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=r[S.id],y=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,b=y.length;x<b;x++){const w=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,v=w.length;T<v;T++){const A=w[T];if(d(A,x,T,E)===!0){const R=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let B=0;B<L.length;B++){const k=L[B],F=_(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,R+N,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,y,E){const x=S.value,b=M+"_"+y;if(E[b]===void 0)return typeof x=="number"||typeof x=="boolean"?E[b]=x:E[b]=x.clone(),!0;{const w=E[b];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[b]=x,!0}else if(w.equals(x)===!1)return w.copy(x),!0}return!1}function g(S){const M=S.uniforms;let y=0;const E=16;for(let b=0,w=M.length;b<w;b++){const T=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,A=T.length;v<A;v++){const R=T[v],L=Array.isArray(R.value)?R.value:[R.value];for(let N=0,B=L.length;N<B;N++){const k=L[N],F=_(k),D=y%E,V=D%F.boundary,q=D+V;y+=V,q!==0&&E-q<F.storage&&(y+=E-q),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=F.storage}}}const x=y%E;return x>0&&(y+=E-x),S.__size=y,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class F1{constructor(e={}){const{canvas:t=op(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let E=!1;this._outputColorSpace=ht;let x=0,b=0,w=null,T=-1,v=null;const A=new ot,R=new ot;let L=null;const N=new _e(0);let B=0,k=t.width,F=t.height,D=1,V=null,q=null;const ee=new ot(0,0,k,F),ue=new ot(0,0,k,F);let ze=!1;const lt=new Bc;let qe=!1,$=!1;const te=new Be,X=new I,J=new ot,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function tt(){return w===null?D:1}let O=n;function Ye(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",re,!1),O===null){const G="webgl2";if(O=Ye(G,P),O===null)throw Ye(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Te,Ne,ye,St,Re,Ke,qt,Dt,U,C,W,Z,ie,j,Le,le,Ce,Pe,oe,ge,Oe,Ie,fe,Ve;function z(){Te=new q_(O),Te.init(),Ie=new R1(O,Te),Ne=new k_(O,Te,e,Ie),ye=new E1(O,Te),Ne.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),St=new j_(O),Re=new d1,Ke=new A1(O,Te,ye,Re,Ne,Ie,St),qt=new G_(y),Dt=new X_(y),U=new t0(O),fe=new O_(O,U),C=new Y_(O,U,St,fe),W=new $_(O,C,U,St),oe=new Z_(O,Ne,Ke),le=new z_(Re),Z=new f1(y,qt,Dt,Te,Ne,fe,le),ie=new N1(y,Re),j=new m1,Le=new M1(Te),Pe=new F_(y,qt,Dt,ye,W,d,c),Ce=new T1(y,W,Ne),Ve=new U1(O,St,Ne,ye),ge=new B_(O,Te,St),Oe=new K_(O,Te,St),St.programs=Z.programs,y.capabilities=Ne,y.extensions=Te,y.properties=Re,y.renderLists=j,y.shadowMap=Ce,y.state=ye,y.info=St}z();const ae=new L1(y,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=Te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(k,F,!1))},this.getSize=function(P){return P.set(k,F)},this.setSize=function(P,G,Y=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,F=G,t.width=Math.floor(P*D),t.height=Math.floor(G*D),Y===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(k*D,F*D).floor()},this.setDrawingBufferSize=function(P,G,Y){k=P,F=G,D=Y,t.width=Math.floor(P*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,G,Y,K){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,G,Y,K),ye.viewport(A.copy(ee).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(ue)},this.setScissor=function(P,G,Y,K){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,G,Y,K),ye.scissor(R.copy(ue).multiplyScalar(D).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(P){ye.setScissorTest(ze=P)},this.setOpaqueSort=function(P){V=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Y=!0){let K=0;if(P){let H=!1;if(w!==null){const se=w.texture.format;H=se===1033||se===1031||se===1029}if(H){const se=w.texture.type,pe=se===1009||se===1014||se===1012||se===1020||se===1017||se===1018,we=Pe.getClearColor(),Me=Pe.getClearAlpha(),Fe=we.r,ke=we.g,De=we.b;pe?(g[0]=Fe,g[1]=ke,g[2]=De,g[3]=Me,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Fe,_[1]=ke,_[2]=De,_[3]=Me,O.clearBufferiv(O.COLOR,0,_))}else K|=O.COLOR_BUFFER_BIT}G&&(K|=O.DEPTH_BUFFER_BIT),Y&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Pe.dispose(),j.dispose(),Le.dispose(),Re.dispose(),qt.dispose(),Dt.dispose(),W.dispose(),fe.dispose(),Ve.dispose(),Z.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ui),ae.removeEventListener("sessionend",uu),tr.stop()};function ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=St.autoReset,G=Ce.enabled,Y=Ce.autoUpdate,K=Ce.needsUpdate,H=Ce.type;z(),St.autoReset=P,Ce.enabled=G,Ce.autoUpdate=Y,Ce.needsUpdate=K,Ce.type=H}function re(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Q(P){const G=P.target;G.removeEventListener("dispose",Q),Ae(G)}function Ae(P){Ge(P),Re.remove(P)}function Ge(P){const G=Re.get(P).programs;G!==void 0&&(G.forEach(function(Y){Z.releaseProgram(Y)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Y,K,H,se){G===null&&(G=ne);const pe=H.isMesh&&H.matrixWorld.determinant()<0,we=Od(P,G,Y,K,H);ye.setMaterial(K,pe);let Me=Y.index,Fe=1;if(K.wireframe===!0){if(Me=C.getWireframeAttribute(Y),Me===void 0)return;Fe=2}const ke=Y.drawRange,De=Y.attributes.position;let Qe=ke.start*Fe,ft=(ke.start+ke.count)*Fe;se!==null&&(Qe=Math.max(Qe,se.start*Fe),ft=Math.min(ft,(se.start+se.count)*Fe)),Me!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,Me.count)):De!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,De.count));const It=ft-Qe;if(It<0||It===1/0)return;fe.setup(H,K,we,Y,Me);let yt,mt=ge;if(Me!==null&&(yt=U.get(Me),mt=Oe,mt.setIndex(yt)),H.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*tt()),mt.setMode(O.LINES)):mt.setMode(O.TRIANGLES);else if(H.isLine){let Ue=K.linewidth;Ue===void 0&&(Ue=1),ye.setLineWidth(Ue*tt()),H.isLineSegments?mt.setMode(O.LINES):H.isLineLoop?mt.setMode(O.LINE_LOOP):mt.setMode(O.LINE_STRIP)}else H.isPoints?mt.setMode(O.POINTS):H.isSprite&&mt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ue=H._multiDrawStarts,wt=H._multiDrawCounts,st=H._multiDrawCount,Mn=Me?U.get(Me).bytesPerElement:1,Ir=Re.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<st;Sn++)Ir.setValue(O,"_gl_DrawID",Sn),mt.render(Ue[Sn]/Mn,wt[Sn])}else if(H.isInstancedMesh)mt.renderInstances(Qe,It,H.count);else if(Y.isInstancedBufferGeometry){const Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,Ue);mt.renderInstances(Qe,It,wt)}else mt.render(Qe,It)};function _t(P,G,Y){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,ko(P,G,Y),P.side=0,P.needsUpdate=!0,ko(P,G,Y),P.side=2):ko(P,G,Y)}this.compile=function(P,G,Y=null){Y===null&&(Y=P),p=Le.get(Y),p.init(G),M.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==Y&&P.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const K=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const se=H.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){const we=se[pe];_t(we,Y,H),K.add(we)}else _t(se,Y,H),K.add(se)}),p=M.pop(),K},this.compileAsync=function(P,G,Y=null){const K=this.compile(P,G,Y);return new Promise(H=>{function se(){if(K.forEach(function(pe){Re.get(pe).currentProgram.isReady()&&K.delete(pe)}),K.size===0){H(P);return}setTimeout(se,10)}Te.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let at=null;function Si(P){at&&at(P)}function ui(){tr.stop()}function uu(){tr.start()}const tr=new Hf;tr.setAnimationLoop(Si),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(P){at=P,ae.setAnimationLoop(P),P===null?tr.stop():tr.start()},ae.addEventListener("sessionstart",ui),ae.addEventListener("sessionend",uu),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(G),G=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,G,w),p=Le.get(P,M.length),p.init(G),M.push(p),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),lt.setFromProjectionMatrix(te,2e3,G.reversedDepth),$=this.localClippingEnabled,qe=le.init(this.clippingPlanes,$),m=j.get(P,S.length),m.init(),S.push(m),ae.enabled===!0&&ae.isPresenting===!0){const se=y.xr.getDepthSensingMesh();se!==null&&ml(se,G,-1/0,y.sortObjects)}ml(P,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,q),Se=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Se&&Pe.addToRenderList(m,P),this.info.render.frame++,qe===!0&&le.beginShadows();const Y=p.state.shadowsArray;Ce.render(Y,P,G),qe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){const se=G.cameras;if(H.length>0)for(let pe=0,we=se.length;pe<we;pe++){const Me=se[pe];fu(K,H,P,Me)}Se&&Pe.render(P);for(let pe=0,we=se.length;pe<we;pe++){const Me=se[pe];hu(m,P,Me,Me.viewport)}}else H.length>0&&fu(K,H,P,G),Se&&Pe.render(P),hu(m,P,G);w!==null&&b===0&&(Ke.updateMultisampleRenderTarget(w),Ke.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(y,P,G),fe.resetDefaultState(),T=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],qe===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ml(P,G,Y,K){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||lt.intersectsSprite(P)){K&&J.setFromMatrixPosition(P.matrixWorld).applyMatrix4(te);const pe=W.update(P),we=P.material;we.visible&&m.push(P,pe,we,Y,J.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||lt.intersectsObject(P))){const pe=W.update(P),we=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),J.copy(P.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),J.copy(pe.boundingSphere.center)),J.applyMatrix4(P.matrixWorld).applyMatrix4(te)),Array.isArray(we)){const Me=pe.groups;for(let Fe=0,ke=Me.length;Fe<ke;Fe++){const De=Me[Fe],Qe=we[De.materialIndex];Qe&&Qe.visible&&m.push(P,pe,Qe,Y,J.z,De)}}else we.visible&&m.push(P,pe,we,Y,J.z,null)}}const se=P.children;for(let pe=0,we=se.length;pe<we;pe++)ml(se[pe],G,Y,K)}function hu(P,G,Y,K){const H=P.opaque,se=P.transmissive,pe=P.transparent;p.setupLightsView(Y),qe===!0&&le.setGlobalState(y.clippingPlanes,Y),K&&ye.viewport(A.copy(K)),H.length>0&&Bo(H,G,Y),se.length>0&&Bo(se,G,Y),pe.length>0&&Bo(pe,G,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function fu(P,G,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new wr(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const se=p.state.transmissionRenderTarget[K.id],pe=K.viewport||A;se.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);const we=y.getRenderTarget(),Me=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(se),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Se&&Pe.render(Y);const ke=y.toneMapping;y.toneMapping=0;const De=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),qe===!0&&le.setGlobalState(y.clippingPlanes,K),Bo(P,Y,K),Ke.updateMultisampleRenderTarget(se),Ke.updateRenderTargetMipmap(se),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,It=G.length;ft<It;ft++){const yt=G[ft],mt=yt.object,Ue=yt.geometry,wt=yt.material,st=yt.group;if(wt.side===2&&mt.layers.test(K.layers)){const Mn=wt.side;wt.side=1,wt.needsUpdate=!0,du(mt,Y,K,Ue,wt,st),wt.side=Mn,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ke.updateMultisampleRenderTarget(se),Ke.updateRenderTargetMipmap(se))}y.setRenderTarget(we,Me,Fe),y.setClearColor(N,B),De!==void 0&&(K.viewport=De),y.toneMapping=ke}function Bo(P,G,Y){const K=G.isScene===!0?G.overrideMaterial:null;for(let H=0,se=P.length;H<se;H++){const pe=P[H],we=pe.object,Me=pe.geometry,Fe=pe.group;let ke=pe.material;ke.allowOverride===!0&&K!==null&&(ke=K),we.layers.test(Y.layers)&&du(we,G,Y,Me,ke,Fe)}}function du(P,G,Y,K,H,se){P.onBeforeRender(y,G,Y,K,H,se),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,G,Y,K,P,se),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1?(H.side=1,H.needsUpdate=!0,y.renderBufferDirect(Y,G,K,H,P,se),H.side=0,H.needsUpdate=!0,y.renderBufferDirect(Y,G,K,H,P,se),H.side=2):y.renderBufferDirect(Y,G,K,H,P,se),P.onAfterRender(y,G,Y,K,H,se)}function ko(P,G,Y){G.isScene!==!0&&(G=ne);const K=Re.get(P),H=p.state.lights,se=p.state.shadowsArray,pe=H.state.version,we=Z.getParameters(P,H.state,se,G,Y),Me=Z.getProgramCacheKey(we);let Fe=K.programs;K.environment=P.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(P.isMeshStandardMaterial?Dt:qt).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Fe===void 0&&(P.addEventListener("dispose",Q),Fe=new Map,K.programs=Fe);let ke=Fe.get(Me);if(ke!==void 0){if(K.currentProgram===ke&&K.lightsStateVersion===pe)return mu(P,we),ke}else we.uniforms=Z.getUniforms(P),P.onBeforeCompile(we,y),ke=Z.acquireProgram(we,Me),Fe.set(Me,ke),K.uniforms=we.uniforms;const De=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(De.clippingPlanes=le.uniform),mu(P,we),K.needsLights=kd(P),K.lightsStateVersion=pe,K.needsLights&&(De.ambientLightColor.value=H.state.ambient,De.lightProbe.value=H.state.probe,De.directionalLights.value=H.state.directional,De.directionalLightShadows.value=H.state.directionalShadow,De.spotLights.value=H.state.spot,De.spotLightShadows.value=H.state.spotShadow,De.rectAreaLights.value=H.state.rectArea,De.ltc_1.value=H.state.rectAreaLTC1,De.ltc_2.value=H.state.rectAreaLTC2,De.pointLights.value=H.state.point,De.pointLightShadows.value=H.state.pointShadow,De.hemisphereLights.value=H.state.hemi,De.directionalShadowMap.value=H.state.directionalShadowMap,De.directionalShadowMatrix.value=H.state.directionalShadowMatrix,De.spotShadowMap.value=H.state.spotShadowMap,De.spotLightMatrix.value=H.state.spotLightMatrix,De.spotLightMap.value=H.state.spotLightMap,De.pointShadowMap.value=H.state.pointShadowMap,De.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=ke,K.uniformsList=null,ke}function pu(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Aa.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function mu(P,G){const Y=Re.get(P);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Od(P,G,Y,K,H){G.isScene!==!0&&(G=ne),Ke.resetTextureUnits();const se=G.fog,pe=K.isMeshStandardMaterial?G.environment:null,we=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:dn,Me=(K.isMeshStandardMaterial?Dt:qt).get(K.envMap||pe),Fe=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ke=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),De=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,ft=!!Y.morphAttributes.color;let It=0;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(It=y.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=yt!==void 0?yt.length:0,Ue=Re.get(K),wt=p.state.lights;if(qe===!0&&($===!0||P!==v)){const cn=P===v&&K.id===T;le.setState(K,P,cn)}let st=!1;K.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==wt.state.version||Ue.outputColorSpace!==we||H.isBatchedMesh&&Ue.batching===!1||!H.isBatchedMesh&&Ue.batching===!0||H.isBatchedMesh&&Ue.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ue.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ue.instancing===!1||!H.isInstancedMesh&&Ue.instancing===!0||H.isSkinnedMesh&&Ue.skinning===!1||!H.isSkinnedMesh&&Ue.skinning===!0||H.isInstancedMesh&&Ue.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ue.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ue.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ue.instancingMorph===!1&&H.morphTexture!==null||Ue.envMap!==Me||K.fog===!0&&Ue.fog!==se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==ke||Ue.morphTargets!==De||Ue.morphNormals!==Qe||Ue.morphColors!==ft||Ue.toneMapping!==It||Ue.morphTargetsCount!==mt)&&(st=!0):(st=!0,Ue.__version=K.version);let Mn=Ue.currentProgram;st===!0&&(Mn=ko(K,G,H));let Ir=!1,Sn=!1,Ls=!1;const Et=Mn.getUniforms(),Dn=Ue.uniforms;if(ye.useProgram(Mn.program)&&(Ir=!0,Sn=!0,Ls=!0),K.id!==T&&(T=K.id,Sn=!0),Ir||v!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Et.setValue(O,"projectionMatrix",P.projectionMatrix),Et.setValue(O,"viewMatrix",P.matrixWorldInverse);const gn=Et.map.cameraPosition;gn!==void 0&&gn.setValue(O,X.setFromMatrixPosition(P.matrixWorld)),Ne.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Et.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Sn=!0,Ls=!0)}if(H.isSkinnedMesh){Et.setOptional(O,H,"bindMatrix"),Et.setOptional(O,H,"bindMatrixInverse");const cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Et.setValue(O,"boneTexture",cn.boneTexture,Ke))}H.isBatchedMesh&&(Et.setOptional(O,H,"batchingTexture"),Et.setValue(O,"batchingTexture",H._matricesTexture,Ke),Et.setOptional(O,H,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",H._indirectTexture,Ke),Et.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",H._colorsTexture,Ke));const Nn=Y.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&oe.update(H,Y,Mn),(Sn||Ue.receiveShadow!==H.receiveShadow)&&(Ue.receiveShadow=H.receiveShadow,Et.setValue(O,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Dn.envMap.value=Me,Dn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Dn.envMapIntensity.value=G.environmentIntensity),Sn&&(Et.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&Bd(Dn,Ls),se&&K.fog===!0&&ie.refreshFogUniforms(Dn,se),ie.refreshMaterialUniforms(Dn,K,D,F,p.state.transmissionRenderTarget[P.id]),Aa.upload(O,pu(Ue),Dn,Ke)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Aa.upload(O,pu(Ue),Dn,Ke),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Et.setValue(O,"center",H.center),Et.setValue(O,"modelViewMatrix",H.modelViewMatrix),Et.setValue(O,"normalMatrix",H.normalMatrix),Et.setValue(O,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const cn=K.uniformsGroups;for(let gn=0,gl=cn.length;gn<gl;gn++){const nr=cn[gn];Ve.update(nr,Mn),Ve.bind(nr,Mn)}}return Mn}function Bd(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function kd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,G,Y){const K=Re.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Re.get(P.texture).__webglTexture=G,Re.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const Y=Re.get(P);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const zd=O.createFramebuffer();this.setRenderTarget=function(P,G=0,Y=0){w=P,x=G,b=Y;let K=!0,H=null,se=!1,pe=!1;if(P){const Me=Re.get(P);if(Me.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Me.__webglFramebuffer===void 0)Ke.setupRenderTarget(P);else if(Me.__hasExternalTextures)Ke.rebindTextures(P,Re.get(P.texture).__webglTexture,Re.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const De=P.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&Re.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(P)}}const Fe=P.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(pe=!0);const ke=Re.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ke[G])?H=ke[G][Y]:H=ke[G],se=!0):P.samples>0&&Ke.useMultisampledRTT(P)===!1?H=Re.get(P).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[Y]:H=ke,A.copy(P.viewport),R.copy(P.scissor),L=P.scissorTest}else A.copy(ee).multiplyScalar(D).floor(),R.copy(ue).multiplyScalar(D).floor(),L=ze;if(Y!==0&&(H=zd),ye.bindFramebuffer(O.FRAMEBUFFER,H)&&K&&ye.drawBuffers(P,H),ye.viewport(A),ye.scissor(R),ye.setScissorTest(L),se){const Me=Re.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Me.__webglTexture,Y)}else if(pe){const Me=G;for(let Fe=0;Fe<P.textures.length;Fe++){const ke=Re.get(P.textures[Fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,Y,Me)}}else if(P!==null&&Y!==0){const Me=Re.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(P,G,Y,K,H,se,pe,we=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){ye.bindFramebuffer(O.FRAMEBUFFER,Me);try{const Fe=P.textures[we],ke=Fe.format,De=Fe.type;if(!Ne.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-K&&Y>=0&&Y<=P.height-H&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),O.readPixels(G,Y,K,H,Ie.convert(ke),Ie.convert(De),se))}finally{const Fe=w!==null?Re.get(w).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(P,G,Y,K,H,se,pe,we=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me)if(G>=0&&G<=P.width-K&&Y>=0&&Y<=P.height-H){ye.bindFramebuffer(O.FRAMEBUFFER,Me);const Fe=P.textures[we],ke=Fe.format,De=Fe.type;if(!Ne.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.bufferData(O.PIXEL_PACK_BUFFER,se.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),O.readPixels(G,Y,K,H,Ie.convert(ke),Ie.convert(De),0);const ft=w!==null?Re.get(w).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,ft);const It=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ap(O,It,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,se),O.deleteBuffer(Qe),O.deleteSync(It),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Y=0){const K=Math.pow(2,-Y),H=Math.floor(P.image.width*K),se=Math.floor(P.image.height*K),pe=G!==null?G.x:0,we=G!==null?G.y:0;Ke.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,pe,we,H,se),ye.unbindTexture()};const Gd=O.createFramebuffer(),Hd=O.createFramebuffer();this.copyTextureToTexture=function(P,G,Y=null,K=null,H=0,se=null){se===null&&(H!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=H,H=0):se=0);let pe,we,Me,Fe,ke,De,Qe,ft,It;const yt=P.isCompressedTexture?P.mipmaps[se]:P.image;if(Y!==null)pe=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,ke=Y.min.y,De=Y.isBox3?Y.min.z:0;else{const Nn=Math.pow(2,-H);pe=Math.floor(yt.width*Nn),we=Math.floor(yt.height*Nn),P.isDataArrayTexture?Me=yt.depth:P.isData3DTexture?Me=Math.floor(yt.depth*Nn):Me=1,Fe=0,ke=0,De=0}K!==null?(Qe=K.x,ft=K.y,It=K.z):(Qe=0,ft=0,It=0);const mt=Ie.convert(G.format),Ue=Ie.convert(G.type);let wt;G.isData3DTexture?(Ke.setTexture3D(G,0),wt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ke.setTexture2DArray(G,0),wt=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(G,0),wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const st=O.getParameter(O.UNPACK_ROW_LENGTH),Mn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ir=O.getParameter(O.UNPACK_SKIP_PIXELS),Sn=O.getParameter(O.UNPACK_SKIP_ROWS),Ls=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),O.pixelStorei(O.UNPACK_SKIP_ROWS,ke),O.pixelStorei(O.UNPACK_SKIP_IMAGES,De);const Et=P.isDataArrayTexture||P.isData3DTexture,Dn=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Nn=Re.get(P),cn=Re.get(G),gn=Re.get(Nn.__renderTarget),gl=Re.get(cn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,gl.__webglFramebuffer);for(let nr=0;nr<Me;nr++)Et&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(P).__webglTexture,H,De+nr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(G).__webglTexture,se,It+nr)),O.blitFramebuffer(Fe,ke,pe,we,Qe,ft,pe,we,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||Re.has(P)){const Nn=Re.get(P),cn=Re.get(G);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Gd),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hd);for(let gn=0;gn<Me;gn++)Et?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nn.__webglTexture,H,De+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nn.__webglTexture,H),Dn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,se,It+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,se),H!==0?O.blitFramebuffer(Fe,ke,pe,we,Qe,ft,pe,we,O.COLOR_BUFFER_BIT,O.NEAREST):Dn?O.copyTexSubImage3D(wt,se,Qe,ft,It+gn,Fe,ke,pe,we):O.copyTexSubImage2D(wt,se,Qe,ft,Fe,ke,pe,we);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Dn?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(wt,se,Qe,ft,It,pe,we,Me,mt,Ue,yt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,se,Qe,ft,It,pe,we,Me,mt,yt.data):O.texSubImage3D(wt,se,Qe,ft,It,pe,we,Me,mt,Ue,yt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,se,Qe,ft,pe,we,mt,Ue,yt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,se,Qe,ft,yt.width,yt.height,mt,yt.data):O.texSubImage2D(O.TEXTURE_2D,se,Qe,ft,pe,we,mt,Ue,yt);O.pixelStorei(O.UNPACK_ROW_LENGTH,st),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ir),O.pixelStorei(O.UNPACK_SKIP_ROWS,Sn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ls),se===0&&G.generateMipmaps&&O.generateMipmap(wt),ye.unbindTexture()},this.initRenderTarget=function(P){Re.get(P).__webglFramebuffer===void 0&&Ke.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ke.setTextureCube(P,0):P.isData3DTexture?Ke.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ke.setTexture2DArray(P,0):Ke.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){x=0,b=0,w=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function O1(){const i={};let e=0;const t=new I,n=new pt,r=new I;return{reset(){i.left=i.right=null,e=0},update(s,o,a){if(a<e)return!1;t.set(1,0,0).applyQuaternion(n.copy(s.transform.orientation)),t.y=0,t.normalize();for(const c of["left","right"]){const l=o[c];if(!l||l.y<s.transform.position.y-.21){i[c]=null;continue}const u=r.copy(l).sub(s.transform.position).dot(t),h=i[c];if(!h||a-h.start>1200||a-h.last>140){i[c]={start:a,last:a,edge:u,direction:0,turns:0};continue}h.last=a;const f=u-h.edge;if(Math.sign(f)===h.direction){h.edge=u;continue}if(!(Math.abs(f)<.095)&&(h.direction&&h.turns++,h.direction=Math.sign(f),h.edge=u,h.turns>=2))return i.left=i.right=null,e=a+3e3,!0}return!1}}}const Yf=i=>He.clamp(2+i.length*.057,4,12);function B1(i){const e=document.createElement("canvas");e.width=1280,e.height=448;const t=e.getContext("2d"),n=new oi(e);n.colorSpace=ht;const r=new Ua(new bo({map:n,transparent:!0,depthWrite:!1}));r.visible=!1,i.add(r);let s,o=0;return{show(a,c){s=a,o=Yf(c),t.clearRect(0,0,1280,448),t.font='bold 54px "Chalkboard SE", "Comic Sans MS", cursive',t.textAlign="center",t.lineJoin="round",t.lineWidth=8,t.strokeStyle="#35251b",t.fillStyle="#fff2c8";const l=[];let u="";for(const f of c.split(/\s+/))t.measureText(u+" "+f).width>1200&&u&&(l.push(u),u=""),u+=(u?" ":"")+f;l.push(u);const h=Math.min(68,384/l.length);l.forEach((f,d)=>{const g=422-(l.length-1-d)*h;t.strokeText(f,640,g,1210),t.fillText(f,640,g,1210)}),n.needsUpdate=!0},update(a,c,l){if(o=Math.max(0,o-a),r.visible=l&&o>0&&s.visible,!r.visible)return;const u=c.distanceTo(s.position);if(u>6){o=0,r.visible=!1;return}const h=He.clamp(u*.78,1.05,2.65);r.scale.set(h,h*.35,1),r.position.copy(s.position),r.position.y+=1.89+h*.175,r.material.opacity=.88*Math.min(1,o*2)}}}const Cn=["left","right"],cs=i=>i==="left"?"right":"left",fo={left:"#ffcf38",right:"#439bff"},Ao=i=>i==="left"?-1:1,$i=.52,k1=.44,va=.15;function Dh(i,e,t,n,r=$i){i.quaternion.copy(n),i.position.set(-Ao(e)*r/2,0,0).applyQuaternion(i.quaternion).add(t)}function z1(){let i=null;return{reset(){i=null},track(e,t){return e?(i??=new pt().copy(e).invert().multiply(new pt().copy(t)),new pt().copy(e).multiply(i)):new pt().copy(t)}}}function G1(){let i=!0,e=!1,t=va;return{start(n){i=n,e=!1,t=n?va:$i},get folded(){return i},get pulling(){return e},get span(){return t},grab(){e=!0},stretch(n){e&&(t=He.clamp(n,va,$i),t>=.43&&(i=!1),t<=.21&&(i=!0))},release(){e=!1,t=i?va:$i}}}function H1(i,e){const t=i.geometry.attributes.position,n=Math.sqrt(Math.max(0,$i**2-e**2))/8;for(let r=0;r<t.count;r++)t.setX(r,(r%9/8-.5)*e),t.setZ(r,r%9%2?-n:0);t.needsUpdate=!0}function V1(i,e,t,n=$i){if(!t)return-1;const r=t.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());if(Math.abs(r.z)>.065)return-1;if(Math.hypot(r.x-Ao(e)*n/2,r.y)<.048)return"handle";if(n<$i)return-1;if(r.y<-.15&&r.y>=-.22&&Math.abs(r.x)<.21)return 16+Math.floor((r.x+.21)/.14);const s=Math.floor((r.x+.21)/.105),o=Math.floor((.147-r.y)/.0735);return s>=0&&s<4&&o>=0&&o<4?o*4+s:-1}function W1(i,{items:e,coins:t,quick:n,hover:r,placed:s,health:o,page:a,notes:c,logPage:l}){i.fillStyle="#142925",i.fillRect(0,0,1040,880),i.strokeStyle="#bb9c63",i.lineWidth=6,i.strokeRect(7,7,1026,866),i.textAlign="center";function u(f,d,g,_,m="#fff1ca",p=850){i.fillStyle=m,i.font="bold "+_+"px Georgia",i.fillText(f,d,g,p)}const h=["Inventory","Quests","Help"];u(a?h[a]:"Inventory   "+e.length+" / 16",286,66,42),i.fillStyle="#472f2a",i.fillRect(570,33,360,39),i.fillStyle="#ac4339",i.fillRect(570,33,360*o/100,39),u("Health   "+o+" / 100",750,62,29);for(const f of Cn){const d=f==="left"?0:1040;i.beginPath(),i.arc(d,440,89,0,Math.PI*2),i.fillStyle=fo[f],i.fill(),u(f==="left"?"L":"R",d-Ao(f)*38,455,42,"#182622"),u((f==="left"?"Left":"Right")+" shoulder · "+(n[f]||"Empty"),520+Ao(f)*210,117,31,fo[f],400)}if(a){const f=[];for(const _ of c){let m="";for(const p of _.split(" "))(m+p).length>46&&(f.push(m),m=""),m+=p+" ";f.push(m,"")}const d=Math.ceil(f.length/12),g=l%d*12;f.slice(g,g+12).forEach((_,m)=>u(_,520,194+m*43,32)),u(d>1?"Grab text for next page   ·   "+(g/12+1)+" / "+d:"",520,716,27)}else for(let f=0;f<16;f++){const d=100+f%4*210,g=146+Math.floor(f/4)*147,_=e[f];if(i.fillStyle=f===r?"#885e2d":_?"#304f49":"#1e3532",i.fillRect(d+4,g+4,202,139),!_)continue;const m=Cn.filter(p=>n[p]===_&&e.indexOf(_)===f);u(_,d+105,g+70,34,"#fff1ca",190),u(_==="Torch"&&s?"On wall":m.length?"In reach":"Take",d+105,g+111,26,fo[m[0]]||"#bbd2bf",186)}h.forEach((f,d)=>{i.fillStyle=r===16+d?"#996635":a===d?"#98632b":"#294940",i.fillRect(105+d*280,755,270,83),u(f,240+d*280,807,34)}),u(t+" gold",520,864,22)}function Kf(i){const e=new Je;e.visible=!1,i.add(e);function t(s,o,a){const c=new xe(s,new xt({color:o,flatShading:!0}));return c.position.y=a,e.add(c),c}const n=t(new ai(.047,2),12989213,0);n.scale.y=.93,t(new Mt(.003,.004,.025,6),6438948,.048).rotation.z=.25;const r=t(new li(.018),7512888,.053);return r.scale.set(1,.25,.55),r.position.x=.016,r.rotation.z=.42,t(new ai(.043,1),10378954,0),t(new Mt(.016,.019,.042,9),15973729,.043),t(new Mt(.011,.009,.018,8),7947555,.071),{group:e,show(s,o){e.visible=!!o,o&&(e.position.copy(o),e.children.forEach((a,c)=>a.visible=c<3==(s==="Apple")))}}}function X1(){const i=new Set;let e;return{start(t){i.clear(),i.add(t),e=t},update(t,n,r,s){const o=i.has("left"),a=o?"left":"right",c=cs(a),l=f=>new I(-Ao(f)*.15,0,0).applyQuaternion(s.transform.orientation).add(t[f]);i.size===1&&t[a]&&r[c]&&t[c]?.distanceTo(l(a))<.095&&i.add(c);for(const f of i)(!n[f]||!t[f])&&i.delete(f);if(!i.has(e))return null;i.size===2&&t.left.distanceTo(t.right)>.82&&i.delete(cs(e));const u=e,h={...t};return i.size===1&&(h[cs(u)]=l(u)),{ends:h,main:u}}}}function q1(i){i.fillStyle="#18302f",i.fillRect(0,0,300,880),i.strokeStyle="#d1af70",i.lineWidth=6,i.strokeRect(8,8,284,864),i.lineWidth=2,i.strokeRect(18,18,264,844),i.textAlign="center",i.fillStyle="#ffe5b2",i.font="bold 34px Georgia",i.fillText("INVENTORY",150,176);for(const e of Cn)i.fillStyle=fo[e],i.beginPath(),i.arc(e==="left"?0:300,440,85,0,Math.PI*2),i.fill();i.fillStyle="#ffe5b2",i.font="56px Georgia",i.fillText("↔",150,456),i.font="28px Georgia",i.fillText("Grab the edge",150,677),i.fillText("and pull",150,716)}const Nh=1.7,Uh=2.2,Y1=new I(0,1,0),K1=new pt().setFromAxisAngle(new I(1,0,0),-Math.PI/2),jf=["index","middle","ring","pinky"],j1=[...jf,"thumb"].flatMap(i=>["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].filter(e=>i!=="thumb"||e!=="phalanx-intermediate").map(e=>i+"-"+(i==="thumb"?"":"finger-")+e));function Z1(i,e){if(i.length!==4||i.some(r=>!Number.isFinite(r)))return"OPEN";const t=i.map(r=>r>1.55),n=i.map(r=>r<1.45);return e<.035&&(i[0]>1.35||!n.slice(1).every(Boolean))?"PINCH":n.every(Boolean)?"FIST":t[0]&&n[2]&&n[3]?t[1]?"STOP":"POINT":(t.every(Boolean),"OPEN")}function $1(i,e,t,n){if(e&&t&&n&&i[1]>1.3){const r=t.clone().sub(e),s=n.clone().sub(t);if(r.lengthSq()>1e-4&&s.lengthSq()>1e-4)return Math.max(He.smoothstep(r.angleTo(s),.24,1.75),He.smoothstep(1.55-i[1],0,.42))}return He.smoothstep(1.55-i[1],0,.42)}function Kt(i){const e=i.transform.position;return new I(e.x,e.y,e.z)}function Zf(i){const e=i.transform.orientation;return e?new pt(e.x,e.y,e.z,e.w):new pt}function J1(i,e,t){const n={},r=x=>{if(x in n)return n[x];const b=e.hand?.get(x);return n[x]=b&&i.getJointPose?i.getJointPose(b,t):null},s=r("wrist"),o=r("middle-finger-phalanx-proximal");if(!s||!o)return null;const a=r("thumb-tip"),c=r("index-finger-tip"),l=r("index-finger-phalanx-proximal"),u=Kt(s),h=r("pinky-finger-phalanx-proximal"),f=l&&h?Kt(l).sub(Kt(h)).normalize():null,d=Kt(o).sub(u).normalize(),g=f?.clone().cross(d).normalize().multiplyScalar(e.handedness==="left"?-1:1),_=jf.map(x=>{const b=r(`${x}-finger-phalanx-proximal`),w=x==="index"?c:r(`${x}-finger-tip`);return!b||!w?NaN:Kt(w).distanceTo(u)/Math.max(.03,Kt(b).distanceTo(u))}),m=a&&c?Kt(a).distanceTo(Kt(c)):1/0,p=l&&c?Kt(c).sub(Kt(l)).normalize():null,S=_.length===4&&_.every(x=>Number.isFinite(x)&&x>1.55);for(const x of j1)r(x);const M={};for(const x in n)n[x]&&(M[x]=Kt(n[x]));let y=Z1(_,m);const E=$1(_,M["middle-finger-phalanx-proximal"],M["middle-finger-phalanx-intermediate"],M["middle-finger-tip"]);return y==="STOP"&&E>.01&&(y="POINT"),{joints:M,center:Kt(s).lerp(Kt(o),.65),orientation:Zf(s),pointDirection:p,palm:g,across:f,fingersOut:d,pinchPoint:a&&c?Kt(a).lerp(Kt(c),.5):null,indexTip:c&&Kt(c),pinchDistance:m,open:S,pace:E,gesture:y}}function Q1(i,e,t){const n={},r={};if(!i||!e)return{hands:n,controllers:r};for(const s of t)if(["left","right"].includes(s.handedness)){if(s.hand){const o=J1(i,s,e);o&&(n[s.handedness]=o)}else if(s.gripSpace){const o=i.getPose(s.gripSpace,e);o&&(r[s.handedness]={center:Kt(o),orientation:Zf(o).multiply(K1)})}}return{hands:n,controllers:r}}function $f(i,e,t){const n=new I(0,0,-1);if(t&&n.applyQuaternion(new pt().copy(t.transform.orientation)),n.y=0,n.lengthSq()<.001)return!1;n.normalize();const r=e.x-i.x,s=e.z-i.z,o=Math.abs(r*n.x+s*n.z),a=Math.abs(r*n.z-s*n.x);return o<=.12&&o<=Math.max(.025,a)}class ev{constructor(){this.reset()}reset(){this.lastHead=null,this.walkTime=0,this.stillTime=0,this.walking=!1}pointTravel(e,t,n){const r=["left","right"].map(m=>t[m]).filter(m=>m?.gesture==="POINT"&&m.pointDirection?.lengthSq()>.01);if(!r.length)return null;const s=e.transform.orientation,o=new pt(s.x,s.y,s.z,s.w),a=new I(0,0,-1).applyQuaternion(o);if(a.y=0,a.lengthSq()<.001)return null;a.normalize();const c=new I().crossVectors(a,Y1).normalize(),l=r.reduce((m,p)=>m.add(p.pointDirection.clone()),new I);if(l.y=0,l.lengthSq()<.02)return null;l.normalize();const u=Math.min(...r.map(m=>m.pace??1)),h=l.dot(a)*u,f=l.dot(c)*u,d=["left","right"].map(m=>t[m]?.center??n[m]?.center).filter(Boolean),g=d.length===2?d[0].clone().lerp(d[1],.5):d[0]?.clone()??r[0].center?.clone()??null,_=u===1&&d.length===2&&d[0].distanceTo(d[1])<.25;return{active:!0,precision:u<1,mode:"point",side:Math.abs(f)>.12?Math.sign(f):0,forward:this.walking?0:h,lateral:this.walking?0:f,twist:0,cadence:0,paused:this.walking,sprint:!!_&&!this.walking,center:g}}update(e,t,n,r){const s={active:!1,mode:"stop",side:0,forward:0,lateral:0,twist:0,cadence:0,paused:!1,sprint:!1,center:null};if(!e)return this.reset(),s;const o=Kt(e);if(this.lastHead&&r>0&&(Math.hypot(o.x-this.lastHead.x,o.z-this.lastHead.z)/r>.45?(this.walkTime+=r,this.stillTime=0):(this.stillTime+=r,this.walkTime=0),this.walkTime>.25&&(this.walking=!0),this.stillTime>.2&&(this.walking=!1)),this.lastHead=o.clone(),t.left?.gesture==="STOP"||t.right?.gesture==="STOP")return{...s,stop:!0};const a=t.left?.center??n.left?.center,c=t.right?.center??n.right?.center;return a&&c&&!$f(a,c,e)?{...s,staggered:!0}:this.pointTravel(e,t,n)??s}}function tv(){const i={left:"Shield",right:"Sword"};function e(n,r){i[n]=r,n==="left"?r==="Bow"?i.right="Arrow":i.right==="Arrow"&&(i.right="Sword"):i.left==="Bow"&&(i.left="Shield")}function t(n,r){const s=n==="left"?["Shield","Bow",...r?[]:["Torch"],"Empty"]:["Sword","Empty"];e(n,s[(s.indexOf(i[n])+1)%s.length])}return{slots:i,assign:e,cycle:t}}function nv(i,e,t){const{position:n,orientation:r}=t.transform,s=new I(0,0,-1).applyQuaternion(new pt().copy(r));s.y=0,s.normalize();const o=e.clone().sub(n),a=(o.z*s.x-o.x*s.z)*(i==="left"?-1:1),c=o.dot(s);return a>.095&&a<.48&&c>-.32&&c<.16&&o.y>-.36&&o.y<.15}function Fh(){let i=!1,e=!1,t=-1/0;return{get returning(){return e},reset(){i=e=!1,t=-1/0},update({pressed:n,shoulder:r,time:s,equipped:o,tracked:a=!1}){const c=n&&!i;if(i=n,!a)return e=!1,t=-1/0,c&&r?!o:null;if(r)t=s;else if(e)return s-t>160&&(e=!1,t=-1/0),null;return e?null:o&&r?(e=!0,!1):!o&&n&&(r||c&&s-t<450)?(e=!0,!0):null}}}function iv(){let i=null;function e(){i=null}return{reset:e,update(t,n,r){if(!n||!t.left||!t.right)return e(),null;const s=n==="left"?"right":"left",o=t[s],a=t[n].center.distanceTo(o.center);if(a>.26||!$f(t.left.center,t.right.center,r))return e(),null;if(i!==n&&e(),o.open&&a<.22&&(i=n),o.grip){const c=i===n&&a<.22;if(e(),c)return{from:n,to:s}}return null}}}function rl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new zt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Oh(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const g=Oh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Oh(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new kt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Bh(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===2)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kh(i){const e=i.children.map(t=>{t.updateMatrix();const n=t.geometry.applyMatrix4(t.matrix),r=new kt(new Float32Array(n.attributes.position.count*3),3),{r:s,g:o,b:a}=t.material.color;for(let c=0;c<r.count;c++)r.setXYZ(c,s,o,a);return n.setAttribute("color",r),n});i.clear(),i.add(new xe(rl(e),new xt({vertexColors:!0,flatShading:!0}))),e.forEach(t=>t.dispose())}function rv(){const i=new Uint8Array(4096);for(let t=0;t<1024;t++){const n=Math.hypot(t%32-15.5,Math.floor(t/32)-15.5)/16;i.set([255,255,255,255*Math.max(0,1-n)**2],4*t)}const e=new el(i,32,32);return e.magFilter=1006,e.needsUpdate=!0,e}function sv(i){const e=new Je,t=new Je,n=new xt({color:8603426,flatShading:!0}),r=new xt({color:5391420,metalness:.36,roughness:.57}),s=new xt({color:12618310});function o(y,E,x,b,w,T){const v=new xe(E,x);return v.position.set(b,w,T),y.add(v),v}const a=(y,E,x)=>new Mt(y,E,x,9);o(e,a(.025,.016,.48),n,0,.105,0),o(e,a(.021,.02,.158),r,0,0,0);for(const y of[-.085,.085,.271,.298])o(e,a(.029,.029,.014),s,0,y,0);o(e,a(.055,.038,.134),r,0,.369,0);for(let y=0;y<6;y++){const E=o(e,a(.046+y*.002,.046+y*.002,.017),y%2?n:s,0,.32+y*.02,0);E.rotation.z=y%2?.21:-.24}kh(e);const c=rv(),l=new Ua(new bo({map:c,color:16742682,blending:2,depthWrite:!1}));l.position.y=.1,t.add(l);const u=Array.from({length:4},()=>{const y=new Ua(new bo({map:c,color:7628373,depthWrite:!1}));return t.add(y),y});i.add(t);const h=[16732178,16750622,16768093,16773804].map((y,E)=>{const x=new ai(1,1),b=x.attributes.position;for(let w=0;w<b.count;w++){const T=b.getY(w),v=.053*(1-.58*T)*(1-E*.14);b.setXYZ(w,b.getX(w)*v,(T+1)*(.124-E*.019),b.getZ(w)*v)}return o(t,x,new Tt({color:y,fog:!1}),0,0,0)}),f=new _i(new li(.003),new Tt({color:16758347}),12);f.frustumCulled=!1,t.add(f);const d=new it,g=new I,_=new I,m=new I,p=[];function S(y,E,x,b){const w=new Je;i.add(w),w.position.set(y,E,x),w.rotation.y=b,o(w,new tn(.17,.37,.055),r,0,0,0),o(w,new tn(.05,.05,.24),r,0,-.09,.125);for(const v of[-.09,.075]){const A=o(w,new No(.055,.012,6,12),s,0,v,.23);A.rotation.x=Math.PI/2}kh(w);const T=new Je;T.position.set(0,0,.23),w.add(T),p.push(T)}for(const y of[-1,1])S(y*4.65,1.39,-25.12,0),S(y*3,1.39,25.1,Math.PI);S(5.46,1.39,-19.48,-Math.PI/2),S(12.44,1.39,-18,-Math.PI/2);let M=null;return{get placed(){return M!==null},near(y,E,x,b){if(!M&&!x)return null;for(const w of p){if(M&&w!==M)continue;const T=w.getWorldPosition(new I).sub(y),v=T.length();if(!(E?v>3||T.dot(E)<v-.06:v>.48))return{label:M?"Take torch":"Place torch",interact(){M=M?null:w,b(!!M)}}}return null},update(y,E,x){const b=M||y;if(!b)return e.removeFromParent(),t.visible=!1,null;e.parent!==b&&(b.add(e),_.copy(e.localToWorld(g.set(0,.395,0)))),e.localToWorld(g.set(0,.395,0)),m.subVectors(_,g).multiplyScalar(.045/Math.max(.008,x)).clampLength(0,.055),_.copy(g),t.visible=!0,t.position.copy(g);const w=E*.001;l.scale.setScalar(.62+.065*Math.sin(w*14)),u.forEach((T,v)=>{const A=(w*.69+v/4)%1;T.position.set(.068*Math.sin(w*2+A*3)*A,.18+A*.45,-.025),T.scale.setScalar(.11+A*.29),T.material.opacity=.27*Math.sin(A*Math.PI)}),h.forEach((T,v)=>{T.position.set(m.x+.016*Math.sin(w*8+v*2),-.018,m.z+.016*Math.cos(w*7+v)),T.scale.y=1+.18*Math.sin(w*13+v)+.11*Math.sin(w*21+v),T.rotation.z=.2*Math.sin(w*6+v)-m.x*6,T.rotation.x=m.z*6});for(let T=0;T<12;T++){const v=(w*(.8+T*.027)+T*.618)%1;d.position.set(.078*Math.sin(T*7+v*3),.09+v*.37,.052*Math.cos(T+v*4)),d.scale.setScalar(1-v),d.updateMatrix(),f.setMatrixAt(T,d.matrix)}return f.instanceMatrix.needsUpdate=!0,g}}}const ov=240;function av(i,e,t){const n=new Bm(16772563,8558504,2),r=new zf;r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:110}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-4e-4,r.shadow.normalBias=.035;const s=new kf(16755027,0,10,1.6);i.add(n,r,r.target,s);function o(m,p){const S=new xe(new ii(m,24,16),new Tt({color:p,fog:!1,depthWrite:!1}));return S.renderOrder=-90,i.add(S),S}const a=o(8,16773040),c=o(6,14543615),l=new I,u=new _e(16777215),h=new _e(1516611),f=new _e(16750176),d=new _e(12110285);let g=.46,_=0;return{get night(){return Math.sin(g)<0},morning(){g=.28,_=0},update(m,p,S){g=(g+m*2*Math.PI/ov)%(2*Math.PI);const M=Math.sin(g),y=M<0,E=He.smoothstep(M,-.16,.32),x=1-He.smoothstep(Math.abs(M),0,.28);l.set(.82*Math.cos(g),M,-.57*Math.cos(g)).normalize(),a.position.copy(p).addScaledVector(l,265),c.position.copy(p).addScaledVector(l,-265),a.visible=M>-.035,c.visible=M<.03,e.material.color.copy(h).lerp(u,E).lerp(f,x*.55),i.fog.color.copy(h).lerp(d,E).lerp(f,x*.5),n.intensity=.085+1.87*E,r.color.set(y?9090815:16769718),y||r.color.lerp(f,x),r.intensity=(y?.42:2.55)*He.smoothstep(Math.abs(M),0,.28),_-=m,_<=0&&(r.target.position.copy(p),r.position.copy(p).addScaledVector(l,y?-55:55),t.shadowMap.needsUpdate=!0,_=t.xr.isPresenting?.16:.075),S&&s.position.copy(S),s.intensity=S?14+Math.sin(g*410)*.55:0}}}const An={elder:[40,129.83],chest:[38.21,127.12],entrance:[20,145],summit:[20,185],Ravenfield:[142,206],"Ancient Ruins":[150,144],Highmarket:[132,110],Seabrook:[164,74],"Western Woods":[-150,170],"South Fen":[-142,58]},ro=[[An.summit,[40,208],[88,220],An.Ravenfield,[146,180],An["Ancient Ruins"],[150,131],[132,123],An.Highmarket,[132,96],[162,88],An.Seabrook],[An.summit,[-28,207],[-96,213],[-150,188],An["Western Woods"],[-154,114],An["South Fen"]]],Ba=[["The Forgotten Valley","Ask an innkeeper, the smith and a shopkeeper about the roads."],["The Old Man’s Secret","Find Alden in Moon Lodge, the northern round cottage in Mistwatch."],["The Hidden Passage","Follow the road north of Mistwatch to the sun seal."],["Beyond the Mountains","Walk through the mountain into daylight."],["A Stranger in Ravenfield","Follow the eastern road and speak to the guard at Ravenfield."],["Echoes of the Kingdom","Read the stone in the Ancient Ruins south of Ravenfield."],["The Road Home","Return to Alden in Moon Lodge with the warning."],["The Valley Remembers","The road is open. The valley wards must stay lit."]],tc={Innkeeper:"All roads eventually lead back here.",Smith:"People have tried crossing the mountains. Few returned.",Shopkeeper:"There was a kingdom beyond these mountains once. Or so the stories say."};function Jf(){const i=new Set,e=new Set;let t=0,n=!1,r=!1,s=1,o=5,a=!1;const c=l=>({title:Ba[t][0],text:l});return{get stage(){return t},get map(){return t>=2},get open(){return t>=3},get apples(){return s},get coins(){return o},get selected(){return a},get objective(){return t===0?"Ask the "+Object.keys(tc).filter(l=>!i.has(l)).join(" · "):t===1&&n?"Take the map from the brass-bound chest in Moon Lodge.":Ba[t][1]},seen:e,get items(){const l=["Map","Torch","Bow & Arrow","Shield","Sword",...Array(s).fill("Apple")];return r&&l.push("Wolfbane"),l},reward(){return this.items.length>=16?!1:(r=!0,!0)},drink(){if(r)return r=!1,{title:"Wolfbane",text:"You drink the healing draught. Health restored.",heal:!0}},selectApple(){return a=s>0,a},eat(){if(!(!a||!s))return a=!1,s--,{title:"Apple",text:"Health restored.",heal:!0}},takeApple(){const l="Market";return this.items.length>=16?{title:l,text:"Pack full. Use an item first."}:(s++,{title:l,text:"Apple tucked into your pack.",packed:!0})},buy(l){return this.items.length>=16?{title:l,text:"Pack full. Use an item first."}:o?(o--,s++,{title:l,text:"Apple packed. Choose Apple in Inventory, then Interact to eat. Coins left · "+o}):{title:l,text:"Out of coins? Hunt wolves for the bounty."}},bounty(){o++},hear(l){if(!(!tc[l]||i.has(l)))return i.add(l),i.size===3&&(t=1),{title:l+" · "+i.size+" / 3",text:tc[l]+(t===1?" Ask Alden at Moon Lodge in northern Mistwatch.":" Nobody has left in generations.")}},elder(){return t===6?(t++,c("The wards still hold. We can travel by day, but the valley must stay guarded at night.")):t===0?c("There is a way out. I know because I came through it. First, ask the villagers about the roads."):t===1?(n=!0,{title:"Alden · There is a way out. I know because I came through it.",text:"Take it. Follow the mountain path. And when you reach the other side, remember us."}):c(this.objective)},chest(){return n?t===1?(t++,{title:"Escape the Valley",text:"Map found. Open Inventory and choose Map to see the mountain path."}):c(this.objective):c("Ask Alden before taking anything from his chest.")},seal(){return t<2?c("A carved slot matches a folded sheet of parchment. "+this.objective):(t===2&&t++,c(this.objective))},visit(l,u){if(t===3&&u>=185)return t++,e.add("Eastern Marches"),c(this.objective);if(!(t<4))for(const h of["Ravenfield","Western Woods","South Fen","Ancient Ruins","Highmarket","Seabrook"]){const[f,d]=An[h];if(!e.has(h)&&Math.hypot(l-f,u-d)<32)return e.add(h),{title:h,text:"Added to your map. "+this.objective}}},guard(){return t===4&&t++,{title:"Nessa · Ravenfield",text:"The crown sealed your pass to shelter the valley. Read the broken oath stone south of our walls."}},stone(){return t===5&&t++,{title:"The last royal decree",text:"The night took the kingdom. We sealed the pass to save our people. Keep the wards alight. Tell Alden."}}}}function lv(i,e){const t=Kf(new Je).group.children.slice(0,3),n=e.map(({x:o,z:a},c)=>{const l=new I(o+(c?5:-5),1.01,a),u=Array.from({length:24},(f,d)=>l.clone().add(new I((d%3-1)*.32,0,(Math.floor(d/3)-3.5)*.39))),h=t.map(f=>{const d=new _i(f.geometry,f.material,u.length);return f.updateMatrix(),u.forEach((g,_)=>d.setMatrixAt(_,new Be().setPosition(g).multiply(f.matrix))),d.castShadow=!0,d.name="Orchard apples",i.add(d),d});return{center:l,points:u,parts:h,available:u.map(()=>!0)}});let r=!1;function s(o,a,c){o.available[a]=c,o.parts.forEach((l,u)=>{const h=new Be().makeScale(0,0,0);c&&h.identity().setPosition(o.points[a]).multiply(t[u].matrix),l.setMatrixAt(a,h),l.instanceMatrix.needsUpdate=!0})}return{update(o){if(r&&!o)for(const a of n)a.available.forEach((c,l)=>{c||s(a,l,!0)});r=o},near(o,a){if(!r)return null;let c=null,l=a?3.3:.2;for(const u of n)o.distanceToSquared(u.center)>25||u.points.forEach((h,f)=>{if(!u.available[f])return;const d=h.clone().sub(o),g=d.length();g>=l||a&&(d.dot(a)<0||d.cross(a).length()>.13)||(l=g,c={label:"Take Apple",take(_){if(!u.available[f]||!r)return;const m=_.takeApple();return m.packed&&s(u,f,!1),m}})});return c}}}const Ci=9603706,cr=6637106,cv=8863280,ya=15192218,Ws=3359826,Ra=(i,e)=>i<-100&&e<108,xc=(i,e)=>i>100&&(e<64||i>179&&e<100),zh=(i,e)=>Math.abs(i-164)<1.7&&e>=48&&e<67;function so(i,e){let t=1/0;for(const n of ro)for(let r=1;r<n.length;r++){const[s,o]=n[r-1],a=n[r][0]-s,c=n[r][1]-o,l=He.clamp(((i-s)*a+(e-o)*c)/(a*a+c*c),0,1);t=Math.min(t,Math.hypot(i-s-a*l,e-o-c*l))}return t}const vc=[[134,198,1,"Raven Arms","tavern"],[150,198,-1,"East Gate Stores","shop"],[134,214,1,"Watch House"],[150,214,-1,"The Rookery"],[124,103,1,"The Wheatsheaf","tavern"],[140,103,-1,"Market Hall","shop"],[124,117,1,"Flax House"],[140,117,-1,"The Granary"],[72,204,1,"Sheaf Farm"],[97,230,-1,"Old Mill"],[154,78,1,"The Blue Sail","tavern"],[174,78,-1,"Chandlery","shop"],[155,69,1,"Net Loft"],[172,70,-1,"Harbour House"],[-162,175,1,"Moss Cottage"],[-140,161,-1,"Pine Lodge"]];function Ma(i,e){return Ra(i,e)||xc(i,e)?-.65:vc.some(([n,r])=>Math.abs(n-i)<7&&Math.abs(r-e)<7)?0:He.smoothstep(so(i,e),5,33)*He.smoothstep(e,100,160)*(3+2*Math.cos(i*.11)+2*Math.sin(e*.09))}function uv(i,e,t,n,r,s,o,a,c){const l=(m,p,S,M,y,E,x)=>{n(m,p+y/2,S,M,y,E,x),r(m,S,M,E)};function u(m,p,S,M){const y=new pn(S,M,S/2,M/2);y.rotateX(-Math.PI/2),y.translate(m,0,-p);const E=y.attributes.position,x=[];for(let w=0;w<E.count;w++){const T=E.getX(w),v=-E.getZ(w),A=so(T,v);E.setY(w,Ma(T,v));const R=new _e(Ra(T,v)?5006670:xc(T,v)?14136958:A<2.8?14005879:T<0?5403459:9677908);R.multiplyScalar(.85+a()*.28),x.push(R.r,R.g,R.b)}y.setAttribute("color",new rt(x,3)),y.computeVertexNormals();const b=new xe(y,new gi({vertexColors:!0,flatShading:!0}));b.receiveShadow=!0,i.add(b),e.push(b)}u(0,224,440,96);for(const m of[-1,1])u(155*m,100,130,152);n(157,-.21,66,126,.2,88,2390165),n(-157,-.21,66,126,.2,88,3626320);for(let m=0;m<19;m++){const p=146+2*m;for(const S of[-1,1])n(20+3*S,2,p,1.6,5,2.1,3157814),n(20+2*S,3.19,p,1.24,.87,2.1,2697005,0,0,S*.77),m%4===0&&(n(20+2.11*S,1.6,p,.3,.64,.25,cr),t(o,20+2.04*S,2,p,.17,.36,.17,new _e(4,1.62,.16)));if(n(20,4,p,6,1.2,2.1,2369333),n(20,.004,p,4.6,.13,1.99,4276294),m%3===0){n(20,3.27,p,4.6,.39,.32,1513245);for(const S of[-1,1])n(20+S*2.06,1.58,p,.27,3.25,.34,1776162)}}for(const m of[-1,1]){for(let p=0;p<5;p++)t(o,20+m*(6+p*2),2,150+p*2,4+p*.7,6+p*2,6,6775927);for(let p=0;p<8;p++)n(20+m*2.67,.29+p*.56,145,1.1,.535,1.57,Ci)}for(let m=-5;m<=5;m++)n(20+m*.56,4.33-.028*m*m,145,.54,1,1.64,m?Ci:ya,0,0,-m*.062);const h=new Je;i.add(h),h.position.set(20,0,-145);function f(m,p,S,M){const y=new xe(m,new gi({color:p}));y.position.set(0,S,M),h.add(y),e.push(y)}f(new tn(4.5,3.9,.33),Ws,1.83,0),f(new xs(.72,16),14790482,1.57,.2),f(new xs(.55,16),4342610,1.57,.22),f(new li(.44),16764526,1.57,.24);function d(m,p,S,M){t(s,m,M/2-2,p,S,M,S,6645623),t(s,m,M*.87-2,p,S*.27,M*.26,S*.27,15331315)}for(let m=0;m<26;m++){for(const S of[-1,1])d(S*93,31+m*5.5,10+a()*6,24+a()*30);const p=-85+m*7;Math.abs(p-20)>20?d(p,164,16+a()*3,34+a()*32):(t(s,p,29,164,19,50,19,6775927),t(s,p,48,164,4.7,12,4.7,14476782)),d(-210+m*17,274,34,35+a()*39);for(const S of[-1,1])d(S*224,36+m*9,23,31+a()*46)}vc.forEach(([m,p,S,M,y="home"],E)=>{const x=E>=14;c.addHouse(m,p,S,M,y,E%14,x?7.7:6.6+E%3*.25,x?7.7:6.5,x,E===6)});for(const m of[-1,1])for(const p of[-1,1]){const S=142+15*m,M=206+15*p;l(S,0,M,4,7,4,Ci),t(s,S,8.6,M,3.5,3.5,3.5,Ws),l(S,0,206+p*11,1,4,8,Ci),l(142+m*11,0,M,8,4,1,Ci);for(let y=8;y<=14;y+=2)n(S,4.4,206+p*y,1,.88,1,Ci),n(142+y*m,4.4,M,1,.88,1,Ci)}for(let m=0;m<28;m++){const p=65+m*1.6;for(const S of[195,234])n(p,Ma(p,S)+.15,S,1.2,.62,12,m%2?12818750:14793044)}function g(m,p){for(const S of[-1,1])for(let M=0;M<5;M++){const y=3+a()*4;l(m+S*5,0,p+M*4-8,1.3,y,1.3,Ci),n(m+S*5,y,p+M*4-8,1.9,.46,1.9,ya)}l(m+2,0,p,2,2.7,1,Ws);for(let S=0;S<5;S++)n(m+2,1+S*.27,p-.52,1.18-S*.12,.07,.07,16764004)}g(150,144),g(-150,170);for(let m=0;m<6;m++)l(176,m*2,65,4-m*.36,2,4-m*.36,m%2?ya:cv);n(176,12.7,65,2,1.4,2,new _e(4,2,.5)),t(s,176,14.5,65,2.6,2.2,2.6,Ws);for(let m=0;m<31;m++)n(164,.01,48+m*.58,3.55,.16,.55,cr);for(const m of[154,169,185])t(o,m,.33,54,1.6,.85,4,cr),n(m,3,54,.14,6,.14,cr),n(m,3.8,55,.09,3.4,2,ya);for(let m=0;m<=104;m++)n(-142-m*12/56,.015,58+m*.5,4.3,.17,.48,m%2?cr:8739125);for(const m of[-1,1])n(-142+m*6,0,58,10,.2,3,cr),l(-142+m*10,0,58,1,3,3,Ci),n(-142+m*10,3,58,4,.26,4,Ws,0,0,m*.35);for(let m=0;m<420;m++){const p=-204+a()*96,S=35+a()*71;so(p,S)>3&&t(s,p,.25,S,.14,.9+a(),.14,8820047)}const _=[];for(let m=0;m<6;m++){const p=new xe(new li(.24),new Tt({color:8978397}));i.add(p),_.push(p)}for(let m=0;m<1200;m++){const p=m<910?-207+a()*96:112+a()*93,S=110+a()*138;if(vc.some(([E,x])=>Math.abs(E-p)<6&&Math.abs(x-S)<6)||so(p,S)<9||p>0&&S<232&&p<175||Math.hypot(p+150,S-170)<19)continue;const M=Ma(p,S),y=5+a()*10;n(p,M+y*.26,S,.7,y*.54,.7,cr),r(p,S,.7,.7),t(s,p,M+y*.72,S,y*.25,y,y*.25,m%2?2181947:3498055),t(s,p,M+y*.98,S,y*.18,y*.72,y*.18,4616523)}return{raised:0,floor(m,p){return zh(m,p)||Ra(m,p)?.1:Ma(m,p)},blocked(m,p,S){return p>258-S||Math.abs(m)>207-S||p<32+S||p<184+S&&Math.abs(m)<102+S?!0:xc(m,p)?!zh(m,p):Ra(m,p)?so(m,p)>1.86-S&&!(Math.abs(p-58)<1.45-S&&Math.abs(m+142)<10):!1},update(m,p,S){S&&(this.raised=Math.min(1,this.raised+p*.82)),h.position.y=4*He.smoothstep(this.raised,0,1),_.forEach((M,y)=>M.position.set(-142-y*1.7+Math.cos(m*.001+y)*5,1.4+Math.sin(m*.002+y)*.6,-60-y*8))}}}const Sa=Math.PI/2,ba=He.clamp;function hv(i){const e=-i.hinge.position.x,t=i.hinge.getObjectByName("Lever");let n=0,r=0,s=1,o=0,a=null,c=!1;function l(h){const f=i.sign*(i.doorZ-h.z)+e,d=i.sign*(h.x-i.doorX),g=i.hinge.rotation.y,_=Math.cos(g),m=Math.sin(g);return{x:f*_-d*m,z:f*m+d*_}}function u(h,f){if(!c||!r)return;const{x:d,z:g}=l(h),_=s*g;if(d<.1||d>2*e+f||_>f+.06||_<-.3)return;const m=ba((f+.1-_)*24*d,0,3.8);n=s*Math.max(n*s,m)}return{get free(){return r>0},blocks(h,f,d){const g=l({x:h,z:f});return Math.abs(g.z)<d&&g.x>-d&&g.x<e*2+d},release(h,f=!1){s=i.inside(h.x,h.z)?-1:1,c=!0,r=5,f&&(o=.32)},hands(h,f,d,g){if(a){const _=h[a.side];!_?.down||_.point.distanceTo(a.start)>.48?a=null:(t.rotation.z=ba((a.start.y-_.point.y)*7,0,.78),t.rotation.z>.48&&!a.turned&&(a.turned=!0,g(i)))}for(const[_,m]of Object.entries(h)){const{point:p,down:S,fresh:M,previous:y}=m;if(p.y<.15||p.y>2.28)continue;const{x:E,z:x}=l(p);if(E<0||E>e*2||Math.abs(x)>.34||(c&&u(p,.105),i.progress>.03||i.timer>0))continue;const b=Math.abs(E-t.position.x+.11)<.19&&Math.abs(p.y-t.position.y)<.14&&Math.abs(Math.abs(x)-.17)<.15;b&&M&&!a&&(a={side:_,start:p.clone(),turned:!1}),S&&(m.used=!0),!b&&!a&&S&&y&&Math.abs(x)<.14&&Math.abs(l(y).z)>=.14&&y.distanceTo(p)<.28&&d(i)}a&&h[a.side]&&(h[a.side].used=!0)},reset(){a=null},update(h,f){i.timer>0&&(c=!1,r=0,n=0,a=null),a||(t.rotation.z=He.damp(t.rotation.z,o>0||i.timer>0&&i.progress<.25?.72:0,18,h)),o=Math.max(0,o-h);const d=Math.abs(f.z-i.doorZ)<1.4&&Math.abs(f.x-i.doorX)<2.15;if(c){d&&i.progress>.02&&(r=Math.max(r,.5)),r=Math.max(0,r-h),u(f,.36);const g=!r&&(!d||!i.progress);for(let _=h;_>0;_-=1/60){const m=Math.min(_,.016666666666666666);let p=i.hinge.rotation.y;g&&(n-=p*19*m),n*=Math.exp(-(g?7:1.75)*m),p+=n*m,(p*s<=0||Math.abs(p)>=Sa)&&(n=0),i.hinge.rotation.y=s*ba(s*p,0,Sa)}g&&Math.abs(i.hinge.rotation.y)<.004&&(c=!1,i.hinge.rotation.y=0,n=0),i.progress=Math.abs(i.hinge.rotation.y)/Sa;return}i.progress&&d&&(i.timer=Math.max(i.timer,.6)),i.timer=Math.max(0,i.timer-h),i.progress=ba(i.progress+(i.timer?1:-1)*h*1.65,0,1),i.hinge.rotation.y=He.smoothstep(i.progress,0,1)*Sa}}}function fv(i){const e=document.createElement("canvas");e.width=512,e.height=120;const t=e.getContext("2d");t.font='bold 58px "Chalkboard SE", "Comic Sans MS", cursive',t.textAlign="center",t.lineWidth=6,t.lineJoin="round",t.strokeStyle="#3a251b",t.fillStyle="#fff2c8",t.strokeText("Knock! Knock!",256,80,490),t.fillText("Knock! Knock!",256,80,490);const n=new oi(e);n.colorSpace=ht;const r=new Ua(new bo({map:n,transparent:!0,depthWrite:!1}));r.scale.set(.8,.19,1),r.visible=!1,i.add(r);let s=0;return{show(o,a){return s>.75?!1:(s=1.1,r.position.set(o.doorX+o.sign*(o.inside(a.x,a.z)?-.24:.24),1.54,o.doorZ),!0)},update(o){s=Math.max(0,s-o),r.visible=s>0,r.position.y+=o*.16,r.material.opacity=Math.min(.8,s*2)}}}const Zt=5321765,ei=2437178,ti=15249756,jc=8550772,dv=new gi({vertexColors:!0}),pv=new gi({color:10217719,emissive:2442328,opacity:.24,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),{PI:Gt,sin:us,cos:vr}=Math,Pn=[-1,1],mv=[[16770226,11356468,1860450],[16172413,3370866,9519404],[15052441,5653345,5254725],[14866106,3764582,3757892],[11835525,3490387,7416865],[14390372,8010031,5455927],[10468274,4806253,4148579],[15187334,3234921,9386286],[16639676,7878990,5784693],[11391176,3231860,2118505],[14128761,7812406,7549475],[14922365,4809802,3495747],[11911061,5455670,3756100],[14858159,6898779,6698567]];function po(){const i=[],e=[],t=new _e;let n=0,r=1,s=0;function o(d=0,g=0){n=us(d),r=vr(d),s=g}function a([d,g,_]){i.push(d*r+(s+_)*n,g,(s+_)*r-d*n),e.push(t.r,t.g,t.b)}function c(d,g,_,m,p){t.set(p),a(d),a(g),a(_),a(d),a(_),a(m)}function l(d,g,_,m,p=[]){const S=[d,...p.map(x=>x.slice().reverse())],M=[],y=[];for(const x of S){const b=M.length;for(const[w,T]of x)M.push([w,T,g+_/2]),y.push([w,T,g-_/2]);if(_)for(let w=0;w<x.length;w++){const T=b+w,v=b+(w+1)%x.length;c(y[T],y[v],M[v],M[T],m)}}const E=S.map(x=>x.map(([b,w])=>new ve(b,w)));t.set(m);for(const[x,b,w]of Hc.triangulateShape(E[0],E.slice(1)))a(M[x]),a(M[b]),a(M[w]),_&&(a(y[w]),a(y[b]),a(y[x]))}function u(d,g,_,m,p,S,M,y=0){const E=Zc(0,0,m,p).map(([x,b])=>[d+x*vr(y)-b*us(y),g+x*us(y)+b*vr(y)]);l(E,_,S,M)}function h(d,g,_,m,p,S,M,y){u((d+_)/2,(g+m)/2,p,Math.hypot(_-d,m-g),S,M,y,Math.atan2(m-g,_-d))}function f(d,g,_=dv){const m=new zt;m.setAttribute("position",new rt(i,3)),_.vertexColors&&m.setAttribute("color",new rt(e,3)),m.computeVertexNormals();const p=new xe(m,_);return p.name=d,g.add(p),p}return{face:o,box:u,beam:h,prism:l,quad:c,finish:f}}const Zc=(i,e,t,n)=>[[i-t/2,e-n/2],[i+t/2,e-n/2],[i+t/2,e+n/2],[i-t/2,e+n/2]],yr=(i,e,t,n=16)=>Array.from({length:n},(r,s)=>[i+t*vr(s*2*Gt/n),e+t*us(s*2*Gt/n)]);function Ca(i,e,t,n,r,s=12){if(!r)return Zc(i,e+n/2,t,n);const o=Array.from({length:s+1},(a,c)=>[i+t/2*vr(c*Gt/s),e+n-r+r*us(c*Gt/s)]);return[[i-t/2,e],[i+t/2,e],...o]}function gv(i,e,t,n){const r=new Je,s=po(),o=1.21,a=1.09;r.name="Door hinge",r.position.set(-o,0,t/2),e.add(r);function c(u,h,f){const d=Math.asin((a-f)/h);return Array.from({length:33},(g,_)=>{const m=-d+_*(Gt+2*d)/32;return[u+h*vr(m),a+h*us(m)]})}const l=c(0,o,.075);i.prism(c(0,o+.11,.055),0,.23,Zt,[l]),s.prism(c(o,o-.009,.09),0,.092,n);for(const u of Pn){for(let h=-5;h<=5;h++){const f=h*.21,d=Math.sqrt((o-.02)**2-f*f),g=Math.max(.1,a-d);s.box(o+f,(g+a+d)/2,u*.048,.012,a+d-g,.008,ei)}for(const h of[-.54,.54]){s.box(o,a+h,u*.055,2.1,.1,.034,ei);for(const f of[-.93,-.53,.53,.93])s.prism(yr(o+f,a+h,.031,8),u*.08,.024,ti)}s.prism(yr(o,a,.33,24),u*.072,.06,ti),s.prism(yr(o,a,.23,16),u*.104,.024,ei)}return s.finish("Round door",r),{hinge:r,inset:l}}function _v(i,e,{id:t,depth:n,roundDoor:r,wheel:s},o){if(s)return gv(i,e,n,o);const a=new Je,c=po();a.name="Door hinge",a.position.set(-.85,0,n/2),e.add(a);const l=r?.72:t%3===0?.26:0,u=r?14:2,h=2.21+l,f=Ca(0,.07,1.7,h,l,u);i.prism(Ca(0,.055,1.9,h+.11,l,u),0,.245,Zt,[f]),c.prism(Ca(.85,.085,1.694,h-.02,l,u),0,.092,o);for(const d of Pn){for(let g=1;g<8;g++){const _=g*1.7/8,m=Math.abs(_-.85)/.85,p=2.26+l*(r?Math.sqrt(1-m*m):1-m);c.box(_,(p+.1)/2,.048*d,.012,p-.1,.008,ei)}for(const g of[.4,2.02]){c.box(.84,g,d*.059,1.67,.105,.025,ei);for(const _ of[.12,.48,1.18,1.55])c.box(_,g,d*.08,.052,.052,.027,ti,Gt/4)}c.box(1.44,1.18,d*.073,.17,.27,.046,ei),c.box(.85,1.42,.058*d,.37,.37,.03,ei,Gt/4),c.box(.85,1.42,.078*d,.29,.29,.02,ti,Gt/4),c.box(.85,1.42,.093*d,.2,.2,.02,o,Gt/4)}return c.finish("Oak door",a),{hinge:a,inset:f}}function nc(i,e,t,n,r,s){const o=r===0,a=o?n:r===1?1.18:1.48,c=1.15+a/2+r%2*.14,l=r===2?n*.43:0,u=g=>o?yr(t,c,n/2+g):Ca(t,c-a/2-g,n+g*2,a+g*2,l),h=u(0);e.prism(h,0,0,16777215),i.prism(u(.084),0,.217,Zt,[u(-.012)]);const f=[2,3,2,1,2][r],d=[2,2,1,2,3][r];for(let g=1;g<f;g++)i.box(t+n*(g/f-.5),c,0,.047,a,.083,Zt);for(let g=1;g<d;g++)i.box(t,c+a*(g/d-.5),0,n,.048,.083,Zt);if(o)i.box(t,c,0,.125,.125,.107,ti,Gt/4);else if(i.box(t,c-a/2-.076,.092,n+.3,.106,.225,jc),r===3||r===1)for(const g of Pn){const _=t+g*(n/2+.2);i.box(_,c,.12,.194,a+.11,.07,s);for(const m of Pn)i.box(_,c+m*a*.31,.166,.21,.055,.035,ei)}return h}function xv(i,e,t,n){i.prism(yr(0,t,.59,8),.128,.11,ti),i.prism(yr(0,t,.54,8),.193,.055,n);const r=(s,o,a,c,l=0)=>i.box(s,t+o,.24,a,c,.045,16768416,l);if(e==="tavern"){r(-.06,-.035,.4,.44),r(-.06,.242,.47,.061),r(.306,.007,.064,.266);for(const s of Pn)r(.214,.007+.107*s,.176,.06)}else if(e==="shop"){r(0,.022,.045,.51),r(0,.189,.658,.056),r(0,-.236,.285,.065);for(const s of Pn)r(.263*s,.061,.026,.23),r(.263*s,-.075,.21,.066)}else if(e==="smith")r(0,-.072,.112,.58,-.53),r(.101,.15,.519,.206,-.53);else{r(.055,-.047,.123,.686,-.69),r(-.119,.069,.225,.664,-.69);for(let s=0;s<5;s++)r(-.36+s*.078,-.055+s*.096,.08,.08,.075)}}function Gh(i,e){i.box(e,2.22,.23,.07,.065,.49,ei),i.box(e,1.995,.382,.17,.313,.17,new _e(3.1,1.26,.28));for(const t of Pn)i.box(e,1.995+t*.167,.382,.258,.055,.258,ei),i.box(e+.071*t,1.995,.469,.02,.31,.025,ti);i.box(e,2.177,.382,.131,.131,.129,ei,Gt/4)}function vv(i,e,t,n,r,s){const{id:o,width:a,depth:c,round:l,kind:u}=n,[h,,f]=r,d=l?12:4;let g;for(let _=0;_<d;_++){const m=(_%2?a:c)/2,p=l?c*Math.tan(Gt/12):_%2?c:a,S=_*2*Gt/d;i.face(S,m),e.face(S,m);const M=[];if(_===0){const{hinge:E,inset:x}=_v(i,t,n,f);M.push(x),g=E,Gh(i,n.wheel?1.45:l?.98:1.105),u!=="home"&&Gh(i,-1.105)}if(l)_!==0&&_!==6&&_%3!==0&&M.push(nc(i,e,0,1.01,(o+_)%5,f));else{const E=p/2;if(_%2===0){const x=Math.min(1.5,(E-1.75)*.89),b=u==="shop"?1:u==="tavern"?4:(o+_)%5;for(const w of Pn)M.push(nc(i,e,w*(E+1.11)/2,x,b,f))}else{const x=1+(o+_)%3,b=(p-.26)/x;for(let w=0;w<x;w++)M.push(nc(i,e,(w-(x-1)/2)*b,Math.min(1.34,b-.7),(o+_+2)%5,f))}for(const x of Pn)i.beam(x*(E-.09),2.74,x*(E-.93),s-.16,.087,.126,.085,Zt),_%2===0&&E>2.88&&!n.wheel&&i.box(x*1.276,s/2,.077,.1,s,.098,Zt)}i.prism(Zc(0,s/2,p,s),0,.14,h,M),i.box(p/2-.025,s/2,0,.193,s,.235,Zt),i.box(0,s-.105,0,p,.215,.246,Zt);const y=_===0?Pn:[0];for(const E of y){const x=E?p/2-(n.wheel?1.22:.87):p;if(x<.12)continue;const b=E*(p-x)/2;i.box(b,.275,.013,x,.539,.187,jc),i.box(b,.589,.026,x,.105,.22,Zt)}}return i.face(),g}function yv(i,e){const{width:t,depth:n,round:r,id:s,kind:o,name:a}=e,c=mv[s],l=c[1],u=po(),h=po(),f=3.42+.12*(s%4),d=vv(u,h,i,e,c,f);if(r){for(let m=0;m<12;m++){const p=m*Gt/6;u.face(p);const S=n/2,M=S*Math.tan(Gt/12);u.quad([-M,.08,S],[M,.08,S],[0,.08,0],[0,.08,0],Zt);for(let y=0;y<5;y++){const E=(S+.44)*(1-y/5),x=(S+.44)*(.8-y/5),b=E*Math.tan(Gt/12),w=x*Math.tan(Gt/12),T=f+y*.45;u.quad([-b,T,E],[b,T,E],[w,T+.48,x],[-w,T+.48,x],l),u.box(0,T-.05,E,2*b,.11,.055,Zt)}}u.face(),u.box(0,f+2.28,0,.18,.38,.18,ti)}else{u.box(0,.04,0,t,.08,n,Zt);const m=1.52+.23*(s%4),p=Math.atan2(m,t/2);for(const S of Pn){u.prism([[-t/2,f],[t/2,f],[0,f+m]],S*n/2,.15,c[0]),u.box(S*t/4,f+m/2,0,(t/2+.75)/vr(p),.19,n+.86,l,-S*p);for(let M=1;M<=6;M++){const y=(t/2+.3)*M/6;u.box(S*y,f+m-y*Math.tan(p)+.115,0,.078,.07,n+.88,l)}}u.box(0,f+m+.11,0,.23,.2,n+.96,Zt),o!=="home"&&(u.face(0,n/2),xv(u,o,f+.58,c[2]),u.face())}if(r){for(let m=0;m<12;m++){u.face(m*Gt/6);const p=n/2*Math.tan(Gt/12);u.quad([p,f-.07,n/2],[-p,f-.07,n/2],[0,f-.07,0],[0,f-.07,0],Zt)}u.face()}else{u.box(0,f-.06,0,t,.1,n,Zt);for(const m of Pn)u.box(0,f-.19,m*n/4,t,.19,.16,Zt)}u.box(0,f+.48,-n/2+.58,.79,2.93,.77,jc),u.box(0,f+1.94,-n/2+.58,.96,.2,.94,Zt),u.finish(a,i),h.finish("Glass",i,pv);const g=po();for(const m of Pn)g.prism(yr(0,0,.053,12),m*.12,.14,ti),g.box(-.125,0,m*.18,.29,.043,.046,ti),g.box(-.246,0,m*.16,.044,.048,.083,ti);return g.finish("Lever",d).position.set(e.wheel?2.05:1.44,1.18,0),d}const Mv=new tn().toNonIndexed(),Hh=new Mt(1,1,1,10).toNonIndexed(),Sv=new Er(1,1,8).toNonIndexed(),Xs=new li(1),bv=new ai(1),Fn=14986064,Ta=4277579,qs=11647420,ic=3352368,On=9983543,wn=6042404,$r=13404496,Bn=16770731,hi=[9648952,2386786,4287117,11101239,8868972,7177039],Tv=new xt({vertexColors:!0,flatShading:!0,roughness:.85}),Vh=new _e(4,1.85,.31),wv=new _e(3,.44,.025),ur=.08,_n=[-1,1],Vi=Math.PI/2;function Ev({id:i,kind:e,width:t,depth:n,round:r,name:s}){const o=new Je;o.name=s+" · furnishings";const a=[],c=[],l=(F,D,V,q)=>c.push({x:F,z:D,w:V,d:q}),u=-n/2+.25,h=hi[i%hi.length];function f(F,D,V,q,ee,ue,ze,lt,qe=0,$=0,te=0){const X=F.clone();X.deleteAttribute("uv"),X.scale(ee,ue,ze),qe&&X.rotateX(qe),$&&X.rotateY($),te&&X.rotateZ(te),X.translate(D,V,q);const J=new _e(lt),ne=new kt(new Float32Array(X.attributes.position.count*3),3);for(let Se=0;Se<ne.count;Se++)ne.setXYZ(Se,J.r,J.g,J.b);X.setAttribute("color",ne),a.push(X)}const d=(...F)=>f(Mv,...F);function g(F,D,V,q,ee,ue,ze=0){f(Hh,F,D,V,q,ee,q,ue,ze)}function _(F,D,V){g(F,D+.016,V,.08,.032,Fn),g(F,D+.104,V,.035,.16,Bn),f(Xs,F,D+.23,V,.026,.06,.026,Vh)}function m(F,D,V,q){g(F,D+.094,V,.083,.188,q),g(F,D+.1,V,.084,.07,Bn),g(F,D+.233,V,.035,.102,q),g(F,D+.29,V,.029,.027,$r)}function p(F,D,V,q){for(let ee=0;ee<q;ee++){const ue=Math.sin(ee+i)*.21;d(F,D+.03,V,.28,.058,.21,hi[(i+ee)%hi.length],0,ue),d(F,D+.03,V+.008,.273,.035,.21,Bn,0,ue),D+=.059}}function S(F,D,V=!1){const q=ur;l(F,D,.68,.68);const ee=V?.257:.335,ue=V?.66:.88;g(F,q+ue/2,D,ee,ue,On);for(const ze of[.1,.87])g(F,q+ze*ue,D,ee+.012,.07,Ta);g(F,q+ue,D,ee-.03,.015,$r)}function M(F,D){l(F,D,.46,.46),g(F,.535,D,.23,.08,On);for(let V=0;V<3;V++){const q=V*Math.PI*2/3;d(F+.145*Math.cos(q),.29,D+.145*Math.sin(q),.07,.42,.07,wn)}}function y(F,D,V,q,ee=.87){l(F,D,V,q),d(F,ee-.052,D,V,.104,q,On),d(F,ee-.149,D,V-.13,.12,q-.13,wn);for(const ue of _n)for(const ze of _n)d(F+ue*(V/2-.1),(ee+ur-.17)/2,D+ze*(q/2-.1),.105,ee-ur-.17,.105,wn)}function E(){d(0,.091,.3,2.03,.018,2.85,h);for(const F of _n){d(.94*F,.102,.3,.034,.006,2.75,Fn),d(0,.102,.3+1.28*F,1.78,.006,.045,Fn);for(let D=-3;D<=3;D++)d(D*.255,.103,.3+F*1.07,.115,.008,.115,Bn,0,Vi/2)}for(const[F,D]of[1.04,.87,.58,.41].entries())d(0,.103+F*.005,.3,D,.005,D,[Fn,wn,Bn,h][F],0,Vi/2)}function x(F){const D=u+.43,V=F?5328984:9336421,q=F?.83:.32;l(0,D,1.92,.96),d(0,(ur+q)/2,D,1.9,q-ur,.93,V),d(0,q+.52,u+.06,1.58,1.05,.12,ic);for(const ee of _n)for(let ue=0;ue<4;ue++)d(.76*ee,q+.13+.26*ue,D,.3,.247,.77,ue%2?V:7693916);d(0,q+1.15,D,1.94,.23,.89,F?Ta:wn),d(0,q+1.41,D-.055,1.46,.33,.69,V),d(0,q+1.62,u+.32,1.06,.11,.62,V),d(0,(3.9+q+1.66)/2,u+.27,.86,3.9-q-1.66,.53,V);for(const ee of _n)f(Hh,0,q+.097,D+ee*.09,.09,.93,.09,F?ic:wn,0,0,Vi+ee*.11),F||_(.77*ee,q+1.27,D+.19);for(let ee=-2;ee<=2;ee++){const ue=.56-.105*Math.abs(ee);f(Xs,ee*.165,q+.16+ue*.43,D,.153,ue*.6,.11,wv,0,0,.24*Math.sin(ee+i)),f(Xs,ee*.151,q+.13+ue*.27,D+.093,.091,ue*.39,.075,Vh)}}const b=[];function w(F,D,V){b.push({x:F,z:D}),l(F,D,1.07,2.12),d(F,.324,D,1.04,.2,2.04,wn),d(F,.553,D-.98,1,.74,.09,On);for(const q of _n)for(const ee of _n){const ue=ee===1?.58:.93;d(F+.482*q,ur+ue/2,D+.995*ee,.1,ue,.116,wn),f(Xs,F+.482*q,ur+ue,D+.995*ee,.073,.1,.073,Fn)}d(F,.49,D,.97,.19,1.93,Bn),d(F,.637,D-.665,.718,.144,.41,16773832,0,F*.064),d(F,.546,D+.284,1.016,.15,1.381,V);for(const q of _n)d(F,.626,D+.284+.565*q,1.017,.012,.046,Fn),d(F,.626,D+.284+.47*q,1.017,.012,.018,Bn);d(F,.628,D+.284,.32,.012,.32,Fn,0,Vi/2),d(F,.635,D+.284,.19,.009,.19,Bn,0,Vi/2)}let T,v;function A(F,D){if(l(F,D,1.02,.58),s==="Moon Lodge"){d(F,.17,D,1,.16,.56,wn);for(const q of _n)d(F,.375,D+q*.255,1,.35,.055,On),d(F+q*.47,.375,D,.06,.35,.5,On),d(F+q*.35,.33,D,.068,.48,.59,Fn);d(F,.55,D-.3,.18,.25,.04,Fn),T=new Je,T.position.set(F,.55,D+.29),o.add(T);for(let q=0;q<7;q++){const ee=(q-3)*.4,ue=new xe(new tn(1.025,.055,.135),new gi({color:q%2?wn:On}));ue.position.set(0,Math.cos(ee)*.22,-.29+Math.sin(ee)*.29),ue.rotation.x=ee,T.add(ue)}for(const q of _n){const ee=new xe(new xs(.29,16,0,Math.PI),new gi({color:Fn,side:2}));ee.rotation.y=Vi,ee.position.set(q*.51,0,-.29),T.add(ee)}v=new xe(new Mt(.079,.079,.69,12),new gi({color:Bn})),v.position.set(F,.4,D),v.rotation.z=Vi,o.add(v);const V=new xe(new Mt(.083,.083,.076,12),new gi({color:10694179}));v.add(V);return}d(F,.327,D,1,.495,.56,On),d(F,.603,D,1.018,.116,.58,wn);for(const V of _n)d(F+.345*V,.4,D,.075,.538,.592,Ta);d(F,.544,D+.29,.119,.158,.029,Fn),d(F,.534,D+.308,.027,.047,.012,ic)}function R(){E(),x(!1);const F=t/2-(r?1.04:.83);w(-F,r?0:-.45,hi[(i+1)%hi.length]),w(F,r?-.06:-.3,h);const D=(i%3===0?-1:1)*1.88,V=r?1.79:n/2-.74;if(A(-D,V),y(D,V,1.065,.64),_(D+.364,.87,V-.13),i===5||i===12)for(let q=0;q<3;q++)m(D-.32+q*.195,.87,V,hi[(q+1)%hi.length]);else i===3||i===10?(B(D-.04,.87,V),d(D-.387,.946,V,.145,.15,.31,qs)):i===6||i===13?(L(D-.25,.87,V),N(D+.071,.87,V+.043)):(p(D-.23,.87,V,i===9?5:3),d(D+.086,.877,V+.067,.252,.014,.25,Bn,0,.15),g(D+.131,.89,V+.089,.035,.014,11350827))}function L(F,D,V){g(F,D+.09,V,.085,.18,On),g(F,D+.18,V,.088,.015,Bn),d(F+.105,D+.09,V,.052,.096,.04,Fn)}function N(F,D,V){g(F,D+.02,V,.18,.04,Bn),f(bv,F,D+.08,V,.14,.075,.09,$r)}function B(F,D,V){d(F,D+.044,V,.48,.06,.065,$r),d(F+.18,D+.079,V,.14,.14,.29,qs)}if(e==="home")R();else{E(),x(e==="smith");const F=t/2-1.12;if(e==="tavern")for(const D of _n){if(D===-1&&i<14){w(-F,0,h);continue}y(D*F,0,1.26,2.48);for(const V of _n)M(D*F,1.64*V),L(D*F+.34,.87,V*.75),N(D*F-.16,.87,V*.74);_(D*F,.87,0),S(D*F,u+.56)}else if(y(F,0,1.18,3.1,1),_(F,1,1.25),S(-F,u+.52),e==="shop"){for(let D=0;D<8;D++)m(F+D%2*.31,1,-1.18+Math.floor(D/2)*.28,hi[D%6]);p(F,1,.54,4);for(let D=0;D<3;D++){const V=.68+D*.58;d(-F,V,0,.75,.09,2.8,wn);for(let q=0;q<7;q++)m(-F,V+.045,-1+q*.33,hi[(D+q)%6])}for(const D of _n)d(-F,.99,D*1.35,.66,1.85,.1,On);l(-F,0,.75,2.8)}else if(B(F,1,.6),e==="smith"){g(-F,.41,0,.42,.66,wn),d(-F,.9,0,.36,.37,.34,Ta),d(-F,1.12,0,.48,.15,.88,qs),f(Sv,-F,1.1,.66,.17,.52,.17,qs,Vi),l(-F,0,.88,1.8);for(let D=0;D<4;D++)d(F,1.07,-1+D*.25,.53,.14,.19,qs)}else{for(let D=0;D<6;D++)d(-F,.16+D*.15,0,.7,.147,3.16,D%2?$r:On,0,D*.018);l(-F,0,1,3.2),d(F,1.07,-.67,.25,.14,1.3,$r);for(let D=0;D<7;D++)f(Xs,F+.22,1.042,-1+D*.12,.055,.04,.08,On)}}const k=new xe(rl(a),Tv);return o.add(k),{group:o,blocks:c,beds:b,openChest:T?F=>{v.visible&&(T.rotation.x=Math.min(1.8,T.rotation.x+F*2.4),v.position.y+=F*.82,v.visible=v.position.y<1.5)}:null}}const Av=[[-1,-1,7.86,7.6,"tavern"],[1,1,7.24,6.8,"shop"],[0,-1,7.4,7.1,"work"],[-1,1,8,8,"home"],[1,-1,6.65,6.4,"home"],[-2,1,7.7,7.7,"home"],[2,1,7.12,6.95,"home"]],Rv=["The Copper Hart","Birch & Barley","Blacksmith","Hazel Cottage","Mill House","Acorn Lodge","Fern House","The Lantern Inn","River Goods","Carpenter","Rose Cottage","Hill House","Moon Lodge","Ivy House"];function Cv(i,e,t){const n=[];e.forEach((s,o)=>{const a=o?1:-1;Av.forEach(([c,l,u,h,f],d)=>{const g=o*7+d,_=-a*l,m=d===3||d===5,p=f==="work"?o?"carpenter":"smith":f;o&&(u-=.23,h+=m?-.23:.19),r(s.x-_*8,-s.z-c*9,_,Rv[g],p,g,u,h,m,d===6)})});function r(s,o,a,c,l,u,h,f,d=!1,g=!1){const _=new Je;_.name=c,_.position.set(s,0,-o),_.rotation.y=a*Math.PI/2,i.add(_);const m={id:u,name:c,width:h,depth:f,kind:l,round:d,roundDoor:d,wheel:g},p=yv(_,m),S=Ev(m);_.add(S.group),_.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0,t.push(v))});const M=f/2,y=v=>a*(_.position.z-v),E=v=>a*(v-_.position.x),x=_.position.x+a*M,b=_.position.z,w=S.beds.map(({x:v,z:A})=>new I(_.position.x+a*A,.78,b-a*v)),T={...m,beds:w,openChest:S.openChest,group:_,room:S.group,sign:a,hinge:p,doorX:x,doorZ:b,timer:0,progress:0,occupants:new Set,inside(v,A){const R=y(A),L=E(v);return d?Math.hypot(R,L)<M:Math.abs(R)<h/2&&Math.abs(L)<M},blocked(v,A,R){const L=y(A),N=E(v),B=R+.09;if(Math.abs(L)>h/2+B+.18||Math.abs(N)>M+2.5+B)return!1;if(T.door.blocks(v,A,B))return!0;if(Math.abs(N)>M+B+.18)return!1;if(d){const k=M*Math.tan(Math.PI/12);for(let F=1;F<12;F++){const D=F*Math.PI/6,V=Math.cos(D),q=Math.sin(D);if(Math.abs(N*V+L*q-M)<B&&Math.abs(L*V-N*q)<k+B)return!0}}else{if(Math.abs(L)>h/2+B||Math.abs(N)>M+B)return!1;if(Math.abs(L)>h/2-B||N<-M+B)return!0}return Math.abs(N-M)<B&&Math.abs(L)>.85-B?!0:S.blocks.some(k=>Math.abs(L-k.x)<k.w/2+R&&Math.abs(N-k.z)<k.d/2+R)},interact(v,A="desktop"){let R="Push the door open.";if(l==="home"&&!T.inside(v.x,v.z))if(!T.occupants.size)R="No answer. The door is unlocked.";else{if([...T.occupants].every(L=>L%2===0))return{title:c,text:"“Go away!”"};R="“Come in!”"}return A!=="knock"&&T.door.release(v,A==="desktop"),{title:c,text:R}}};return T.door=hv(T),n.push(T),T}return{buildings:n,addHouse:r,near(s,o,a=s){for(const c of n){if(c.timer>0||c.progress>.1)continue;const l=c.doorX-s.x,u=c.doorZ-s.z,h=1.35-s.y;if(Math.hypot(l,u,h)>(o?3.25:1.25)||Math.abs(u)>1.55)continue;if(o){const d=l/o.x;if(!(d>0&&d<3.5)||Math.abs(u-d*o.z)>.9||Math.abs(h-d*o.y)>1.3)continue}const f=c.kind==="home"&&!c.inside(a.x,a.z);return{building:c,label:c.door.free?"Push":f?"Knock":"Open",interact:()=>c.interact(a)}}},update(s,o){for(const a of n){const c=Math.hypot(o.x-a.group.position.x,o.z-a.group.position.z);a.group.visible=c<78,a.room.visible=c<24,a.door.update(s,o)}}}}const Ys=[{name:"Brackenford",x:-22,z:-66},{name:"Mistwatch",x:32,z:-111}],Qf=[[[0,25],[0,40],[-4,46],[-22,51],[-22,66],[-22,80],[-13,85],[0,87],[22,87],[32,95],[32,111],[29,125],[20,140],[20,145]],[[-4,46],[2,56],[0,73],[0,87]],[[-22,66],[-42,68],[-50,85],[-40,102],[-22,111],[-15,128]],[[32,111],[54,111],[60,87],[46,82],[22,87]]],ed=i=>12+3*Math.sin((i-87)*.092),Pv=(i,e)=>Math.hypot((i+37)/23,(e-130)/21);function wa(i,e){return Pv(i,e)<1||Math.hypot(i-47,e-59)<12||Math.abs(i-ed(e))<3.25}function rc(i,e){let t=1/0;for(const n of Qf)for(let r=1;r<n.length;r++){const[s,o]=n[r-1],a=n[r][0]-s,c=n[r][1]-o,l=He.clamp(((i-s)*a+(e-o)*c)/(a*a+c*c),0,1);t=Math.min(t,Math.hypot(i-s-a*l,e-o-c*l))}return t}const Wh=(i,e)=>i>6&&i<18&&Math.abs(e-87)<1.95;function Ks(i,e){return e>=142&&Math.abs(i-20)<6?0:(He.smoothstep(Math.abs(i),56,91)+He.smoothstep(e,144,174))*(7+2*Math.sin(i*.23)+3*Math.cos(e*.2))}function Iv(i){const e=new Je;e.name="The North Road",i.add(e);let t=7329;const n=()=>(t=t*16807%2147483647)/2147483647,r=new Er(1,1,3,1,!0),s=new Map,o=new Map,a=new it,c=[],l=[],u=new tn,h=new Er(1,1,8),f=new ai(1,0);function d(v,A,R,L,N,B,k,F,D=0,V=0,q=0){const ee=v===r?s:o,ue=v===r?Math.floor(A/32)+","+Math.floor(L/32):v;ee.has(ue)||ee.set(ue,[]),a.position.set(A,R,-L),a.scale.set(N,B,k),a.rotation.set(D,V,q),a.updateMatrix(),ee.get(ue).push([a.matrix.clone(),new _e(F)])}const g=(...v)=>d(u,...v);function _(v,A,R,L){c.push({x:v,d:A,w:R/2,l:L/2})}const m=new pn(184,150,184,150);m.rotateX(-Math.PI/2),m.translate(0,0,-101);const p=m.attributes.position,S=[];for(let v=0;v<p.count;v++){const A=p.getX(v),R=-p.getZ(v),L=wa(A,R),N=rc(A,R),B=Math.sin(A*.23+R*.12)*Math.cos(R*.17),k=new _e(L?4552567:N<1.8+n()*.55?11638632:N<2.85?9865304:B>.3?8886357:B<-.4?4811075:7308367);k.multiplyScalar(.85+n()*.24),S.push(k.r,k.g,k.b),p.setY(v,Ks(A,R)+(L?-.75:N<2?0:n()*.054))}m.setAttribute("color",new rt(S,3)),m.computeVertexNormals();const M=new xe(m,new xt({vertexColors:!0,flatShading:!0}));M.receiveShadow=!0,e.add(M),l.push(M);const y=new xe(new pn(165,150),new xt({color:2722718,roughness:.25}));y.rotation.x=-Math.PI/2,y.position.set(0,-.112,-101),e.add(y),l.push(y);const E=new _i(u,new gi({color:9491661}),500);for(let v=0;v<500;v++){const A=28+n()*143,R=ed(A)+(n()-.5)*4.6;a.position.set(v%3?R:-37+(n()-.5)*32,-.106,v%3?-A:-130+(n()-.5)*22),a.rotation.set(0,n()*.18,0),a.scale.set(.16+n()*.8,.005,.025+n()*.05),a.updateMatrix(),E.setMatrixAt(v,a.matrix)}e.add(E);for(let v=0;v<82;v++){const A=v*2.4,R=Math.sin(A)*(123+n()*42),L=92+Math.cos(A)*(119+n()*45);if(L>18)continue;const N=22+n()*54,B=22+n()*37,k=.18+n()*.24,F=n()*3,D=Math.min(L,-48-B);d(h,R,N*.5-5,D,B,N,B*.87,v%2?5465465:6781832,0,F),d(h,R,N*(1-k/2)-4.8,D,B*k+.5,N*k,B*.87*k+.5,15068653,0,F)}const x=Cv(e,Ys,l),b=uv(e,l,d,g,_,h,f,n,x);for(let v=0;v<20;v++)g(6.3+v*.6,.05,87,.57,.18,4.4,v%2?8080948:9988675);for(const v of[84.95,89.05]){g(12,.92,v,12,.13,.15,5781794),_(12,v,12,.14);for(let A=6;A<=18;A+=2)g(A,.44,v,.2,1.27,.2,6308910)}for(const[v,A]of Ys.entries()){const R=A.x+(v?5:-5),L=-A.z;for(const N of[-1,1])g(R,1.15,L+1.8*N,.19,2.3,.19,6438956);for(let N=0;N<9;N++)g(R,2.32,L-1.8+.45*N,3,.16,.46,N%2?11323827:3175798,0,0,.12);g(R,.48,L,1,.96,3.6,9001529),_(R,L,1,3.6);for(let N=0;N<64;N++)n()}for(let v=0;v<1250;v++){const A=n()*177-88,R=30+n()*140;if(R>139&&Math.abs(A-20)<6||wa(A,R)||rc(A,R)<3.55||Ys.some(k=>Math.abs(A-k.x)<13&&Math.abs(R+k.z)<23))continue;const L=Ks(A,R),N=3+n()*7;if(v%7===0){d(f,A,L+.16,R,N*.23,N*.16,N*.19,7633778,n(),n()),_(A,R,N*.34,N*.34);continue}const B=v%6===0;if(g(A,L+N*.25,R,.25,N*.56,.25,B?13289639:5848108),_(A,R,.4,.4),B)for(let k=0;k<3;k++)d(f,A+n()-.5,L+N*(.54+.14*k),R+n()-.5,N*.19,N*.235,N*.17,k===0?10648616:14988609,0,n());else for(let k=0;k<3;k++){const F=N*(.24-k*.045);d(h,A,L+N*(.47+.18*k),R,F,N*.51,F,[1457976,2315335,3303505][k],0,n())}}for(let v=0;v<4e3;v++){const A=n()*133-66,R=27+n()*125;if(R>142&&Math.abs(A-20)<5||wa(A,R)||rc(A,R)<2||x.buildings.some(N=>Math.abs(A-N.group.position.x)<N.depth/2+.35&&Math.abs(R+N.group.position.z)<N.width/2+.35))continue;const L=Ks(A,R);for(let N=-1;N<=1;N++)d(r,A+N*.08,L+.12,R,.065,.21+n()*.26,.066,v%15===0?11379447:7570747,0,0,N*.38)}const w=[];for(const[v,A]of s){const[R,L]=v.split(",").map(Number),N=new _i(r,new gi({side:2}),A.length);A.forEach(([B,k],F)=>{N.setMatrixAt(F,B),N.setColorAt(F,k)}),e.add(N),w.push({mesh:N,x:32*R+16,z:-32*L-16})}for(const[v,A]of o){const R=new _i(v,new xt({flatShading:!0}),A.length);A.forEach(([L,N],B)=>{R.setMatrixAt(B,L),R.setColorAt(B,N)}),e.add(R),l.push(R)}const T={towns:Ys,surfaces:l,settlement:x,market:lv(e,Ys),passOpen:!1,floorHeight(v,A){return-A>=145&&-A<184&&Math.abs(v-20)<3?.07:-A>=184||Math.abs(v)>90?b.floor(v,-A):Wh(v,-A)?.14:Ks(v,-A)},blocked(v,A,R,L=.27){const N=-A;return N>=144&&N<185&&Math.abs(v-20)<5?Math.abs(v-20)>2.15-L||N>144.8-L&&b.raised<.85:N>=184||Math.abs(v)>90?b.blocked(v,N,L)||x.buildings.some(B=>B.blocked(v,A,L))?!0:c.some(B=>Math.abs(v-B.x)<B.w+L&&Math.abs(N-B.d)<B.l+L):N>144&&Math.abs(v-20)<6||N<26.1+L&&Math.abs(v)>2.5-L||Math.abs(v)>85-L||N>165-L||!Wh(v,N)&&wa(v,N)||Ks(v,N)>R+.23?!0:x.buildings.some(B=>B.blocked(v,A,L))||c.some(B=>Math.abs(v-B.x)<B.w+L&&Math.abs(N-B.d)<B.l+L)},update(v,A,R=0){x.update(R,A),b.update(v,R,this.passOpen),E.position.z=Math.sin(v*7e-4)*.42;for(const L of w)L.mesh.visible=Math.hypot(L.x-A.x,L.z-A.z)<48}};return x.pathBlocked=(v,A)=>T.blocked(v,A,0,.19),T}function td(i,e,t){const n=i.getContext("2d"),r="#422c1a",s="#deb970";i.width=1440,i.height=944;let o=579;const a=()=>(o=o*16807%2147483647)/2147483647,c=x=>720+3.23*x,l=x=>880-3.14*x;function u(x,b,w,T=2){n.beginPath(),x.forEach(([v,A],R)=>R?n.lineTo(v,A):n.moveTo(v,A)),b&&(n.closePath(),n.fillStyle=b,n.fill()),w&&(n.strokeStyle=w,n.lineWidth=T,n.stroke())}function h(x,b,w,T,v){n.beginPath(),n.ellipse(x,b,w,T,0,0,Math.PI*2),n.fillStyle=v,n.fill()}function f(x,b,w,T){const v=n.createRadialGradient(x,b,1,x,b,w);v.addColorStop(0,T),v.addColorStop(1,T+"00"),n.fillStyle=v,n.fillRect(x-w,b-w,w*2,w*2)}function d(x,b,w,T=23,v=r,A=!1){n.textAlign="center",n.font=(A?"italic ":"")+"bold "+T+"px Georgia",n.lineJoin="round",n.lineWidth=6,n.strokeStyle="#f4deb0",n.strokeText(x,b,w),n.fillStyle=v,n.fillText(x,b,w)}function g(x,b="#a16b36",w=4){const T=x.map(([v,A])=>[c(v),l(A)]);u(T,null,"#f6de9f",w+4),u(T,null,b,w)}function _(x,b){const w=12+a()*18;u([[x,b],[x,b-w]],null,r,2);for(let T=0;T<2;T++){const v=b-w+T*w*.25;u([[x,v],[x+w*.32,v+w*.61],[x,v+w*.55],[x-w*.32,v+w*.61]],T?"#47654a":"#74834a","#354530",1.1)}}function m(x,b,w){const T=x-w*.7,v=x+w*.72;u([[T,b],[x-6,b-w*.83],[x,b-w],[v,b],[x,b-6]],"#afa17f","#594837"),u([[x,b-w],[x+4,b-w*.54],[x-5,b-10],[v,b]],"#776b5a"),u([[x-15,b-w+22],[x,b-w],[x+17,b-w+24],[x+3,b-w+15],[x-4,b-w+22],[x-5,b-w+15]],"#fff4cf");for(let A=1;A<5;A++)u([[x+A*4,b-w+A*8],[x+A*4-4,b-w+A*8+9]],null,"#514635",1)}function p(x,b,w,T=!1){const v=c(x),A=l(b);h(v,A,37,9,"#6e502b66");for(const R of[-1,1,0]){const L=v+R*21,N=T?35:20,B=A-N+(R?0:-7);u([[L-10,A],[L-10,B],[L+10,B],[L+10,A]],T?"#aaa492":"#f1d59a",r),u([[L-14,B],[L,B-17],[L+14,B]],T?"#3d5660":"#a34424",r),n.fillStyle=r,n.fillRect(L-3,A-12,6,12),T&&n.fillRect(L-2,B+5,4,8)}d(w,v,A+24)}const S=n.createRadialGradient(712,456,95,720,472,864);S.addColorStop(0,"#f6e5b9"),S.addColorStop(.84,"#dfbf80"),S.addColorStop(1,"#906337"),n.fillStyle=S,n.fillRect(0,0,1440,944),n.globalAlpha=.16;for(let x=0;x<500;x++)f(a()*1440,a()*944,18+a()*85,x%2?"#b78437":"#f1d9a0");n.globalAlpha=1;for(let x=0;x<45e3;x++)n.fillStyle=x%2?"#45281213":"#fff7ce38",n.fillRect(a()*1440,a()*944,a()*3,1);const M=e.seen;if(f(710,580,310,"#93a662"),M.has("Eastern Marches")&&f(1150,242,304,"#a0ae64"),M.has("Western Woods")&&f(210,352,226,"#58714a"),M.has("South Fen")&&f(252,695,175,"#668d79"),M.has("Seabrook")){u([[1070,919],[1125,757],[1190,670],[1270,685],[1310,605],[1412,553],[1412,919]],"#629396","#3b6971",4);for(let x=0;x<85;x++){const b=1165+a()*220,w=755+a()*150;u([[b,w],[b+4,w+2],[b+10,w]],null,"#b6d2bf")}}for(let x=0;x<295;x++){const b=a()*152-76,w=35+a()*111;b>-9&&b<20||Math.hypot(b+37,w-130)<24||_(c(b),l(w))}if(M.has("Western Woods"))for(let x=0;x<300;x++)_(80+a()*276,254+a()*265);if(M.has("South Fen"))for(let x=0;x<60;x++)h(122+a()*258,583+a()*207,5+a()*16,4,"#467b77");h(c(-37),l(130),72,61,"#50848b"),h(c(-37),l(130),67,56,"#78a5a1"),h(c(47),l(59),36,35,"#51888d"),g(Array.from({length:28},(x,b)=>[12+3*Math.sin((b*5-62)*.092),25+b*5]),"#51888d",13);for(const x of Qf)g(x);for(let x=0;x<2;x++){for(let b=0;b<15;b++)m(427+b*40+a()*11,346+x*31+a()*14,48+a()*53);for(const b of[-1,1])for(let w=0;w<14;w++)m(720+b*(289+x*22)+a()*19,378+w*31,38+a()*39)}if(e.map&&(n.setLineDash([6,9]),n.lineCap="round",g([[32,111],[29,125],[20,140],[20,185]],"#a12e1c",6),n.setLineDash([]),d("Hidden Passage",c(20),l(155),22)),e.stage>=4&&(g(ro[0].slice(0,4)),M.has("Ravenfield")&&g(ro[0].slice(3,6)),M.has("Ancient Ruins")&&g(ro[0].slice(5)),g(ro[1].slice(0,M.has("Western Woods")?void 0:5))),p(-22,66,"Brackenford"),p(32,111,"Mistwatch"),p(0,12,"Dawnwatch",!0),e.stage>=1){h(c(40),l(129),8,8,"#97331b"),d("Moon Lodge",909,l(129)-9,18);const x=c(40),b=l(129);u([[x-12,b+6],[x-12,b-9],[x-8,b-14],[x+8,b-14],[x+12,b-9],[x+12,b+6]],"#92511f",r),u([[x-12,b-5],[x+12,b-5]],null,"#ffc448",3)}for(let x=-4;x<=4;x++)n.fillStyle=x%2?"#754623":"#b37c3d",n.fillRect(c(12)+x*4,l(87)-7,4,14);d("Timber Bridge",c(12),l(87)+25,18),d("Mirror Lake",c(-37),l(130),18,"#244b56",!0);for(const[x,b,w]of[["Western Woods",-153,170],["South Fen",-147,58],["Eastern Marches",112,238]])d(M.has(x)?x:"⁕   Uncharted   ⁕",c(b),l(w),M.has(x)?33:22,M.has(x)?r:"#987546",!0);for(const x of["Ravenfield","Seabrook","Highmarket"])M.has(x)&&p(...An[x],x,x==="Ravenfield");if(M.has("Ancient Ruins")){for(let x=0;x<4;x++){const b=c(150)+x*13-20,w=l(144);n.fillStyle="#625c49",n.fillRect(b,w-34+x*4,8,34-x*4)}d("Ancient Ruins",c(150),l(144)+24)}if(M.has("Seabrook")){const x=c(176),b=l(65);u([[x-6,b],[x-3,b-35],[x+3,b-35],[x+6,b]],"#fdf0c5",r),u([[x-6,b-26],[x+6,b-26]],null,"#b03920",6),h(x,b-37,6,6,"#ffc64f");for(const w of[-1,1]){const T=x-52+w*35,v=b+48;u([[T-19,v],[T+18,v],[T+10,v+9],[T-11,v+9]],"#84512f",r),u([[T,v],[T,v-27],[T-15,v-3]],"#fff1cf",r)}}if(M.has("Eastern Marches"))for(let x=0;x<10;x++){const b=c(65)+x*8;u([[b,l(204)],[b+9,l(197)]],null,x%2?"#8b7130":"#cbaa54",6)}for(const x of[360,720,1080]){const b=n.createLinearGradient(x-20,0,x+20,0);b.addColorStop(0,"#0000"),b.addColorStop(.49,"#582e111c"),b.addColorStop(.51,"#fff6d447"),b.addColorStop(1,"#fff0"),n.fillStyle=b,n.fillRect(x-20,0,40,944)}for(const x of[13,20,29])n.lineWidth=x===20?5:2,n.strokeStyle="#664320",n.strokeRect(x,x,1440-2*x,944-2*x);n.save(),n.translate(1325,131);for(let x=0;x<8;x++){const b=x%2?32:56;u([[0,-b],[8,0],[-8,0]],s,r),u([[0,-b],[8,0],[0,0]],r),n.rotate(Math.PI/4)}n.restore(),d("N",1325,68,21),d("The Lost Kingdom",248,103,43),d(e.map?"Alden’s chart":"Survey of the valley",248,141,25,r,!0),d("◆  You are here",174,870,22,"#8c281c");const y=c(t.x),E=l(-t.z);h(y,E,16,16,"#fff1b9"),u([[y,E-15],[y+12,E],[y,E+15],[y-12,E]],"#b72919",r,2)}function Lv(i,e){const t=new oi(e);t.colorSpace=ht;const n=new pn(1,1,8,1),r=n.attributes.position,s=new xe(n,new Tt({map:t,side:2}));i.add(s),s.visible=!1,s.frustumCulled=!1;const o=["left","right"].map((a,c)=>{const l=new xe(new xs(.044,24,c?Math.PI/2:-Math.PI/2,Math.PI),new Tt({color:fo[a],side:2,depthTest:!1}));return l.renderOrder=5,s.add(l),l});return{mesh:s,texture:t,update(a,c){const l=S=>a.hands[S]?.pinchPoint??a.hands[S]?.center??a.controllers[S]?.center,u=l("left"),h=l("right");if(s.visible=!!(u&&h),!s.visible)return;s.position.copy(u).lerp(h,.5);const f=h.clone().sub(u),d=He.clamp(f.length(),.08,.68);if(f.lengthSq()<.001){s.visible=!1;return}f.normalize();const _=new I().copy(c.transform.position).sub(s.position).cross(f).normalize(),m=f.clone().cross(_);s.quaternion.setFromRotationMatrix(new Be().makeBasis(f,_,m)),o[0].position.set(-d/2,0,.003),o[1].position.set(d/2,0,.003);const p=Math.sqrt(.68**2-d**2)/8;for(let S=0;S<r.count;S++)r.setXYZ(S,(S%9/8-.5)*d,(S<9?1:-1)*.223,S%9%2?p:0);r.needsUpdate=!0}}}const js=6634283,Xh=13407565,sc=14918776,qh=3155755,Dv=new I(0,1,0),Nv=new I(0,0,-1),nd=["index","middle","ring","pinky","thumb"],Uv=new ii(1,10,7);function Fv(i){const e=!!i?.buttons[1]?.pressed,t=!!i?.buttons[0]?.pressed;return e?t?"FIST":"GRIP":t?"PINCH":"OPEN"}function Ov(i,e){const t=(c,l,u)=>new I(c*i,l,u),n={wrist:t(.03,0,.061)},r=e==="PINCH",s=e==="FIST",o=e==="GRIP",a=t(-.022,.031,-.081);for(let c=0;c<4;c++){const l=nd[c]+"-finger-",u=.034-c*.022,h=s?[1.49,2.94,4.35]:o?[1.12,2.34,3.64]:[.06,.14,.23],f=[1,1.09,1,.79][c];let d=t(.03,u,-.035);n[l+"metacarpal"]=t(.03,u*.58,.038),n[l+"phalanx-proximal"]=d;for(let g=0;g<3;g++){const _=[.04,.026,.021][g]*f;d=d.clone().add(t(-_*Math.sin(h[g]),o||s?0:(1.4-c)*.003,-_*Math.cos(h[g]))),r&&c===0&&(d=[t(.021,.035,-.069),t(0,.034,-.085),a][g]),n[l+["phalanx-intermediate","phalanx-distal","tip"][g]]=d}}return n["thumb-metacarpal"]=t(.029,.022,.027),n["thumb-phalanx-proximal"]=r?t(-.003,.052,-.012):t(-.008,.045,.02),n["thumb-phalanx-distal"]=r?t(-.026,.048,-.05):t(-.03,.05,-.003),n["thumb-tip"]=r?a:s?t(-.028,.004,-.033):o?t(-.038,.021,-.028):t(-.042,.073,-.031),{joints:n,center:t(.03,0,.003),across:t(0,1,0),fingersOut:t(0,0,-1)}}const Bv=new xt({roughness:.74});function Yh(i){const e=new _i(Uv,Bv,64),t=new it,n=new _e;e.frustumCulled=!1,e.instanceMatrix.setUsage(35048),e.name=i<0?"Left gauntlet":"Right gauntlet";const r=new I,s=new I,o=new pt,a=new pt,c=i<0?16763213:4958449;let l=0;function u(p,S,M,y,E,x=a){t.position.copy(p),t.quaternion.copy(x),t.scale.set(S,M,y),t.updateMatrix(),e.setMatrixAt(l,t.matrix),e.setColorAt(l++,n.setHex(E))}function h(p,S,M,y){r.subVectors(S,p);const E=r.length();E<1e-4||(o.setFromUnitVectors(Dv,r.normalize()),u(s.lerpVectors(p,S,.5),M,E*.5+M*.92,M,y,o))}function f(){e.count=l,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}function d(p){const S=p.joints,M=S.wrist;l=0;const y=new pt().setFromUnitVectors(Nv,p.fingersOut);if(p.across){const E=p.across.clone().multiplyScalar(-i),x=p.fingersOut.clone().negate(),b=x.clone().cross(E).normalize();y.setFromRotationMatrix(new Be().makeBasis(b.clone().cross(x),b,x))}u(p.center,.045,.021,.054,js,y),u(M,.045,.034,.026,qh,y),u(s.copy(M).addScaledVector(p.fingersOut,-.011),.046,.035,.009,c,y);for(const E of nd){let x=E==="thumb"?M:null;for(const b of["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]){const w=S[E+"-"+(E==="thumb"?"":"finger-")+b];w&&(x&&h(x,w,(E==="pinky"?.009:.011)*(b==="phalanx-proximal"?1.2:1),b==="tip"||b==="phalanx-distal"?sc:js),x=w)}}f()}const g=(p,S,M)=>new I(p*i,S,M);function _(p){l=0,u(g(.03,-.002,0),.024,.051,.059,js),u(g(.044,0,.074),.045,.051,.055,qh),u(g(.044,0,.072),.047,.053,.012,Xh),u(g(.044,0,.058),.046,.052,.012,c);for(let M=0;M<4;M++){const y=.034-M*.022,E=[.98,1,.94,.78][M];let x=g(.032,y,-.031);u(x,.016,.013,.015,Xh);for(let b=0;b<3;b++){const w=[1.32,2.71,3.83][b]*(1-p*.72),T=[.041,.028,.022][b]*E,v=x.clone().add(g(-Math.sin(w)*T,p*(1.4-M)*.003,-Math.cos(w)*T));h(x,v,.012-b*.001,b===0?js:sc),x=v}}const S=g(-.007,.047,.027);h(g(.029,.021,.035),S,.019,js),h(S,g(-.033,.022+.037*p,-.011*p),.014,sc),f()}const m=Object.fromEntries(["OPEN","GRIP","PINCH","FIST"].map(p=>[p,Ov(i,p)]));return{mesh:e,tracked:d,pose:_,controller:p=>d(m[p])}}function kv(i,e){const t=[Yh(-1),Yh(1)];return function({balls:r,desktop:s,weapons:o,mounts:a,enabled:c,time:l,heldBy:u,gripping:h,controls:f}){t.forEach((d,g)=>{const _=g?"right":"left",m=g?1:-1,p=r?.hands[_],S=r?.controllers[_],M=d.mesh;if(M.visible=!!(c&&(s||p||S)),!M.visible)return;const y=s?e:i;if(M.parent!==y&&y.add(M),M.position.set(0,0,0),M.quaternion.identity(),p){d.tracked(p);return}const E=s?Object.values(o[_].desktop).find(x=>x.visible):a[g].children.find(x=>x.visible);if(S||d.pose(E||u?0:.7),S){const x=Fv(f?.[_]?.pad),b=E||u===a[g]||h?.(_);d.controller(x==="OPEN"&&b?"GRIP":x),M.position.copy(a[g].position),M.quaternion.copy(a[g].quaternion),E&&E!==o.right.controller.arrow&&M.quaternion.multiply(E.quaternion),E===o.right.controller.arrow&&M.position.add(E.position.clone().applyQuaternion(M.quaternion))}else if(E)M.position.copy(E.position),E===o.right.desktop.arrow?M.position.x+=.018:M.quaternion.copy(E.quaternion);else{const x=Math.min(.235,.23*e.aspect);M.position.set(m*x,-.259+.004*Math.sin(l*.002+g),-.46),M.rotation.set(-.28,m*.33,-m*.68)}})}}const Kh=.62,zv=[.45,.85,1.25,1.6,2.05,2.55,Math.PI];function hs(i,e,t){const n=i.group.position,r=e.x-n.x,s=e.z-n.z,o=Math.hypot(r,s),a=Math.min(o,t);if(o<1e-4)return!0;const c=Math.atan2(r,s);function l(h,f){for(const d of i.neighbours){if(d===i||d.trip?.pose>0)continue;const g=d.group.position,_=g.x-h,m=g.z-f;if(_*_+m*m<Kh*Kh&&_*_+m*m<(g.x-n.x)**2+(g.z-n.z)**2)return!1}return!i.blocked?.(h,f)}function u(h){const f=n.x+Math.sin(h)*a,d=n.z+Math.cos(h)*a;return l(f,d)?(n.x=f,n.z=d,i.turn=h,!0):!1}if(i.bypass>0){if(i.bypass-=i.dt,u(i.bearing))return!1;i.bypass=0}if(u(c))return i.waitForSpace=0,o<=t;if(i.waitForSpace=(i.waitForSpace||0)+i.dt,i.waitForSpace<1&&!i.detour&&!i.origin)return i.waiting=!0,!1;i.detour=1.2;for(const h of zv)for(const f of[c+h,c-h])if(l(n.x+Math.sin(f)*.42,n.z+Math.cos(f)*.42)&&u(f))return i.bearing=f,i.bypass=.29,!1;return i.waiting=!0,!1}const Gv=[[0,0],[3,0],[4,1],[4,0],[5,0],[3,1],[6,0],[5,1],[6,1],[10,0],[11,0],[7,0],[12,1],[10,1],[11,1],[13,0],[13,1],[12,0],[16,0],[28,0],[26,0],[20,0],[23,0]],id=[[0,-40],[-4,-46],[-22,-51],[-22,-57]];function Hv(i){const e=[...id,[-22,-66],[-25,-63],[-22,-57]].map(([r,s])=>new I(r,0,s));let t=0,n=0;i.walk=r=>(n-=r,n>0?!1:(hs(i,e[t],r*1.6)&&(++t===e.length&&(t=4),t>=4&&(n=6)),!0))}function Vv(i,e,t){const[n,r]=Gv[i.i],s=e[n],o=s.beds[r],a=i.group.position,c=[a.clone()],l=(h,f)=>c.push(new I(h,0,f)),u=e.find(h=>h.inside(a.x,a.z));if(u!==s){if(u&&(l(u.group.position.x,u.doorZ),l(u.doorX+u.sign*1.2,u.doorZ)),i.i===0&&(!t||a.z>-51))for(const[h,f]of id)(f<a.z||f===-51)&&l(h,f);if(i.i<17){const h=i.i<=8?-22:32,f=c.at(-1);Math.abs(f.x-h)>4.9&&l(f.x,f.z+2.6),l(h,c.at(-1).z),l(h,s.doorZ)}else i.i!==17&&(i.i===19&&l(a.x,-168),l(s.doorX+s.sign*1.4,c.at(-1).z));l(s.doorX+s.sign*1.2,s.doorZ)}return l(s.group.position.x,s.doorZ),l(o.x,o.z+Math.sign(s.doorZ-o.z)*1.05),{points:c,house:s,bed:o,next:1,pose:0,returning:!1,from:u}}function Wv(i,e){const{pose:t,house:n,bed:r,points:s}=e,o=He.smoothstep(t,0,.48),a=He.smoothstep(t,.42,1),c=i.group;c.rotation.order="YXZ",e.facing??=c.rotation.y;const l=n.sign*Math.PI/2-e.facing;c.rotation.y=i.turn=e.facing+Math.atan2(Math.sin(l),Math.cos(l))*o,c.rotation.x=-Math.PI/2*a,c.position.copy(s.at(-1)).lerp(r,o),c.position.x+=n.sign*(.83*Math.sin(a*Math.PI/2)+.35*(o-a)),c.position.y=r.y*(1-Math.cos(a*Math.PI/2))+.1*Math.sin(o*Math.PI);for(const u of i.boots)u.rotation.x=-.52*(o-a);i.head.rotation.x=.25*(o-a)}function Xv(i,e,t,n,r,s){const o=i.group.position;if(i.fearCooldown=Math.max(0,(i.fearCooldown||0)-e),!i.trip?.pose&&s){const h=s.threat(o);if(h&&!i.fearCooldown&&!n?.buildings.some(f=>f.inside(o.x,o.z))){i.origin??=o.clone(),i.fleeTime=(i.fleeTime||0)+e,i.fleeTime>1.25&&(i.fearCooldown=8);const f=o.clone().sub(h);f.y=0,f.lengthSq()||(f.x=1),f.normalize().multiplyScalar(4*e);for(const d of[0,1.05,-1.05]){const g=f.clone().applyAxisAngle(it.DEFAULT_UP,d);if(!s.blocked(o.x+g.x,o.z+g.z)){hs(i,g.add(o),4*e);break}}return!0}if(i.origin)return i.fleeTime=0,i.fearCooldown=Math.max(4,i.fearCooldown),hs(i,i.origin,e*2)&&(i.origin=null),!0}if(t&&n&&!i.trip&&(i.trip=Vv(i,n.buildings,r)),!i.trip)return i.walk?.(e);const a=i.trip,{points:c,house:l,from:u}=a;if(!t&&!a.returning&&(a.returning=!0,a.next=Math.min(a.next-1,c.length-1)),a.pose>0||a.next===c.length)return a.pose=He.clamp(a.pose+(a.returning?-1:1)*e/1.85,0,1),Wv(i,a),!1;for(const h of[l,u])if(h&&(h.inside(o.x,o.z)?h.occupants.add(i.i):h.occupants.delete(i.i),Math.hypot(o.x-h.doorX,o.z-h.doorZ)<(h.wheel?2.95:2.2)&&(h.timer=1.5,h.progress<.94)))return!1;return hs(i,c[a.next],e*2.2)&&(a.next+=a.returning?-1:1,a.next<0&&(i.trip=null)),!0}const rs=new ai(1,1),qv=new xt({vertexColors:!0,roughness:.87,flatShading:!0});function ss(i,e=0,t=0,n=0){const r=[];function s(a,c,l,u,h,f,d,g=0,_=rs,m=0){const p=_.index?_.toNonIndexed():_.clone();p.deleteAttribute("uv"),p.scale(h,f,d),p.rotateX(g),p.rotateZ(m),p.translate(c,l,u);const S=new _e(a),M=new kt(new Float32Array(p.attributes.position.count*3),3);for(let y=0;y<M.count;y++)M.setXYZ(y,S.r,S.g,S.b);p.setAttribute("color",M),r.push(p)}function o(){const a=new xe(rl(r),qv);return a.castShadow=!0,i.add(a),a.position.set(e,t,n),r.forEach(c=>c.dispose()),a}return{part:s,finish:o}}const Zs=["Una","Fenna","Roan","Mara","Oren","Elin","Bryn","Asta","Tor","Runa","Dag","Iris","Kell","Freya","Ivar","Linn","Edda","Alden","Nessa","Sorin","Maeve","Hale","Rune"],jh=[["Hunter","Three wolves stalk the fork. Bring them down and return to me. Aim when the ring turns green."],["Weaver","See that gold on my hem? Birch bark from across the river. We dye the yarn here in autumn."],["Smith","The guard on your blade is brass. Strike twice to down a wolf, or bash it with a shield first."],["Courier","Will you take my letter to Runa in Mistwatch? Cross the timber bridge and follow the north road."],["Fisher","Take the west path past our market. It curls around the shore of Mirror Lake."],["Shopkeeper","A warm oatcake for the road? Rest here for a moment."],["Warden","The old trail beyond the bridge splits at the pines. Keep left for Mistwatch."],["Innkeeper","Welcome to the Copper Hart. Sit by the fire and try our warm spiced cider."],["Orchard keeper","Meet me behind the striped market stall for an apple. A coin buys a full recovery."],["Archivist","Have you met Mara in Brackenford? I have been waiting for news from her."],["Healer","Take this starwort salve. It will soothe those bites before you head back into the hills."],["Innkeeper","Come in from the wind. Warm broth and a seat by the fire are yours."],["Shepherd","The wolves chase anything that runs. Stand your ground and face them with a shield."],["Shopkeeper","There is a verse for every traveller on this road. What shall yours be?"],["Carpenter","I laid the last board of the bridge. The high water nearly took my hammer."],["Scout","The road east loops south to the smaller lake. Watch the trees at the bend."],["Fruit seller","Look for me at the striped market stall. A fresh apple will restore your health."]];function oc(i,e,t,n){const r=new Je;i.add(r),r.position.set(t,0,n);const s=e===0||e===16||e===18||e%2===1&&e!==17,o=[13077865,14921613,9854789,14261107][(e*5+Math.floor(e/3))%4],a=[2775380,10303822,2376032,3695735,4408635,7619693,3162934,9261106,3428442][e%9],c=e===17?14932158:[4334617,10700322,2563099,14132563,6766894,3155253,7828336][e%7],l=4467236,u=15119714,h=s&&e!==0,f=ss(r),d=f.part,g=[];for(const x of[-1,1]){const b=ss(r,x*.105,.81,0);b.part(l,0,-.55,0,.088,.29,.095),b.part(3351842,0,-.74,.044,.098,.078,.15),b.part(a,0,-.16,0,.102,.29,.12),g.push(b.finish())}const _=new Mt(.17,s?.32:.24,s?.73:.29,12);d(a,0,s?.61:.83,0,1,1,.83,0,_),d(u,0,s?.255:.69,0,1,1,.83,0,new Mt(s?.318:.24,s?.324:.246,.024,12)),d(a,0,1.12,0,s?.2:.252,.305,.145),d(l,0,.97,0,.205,.055,.158),d(u,0,.97,.151,.045,.042,.013),d(h?o:a,0,1.345,0,s?.232:.27,.088,.115),d(o,0,1.43,0,.076,.138,.08);for(const x of[-1,1])d(h?o:a,.224*x,1.301,0,.068,.122,.075,0,rs,.12*x),d(a,.247*x,1.18,0,.083,.121,.083),d(o,.26*x,1.005,.055,.051,.152,.058,-.37),d(u,.26*x,.908,.094,.056,.024,.06),d(o,.26*x,.844,.112,.05,.075,.047),d(u,x*.076,1.313,.118,.092,.009,.012,0,rs,.51*x);d(3528136,0,1.266,.148,.023,.037,.018);const m=f.finish(),p=ss(m,0,1.592,0),S=p.part;S(o,0,0,.012,.129,.173,.135),S(c,0,.032,-.051,.151,.184,.144),S(c,0,.114,.031,.143,.086,.123,0,rs,.16),S(o,0,-.022,.143,.021,.032,.028),S(9453110,0,-.077,.133,.036,.009,.01);for(const x of[-1,1])S(16115401,x*.047,.011,.139,.027,.013,.01),S(2171433,x*.046,.01,.147,.012,.014,.008),S(c,x*.049,.038,.138,.034,.006,.009,0,rs,.1*x),S(o,x*.126,-.002,0,.021,.039,.024),S(c,x*.123,.014,.033,.028,s?.124:.078,.067),s&&S(u,x*.137,-.065,.03,.012,.027,.012);s||S(c,0,-.127,.059,.112,.09,.096);const M=p.finish(),y=ss(M,.065,-.037,-.138);for(let x=0;x<7;x++)y.part(x===5?u:c,.015*(x%2),-x*.049,0,.049-x*.003,.055,.047-x*.003);const E=y.finish();return E.visible=s,r.scale.setScalar(.95+.022*(e%6)),r.rotation.y=t>0?-1.5:1.5,{boots:g,group:r,torso:m,head:M,tail:E,turn:r.rotation.y,sway:0,speed:0,i:e}}function Yv(i,e){const t=i.i>8?1:0,n=(i.i-1)%8,r=(t?[3,4,0,5,1,2,6,1]:[3,2,4,5,1,6,0,1])[n],s=e.buildings[7*t+r],o=t?1:-1,a=s.group.position.x+8*s.sign,c=e.buildings[7*t+2].doorZ,l=a-s.sign*(2.1+.24*(n%5)),u=n===7,h=[{x:s.group.position.x,z:s.doorZ,wait:10+n,door:!0},{x:s.doorX+s.sign*1.25,z:s.doorZ,door:!0},{x:l,z:s.doorZ},{x:l,z:c+(u?2.6:(n-3)*.48)}];u?h.push({x:a+o*6,z:c+2.6},{x:a+o*6,z:c,wait:42,sell:!0}):h.push({x:a+o*3.85,z:c+(n-3)*.48,wait:5+n});const f=h.concat(h.slice(1,-1).reverse());let d=u?h.length-1:n%3===0?0:2,g=u?32:2+n*1.6;const _=i.group.position;_.set(f[d].x,0,f[d].z),i.selling=u,i.turn=u?-o*Math.PI/2:s.sign*Math.PI/2,i.group.rotation.y=i.turn,d||s.occupants.add(i.i),i.walk=m=>{if(g-=m,g>0)return!1;const p=(d+1)%f.length,S=f[p];return f[d].door&&S.door&&(s.timer=Math.max(s.timer,1),s.progress<.95)?!1:(i.selling=!1,hs(i,S,m*(1.02+.045*n))&&(d=p,g=S.wait||0,i.selling=!!S.sell,i.selling&&(i.turn=-o*Math.PI/2),d||(i.turn=s.sign*Math.PI/2)),s.inside(_.x,_.z)?s.occupants.add(i.i):s.occupants.delete(i.i),!0)}}function Kv(i,e,t=Jf()){const n=[oc(i,0,-1.55,-32)];for(const[u,h]of[[-22,-66],[32,-111]])for(const f of[-1,1])for(const d of[-9,-4,4,9])n.push(oc(i,n.length,u+f*(Math.abs(d)>6?3.2:2.65),h+d));if(e)for(const u of n.slice(1))Yv(u,e);const r=[[An.elder,()=>t.elder()],[[141,208],()=>t.guard()],[[-151,170],()=>({title:"Sorin · Keeper of the wood",text:"The temple bells used to warn us of nightfall. The last bell sank into the fen."})],[[163,75],()=>t.buy("Maeve · Seabrook")],[[132,111],()=>({title:"Hale · Highmarket",text:"Take the southern road to the lighthouse. Boats are still moored for the winter."})],[[85,221],()=>({title:"Rune · Traveller",text:"Ravenfield lies east, between the golden fields."})]];r.forEach(([[u,h]],f)=>{const d=oc(i,17+f,u,-h);if(f===0)e?.buildings[12].occupants.add(17),d.turn=-Math.PI/2;else if(f===5){let g=0;d.walk=_=>(g+=_,hs(d,{x:u+Math.sin(g*.14)*9,z:-h},_*1.4),!0)}n.push(d)});for(const u of n)u.neighbours=n,u.blocked=e?.pathBlocked;let s=0,o=0,a=!1;function c(u){if(u>=17)return r[u-17][1]();let[h,f]=jh[u];const d=t.hear(h);return d?{...d,title:Zs[u]+" · "+d.title}:(u===0&&s>=3?a?f="Thank you for keeping the road to Brackenford safe.":t.reward()?(f="Wolfbane, a healing draught, is in your pack. I’m heading home to Brackenford.",a=!0,Hv(n[0])):f="Make room in your pack and come back for Wolfbane.":u===0&&s&&(f="Keep watch at the fork and on the west road. Wolves defeated: "+s+" / 3."),u===3&&!o&&(o=1),u===9&&o>=2&&(f="You have my thanks for delivering the letter. Take my reply to Mara in Brackenford."),u===9&&o===1&&(o=2,f="My sister is safe! Thank you. Tell Mara the archives are open to her again."),u===3&&o>=2&&(o=3,f="The archives are open? At last! Have some honeybread for the return journey."),{title:Zs[u]+" · "+h,text:f,heal:[5,7,10,11].includes(u)||u===3&&o===3})}function l(u,h,f,d=!1){let g=null;for(const _ of n){const{group:m,i:p,selling:S,trip:M,origin:y}=_;if(M||y)continue;const E=m.position.clone();E.y=1.35;const x=E.clone().sub(u),b=x.length();if(!(b>f||h&&x.dot(h)<b-.16)&&!e?.buildings.some(w=>w.inside(u.x,u.z)!==w.inside(E.x,E.z)))if(f=b,!d&&(S||p===20))g={group:m,label:"Apple · 1 coin",interact:()=>t.buy(Zs[p]+" · Market")};else{const w=jh[p]?.[0],T=t.stage===0&&["Shopkeeper","Innkeeper","Smith"].includes(w);g={group:m,label:T?"Ask "+w:"Talk to "+Zs[p],interact(){const v=p===20?{title:Zs[p],text:"Good day! A fresh apple costs one coin."}:c(p);return d&&(v.text="Hello! "+v.text),_.conversing=Yf(v.text),v}}}}return g}return{near:l,wolfKilled(){return s++,t.bounty(),{title:"The North Road",text:s===3?"Return to Una at the gate for your reward.":"Wolves defeated · "+s}},update(u,h,f,d=!1,g){for(const _ of n){const{group:m,head:p,tail:S,torso:M,i:y}=_;_.conversing=Math.max(0,(_.conversing||0)-u),_.conversing&&(d||g?.threat(m.position)||m.position.distanceToSquared(h)>36)&&(_.conversing=0),_.dt=u,_.waiting=!1,_.detour=Math.max(0,(_.detour||0)-u);const E=!_.conversing&&Xv(_,u,d,e,a,g)&&!_.waiting,x=h.clone().sub(m.position);if(m.visible=x.lengthSq()<1764,!m.visible||_.trip?.pose>0)continue;const b=E?(_.origin?.68:.38)*Math.sin(f*(_.origin?.016:.009)+y):0;_.boots[0].rotation.x=b,_.boots[1].rotation.x=-b,M.position.y=.065*b*b;const T=(!_.origin&&!_.trip&&!E&&!_.waiting&&x.lengthSq()<42?Math.atan2(x.x,x.z):_.turn)-m.rotation.y,v=Math.atan2(Math.sin(T),Math.cos(T))*3;m.rotation.y+=v*u;const A=f*.002+y*3;M.scale.y=1+.005*Math.sin(A),p.rotation.x=.04*Math.sin(A*1.15),p.rotation.y=.09*Math.sin(A*.61),_.speed+=(-44*_.sway-8*_.speed-v*1.4+.65*Math.cos(A))*u,_.sway+=_.speed*u,S.rotation.z=_.sway}}}}function jv(i,e,t,n){const r=new Je;i.add(r),r.position.set(e,0,t);const s=[5525593,7959923,4671825][n%3],o=11841442,a=2631468,c=ss(r),l=c.part;l(s,0,.65,0,.225,.258,.535),l(o,0,.55,.21,.17,.19,.28),l(s,0,.83,.355,.25,.34,.271,.43),l(s,0,1,.553,.206,.192,.211),l(o,0,.945,.708,.137,.095,.193),l(a,0,.978,.876,.078,.059,.053),l(a,0,.878,.73,.114,.022,.14);for(const f of[-1,1])l(s,f*.13,1.215,.49,.083,.139,.076,0,Zh(),-f*.16),l(a,f*.089,1.04,.713,.055,.034,.024,0,rs,f*.2),l(16759084,f*.093,1.038,.731,.023,.019,.014),l(o,f*.077,.849,.808,.013,.043,.013,0,Zh(),Math.PI);l(s,0,.53,-.672,.102,.111,.355,-.56);const u=c.finish(),h=[];for(const f of[-1,1])for(const d of[-1,1]){const g=ss(r,f*.137,.653,d*.317);g.part(s,0,-.13,0,.088,.239,.118),g.part(o,0,-.421,-.016,.051,.186,.064),g.part(a,0,-.59,.036,.067,.059,.107),h.push(g.finish())}return{group:r,mesh:u,legs:h,home:r.position.clone(),hp:40,cool:0,clock:0,retreat:0,offset:n*2,phase:n,dead:0}}function Zh(){return new Er(1,2,7)}function Zv(i,e,t,n){const r=[[1,-46],[-10,-50],[-16,-53],[-44,-79],[3,-76],[31,-93],[47,-84],[-37,-100]].map(([a,c],l)=>jv(i,a,c,l)),s=new Map;for(const a of r)for(const c of[a.mesh,...a.legs])s.set(c,a);function o(a,c){return a.hp<=0?!1:(a.hp-=c,a.hp<=0?(a.floor=a.group.position.y,a.fold=a.legs.map(l=>l.rotation.x),t()):(a.cool=.65,a.group.position.z+=.16),!0)}return{surfaces:[...s.keys()],blocked:(a,c)=>e.blocked(a,c,0,.2,1.7),threat(a){let c=null,l=36;for(const u of r){const h=a.distanceToSquared(u.group.position);u.hp>0&&h<l&&(c=u.group.position,l=h)}return c},hit(a,c){const l=s.get(a);return l&&o(l,c.length()*2.2)},melee(a,c,l,u){for(const h of r){const f=h.group.position.clone().sub(a);if(f.y=0,h.hp>0&&f.length()<l&&f.normalize().dot(c)>.45)return o(h,u)}return!1},update(a,c){for(const l of r){const{group:u,legs:h,mesh:f,home:d}=l,g=u.position;if(l.hp<=0){if(l.dead>7)continue;l.dead+=a;const y=He.smoothstep(l.dead,.12,.84),E=He.smoothstep(l.dead,0,.45);u.rotation.order="YXZ",u.rotation.z=1.52*y+.08*Math.sin(y*Math.PI),g.y=l.floor+.19*y-.22*Math.sin(y*Math.PI),f.position.y=0,h.forEach((x,b)=>x.rotation.x=He.lerp(l.fold[b],b%2?.88:-.85,E)),l.dead>7&&(u.visible=!1,u.position.y=-60);continue}const _=c.clone().sub(g);_.y=0;const m=_.length();if(l.cool-=a,u.visible=m<48,!u.visible)continue;const p=c.z<-29&&m<14&&c.distanceTo(d)<21&&!$v(c);l.clock+=a;const S=l.retreat>0;if(l.retreat-=a,!p&&!S){const y=l.clock*.53+l.offset;_.set(d.x+4.2*Math.sin(y)-g.x,0,d.z+2.8*Math.sin(y*2)-g.z)}const M=S||_.length()>(p?1.28:.08);if(_.length()>.01&&(u.rotation.y=Math.atan2(_.x,_.z)),M){S?_.copy(l.escape):p&&m>2.5&&_.applyAxisAngle(it.DEFAULT_UP,.65*Math.sin(l.clock*3+l.home.x));const y=S?3.8:p?m<3?4.3:2.95:1.95;_.normalize().multiplyScalar(a*y);for(const E of[0,.9,-.9]){const x=_.clone().applyAxisAngle(it.DEFAULT_UP,E);if(!e.blocked(g.x+x.x,g.z+x.z,g.y,.2,1)){g.add(x);break}}l.phase+=a*y*4}else p&&l.cool<=0&&(l.cool=1.8,l.retreat=.86,l.escape=_.lengthSq()?_.normalize().negate():new I(0,0,-1),n(14,g));f.rotation.x=p?.09+.06*Math.cos(l.phase):.045*Math.sin(l.phase),g.y=e.floorHeight(g.x,g.z),f.position.y=.021*Math.sin(l.phase*2),h.forEach((y,E)=>y.rotation.x=M?Math.sin(l.phase)*(E===0||E===3?1:-1)*.45:0)}}}}function $v(i){return Math.hypot(i.x+22,i.z+66)<10||Math.hypot(i.x-32,i.z+111)<10}function Jv(i,e,t,n,r){const s=new I,o=Jf(),a=Kv(i,t.valley.settlement,o),c=document.getElementById("dispatch"),l=document.getElementById("vitality");let u=100,h=0,f=[],d=0,g=0;function _({title:v,text:A,heal:R}){R&&(u=100),c.children[0].textContent=v,c.children[1].textContent=A,h=Math.max(3.5,A.length*.07),!v.startsWith("Wolf bite")&&A!=="Push the door open."&&(f=f.filter(L=>L.title!==v),f.unshift({title:v,text:A}),f.length=Math.min(8,f.length))}const m=Zv(i,t,()=>_(a.wolfKilled()),v=>{d>0||(u=Math.max(0,u-(r()?Math.ceil(v*.35):v)),d=.68,u?_({title:"Wolf bite · "+u+" / 100",text:r()?"Your shield softened the blow.":"Fight back or retreat to town."}):(n(),u=100,d=4,_({title:"Dawnwatch",text:"The wardens carried you back to the gate."})))});t.surfaces.push(...m.surfaces);const p=[[An.chest,.6,"Take map",()=>o.chest(),()=>!o.map],[An.entrance,1.57,"Open pass",()=>o.seal(),()=>!o.open],[[152,144],1.52,"Read stone",()=>o.stone(),()=>!0]],S=B1(i),M=fv(i),y=t.valley.settlement;function E(v){M.show(v,s)&&v.kind==="home"&&!v.inside(s.x,s.z)&&_(v.interact(s,"knock"))}function x(v,A){if(!A)return;const R=y.near(v,A,v);if(!R)return;const L=R.building;return{label:R.label,knock:()=>E(L),interact(){R.label==="Knock"&&M.show(L,s);const N=R.interact();N.text!=="Push the door open."&&_(N)}}}function b(v,A){const R=t.valley.market.near(v,A);if(R)return{label:R.label,interact(){const L=R.take(o);L&&_(L)}}}function w(v){const A=v.interact();_(A),h=0,S.show(v.group,A.text)}function T(v,A){const R=b(v,A);if(R)return R;const L=t.bracketTarget?.(v,A);if(L)return L;if(t.gate.near(v,A))return{label:"Turn seal",interact(k){t.gate.activate(k)&&_({title:"The North Road",text:"Follow the trail and speak to Una beyond the gate."})}};if(v.z>-27){const k=t.cottage;if(k.inside(s.x,s.z))for(const F of k.beds){const D=F.clone().sub(v),V=D.length();if(!(V>(A?3.2:1.45)||A&&D.dot(A)<V-.22))return{label:"Sleep until dawn",interact(){t.daylight.morning(),_({title:k.name,text:"You wake rested at sunrise.",heal:!0})}}}return x(v,A)}for(const[[k,F],D,V,q,ee]of p){if(!ee()||Math.abs(v.x-k)>4||Math.abs(v.z+F)>4||V==="Take map"&&!t.valley.settlement.buildings[12].inside(s.x,s.z))continue;const ue=new I(k,D,-F).sub(v),ze=ue.length();if(!(ze>(A?3.6:1.45)||A&&ue.dot(A)<ze-.19))return{label:V,interact(){_(q()),t.valley.passOpen=o.open}}}const N=x(v,A);if(N)return N;const B=a.near(v,A,A?3.5:1.28);return B&&{label:B.label,interact(){w(B)}}}return{near:T,fruitTarget:b,journey:o,get health(){return u},get journal(){return f},greet(v,A){const R=a.near(v,A,3.8,!0);R&&w(R)},doorHands(v,A){for(const R of y.buildings){if(Math.abs(A.x-R.doorX)>3||Math.abs(A.z-R.doorZ)>3){R.door.reset();continue}R.door.hands(v,A,E,L=>{const N=L.interact(A,"lever");N.text!=="Push the door open."&&_(N)})}},use(v){if(v==="Wolfbane"){const A=o.drink();A&&_(A)}},eat(){const v=o.eat();v&&_(v)},hit(v,A){m.hit(v,A)},melee(v,A,R){g>0||m.melee(v,A,R?2.45:1.8,R?30:13)&&(g=.32)},update(v,A,R,L,N){if(M.update(v),S.update(v,A,N),t.daylight.update(N?v:0,A,t.flame),t.valley.market.update(t.daylight.night),N){s.copy(A);const B=t.valley.settlement.buildings[12];o.map&&B.openChest(v);const k=o.visit(A.x,-A.z);k&&_(k),d-=v,h-=v,g-=v,t.gate.update(v),t.valley.update(R,A,v),m.update(v,A),a.update(v,A,R,t.daylight.night,m)}l.hidden=u>=100,l.value=u,c.hidden=!N||!!L||h<=0}}}function Qv(i){const e=new Set;let t=738;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;i.traverse(({material:r})=>{if(!r||e.has(r))return;e.add(r);const s=256,o=new Uint8Array(s*s*4);for(let c=0;c<s;c++){const l=n();for(let u=0;u<s;u++){const h=u/s*Math.PI*2,f=c/s*Math.PI*2,d=Math.sin(23*h+2*Math.sin(2*f+Math.sin(h))+Math.sin(5*h+f)),g=n();let _;switch(r.name){case"Yew":_=.8+.15*d+.05*Math.sin(62*h+d)-.12*g;break;case"Cordovan":_=.55+.32*g+.12*Math.cos(32*f+h);break;case"Feather":_=.87+.1*Math.sin(31*f+8*h);break;case"Enamel":_=.86+.06*g+.06*Math.cos(9*h)*Math.sin(9*f);break;default:_=.76+.14*l+.09*g}const m=(c*s+u)*4;o[m]=o[m+1]=o[m+2]=255*_,o[m+3]=255}}const a=new el(o,s,s);a.generateMipmaps=!0,a.minFilter=1008,a.magFilter=1006,a.needsUpdate=!0,r.map=a,r.bumpMap=a,r.bumpScale=r.name==="Yew"?.002:5e-4,r.needsUpdate=!0})}class ey extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sy(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new vy(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ho.extractUrlBase(e);o=ho.resolveURL(l,this.path)}else o=ho.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Bf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rd){try{o[$e.KHR_BINARY_GLTF]=new yy(e)}catch(h){r&&r(h);return}s=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Dy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:o[h]=new iy;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[h]=new My(s,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[h]=new Sy;break;case $e.KHR_MESH_QUANTIZATION:o[h]=new by;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function ty(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ny{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],dn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zf(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new kf(u),l.distance=h;break;case"spot":l=new zm(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class iy{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){const r=[];e.color=new _e(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,ht))}return Promise.all(r)}}class ry{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class sy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(s)}}class oy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class ay{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class ly{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ht)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class cy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class uy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],dn),Promise.all(s)}}class hy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class fy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ht)),Promise.all(s)}}class dy{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class py{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class my{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class gy{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class _y{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class xy{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}}class vy{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const l of r.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const g of h){const _=new Be,m=new I,p=new pt,S=new I(1,1,1),M=new _i(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,_.compose(m,p,S));for(const y in c)if(y==="_COLOR_0"){const E=c[y];M.instanceColor=new fc(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);it.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const rd="glTF",$s=12,$h={JSON:1313821514,BIN:5130562};class yy{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$s),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-$s,s=new DataView(e,$s);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===$h.JSON){const l=new Uint8Array(e,$s+o,a);this.content=n.decode(l)}else if(c===$h.BIN){const l=$s+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class My{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=yc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=yc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=fs[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(const g in d.attributes){const _=d.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(d)},a,l,dn,f)})})}}class Sy{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class by{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class sd extends Uo{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,_=g-l,m=-2*d+3*f,p=d-f,S=1-m,M=p-f+h;for(let y=0;y!==a;y++){const E=o[_+y+a],x=o[_+y+c]*u,b=o[g+y+a],w=o[g+y]*u;s[y]=S*E+M*x+m*b+p*w}return s}}const Ty=new pt;class wy extends sd{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return Ty.fromArray(s).normalize().toArray(s),s}}const kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Qh={33071:1001,33648:1002,10497:1e3},ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ey={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},lc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ay(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function hr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ry(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Cy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Py(i){let e;const t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cc(t.attributes):e=i.indices+":"+cc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+cc(i.targets[n]);return e}function cc(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ly=new Be;class Dy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ty,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Om(this.options.manager):this.textureLoader=new Vm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return hr(s,a,r),fi(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(ho.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=ac[r.type],a=fs[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new kt(l,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=ac[r.type],l=fs[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let _,m;if(d&&d!==h){const p=Math.floor(f/d),S="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count;let M=t.cache.get(S);M||(_=new l(a,p*d,r.count*d/u),M=new Tf(_,d/u),t.cache.add(S,M)),m=new So(M,c,f%d/u,g)}else a===null?_=new l(r.count*c):_=new l(a,f,r.count*c),m=new kt(_,c,g);if(r.sparse!==void 0){const p=ac.SCALAR,S=fs[r.sparse.indices.componentType],M=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,E=new S(o[1],M,r.sparse.count*p),x=new l(o[2],y,r.sparse.count*c);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,w=E.length;b<w;b++){const T=E[b];if(m.setX(T,x[b*c]),c>=2&&m.setY(T,x[b*c+1]),c>=3&&m.setZ(T,x[b*c+2]),c>=4&&m.setW(T,x[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Jh[f.magFilter]||1006,u.minFilter=Jh[f.minFilter]||1008,u.wrapS=Qh[f.wrapS]||1e3,u.wrapT=Qh[f.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=r.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Vt(_);m.needsUpdate=!0,f(m)}),t.load(ho.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),fi(h,o),h.userData.mimeType=o.mimeType||Iy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[$e.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Rf,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Af,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){const h=r[$e.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{const h=s.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ht)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=2);const u=s.alphaMode||lc.OPAQUE;if(u===lc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ve(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Tt){const h=s.emissiveFactor;a.emissive=new _e().setRGB(h[0],h[1],h[2],dn)}return s.emissiveTexture!==void 0&&o!==Tt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ht)),Promise.all(l).then(function(){const h=new o(a);return s.name&&(h.name=s.name),fi(h,s),t.associations.set(h,{materials:e}),s.extensions&&hr(r,h,s),h})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ef(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=Py(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=ef(new zt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Ay(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){const _=u[d],m=o[d];let p;const S=l[d];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Dp(_,S):new xe(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=Bh(p.geometry,1):m.mode===kn.TRIANGLE_FAN&&(p.geometry=Bh(p.geometry,2));else if(m.mode===kn.LINES)p=new kp(_,S);else if(m.mode===kn.LINE_STRIP)p=new kc(_,S);else if(m.mode===kn.LINE_LOOP)p=new zp(_,S);else if(m.mode===kn.POINTS)p=new Gp(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),fi(p,s),m.extensions&&hr(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&hr(r,h[0],s),h[0];const f=new Je;s.extensions&&hr(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(He.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Xc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Be;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oc(a,c)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){const d=r.channels[h],g=r.samplers[d.sampler],_=d.target,m=_.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,S=r.parameters!==void 0?r.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let M=0,y=f.length;M<y;M++){const E=f[M],x=d[M],b=g[M],w=_[M],T=m[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const v=n._createAnimationTracks(E,x,b,w,T);if(v)for(let A=0;A<v.length;A++)p.push(v[A])}const S=new Pm(s,void 0,p);return fi(S,r),S})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ly)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ef:l.length>1?u=new Je:l.length===1?u=l[0]:u=new it,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),fi(u,s),s.extensions&&hr(n,u,s),s.matrix!==void 0){const h=new Be;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new Je;n.name&&(s.name=r.createUniqueName(n.name)),fi(s,n),n.extensions&&hr(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of r.associations)(f instanceof Xn||f instanceof Vt)&&h.set(f,d);return u.traverse(f=>{const d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],a=e.name?e.name:e.uuid,c=[];Wi[s.path]===Wi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Wi[s.path]){case Wi.weights:l=ys;break;case Wi.rotation:l=Ms;break;case Wi.translation:case Wi.scale:l=Ss;break;default:n.itemSize===1?l=ys:l=Ss;break}const u=r.interpolation!==void 0?Ey[r.interpolation]:2301,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Wi[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mc(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof Ms?wy:sd;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ny(i,e,t){const n=e.attributes,r=new Ni;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const u=Mc(fs[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new I,c=new I;for(let l=0,u=s.length;l<u;l++){const h=s[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const _=Mc(fs[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;const o=new yi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function ef(i,e,t){const n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=yc[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return nt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),fi(i,e),Ny(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ry(i,e.targets,t):i})}const Uy=new I(0,1,0);function od(i,e,t){if(i.position.copy(e.center),!t||!e.across||Math.abs(e.across.dot(e.fingersOut))>.95){i.quaternion.copy(e.orientation);return}const n=e.fingersOut.clone().cross(e.across).normalize(),r=n.clone().cross(e.across);i.quaternion.setFromRotationMatrix(new Be().makeBasis(n,e.across,r)),i.position.addScaledVector(e.palm,.022)}function Fy(i){new ey().load("./assets/armoury.glb",({scene:e})=>{Qv(e);for(const t of["controller","hand","desktop"])for(const[n,r,s]of[["left","bow","Longbow"],["right","arrow","Arrow"],["left","shield","Shield"],["right","sword","Sword"]]){const o=i[n][t][r],a=e.getObjectByName(s);if(a&&(o.clear(),o.add(a.clone()),o.rotation.set(0,0,0),r==="sword"&&(o.rotation.x=-.32),r==="shield"&&(o.rotation.y=.25),r==="bow")){const c=new Tt({color:15783584}),l=[-1,1].map(()=>new xe(new Mt(.002,.002,1,5),c));o.add(...l),o.userData.string=null,o.userData.pull=u=>{l.forEach((h,f)=>{const d=new I(0,f?.69:-.69,.14);h.position.lerpVectors(d,u,.5);const g=d.sub(u);h.scale.y=g.length(),h.quaternion.setFromUnitVectors(Uy,g.normalize())})}}}},void 0,e=>console.error("Armoury load failed",e))}function Oy(i,e){const t=Math.hypot(i.x-.026,i.y-.04),n=e?t<.36&&i.z>0:t<.15&&Math.abs(i.z-.14)<.15;return{engaged:n,draw:n?He.clamp((i.z-.14)/.48,0,1):0}}function By(i,e){const t=new Gf,n=new I,r=new I,s=[],o=i.filter(c=>c.isMesh);function a(c){c.group.removeFromParent(),c.shared||c.group.traverse(l=>l.geometry?.dispose())}return function(l,u){const{group:h,velocity:f}=l;l.lastTip??=h.position.clone(),l.age+=u,h.position.y-=4.905*u*u,h.position.addScaledVector(f,u),f.y-=9.81*u,n.copy(f).normalize(),h.quaternion.setFromUnitVectors(r.set(0,1,0),n);const d=l.shared?.85:1.04;r.copy(h.position).addScaledVector(n,d),t.ray.origin.copy(l.lastTip),t.ray.direction.subVectors(r,l.lastTip),t.far=t.ray.direction.length(),t.ray.direction.normalize(),l.lastTip.copy(r);const g=t.intersectObjects(o,!1)[0];return g?(h.position.copy(g.point).addScaledVector(n,.045-d),g.object.attach(h),e?.(g.object,f),s.push(l),s.length>10&&a(s.shift()),!0):l.age>8||r.y<-2?(a(l),!0):!1}}function ky(i,e,t){function a(d,g,_,m){const p=document.createElement("canvas");p.width=1024,p.height=560;const S=p.getContext("2d");for(let E=0;E<5;E++){S.fillStyle=E%2?"#503521":"#462e1e",S.fillRect(0,E*112,1024,112),S.fillStyle="#291a11",S.fillRect(0,E*112,1024,5);for(let x=0;x<16;x++){S.strokeStyle="#a875452e",S.lineWidth=2,S.beginPath();const b=E*112+x*7;S.moveTo(0,b),S.bezierCurveTo(310,b+Math.sin(x)*20,640,b-16,1024,b),S.stroke()}}S.strokeStyle="#b8955d",S.lineWidth=4,S.strokeRect(15,15,994,530),S.fillStyle="#f6d490",S.textAlign="center",S.font="bold 58px Georgia",S.fillText(_,512,80,915),S.font="44px Georgia",S.fillStyle="#fff1d1",m.forEach((E,x)=>S.fillText(E,512,182+110*x,925));const M=new oi(p);M.colorSpace=ht;const y=new xe(new pn(2.16,1.18),new Tt({map:M}));y.rotation.y=Math.PI,y.position.set(d,1.48,g-.071),i.add(y),e(d,1.48,g,2.21,1.23,.13,4534053,!0);for(const E of[-1,1])e(d+E*.76,1,g+.09,.12,2.18,.14,7358510,!0)}a(2.55,18.4,"ARCHERY   ·   CONTROLLERS",["Hold left grip. Pull with right grip.","Release, then grip Bow & Arrow.","Pull the other trigger and draw back.","Release the drawing trigger to shoot."]),a(-2.55,18.4,"ARCHERY   ·   HANDS",["Make a left fist. Pull with the right.","Open, then grab Bow & Arrow.","Pinch at the string. Draw to your cheek.","Release your drawing hand to shoot."]),a(6.85,13.8,"01   /   FIELD INVENTORY",["Hold a left fist or left grip.","Grab the far edge and pull to open.","Release the right edge. Grab a card.","Release the left hand to close."]),a(-6.85,13.8,"02   /   THE FOLDED MAP",["Grab the map with your right hand.","Grab the other coloured edge and spread.","Release the left edge to refold.","Release the right to put it away."]),a(-10.8,18.4,"03   /   SWORD & SHIELD",["Grip at your shoulder to draw or stow.","Raise your shield to soften a bite.","Thrust forward to bash. Swing to strike.","Approach open, then grab to pass."]),a(10.8,18.4,"04   /   FIRELIGHT",["Grab the torch. Pass it to either hand.","Carry it to a brass wall bracket.","Interact at the ring to mount it.","Trigger or pinch the ring to retrieve it."]);function c(d,g,_,m,p){const S=new xe(d,t(g));return S.position.set(_,m,p),S.castShadow=!0,S.receiveShadow=!0,i.add(S),S}for(const d of[-1,1]){const g=c(new tn(.105,1.82,.11),7358510,d*.39,.9,20.4);g.rotation.z=d*.33;for(const _ of[5,8.5]){e(_*d,1,21,.13,2,.15,7358510,!0),e(_*d,1.46,21,1.6,.12,.15,7358510),c(new Mt(.26,.31,.82,9),12094283,_*d,1.27,21),c(new ai(.23,1),12094283,_*d,1.93,21);for(const m of[1.04,1.58])c(new Mt(.305,.305,.05,10),4534053,_*d,m,21)}for(let _=0;_<2;_++){const m=d*(11.5+_*.79);c(new Mt(.36,.36,1,12),7358510,m,.5,21);for(const p of[.14,.84])c(new Mt(.37,.37,.07,12),4408131,m,p,21);e(m,.45,21,.49,.85,.49,4534053,!0)}}e(0,.25,20.4,1.45,.5,.24,7358510,!0),[12094283,15917489,3352867,2710906,10826279,16366903].forEach((d,g)=>{const _=[.98,.86,.71,.55,.38,.19][g];c(new Mt(_,_,g?.016:.16,48),d,0,1.56,20.25-(g?.08+g*.018:0)).rotation.x=Math.PI/2});for(let d=-31;d<=31;d++){const g=d*.44,_=2.25+.17*Math.sin(d*33);Math.abs(g)>12.4||e(g,_/2,23.2,.42,_,.17,d%2?7358510:4534053,!0)}for(const d of[.42,1.74])e(0,d,23.04,25,.15,.12,7358510);e(0,.009,10,4,.013,.08,12094283);const l=document.createElement("canvas");l.width=1024,l.height=144;const u=l.getContext("2d");u.fillStyle="#183b39",u.fillRect(0,0,1024,144),u.strokeStyle="#d1ac65",u.lineWidth=7,u.strokeRect(7,7,1010,130),u.fillStyle="#ffe5ad",u.font="bold 84px Georgia",u.textAlign="center",u.fillText("TRAINING CAMP",512,103);const h=new oi(l);h.colorSpace=ht;const f=new xe(new pn(5,.7),new Tt({map:h}));f.position.set(0,3.26,22.93),f.rotation.y=Math.PI,i.add(f);for(const d of[-2.28,2.28])e(d,1.82,23.04,.15,3.64,.15,7358510)}const Js=-25.46,En=2.79,{clamp:tf,smoothstep:uc}=He,Pi=2306624,Jr=11627060,fr=15907936,Qs=8409388,zy=Math.PI*2;function hc(i,e){const t=[];function n(r,s,o,a,c,l=0,u=0,h=0){const f=r.index?r.toNonIndexed():r;f.deleteAttribute("uv"),f.rotateX(u),f.rotateY(h),f.rotateZ(l),f.translate(o,a,c);const d=new kt(new Float32Array(f.attributes.position.count*3),3),g=new _e(s);for(let _=0;_<d.count;_++)d.setXYZ(_,g.r,g.g,g.b);f.setAttribute("color",d),t.push(f)}return{box(r,s,o,a,c,l,u,h=0){n(new tn(a,c,l),u,r,s,o,h)},ring(r,s,o,a,c,l){n(new No(a,c,6,48),l,r,s,o)},disc(r,s,o,a,c,l,u=12){n(new Mt(a,a,c,u),l,r,s,o,0,Math.PI/2)},gem(r,s,o,a,c){n(new li(a),c,r,s,o)},finish(){const r=new xe(rl(t),new xt({vertexColors:!0,roughness:.55,metalness:.15}));r.name=e,i.add(r);for(const s of t)s.dispose();return r}}}function Gy(i){const e=[],t=[];for(const x of[-1,1]){const b=new Je;b.position.set(x*En,0,Js),i.add(b),e.push(b);const w=hc(b,"Oak and bronze"),T=-x*En/2;w.box(T,2.04,0,En,4.08,.22,1844522);for(let v=0;v<10;v++){const A=-x*(v+.5)*En/10;w.box(A,2.04,0,En/10-.012,4.05,.29,[6633766,7488557,5583650,6371112][v%4]);for(let R=0;R<5;R++){const L=v*7+R*13;w.box(A+Math.sin(L)*.114,2+.65*Math.cos(L),.147,.006,1.5+.9*Math.sin(L),.004,4795939)}}for(const v of[-1,1]){const A=v*.17;for(const R of[.24,1.62,3.62]){w.box(T,R,A,En,.19,.065,Pi),w.box(T,R+.07,A*1.22,En,.014,.015,Jr);for(let L=0;L<8;L++)w.disc(-x*(L+.5)*En/8,R,A*1.24,.038,.039,fr,8)}for(const R of[-x*.12,-x*2.68])w.box(R,2,A,.17,4,.066,Pi),w.box(R,2,A*1.21,.034,4,.022,Jr);for(const R of[-1,1]){const L=R*x*.56;w.box(T,1.66+R*.91,A,2.96,.145,.05,Pi,L),w.box(T,1.66+R*.91,A*1.18,2.93,.025,.012,Qs,L)}for(const R of[.25,1.62,3.62])w.box(-x*.066,R,A*1.18,.16,.32,.12,Qs);for(const R of[.84,2.55])w.box(T,R,A*1.28,.35,.35,.055,Pi,Math.PI/4),w.box(T,R,A*1.5,.23,.23,.045,Jr,Math.PI/4),w.gem(T,R,A*1.67,.116,fr)}t.push(w.finish())}const n=new Je;e[0].add(n),n.position.set(En,1.6,.27);const r=hc(n,"Dawn seal");r.disc(0,0,0,.54,.11,Pi,32),r.ring(0,0,.065,.512,.034,Qs),r.ring(0,0,.085,.47,.014,fr),r.ring(0,0,.08,.32,.016,Jr);for(let x=0;x<24;x++){const b=x*zy/24,w=Math.sin(b),T=Math.cos(b);r.box(w*.4,T*.4,.092,x%3?.012:.036,x%3?.055:.107,.03,fr,-b),x%3===0&&(r.box(w*.229,T*.229,.105,.053,.18,.075,Jr,-b),r.gem(w*.31,T*.31,.132,.056,fr))}r.disc(0,0,.115,.203,.095,Qs),r.ring(0,0,.16,.19,.023,fr),r.disc(0,0,.215,.105,.145,Pi),r.box(0,0,.304,.11,.47,.082,Jr);for(const x of[-1,1])r.gem(0,.213*x,.309,.083,fr);t.push(r.finish());const s=new xt({color:5888988,emissive:2338733,emissiveIntensity:1.2}),o=new xe(new li(.123),s);o.position.z=.361,n.add(o),t.push(o);const a=hc(i,"Masonry and gate lanterns"),c=[];for(const x of[-1,1]){const b=x*3.24;for(let T=0;T<9;T++)a.box(b,.25+T*.485,-24.48,.91,.45,.24,T%2?10392190:11444620);for(const T of[.28,3.77,4.18])a.box(b,T,-24.4,1.08,.22,.37,7431765);a.box(b,1.97,-24.23,.35,.85,.26,Pi,Math.PI/4),a.box(b,1.83,-24.03,.12,.12,.59,Pi);for(const T of[1.92,2.56])a.box(b,T,-23.84,.44,.1,.44,Qs);for(const T of[-.16,.16])for(const v of[-.16,.16])a.box(b+T,2.24,-23.84+v,.036,.68,.036,Pi);const w=new xe(new li(.23),new Tt({color:16764790}));w.position.set(b,2.24,-23.84),i.add(w),c.push(w)}t.push(a.finish());const l=new I(0,1.6,Js+.63);let u=0,h=0,f=!1,d=0,g=0;const _=new I(0,0,1);let m=null,p=null;function S(x){return f?!1:(f=!0,x?.getWorldQuaternion&&(p=x,m=x.getWorldQuaternion(new pt).invert()),!0)}function M(x){u+=x;for(const[b,w]of c.entries())w.scale.y=1.32+.09*Math.sin(11*u+b);if(!f){s.emissiveIntensity=1.1+.45*Math.cos(u*3);return}if(!(d>=Math.PI/2)){if(h+=x,p&&g<1){const b=p.getWorldQuaternion(new pt).multiply(m),w=Math.abs(2*Math.atan2(b.z,Math.abs(b.w)));h=Math.max(h,tf(w/1.3,0,1)*.8)}g=uc(h,0,.8),n.quaternion.setFromAxisAngle(_,-Math.PI*.5*g),s.emissive.setHex(g>.9?16759872:2338733),s.emissiveIntensity=1.2+g,n.position.x=En-.68*uc(h,.72,1.16),d=Math.PI/2*uc(h,1.16,3.45),e[0].rotation.y=d,e[1].rotation.y=-d;for(const b of e)b.updateMatrixWorld(!0)}}function y(x,b,w=.27){if(b>Js+w+.24||b<Js-En-w-.24)return!1;const T=En-Math.abs(x),v=Js-b,A=tf(T*Math.cos(d)+v*Math.sin(d),0,En);return Math.hypot(T-A*Math.cos(d),v-A*Math.sin(d))<w+.22}function E(x,b){if(f)return!1;const w=l.clone().sub(x);if(!b)return w.length()<.69;const T=w.dot(b);return T>0&&T<3.2&&w.addScaledVector(b,-T).length()<.59}return{surfaces:t,center:l,near:E,activate:S,blocked:y,update:M,get started(){return f},get open(){return d>=Math.PI/2}}}function Hy(i){const e=[],t=new Je;i.add(t);const n=new Map;function r(X,J={}){return Object.keys(J).length?new xt({color:X,...J}):(n.has(X)||n.set(X,new xt({color:X,roughness:.86})),n.get(X))}const s=new tn(1,1,1),o=new Map;function a(X,J,ne,Se,tt,O,Ye,Te=!1){o.has(Ye)||o.set(Ye,[]),o.get(Ye).push([X,J,ne,Se,tt,O]),Te&&e.push({minX:X-Se/2,maxX:X+Se/2,minY:J-tt/2,maxY:J+tt/2,minZ:ne-O/2,maxZ:ne+O/2})}const c=8945520,l=11904395,u=5854542;let h=12345;function f(){return h=h*16807%2147483647,(h-1)/2147483646}a(0,-.22,0,32,.4,52,u);const d=new _i(s,r(16777215),416),g=new it,_=[9669501,10261380,9012086,10524809];let m=0;for(let X=0;X<16;X++)for(let J=0;J<26;J++)g.position.set(-15+X*2,-.035,-25+J*2),g.scale.set(1.975,.07,1.975),g.updateMatrix(),d.setMatrixAt(m,g.matrix),d.setColorAt(m++,new _e(_[Math.floor(f()*_.length)]));d.receiveShadow=!0,t.add(d),a(-15.6,2.8,0,.8,5.6,52,c,!0),a(15.6,2.8,0,.8,5.6,52,c,!0),a(0,2.8,25.6,30.4,5.6,.8,c,!0),a(-9.1,2.8,-25.6,12.6,5.6,.8,c,!0),a(9.1,2.8,-25.6,12.6,5.6,.8,c,!0),a(0,4.9,-25.6,5.6,1.4,.8,c,!0),a(-15.6,5.6,0,1.05,.22,52,l),a(15.6,5.6,0,1.05,.22,52,l),a(0,5.6,25.6,31,.22,1.05,l),a(0,5.6,-25.6,31,.22,1.05,l);const p=[];for(let X=-25;X<=25;X+=2)for(const J of[-15.6,15.6])p.push([J,5.97,X,.8,.65,.95]);for(let X=-14;X<=14;X+=2)for(const J of[-25.6,25.6])p.push([X,5.97,J,.95,.65,.8]);const S=new _i(s,r(c),p.length);p.forEach(([X,J,ne,Se,tt,O],Ye)=>{g.position.set(X,J,ne),g.scale.set(Se,tt,O),g.updateMatrix(),S.setMatrixAt(Ye,g.matrix)}),S.castShadow=!0,t.add(S);for(const X of[-15.15,15.15]){for(const J of[.3,3.8])a(X,J,0,.12,.14,50,l);for(let J=-22;J<=22;J+=8)a(X,2.6,J,.55,5.2,.75,l,!0)}const M=[8550762,9208434,9668728];for(let X=0;X<7;X++){const J=.65+X*.68;for(let ne=-24+X%2*1.15;ne<24;ne+=2.3)for(const Se of[-15.18,15.18])a(Se,J,ne,.035,.65,2.24,M[Math.floor(f()*3)]);for(let ne=-14+X%2*1.1;ne<14;ne+=2.2)(Math.abs(ne)>3.7||J>4.3)&&a(ne,J,-25.18,2.14,.65,.035,M[Math.floor(f()*3)]),a(ne,J,25.18,2.14,.65,.035,M[Math.floor(f()*3)])}for(const X of[-3.25,3.25])a(X,2.1,-25.05,.8,4.2,1.05,l,!0);a(0,4.25,-25.05,7.2,.35,1.05,l);const y=Gy(i),E=Iv(i),x=E.settlement.addHouse(9,18,-1,"Dawnwatch Cottage","home",4,7,7);for(let X=0;X<=10;X++){const J=Math.PI*X/10,ne=new xe(s,r(X%2?l:c));ne.position.set(2.95*Math.cos(J),1.55+2.65*Math.sin(J),-24.92),ne.scale.set(.62,.48,.34),ne.rotation.z=J-Math.PI/2,ne.castShadow=!0,t.add(ne)}for(const X of[-2.5,2.5])a(X,.004,7.2,.055,.008,32,11640966);const b=document.createElement("canvas");b.width=256,b.height=512;const w=b.getContext("2d");w.fillStyle="#326164",w.fillRect(0,0,256,512),w.strokeStyle="#c6a974",w.lineWidth=9,w.strokeRect(15,10,226,480),w.translate(128,215),w.lineWidth=8,w.beginPath(),w.arc(0,0,50,0,Math.PI*2),w.stroke();for(let X=0;X<12;X++)w.rotate(Math.PI/6),w.beginPath(),w.moveTo(0,62),w.lineTo(0,82),w.stroke();const T=new oi(b);T.colorSpace=ht;const v=new xt({map:T,side:2,roughness:1});for(const X of[-15.08,15.08])for(const J of[-18,-2,14]){const ne=new xe(new pn(1.15,2.35),v);ne.position.set(X,2.55,J),ne.rotation.y=X<0?Math.PI/2:-Math.PI/2,t.add(ne)}a(-7,.32,-3,4,.64,4,l,!0),a(-7,.65,-3,3.55,.08,3.55,5465675);const A=new xt({color:5402449,roughness:1,flatShading:!0});for(let X=0;X<9;X++){const J=new xe(new ai(.5+f()*.28,0),A);J.position.set(-7+(f()-.5)*2.6,.95+f()*.25,-3+(f()-.5)*2.6),J.castShadow=!0,t.add(J)}const R=new xe(new Mt(.13,.21,1.8,7),r(7492667));R.position.set(-7,1.55,-3),R.castShadow=!0,t.add(R);for(let X=0;X<7;X++){const J=new xe(new ai(.85+f()*.23,1),A);J.position.set(-7+(f()-.5)*1.55,2.55+f()*1.05,-3+(f()-.5)*1.55),J.castShadow=!0,t.add(J)}for(const X of[-10,0])a(X,.18,-15,1.7,.36,1.7,l,!0),a(X,1.65,-15,1,2.95,1,c,!0),a(X,3.15,-15,1.35,.3,1.35,l);a(8.5,.6,-8,5,1.2,8,c,!0),a(8.5,1.19,-8,5,.08,8,l);const L=new zt,N=[6,0,2,11,0,2,11,1.2,-4,6,1.2,-4,6,0,-4,11,0,-4];L.setAttribute("position",new rt(N,3)),L.setIndex([0,1,2,0,2,3,0,3,4,1,5,2]),L.computeVertexNormals();const B=new xe(L,r(10655878,{side:2,roughness:1}));B.receiveShadow=!0,t.add(B);function k(X,J){return J<-26?E.floorHeight(X,J):X>=6&&X<=11&&J>=-12&&J<=-4?1.2:X>=6&&X<=11&&J>-4&&J<=2?(2-J)*.2:0}function F(X,J,ne,Se=.27,tt=1.65){if(x.blocked(X,J,Se)||y.blocked(X,J,Se))return!0;if(J<-26)return E.blocked(X,J,ne,Se,tt);if(X<-14.9+Se||X>14.9-Se||J<-24.9+Se&&Math.abs(X)>2.5-Se||J>24.9-Se)return!0;for(const O of e){if(ne>=O.maxY-.045||ne+tt<=O.minY||O.maxY===1.2&&ne>=.96)continue;const Ye=X-Math.max(O.minX,Math.min(X,O.maxX)),Te=J-Math.max(O.minZ,Math.min(J,O.maxZ));if(Ye*Ye+Te*Te<Se*Se)return!0}return k(X,J)>ne+.24}a(0,.19,-10,1.5,.38,1.5,l,!0),a(0,.72,-10,.8,.75,.8,c,!0);const D=r(6928042,{emissive:1855818,emissiveIntensity:.65,roughness:.35}),V=new xe(new li(.4),D);V.position.set(0,1.45,-10),t.add(V);const q=-5.2,ee=-18.2,ue=1.65;a(q,.18,ee,1.5,.36,1.1,l,!0),a(q,.92,ee,.14,1.5,.14,6637359,!0);function ze(X,J,ne,Se){const tt=new xe(new Mt(X,X,J,32),r(ne,{roughness:.72}));tt.rotation.x=Math.PI/2,tt.position.set(q,ue,ee+Se),tt.castShadow=!0,t.add(tt)}ze(.82,.09,3353897,0),ze(.66,.035,2648730,.063),ze(.46,.035,12796213,.099),ze(.25,.035,15056195,.135),ze(.08,.035,9315622,.171);function lt(X,J,ne,Se,tt,O=2.3){const Ye=document.createElement("canvas");Ye.width=512,Ye.height=256;const Te=Ye.getContext("2d");Te.fillStyle="#253635",Te.fillRect(0,0,512,256),Te.strokeStyle="#bda675",Te.lineWidth=8,Te.strokeRect(8,8,496,240),Te.textAlign="center",Te.fillStyle="#f1dfb6",Te.font="500 40px Georgia",Te.fillText(X,256,108),Te.fillStyle="#d3c7ad",Te.font="23px system-ui",Te.fillText(J,256,161);const Ne=new oi(Ye);Ne.colorSpace=ht;const ye=new xe(new pn(O,O/2),new Tt({map:Ne,side:2}));return ye.position.set(ne,Se,tt),t.add(ye),ye}lt("BEACON","Interact to change light",0,1,-9.57,1.05),lt("RAMP","Slope practice",8.5,1.75,-11.8,1.6);let qe=!1;function $(){return qe=!qe,D.color.setHex(qe?16040810:6928042),D.emissive.setHex(qe?16752181:1855818),D.emissiveIntensity=qe?1.8:.65,qe}const te=new xe(new ii(.13,16,12),r(13411171));te.position.set(-2,.14,10),te.castShadow=!0,i.add(te),ky(t,a,r);for(const[X,J]of o){const ne=new _i(s,r(X),J.length);J.forEach(([Se,tt,O,Ye,Te,Ne],ye)=>{g.position.set(Se,tt,O),g.scale.set(Ye,Te,Ne),g.updateMatrix(),ne.setMatrixAt(ye,g.matrix)}),ne.castShadow=!0,ne.receiveShadow=!0,t.add(ne)}return{cottage:x,floorHeight:k,blocked:F,toggleBeacon:$,orb:te,gate:y,valley:E,surfaces:[...t.children,te,...y.surfaces,...E.surfaces]}}const Ea={left:16766254,right:2591999,move:3527799},Qr=.035;function eo(i,e,t,n,r){i.save(),i.translate(e,t),i.rotate(n),i.scale(r,r),i.beginPath(),i.moveTo(0,-1),i.lineTo(.8,-.1),i.lineTo(.34,-.1),i.lineTo(.34,.9),i.lineTo(-.34,.9),i.lineTo(-.34,-.1),i.lineTo(-.8,-.1),i.closePath(),i.fill(),i.restore()}function nf(i,e,t,n,r){const s=n?1:-1,o=32,a=-Math.PI*.8*s,c=Math.PI*.8*s;i.save(),i.strokeStyle=i.fillStyle,i.lineWidth=9,i.lineCap="round",i.beginPath(),i.arc(e,t,o,a,c,!n),i.stroke();const l=e+o*Math.cos(c),u=t+o*Math.sin(c),h=-Math.sin(c)*s,f=Math.cos(c)*s;i.beginPath(),i.moveTo(l+h*9,u+f*9),i.lineTo(l-h*15-f*12,u-f*15+h*12),i.lineTo(l-h*15+f*12,u-f*15-h*12),i.closePath(),i.fill(),r&&(i.lineWidth=6,i.beginPath(),i.arc(e,t,17,a,c,!n),i.stroke()),i.restore()}function Vy(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Could not create a 2D canvas for hand indicators.");const r=new oi(t);return r.colorSpace=ht,{ctx:n,texture:r}}function Wy(i){const e=new ii(1,20,16);function t(_,m){const p=new Je;p.visible=!1,i.add(p);const S=new xe(e,new xt({color:_,roughness:.45,emissive:_,emissiveIntensity:.12}));return S.scale.setScalar(m),p.add(S),p}function n(_){const m=t(Ea[_],Qr),p=new Tt({color:1651529}),S=new xe(new No(Qr*.99,.0018,6,32),p),M=new xe(new ii(.005,8,6),p);M.position.z=Qr,m.add(S,M);const y=new Je;i.add(y),y.visible=!1;const E=new xe(new ii(.008,12,10),new Tt({color:16777215}));return y.add(E),{group:m,face:y,dot:E}}const r={left:n("left"),right:n("right")},s=t(Ea.move,Qr*1.25),o=t(Ea.move,.026),{ctx:a,texture:c}=Vy(256,256),l=new Je;i.add(l);const u=new xe(new pn(.038,.038),new Tt({map:c,transparent:!0,depthWrite:!1,side:2}));u.position.z=.0265,l.add(u);let h=0,f="";const d=new I;function g(_,m,p,S=0,M=0,y=!1){const E=Math.round(Math.atan2(S,M)*8),x=`${_}:${m}:${p}:${E}:${y}`;if(x===f)return;f=x,a.clearRect(0,0,256,256),a.fillStyle="#102820";const b=m||p?88:128;if(_==="stop"&&a.fillRect(b-29,80,58,58),_==="reverse"&&nf(a,b,110,!1,!1),(_==="forward"||_==="double")&&nf(a,b,110,!0,_==="double"),_==="point"){const w=Math.atan2(S,M);y?(eo(a,94,110,w,24),eo(a,162,110,w,24)):eo(a,128,110,w,29)}m?eo(a,190,110,m>0?Math.PI/2:-Math.PI/2,25):p&&eo(a,190,110,p>0?Math.PI/2:-Math.PI/2,25),c.needsUpdate=!0}return{update(_,m,p,S,M,y={}){s.visible=!!y.mergedGrip,s.visible&&s.position.copy(y.mergedGrip);for(const b of["left","right"]){const w=r[b],T=p[b],v=!!_.controllers[b]&&(!_.hands[b]||!!T?.stickActive),A=s.visible?null:v?_.controllers[b]:_.hands[b]??_.controllers[b];if(w.group.visible=!!A&&!y.realistic,w.face.visible=!!A&&!!T?.stickActive,!!A&&(w.group.position.copy(A.center),A.orientation&&w.group.quaternion.copy(A.orientation),w.face.position.copy(A.center),w.face.lookAt(S),T?.stickActive)){const R=T.x*.023,L=-T.y*.023;w.dot.position.set(R,L,Math.sqrt(Qr*Qr-R*R-L*L)+.004)}}const E=y.crouched?16746496:Ea.move,x=o.children[0].material;if(x.color.setHex(E),x.emissive.setHex(E),s.visible||m.staggered||m.stop){h=0,o.visible=l.visible=!1;return}m.center&&d.copy(m.center),h=He.clamp(h+(m.active?1:-1)*M*7,0,1),o.visible=l.visible=h>0,h>0&&(o.position.copy(d),o.scale.setScalar(h),l.position.copy(d),l.lookAt(S),l.scale.setScalar(h),g(m.mode,m.side,Math.abs(m.twist)>.15?Math.sign(m.twist):0,m.lateral,m.forward,!!m.sprint&&!y.crouched))},hide(){s.visible=!1,o.visible=l.visible=!1,h=0;for(const _ of Object.values(r))_.group.visible=_.face.visible=!1}}}function rf(i,e){const t=i?.axes??[],n=t.length>=4?2:0,r=t[n+e]??0;return Math.abs(r)>.16?Math.sign(r)*(Math.abs(r)-.16)/.84:0}class Xy{constructor(){this.ready=!0}reset(){this.ready=!0}angle(e,t,n){return n==="smooth"?(this.ready=!0,-He.degToRad(90)*He.clamp(e,-1,1)*t):(Math.abs(e)<.35&&(this.ready=!0),Math.abs(e)>.7&&this.ready?(this.ready=!1,-Math.sign(e)*He.degToRad(15)):0)}}function ad(i){const e=document.createElement("canvas");e.width=768,e.height=256;const t=e.getContext("2d"),n=new oi(e);n.colorSpace=ht;const r=new xe(new pn(.9,.3),new Tt({map:n,side:2,depthTest:!1,depthWrite:!1})),s=new Je;i.add(s),s.add(r),r.position.z=-1.5,r.position.y=-.14,r.renderOrder=1e4,s.visible=!1;let o="";return{update(a,c){if(s.visible=!!a&&!!c?.length,!s.visible)return;const{position:l,orientation:u}=a.transform;s.position.set(l.x,l.y,l.z),s.quaternion.set(u.x,u.y,u.z,u.w);const h=c.join(`
`);h!==o&&(o=h,t.fillStyle="#182a30",t.fillRect(0,0,768,256),t.fillStyle="#f4ebd8",t.textAlign="center",t.textBaseline="middle",c.slice(0,3).forEach((f,d)=>{t.font=d===0?"bold 42px system-ui":"28px system-ui",t.fillText(String(f).slice(0,65),384,55+d*65,720)}),n.needsUpdate=!0)}}}function qy(i,e,t,n=.12){if(t<=0)return{x:0,y:0};const r=Math.hypot(i,e),s=Math.min(1,r/t);if(s<=n)return{x:0,y:0};const o=(s-n)/(1-n)/r;return{x:i*o,y:e*o}}const sf={torch:'<path d="M13 16h6l-2 14h-2zM11 17h10"/><path fill="currentColor" d="M16 15Q7 12 13 5L15 9 18 1Q25 12 16 15Z"/>',empty:'<circle cx="16" cy="16" r="11"/><path d="M8 24 24 8"/>',bow:'<path d="M3 5Q12 17 27 29" stroke-width="1.3"/><path d="M3 5C13 8 15 1 22 10S25 21 27 29" stroke-width="3"/><path d="M6 26 26 6" stroke-width="2.5"/><path fill="currentColor" stroke="none" d="M20 6 30 2 26 12ZM3 25l6-6 1 4 4 1-6 6-1-4z"/>',arrow:'<path stroke-width="2.7" d="M6 26 24 8"/><path fill="currentColor" stroke="none" d="M17 7 30 2 25 15 23 9ZM2 24l7-7 1 5-7 7zm2 6 7-7 5 1-7 6Z"/>',sword:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M10 17 23 4 30 2 28 9 15 22ZM14 18 26 6 16 19Z"/><path stroke-width="3.5" d="M7 15 17 25M5 27 11 21"/><circle cx="4.5" cy="27.5" r="2" fill="currentColor"/>',shield:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M16 1 29 6Q30 24 16 31 2 24 3 6ZM16 5 6 9Q6 21 16 27ZM21 10l-3 5 3 5 4-5Z"/>'};function Yy(i,e,{onLook:t,onAction:n}){const r={left:{x:0,y:0},right:{x:0,y:0}},s=new Set,o=[...i.querySelectorAll("[data-action]")],a=new Map;for(const R of o){const L=a.get(R.dataset.action)??[];L.push(R),a.set(R.dataset.action,L)}const c=a.get("interact")??[],l=new Map,u={},h=new Map,f=new Set;let d=null,g=0,_=0;const m={};function p(R,L){const N=m[R];if(!N)return;const B=N.getBoundingClientRect().width*.34;N.firstElementChild.style.transform=`translate(calc(-50% + ${L.x*B}px), calc(-50% + ${L.y*B}px))`,N.classList.toggle("is-active",Math.hypot(L.x,L.y)>.12)}function S(R,L){const N=m[R],B=N.getBoundingClientRect(),k=B.width*.34,F=qy(L.clientX-B.left-B.width/2,L.clientY-B.top-B.height/2,k);r[R]=F,p(R,F)}function M(R){delete u[R],r[R]={x:0,y:0},p(R,r[R])}function y(R,L,N){if(u[R]!==void 0)return;const B=Math.hypot(L,N),k=Math.max(1,B);p(R,{x:L/k,y:N/k})}for(const R of i.querySelectorAll("[data-stick]")){const L=R.dataset.stick;m[L]=R,R.addEventListener("pointerdown",N=>{u[L]===void 0&&(N.preventDefault(),u[L]=N.pointerId,R.setPointerCapture(N.pointerId),S(L,N))}),R.addEventListener("pointermove",N=>{u[L]===N.pointerId&&S(L,N)});for(const N of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(N,B=>{u[L]===B.pointerId&&M(L)})}for(const R of o){const L=R.dataset.action,N=R.dataset.toggle==="true";if(L==="weapon-left"||L==="weapon-right"){R.addEventListener("click",B=>{i.hidden||(B.preventDefault(),n(L,!0,R.dataset.hand))});continue}R.addEventListener("pointerdown",B=>{if(N){B.preventDefault();const k=!s.has(L);k?s.add(L):s.delete(L),k?f.add(L):f.delete(L),x(L,k),n(L,k);return}h.has(R)||(B.preventDefault(),h.set(R,B.pointerId),s.add(L),R.setPointerCapture(B.pointerId),R.classList.add("is-pressed"),n(L,!0,R.dataset.hand))});for(const B of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(B,k=>{N||h.get(R)===k.pointerId&&(h.delete(R),s.delete(L),R.classList.remove("is-pressed"),n(L,!1,R.dataset.hand))})}e.addEventListener("pointerdown",R=>{i.hidden||d!==null||(R.pointerType!=="mouse"&&R.preventDefault(),d=R.pointerId,g=R.clientX,_=R.clientY,e.setPointerCapture(R.pointerId))}),e.addEventListener("pointermove",R=>{R.pointerId===d&&(t(R.clientX-g,R.clientY-_),g=R.clientX,_=R.clientY)});for(const R of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(R,L=>{L.pointerId===d&&(d=null)});function E(){for(const R of Object.keys(m))M(R);for(const[R]of h)n(R.dataset.action,!1,R.dataset.hand);for(const R of f)n(R,!1);s.clear(),f.clear(),h.clear(),d=null;for(const R of l.values())clearTimeout(R);l.clear();for(const R of o)R.classList.remove("is-pressed"),R.classList.remove("is-flashing"),R.dataset.toggle==="true"&&R.setAttribute("aria-pressed","false")}function x(R,L,N=!1,B=L){L=!!L,N&&(B?(s.add(R),f.add(R)):(s.delete(R),f.delete(R)));for(const k of a.get(R)??[])k.classList.toggle("is-pressed",L),k.dataset.toggle==="true"&&k.setAttribute("aria-pressed",String(L))}function b(R,L=240,N=null){const B=N?`${R}:${N}`:R,k=(a.get(R)??[]).filter(F=>!N||F.dataset.hand===N);for(const F of k)F.classList.remove("is-flashing"),F.offsetWidth,F.classList.add("is-flashing");clearTimeout(l.get(B)),l.set(B,setTimeout(()=>{for(const F of k)F.classList.remove("is-flashing");l.delete(B)},L))}function w(R){for(const L of["left","right"]){const N=(a.get(`weapon-${L}`)??[])[0];if(!N)continue;const B=R[L],k=N.querySelector("svg");k&&(k.innerHTML=sf[B.icon]??sf[L==="left"?"bow":"sword"]);const F=N.querySelector(".button-label");F&&(F.textContent=B.icon[0].toUpperCase()+B.icon.slice(1)),N.classList.toggle("is-pressed",B.active),N.setAttribute("aria-pressed",String(B.active)),N.setAttribute("aria-label",`Weapon, ${B.status}`),N.title=`Weapon, ${B.status}`;const D=N.querySelector(".weapon-count");D&&(D.textContent=B.icon==="bow"&&B.active?B.arrows===1/0?"∞":String(B.arrows):"",D.hidden=!D.textContent)}}let T="Interact",v=!1;function A(R,L=!!R){const N=R||"Interact";if(!(N===T&&!!L===v)){T=N,v=!!L;for(const B of c){const k=B.querySelector?.(".button-label");k?k.textContent=N:B.textContent=N,B.title=N,B.setAttribute("aria-label",N),B.classList.toggle?.("target-active",L)}}}return{sticks:r,pressed:s,reset:E,setActionState:x,flashAction:b,setStickIndicator:y,setInteractLabel:A,setWeaponState:w,setVisible(R){i.hidden=!R,R||E()}}}class Ky{constructor(e=360){this.interval=e,this.lastTapAt=-1/0}press(e){return e-this.lastTapAt<=this.interval?(this.lastTapAt=-1/0,!0):(this.lastTapAt=e,!1)}reset(){this.lastTapAt=-1/0}}function jy(i,e,t){return i?(e.reset(),!1):!!e.press(t)}function Zy(i){return!i}function $y(i,e,t=!1){return!!e||!!i&&!t}function Jy(i,e,t){return e?Math.abs(i.length()-e.distance)<.17?e:null:!t||Math.hypot(i.x,i.z)>.085||i.y<-.17||i.y>.93?null:{sign:i.y<0?-1:1,distance:i.length()}}class Qy{constructor(e=1.25,t=450){this.threshold=e,this.cooldown=t,this.reset()}reset(){this.rise={left:-1/0,right:-1/0},this.previous={left:null,right:null},this.lastFlick={left:-1/0,right:-1/0}}update(e,t,n){const r={up:!1,down:!1,upSides:[],downSides:[]};for(const s of["left","right"]){const o=e?.[s]?.center;if(!o){this.previous[s]=null;continue}const a=this.previous[s];if(a&&t>.001&&n-this.lastFlick[s]>=this.cooldown){const c=(o.y-a.y)/t;c>=this.threshold?(r.up=!0,r.upSides.push(s),this.lastFlick[s]=n):c<=-this.threshold&&(r.down=!0,r.downSides.push(s),this.lastFlick[s]=n)}this.previous[s]=new I(o.x,o.y,o.z)}for(const s of["left","right"]){const o=e?.[s];o?.gesture==="POINT"||o?.gesture==="OPEN"&&o.open?r.upSides.includes(s)&&(this.rise[s]=n):this.rise[s]=-1/0}return r.jump=n-Math.min(this.rise.left,this.rise.right)<=180,r.jump&&(this.rise.left=this.rise.right=-1/0),r}}const eM=.9,of=1.12,af=1.9;function $c(i){const e=Math.max(0,Number.isFinite(i)?i:0),t=Math.min(1,e/eM),n=Math.max(0,Math.min(1,(e-of)/(af-of)));return{draw:t,overdraw:n,wobble:n,misfire:e>=af,speed:4+18*t}}function ld(i){const e=$c(i);return e.overdraw?{x:Math.sin(i*31)*.12*e.overdraw,y:Math.cos(i*23)*.09*e.overdraw}:{x:0,y:0}}function tM(i,e,t,n){const r=e.clone().sub(i),s=Math.hypot(r.x,r.z);if(s<.01||r.length()<=n)return r.normalize().multiplyScalar(t);const o=r.clone().normalize().multiplyScalar(t),a=o.clone();for(let c=0;c<10;c++){const l=Math.hypot(o.x,o.z),u=Math.max(0,(s-a.normalize().multiplyScalar(n).dot(r.clone().setY(0).normalize()))/l);if(a.copy(o),a.y-=9.81*u,o.copy(r).addScaledVector(a.normalize(),-n),o.y+=4.905*u*u,o.normalize().multiplyScalar(t),u>4)return r.normalize().multiplyScalar(t)}return o}function cd(){return{set:null,bow:!1,arrow:!1,sword:!1,shield:!1,arrows:1/0}}function nM(i){return i.set==="bow"?(i.bow=!i.bow,!i.bow&&!i.arrow&&(i.set=null)):i.set==="sword"&&(i.sword||i.shield)?(i.shield=!i.shield,!i.sword&&!i.shield&&(i.set=null)):(i.set="bow",i.bow=!0,i.arrow=!1,i.sword=!1,i.shield=!1),i}function iM(i){return i.set==="bow"?(i.arrow=!i.arrow,!i.bow&&!i.arrow&&(i.set=null)):i.set==="sword"?(i.sword=!i.sword,!i.sword&&!i.shield&&(i.set=null)):(i.set="sword",i.sword=!0,i.shield=!1,i.bow=!1,i.arrow=!1),i}function rM(i){return i.set!=="bow"||!i.bow||!i.arrow?!1:(i.arrow=!1,!0)}function ud(i){return{left:{icon:i.set==="bow"?"bow":i.set==="sword"?"shield":"bow",active:!!(i.set==="bow"&&i.bow||i.set==="sword"&&i.shield),status:i.set==="bow"?i.bow?"bow equipped, unlimited arrows":"bow stored, unlimited arrows":i.set==="sword"?i.shield?"shield equipped":"shield ready":"empty",...i.set==="bow"?{arrows:i.arrows}:{}},right:{icon:i.set==="bow"?"arrow":(i.set==="sword","sword"),active:!!(i.set==="bow"&&i.arrow||i.set==="sword"&&i.sword),status:i.set==="bow"?i.arrow?"arrow equipped":"arrow ready":i.set==="sword"?i.sword?"sword equipped":"sword ready":"empty"}}}const Ee=i=>document.getElementById(i);for(const i of document.querySelectorAll(".app-version"))i.textContent="v0.3.2";for(const i of document.querySelectorAll(".app-refresh"))i.addEventListener("click",()=>window.location.reload());const sl=new Xy,ka=Ee("seated-mode");try{ka.checked=localStorage.getItem("lost-kingdom-seated")==="true"}catch{}ka.addEventListener("change",()=>{try{localStorage.setItem("lost-kingdom-seated",String(ka.checked))}catch{}});const za=Ee("autoload");try{za.checked=localStorage.getItem("kingdom-autoload")==="true"}catch{}za.onchange=()=>{try{localStorage.setItem("kingdom-autoload",String(za.checked))}catch{}vi()};const Ro=Ee("easy-equip");try{Ro.checked=localStorage.getItem("lost-kingdom-easy-equip")==="true"}catch{}function sM(){try{localStorage.setItem("lost-kingdom-easy-equip",String(Ro.checked))}catch{}}Ro.addEventListener("change",sM);const Ga=Ee("turn-mode");try{const i=localStorage.getItem("lost-kingdom-turn");(i==="smooth"||i==="snap")&&(Ga.value=i)}catch{}Ga.addEventListener("change",()=>{try{localStorage.setItem("lost-kingdom-turn",Ga.value)}catch{}sl.reset()});function hd(){const i=window.visualViewport;return{width:i?.width||innerWidth,height:i?.height||innerHeight}}const Yn=new bf;Yn.background=new _e(12110285);Yn.fog=new Fc(12110285,29,216);const Ha=hd(),vt=new on(70,Ha.width/Ha.height,.05,360);vt.rotation.order="YXZ";const et=new Je;Yn.add(et);et.add(vt);vt.position.y=1.65;et.position.z=-21.85;const Va=Ee("vr-safe-mode"),me=new F1({antialias:!1,powerPreference:"high-performance"});me.setPixelRatio(Math.min(devicePixelRatio,1.5));me.setSize(Ha.width,Ha.height);me.outputColorSpace=ht;me.shadowMap.enabled=!0;me.shadowMap.type=2;me.shadowMap.autoUpdate=!1;me.shadowMap.needsUpdate=!0;me.xr.enabled=!0;me.xr.setReferenceSpaceType("local-floor");me.xr.setFramebufferScaleFactor(Va.checked?.75:.85);Va.addEventListener("change",()=>me.xr.setFramebufferScaleFactor(Va.checked?.75:.85));Ee("viewport").appendChild(me.domElement);const gt=Hy(Yn),Wa=new ii(327,48,32),fd=[],oM=new _e(13226442),aM=new _e(5277880);for(let i=0;i<Wa.attributes.position.count;i++){const e=Wa.attributes.position.getY(i)/327,t=oM.clone().lerp(aM,He.smoothstep(e,0,.85));fd.push(t.r,t.g,t.b)}Wa.setAttribute("color",new rt(fd,3));const ol=new xe(Wa,new Tt({vertexColors:!0,side:1,depthWrite:!1,fog:!1}));ol.renderOrder=-100;Yn.add(ol);gt.daylight=av(Yn,ol,me);const dd=ad(et),Xa=new bf;Xa.background=new _e(2110266);const Jc=new Je;Xa.add(Jc);const Sc=new on(70,1,.05,200);Jc.add(Sc);const bc=ad(Jc);let es=null,qa=null,oo=null;me.debug.onShaderError=(i,e,t,n)=>{const r=[i.getProgramInfoLog(e),i.getShaderInfoLog(t),i.getShaderInfoLog(n)].filter(Boolean).join(`
`);console.error("Courtyard shader failed",r),me.xr.isPresenting&&(qa=new Error(r||"Shader compilation failed"))};function pd(i){i.traverse(e=>{if(e.material)for(const t of Array.isArray(e.material)?e.material:[e.material])t.needsUpdate=!0})}const ji=document.createElement("button");ji.textContent="Enter VR";ji.disabled=!0;Ee("vr-entry").appendChild(ji);ji.addEventListener("click",async()=>{ji.disabled=!0;let i;try{i=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking","layers"]}),i.addEventListener("end",()=>{ji.disabled=!1},{once:!0}),await me.xr.setSession(i)}catch(e){console.error("VR session could not start",e),i&&await i.end().catch(()=>{}),ji.disabled=!1,Ee("xr-note").textContent=`VR could not start: ${e.message||e.name}. Check headset permissions and retry.`}});navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(i=>{i&&(ji.disabled=!1,Ee("vr-settings").hidden=!1,Ee("vr-entry").hidden=!1,Ee("start-desktop").textContent="Desktop preview",Ee("xr-note").textContent="Select Enter VR for headset controls.")}).catch(()=>{});let Pt=!1,mo=0,Tc=0,ds=0,Jn=!0,fn=0,Co=0,Ya=!1,bt=!1,Mr=0,os=!1,go=!1,_o=!1,xo=!1,vo=!1,as=!1,Yi=!1,Jt=!1,Rt=null,Rn=new I,ps=new I,Sr=null;const md=navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches||new URLSearchParams(window.location.search).get("touch")==="1";document.body.classList.toggle("touch-device",!!md);const lM=navigator.userAgentData?.mobile??/iPhone|iPod|Android.*Mobile/i.test(navigator.userAgent);document.body.classList.toggle("phone",lM);let Ft=null;const $t=new Set,We=new I,Qt=new I,to=new I,lf=new pt,Wn=new I,ms=new I,cf=new pt,cM=new I,uM=new I,Ki=new I,Rr=new I(0,1,0);let di=null;const wc=new ev,Qc=Wy(et),ln={},$n={left:!1,right:!1};let Ka=-1,mi=0,eu=0,Pa=0,Xi=null;const gd=O1(),_d=new Qy;let sn=!1;const Is=new Ky,de={...cd(),torch:!1},Po=tv(),Ji=Po.slots,Fi=sv(Yn),Ot={left:"Shield",right:"Sword"},Zi={...Ot},yn={left:null,right:null},tu=i=>Ot.right===i?"right":Ot.left===i?"left":i==="Sword"||i==="Arrow"?"right":"left",_r=i=>mn[i==="Sword"||i==="Arrow"?"right":"left"][fl[tu(i)]]?.[i.toLowerCase()],ja=iv(),Io={left:Fh(),right:Fh()};let Cr=!1,Ec=!1;gt.bracketTarget=(i,e)=>Fi.near(i,e,de.torch,t=>{if(me.xr.isPresenting){const n=tu("Torch");In(n,!1),yn[n]=null,Ot[n]=t?"Empty":"Torch",Zi[n]=t?null:"Torch",t||In(n,!0);return}Po.assign("left",t?"Empty":"Torch"),Cr=!0,In("left",!t)});let xd=-1/0,Lt=null,Ln=null,nu=0,vd=0,yd=0,Ac=!1,Qi=!1;const Ia=[],hM=kv(et,vt),uf=Ee("show-hands"),Nt=Jv(Yn,et,gt,()=>{et.position.x-=We.x,et.position.z+=-21.85-We.z,We.x=0,We.z=-21.85,di=null,ds=fn=Mr=0,Jn=!0,bt=sn=!1,$t.clear(),Ki.setScalar(0),Jt&&ri()},()=>de.shield&&(!me.xr.isPresenting||Ec)),fM=By(gt.surfaces,Nt.hit);for(const i of["left","right"]){const e=new it;e.visible=!1,et.add(e),ln[i]=e}function iu(i=!1){ja.reset(),xr=null,At()&&en(!1);for(const t of Cn)Pc(t);wc.reset(),sl.reset(),Qc.hide(),gd.reset(),_d.reset(),Xi=null,Pa=0,Rd(-1);for(const t of["left","right"]){const n=ln[t];n.visible=!1,$n[t]=!1,(Rt===n||Rt===Ht[t==="left"?0:1])&&ri()}Lt=null,Ln=null,Qi=!1;for(const t of Cn)La[t]=null,Za[t]=!1,Io[t].reset();i?de.arrow=!1:pl();const e=mn.left.hand.bow;e.userData.string&&(e.userData.string.position.z=0)}function an(i){return me.xr.isPresenting?Ot[i]!=="Arrow"&&!!de[Ot[i].toLowerCase()]:i==="left"?de.torch||de.shield||de.bow:de.sword}function In(i,e,t){const n=me.xr.isPresenting,r=n?Ot[i]:Ji[i];if(e&&(r==="Empty"||r==="Arrow"||r==="Torch"&&Fi.placed))return;const s=an(i);if(e&&Rt&&(Rt===ln[i]||Rt===Ht[i==="left"?0:1])&&ri(),n){if(r==="Arrow"||r==="Empty")return;r==="Bow"&&!e&&(xi(),de.arrow=!1),de[r.toLowerCase()]=e,e&&(Zi[i]=r==="Bow"?"Bow & Arrow":r)}else if(i==="left")de.bow&&Lt==="bow-draw"&&xi(),de.arrow=!1,de.torch=e&&r==="Torch",de.shield=e&&r==="Shield",de.bow=e&&r==="Bow",de.bow&&(de.sword=!1);else{if(e&&de.bow)return;de.sword=e&&r==="Sword"}de.set=de.bow?"bow":de.shield||de.sword?"sword":null,vi(),t&&s!==an(i)&&Qa(t,e)}function Md(i,e){[Ot[i],Ot[e]]=[Ot[e],Ot[i]],[Zi[i],Zi[e]]=[Zi[e],Zi[i]]}function dM(i,e,t){const n=Cn.find(an);if(!n||At()||Lt||Jt||de.arrow||an(cs(n))||yn.left||yn.right){ja.reset();return}const r={};for(const c of Cn){const l=i.hands[c],u=l??i.controllers[c];if(!u)continue;const h=e[c]?.pad.buttons,f=l?l.gesture==="FIST":!!h?.[1]?.pressed,d=l?l.gesture==="OPEN":!f&&!h?.[0]?.pressed;r[c]={center:u.center,grip:f,open:d}}const s=ja.update(r,n,t);if(!s)return;const{from:o,to:a}=s;jt.add(a),jt.add(o),xr=null,Md(o,a),Io[o].reset(),Io[a].reset(),ts=ns=null,Qa(e[o]?.source,!1),Qa(e[a]?.source,!0),cu()}function Sd(i){const e={...Ji};Po.cycle(i,Fi.placed),Cr=!0;for(const t of["left","right"])e[t]!==Ji[t]&&In(t,!1);bd()}function bd(){Ee("slot-left").textContent="Left · "+Ji.left+" ↻",Ee("slot-right").textContent="Right · "+Ji.right+" ↻"}Ee("slot-left").onclick=()=>Sd("left");Ee("slot-right").onclick=()=>Sd("right");let xr=null;function pM(i){const e=mn.right.hand.sword;if(jt.size||an("left")||yn.left||Ot.right!=="Sword"||!i.left||!i.right||!de.sword||Hn.visible||i.left.gesture==="PINCH"||i.left.gesture==="POINT"||i.right.open||Rt===ln.left){xr=null;return}const n=i.left.center.clone().sub(ln.right.position).applyQuaternion(ln.right.quaternion.clone().invert()).clone().applyQuaternion(e.quaternion.clone().invert());xr=Jy(n,xr,i.left.open&&i.left.gesture==="OPEN")}function mM(i,e,t){for(const n of["left","right"]){const r=ln[n],s=i[n];r.visible=!!s,s&&od(r,s,!0)}pM(i);for(const n of["left","right"]){const r=ln[n],s=i[n];if(!s){$n[n]=!1,Lt==="bow-draw"&&Ln===r&&xi(),Rt===r&&ri();continue}if(At()||jt.has(n)){$n[n]=s.gesture==="PINCH";continue}const o=s.gesture==="PINCH"||$n[n]&&s.pinchDistance<.045;if(o&&!$n[n]&&!Jt){const a=s.pinchPoint?et.localToWorld(Wn.copy(s.pinchPoint)):r.getWorldPosition(Wn);if(Id(a,r)){$n[n]=!0;continue}}if(!o&&$n[n]&&Rt===r&&ri(!0),Ot[n]==="Arrow"&&de.bow){o&&s.pinchPoint&&r.position.copy(s.pinchPoint),o&&!$n[n]&&!Lt&&(Rt===r&&ri(),de.arrow||ws(),lu("right",r)),!o&&$n[n]&&(qn(r),de.arrow&&ws()),$n[n]=o;continue}$n[n]=o}}const al=document.createElement("canvas");al.width=1040;al.height=880;const gM=al.getContext("2d"),ll=new oi(al);ll.colorSpace=ht;const Hn=new xe(new pn($i,k1,8,1),new Tt({map:ll,side:2}));Hn.visible=!1;et.add(Hn);const{journey:Bt}=Nt,Fo=Lv(et,Ee("atlas")),Td=X1(),wd=Kf(et);let Pr=!1,bs=!1;const qi="left",xn=G1(),Rc=z1(),cl=document.createElement("canvas");cl.width=300;cl.height=880;q1(cl.getContext("2d"));const Ed=new oi(cl);Ed.colorSpace=ht;let mr=null;const Za={left:!1,right:!1},jt=new Set,At=()=>bs||Pr||!Ee("pack").hidden,Cc=[...Ee("pack-tabs").children],_M=["Move · WASD or left stick. With hands, point to walk and bring both hands together to sprint.","Precision · Raise index and middle fingers to stop. Curl the middle finger slowly to move.","Talk · Face a villager and wave an open hand near your head. Use Interact to buy.","Jump · Space, A or flick both hands up. Keep hands level in depth for travel and passes.","Gear · 1 and 2 equip. Grab at your shoulder in VR. Approach open and grab to pass.","Bow · 2 nocks. Hold E and release to fire. In VR pinch or pull the free trigger and draw.","Doors · Knock with a fist. Grab the lever, lower it and push. On desktop N knocks. Use E, then walk forward.","Food · Buy an apple by day or take one from a stall at night. Raise it to your mouth in VR or select and use it on desktop."];function Ad(){return mi===2?_M:[Ba[Bt.stage][0]+" · "+Bt.objective,...Nt.journal.map(i=>i.title+" · "+i.text)]}function ru(i){if(mi=i,eu=0,bs){Oo();return}Ee("pack-items").hidden=mi!==0,Ee("pack-notes").hidden=mi===0,Ee("pack-notes").replaceChildren(...Ad().map(e=>{const t=document.createElement("p");return t.textContent=e,t})),Cc.forEach((e,t)=>e.setAttribute("aria-pressed",t===mi)),Ee("satchel").querySelector("h2").textContent=mi?Cc[mi].textContent:"Field inventory",Ee("pack-health").value=Nt.health,Ee("hp").textContent=Nt.health+" / 100"}Cc.forEach((i,e)=>i.onclick=()=>ru(e));function Oo(){W1(gM,{items:Bt.items,coins:Bt.coins,quick:Zi,hover:Ka,placed:Fi.placed,health:Nt.health,page:mi,notes:mi?Ad():[],logPage:eu}),ll.needsUpdate=!0}function xM(i,e,t){if(!i||i==="Torch"&&Fi.placed||!Bt.items.includes(i))return;const n=cs(e);if(i==="Map"){en(!1),td(Ee("atlas"),Bt,We),Fo.texture.needsUpdate=!0,Pr=!0,Td.start(e);return}if(xn.start(!0),i==="Apple"||i==="Wolfbane"){yn[e]=i;return}const r=i==="Bow & Arrow"?"Bow":i;Ot[n]===r?Md(n,e):(Ot[n]==="Arrow"||Ot[n]==="Bow"||r==="Bow")&&(In(n,!1),Ot[n]=r==="Bow"?"Arrow":"Empty",Zi[n]=null),Ot[e]=r,In(e,!0,t),Oo()}function Pc(i){yn[i]&&wd.show(null,null),yn[i]=null}const La={};function vM(i,e,t,n){jt.clear();const r=new I().copy(t.transform.position),s={},o={},a={};for(const l of Cn){const u=i.hands[l];s[l]=u?.center??i.controllers[l]?.center,o[l]=!!s[l]&&(u?u.gesture==="FIST":!!e[l]?.pad.buttons[1]?.pressed),a[l]=o[l]&&!Za[l],Za[l]=o[l]}const c={};for(const l of Cn){if(!s[l]||At()||Jt||yn[l]||an(l)||de.arrow){La[l]=null;continue}const u=et.localToWorld(s[l].clone()),h=a[l]&&Nt.fruitTarget(u,null);if(h){h.interact(),jt.add(l);continue}c[l]={point:u,previous:La[l],down:o[l],fresh:a[l]},La[l]=u}Nt.doorHands(c,We);for(const l of Cn)c[l]?.used&&jt.add(l);if(jt.size?ja.reset():dM(i,e,t),!At()){for(const l of Cn){if(!s[l]||jt.has(l)||yn[l])continue;const u=nv(l,s[l],t),h=Io[l].returning,f=Io[l].update({pressed:o[l],shoulder:u,time:n,equipped:an(l),tracked:!!i.hands[l]});f!==null&&In(l,f,e[l]?.source),(f!==null||l==="left"&&a.left&&(u||h))&&jt.add(l)}a.left&&!jt.has("left")&&!Jt&&!Lt&&!an("left")&&!an("right")&&!yn.right&&en(!0)}if(yn.right){jt.add("right");const l=s.right,u=yn.right;if(!o.right)Pc("right");else{wd.show(u,l);const h=new I(0,-.085,-.085).applyQuaternion(t.transform.orientation).add(r);l.distanceTo(h)<.125&&(u==="Apple"?(Bt.selectApple(),Nt.eat()):Nt.use(u),Pc("right"))}}if(bs){for(const d of Cn)jt.add(d);const l=cs(qi),u=i.hands[qi]??i.controllers[qi],h=s[qi];if(!o[qi]){en(!1);return}Hn.visible=!0,mr=Rc.track(u.orientation,mr??t.transform.orientation),Dh(Hn,qi,h,mr,xn.span);const f=V1(Hn,l,s[l],xn.span);if(a[l]&&!an(l)&&f==="handle"&&xn.grab(),xn.pulling)if(o[l]){const d=s[l].clone().sub(h);if(xn.stretch(d.length()),d.lengthSq()>.001){d.normalize();const g=new I(1,0,0).applyQuaternion(mr);mr.premultiply(new pt().setFromUnitVectors(g,d))}}else xn.release(),Rc.reset();else if(!xn.folded&&a[l]&&f>=0&&(f>=16?ru(f-16):mi?(eu++,Oo()):xM(Bt.items[f],l,e[l]?.source),!bs))return;Dh(Hn,qi,h,mr,xn.span),H1(Hn,xn.span),Hn.material.map=xn.folded?Ed:ll,Rd(!xn.pulling&&!xn.folded&&Number.isInteger(f)?f:-1);return}if(Pr){const l=Td.update(s,o,a,t);if(!l){jt.add("left"),jt.add("right"),en(!1);return}Fo.update({hands:{left:{center:l.ends.left},right:{center:l.ends.right}},controllers:{}},t);return}}function yM(){en(!At())}function en(i){Pr=!1,Fo.mesh.visible=!1,Ee("chart").hidden=!0,Ee("chart").classList.remove("zoom"),Ee("satchel").hidden=!1;const e=me.xr.isPresenting;if(Ee("pack").hidden=e||!i,bs=e&&i,Hn.visible=!1,Ka=-1,!!i)if(ru(0),Lt==="bow-draw"&&xi(),e)xn.start(!0),Rc.reset(),mr=null,Oo();else{$t.clear(),bd(),Ee("purse").textContent=Bt.coins+" gold coins";const t=document.querySelector(".items"),n=Bt.items;t.replaceChildren();for(let r=0;r<16;r++){const s=n[r],o=document.createElement("button");if(o.disabled=!s||s==="Torch"&&Fi.placed,s){const a=Ee("item-icons").content.querySelector('[data-name="'+s+'"] svg'),c=document.createElement("small");c.textContent=SM(s),o.append(a.cloneNode(!0),s,c),o.onclick=()=>MM(r)}else o.textContent="–";t.append(o)}Ee("chapter").textContent="0"+(Bt.stage+1)+" · "+Ba[Bt.stage][0],Ee("objective").textContent=Bt.objective,Ee("pack-close").focus({preventScroll:!0})}}function MM(i){if(i<0||Pr)return;const e=Bt.items[i];if(!(!e||e==="Torch"&&Fi.placed)){if(["Bow & Arrow","Sword","Shield"].includes(e)){const t=e==="Sword"?"right":"left";Cr=!0;const n=e==="Bow & Arrow"?"Bow":e;(n==="Bow"||de.bow)&&pl(),Po.assign(t,n),In(t,!0),en(!1);return}if(e==="Torch"){const t=!de.torch;Cr=!0,Po.assign("left","Torch"),In("left",t),en(!1)}else if(e==="Wolfbane")Nt.use(e),en(!1);else if(e==="Apple"){if(!Bt.selectApple())return;en(!1),me.xr.isPresenting&&Nt.eat()}else td(Ee("atlas"),Bt,We),Fo.texture.needsUpdate=!0,Hn.visible=!1,Pr=!0,Ee("satchel").hidden=!0,Ee("chart").hidden=!1}}function SM(i){return i==="Map"?Bt.map?"Alden’s chart":"Valley survey":i==="Torch"?Fi.placed?"On wall":de.torch?"Stow":"Equip":["Bow & Arrow","Sword","Shield"].includes(i)?"Equip":i==="Wolfbane"?"Drink · Heal":i?"Eat":""}Ee("pack-close").onclick=()=>en(!1);Ee("pack").onclick=i=>{i.target===Ee("pack")&&en(!1)};Ee("atlas").onclick=()=>Ee("chart").classList.toggle("zoom");function Rd(i){Ka!==i&&(Ka=i,Hn.visible&&Oo())}function ul(i,e=!1){i||(sn=!1,Is.reset()),Nd(),Dd(),Ee("welcome").hidden=i,Ee("hud").hidden=!i||e;const t=!!(i&&!e);document.body.classList.toggle("touch-playing",t),Ft?.setVisible(t)}function $a(){!Jn||bt&&gt.blocked(We.x,We.z,fn,.27,1.65)||(bt=!1,ds=4.2,Jn=!1,Ki.set(0,0,0))}function br(){Jn&&(bt&&gt.blocked(We.x,We.z,fn,.27,1.65)||(bt=!bt,bt&&Pt&&(sn=!1,Is.reset(),$t.delete("ShiftLeft"),$t.delete("ShiftRight"))))}let Ts=!1;function su(){Pt&&(Ts=!0,Pt=!1,$t.clear(),en(!1),Lt==="bow-draw"&&xi(),Lt=Ln=null,Ee("start-desktop").textContent="Resume",Ee("error").hidden=!0,ul(!1))}function ou(){Pt=!0,Ts||pl(),Ts=!1,ul(!0),vi()}Ee("start-desktop").addEventListener("click",ou);Ee("app").addEventListener("click",i=>{Ee("welcome").contains(i.target)||Ee("touch-menu").contains(i.target)||Ts&&!me.xr.isPresenting&&ou()});me.domElement.addEventListener("pointerdown",i=>{Pt&&!me.xr.isPresenting&&i.pointerType==="mouse"&&(Ft.flashAction("interact",240,"right"),Ja("right","desktop-mouse"))});document.addEventListener("pointerup",i=>{i.pointerType==="mouse"&&qn("desktop-mouse")});document.addEventListener("pointercancel",()=>qn("desktop-mouse"));me.domElement.addEventListener("lostpointercapture",()=>qn("desktop-mouse"));me.domElement.addEventListener("webglcontextlost",()=>{Ee("error").hidden=!1,Ee("error").textContent="Graphics context lost. Exit VR and reload the page.",me.xr.getSession()?.end().catch(()=>{})});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(Ee("error").hidden=!0),!(md&&!document.pointerLockElement)&&!document.pointerLockElement&&!me.xr.isPresenting&&su()});function au(i,e){Tc-=i*.002,mo=He.clamp(mo-e*.002,-1.45,1.45),et.rotation.y=Tc,vt.rotation.set(mo,0,0)}let hf=null;function Cd(i,e){Ft?.setStickIndicator("right",He.clamp(i/40,-1,1),He.clamp(e/40,-1,1)),clearTimeout(hf),hf=setTimeout(()=>Ft?.setStickIndicator("right",0,0),180)}document.addEventListener("mousemove",i=>{!Pt||me.xr.isPresenting||document.pointerLockElement!==me.domElement||(au(i.movementX,i.movementY),Cd(i.movementX,i.movementY))});document.addEventListener("keydown",i=>{if(Ts&&i.code==="Escape"&&!i.repeat){ou();return}if(!(!Pt||me.xr.isPresenting)){if(At()){!i.repeat&&(i.code==="Escape"||i.code==="KeyI")&&en(!1);return}if(i.code==="Escape"&&!document.pointerLockElement){su();return}if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat){if($t.add(i.code),i.code==="ShiftLeft"||i.code==="ShiftRight"){bt&&br();const e=sn;sn=jy(sn,Is,i.timeStamp),e&&$t.delete(i.code)}i.code==="Space"&&($a(),Ft.flashAction("jump")),i.code==="KeyC"&&br(),i.code==="KeyQ"&&(Ft.flashAction("interact",240,"left"),Ja("left","keyboard-left")),i.code==="KeyE"&&(Ft.flashAction("interact",240,"right"),Ja("right","keyboard-right")),i.code==="KeyN"&&hl()?.knock?.(),i.code==="KeyI"&&yM(),(i.code==="Digit1"||i.code==="Numpad1")&&Ud(),(i.code==="Digit2"||i.code==="Numpad2")&&ws()}}});document.addEventListener("keyup",i=>{$t.delete(i.code),i.code==="KeyQ"&&qn("keyboard-left"),i.code==="KeyE"&&qn("keyboard-right")});window.addEventListener("blur",()=>{qn("keyboard-left"),qn("keyboard-right"),qn("desktop-mouse"),$t.clear(),sn=!1,Is.reset(),Ft?.reset(),vi()});Ft=Yy(Ee("touch-controls"),me.domElement,{onLook(i,e){au(i,e),Cd(i,e)},onAction(i,e,t){if(i==="sprint"){e&&bt&&br(),sn=e&&!bt;return}if(i==="inventory"){en(e);return}if(i==="crouch"){bt!==e&&br();return}if(i==="interact"){const n=t==="left"?"left":"right",r=`touch-${n}`;e?(Ft.flashAction("interact",240,n),Ja(n,r)):qn(r);return}e&&(i==="jump"&&$a(),i==="weapon-left"&&Ud(),i==="weapon-right"&&ws())}});Ft.setWeaponState(ud(de));Ee("touch-menu").addEventListener("click",su);me.xr.addEventListener("sessionstart",()=>{Ts=!1,Ee("start-desktop").textContent="Desktop preview",Rt==="desktop"&&ri(),Pt=!1,$t.clear(),sn=!1,Is.reset(),pl(),os=go=_o=xo=vo=as=Yi=!1,mo=0,vt.position.set(0,0,0),vt.rotation.set(0,0,0),Co=0,Ya=!1,bt=!1,Mr=0,en(!1),et.position.y=fn,ds=0,di=null,iu(),ul(!0,!0),es=null,qa=null,oo=null,me.shadowMap.enabled=!Va.checked,me.shadowMap.needsUpdate=!0,pd(Yn);const i=me.xr.getSession(),e=Array.from(i?.supportedFrameRates??[]),t=e.find(n=>Math.abs(n-90)<.1)??e.find(n=>Math.abs(n-72)<.1);t&&i.updateTargetFrameRate&&i.updateTargetFrameRate(t).catch(()=>{})});me.xr.addEventListener("sessionend",()=>{en(!1),vt.position.set(0,1.65,0),vt.rotation.set(mo,0,0),Tc=et.rotation.y,sl.reset(),os=go=_o=xo=vo=as=Yi=!1,Co=0,Ya=!1,bt=!1,Mr=0,et.position.y=fn,di=null,iu(),Jt&&ri(),ul(!1),Pt=!1,me.shadowMap.enabled=!0,me.shadowMap.needsUpdate=!0,pd(Yn),dd.update(null,[]),bc.update(null,[])});function Pd(i){Jt||(Jt=!0,Rt=i,Rn.set(0,0,0),ps.set(0,0,0),Sr=gt.orb.position.clone(),i!=="desktop"&&i.getWorldPosition(Sr))}function bM(i,e){Jt||i.distanceTo(gt.orb.position)<.5&&Pd(e)}function ri(i=!1){Jt=!1,Rt=null,Rn.set(0,0,0),i&&ps.length()>.75&&Rn.copy(ps).clampLength(0,8),ps.set(0,0,0),Sr=null}function hl(){if(Bt.selected&&!me.xr.isPresenting)return{label:"Eat Apple",interact:()=>Nt.eat()};if(Jt&&Rt==="desktop")return{kind:"orb",label:"Throw orb (E)"};vt.getWorldDirection(Wn);const i=Nt.near(We,Wn);return i||([{kind:"orb",position:gt.orb.position,max:2.5,radius:.28,label:"Pick up Orb (E)"},{kind:"beacon",position:new I(0,1.45,-10),max:4,radius:.42,label:"Change beacon light (E)"}].map(t=>{const n=t.position.clone().sub(We),r=n.dot(Wn);return{...t,along:r,miss:n.addScaledVector(Wn,-r).length()}}).filter(t=>t.along>.1&&t.along<t.max&&t.miss<t.radius).sort((t,n)=>t.along-n.along)[0]??null)}function TM(){if(me.xr.isPresenting)return;if(Jt&&Rt==="desktop"){vt.getWorldDirection(ms),Jt=!1,Rt=null,Rn.copy(ms).multiplyScalar(5.5),Rn.y+=1.35,ps.set(0,0,0),Sr=null;return}const i=hl();i?.interact?i.interact():i?.kind==="beacon"?gt.toggleBeacon():i?.kind==="orb"&&Pd("desktop")}function Id(i,e){if(Jt)return;const t=Nt.near(i,null);if(t)t.interact(e);else if(i.distanceTo(gt.orb.position)<.5){const n=e===ln.left||e===Ht[0]?"left":"right";if(an(n))return!1;bM(i,e)}else if(i.distanceTo(new I(0,1.45,-10))<.75)gt.toggleBeacon();else return!1;return!0}function wM(i,e){const t=new Je,n=mn.right.hand.arrow.children[0],r=n?.name==="Arrow";return r?t.add(n.clone()):Ld(t),Yn.add(t),Pt&&!me.xr.isPresenting?Ii.getWorldPosition(t.position):i&&typeof i.getWorldPosition=="function"?i.getWorldPosition(t.position):vt.localToWorld(t.position.set(.3,-.3,-.62)),t.quaternion.setFromUnitVectors(new I(0,1,0),e),{group:t,shared:r,velocity:e.clone(),age:0}}function EM(i){const e=me.xr.isPresenting?Tr*.9:Math.max(0,(performance.now()-nu)/1e3),t=$c(e),n=ld(e);if(!rM(de)){vi();return}const r=vt.getWorldQuaternion(new pt),s=vt.getWorldDirection(new I).normalize(),o=new I(1,0,0).applyQuaternion(r),a=new I(0,1,0).applyQuaternion(r),c=t.misfire?.18+Math.sin(e*17)*.12:0,l=t.misfire?-.14+Math.cos(e*13)*.1:0,u=(1-t.draw)*.36;s.addScaledVector(o,n.x+c).addScaledVector(a,u+n.y+l).normalize(),me.xr.isPresenting&&s.copy(Lc);const h=wM(i,s);if(me.xr.isPresenting&&h.group.position.copy(Da),h.velocity.multiplyScalar(t.speed),!me.xr.isPresenting&&(h.velocity.y+=.25,t.draw>=1&&!t.overdraw)){const f=new Gf;f.setFromCamera(new ve,vt);const d=f.intersectObjects(gt.surfaces,!1)[0];d&&h.velocity.copy(tM(h.group.position,d.point,t.speed,h.shared?.85:1.04))}Ia.push(h),vi()}function lu(i,e){if(Lt)return!1;let t=null;return de.set==="bow"&&de.bow&&i==="left"?t="bow-bash":de.set==="bow"&&de.bow&&de.arrow&&i==="right"?t="bow-draw":de.set==="sword"&&i==="left"&&de.shield?t="shield-bash":de.set==="sword"&&i==="right"&&de.sword&&(t="sword-slash"),t?(Lt=t,Ln=e,t==="bow-draw"&&(nu=performance.now(),Qi=!me.xr.isPresenting,Tr=0,Ac=!1),t==="bow-bash"&&(vd=performance.now()),t==="shield-bash"&&(yd=performance.now()),t==="sword-slash"&&(xd=performance.now()),t!=="bow-draw"&&Nt.melee(We,Qt,t==="sword-slash"),!0):!1}function Ja(i="right",e="desktop",t=TM){if(Pt&&Bt.selected){Nt.eat();return}if(Pt&&!Jt&&!me.xr.isPresenting){const n=hl();if(n?.interact){n.interact();return}}lu(i,e)||t()}function qn(i="desktop"){if(!Lt||Ln!==i)return;const e=Lt;Lt=null,Ln=null,e==="bow-draw"&&((!me.xr.isPresenting||Qi&&Tr>.045)&&EM(i),Ht.includes(i)&&de.arrow&&ws(),Qi=!1,mn.left.hand.bow.userData.string?.userData.setDraw(0))}const zn={wood:new xt({color:7620655,roughness:.62}),string:new xt({color:14209209,roughness:.9}),steel:new xt({color:11188161,metalness:.65,roughness:.28}),leather:new xt({color:5255752,roughness:.75}),shield:new xt({color:7356503,metalness:.3,roughness:.42})};function Ld(i){const e=new xe(new Mt(.008,.008,.9,6),zn.wood);e.position.y=.45;const t=new xe(new Er(.028,.14,6),zn.steel);t.position.y=.97,i.add(e,t);for(let n=0;n<3;n++){const r=new xe(new tn(.006,.105,.028),zn.leather);r.position.y=.085,r.rotation.y=n*Math.PI/3,i.add(r)}}function Gn(i,e){const t=new Je;if(i.add(t),e==="bow"){const n=new Gc(new I(0,-.3,0),new I(0,0,-.02),new I(0,.3,0));t.add(new xe(new Vc(n,18,.018,6,!1),zn.wood));const r=new Je;r.name="BowString";const s=new Mt(.003,.003,1,5),o=new xe(s,zn.string),a=new xe(s,zn.string);r.add(o,a),t.add(r),r.userData.setDraw=(c=0)=>{const l=-.01+He.clamp(c,0,1)*.01;for(const[u,h]of[[o,-.29],[a,.29]]){const f=new I(0,h,-.01),d=new I(0,0,l),g=d.clone().sub(f),_=g.length();u.position.copy(f).add(d).multiplyScalar(.5),u.quaternion.setFromUnitVectors(Rr,g.normalize()),u.scale.set(1,_,1)}},r.userData.setDraw(0),t.userData.string=r}else if(e==="arrow")Ld(t),t.rotation.x=-Math.PI/2;else if(e==="sword"){const n=new xe(new tn(.065,.48,.025),zn.steel);n.position.y=.34,t.add(n);const r=new xe(new tn(.22,.035,.06),zn.leather);r.position.y=.085,t.add(r);const s=new xe(new Mt(.025,.025,.17,8),zn.leather);t.add(s);const o=new xe(new ii(.035,8,6),zn.steel);o.position.y=-.11,t.add(o),t.rotation.x=-Math.PI/2}else{const n=new xe(new Mt(.18,.18,.04,8),zn.shield);n.rotation.x=Math.PI/2,n.position.z=.035,t.add(n);const r=new xe(new ii(.055,10,8),zn.steel);r.position.z=.07,t.add(r)}return t.visible=!1,t}const fl={left:"none",right:"none"},Ht=[new Je,new Je];et.add(...Ht);const mn={left:{hand:{bow:Gn(ln.left,"bow"),shield:Gn(ln.left,"shield")},controller:{bow:Gn(Ht[0],"bow"),shield:Gn(Ht[0],"shield")}},right:{hand:{arrow:Gn(ln.right,"arrow"),sword:Gn(ln.right,"sword")},controller:{arrow:Gn(Ht[1],"arrow"),sword:Gn(Ht[1],"sword")}}},vn=Gn(vt,"bow"),Ii=Gn(vt,"arrow"),Lo=Gn(vt,"shield"),dl=Gn(vt,"sword");mn.left.desktop={bow:vn,shield:Lo};mn.right.desktop={arrow:Ii,sword:dl};Fy(mn);vn.position.set(-.02,-.04,-.96);Lo.position.set(-.38,-.32,-.58);dl.position.set(.34,-.36,-.55);for(const[i,e]of Object.entries({desktop:vt,hand:ln.left,controller:Ht[0]})){const t=new Je;t.visible=!1,e.add(t),mn.left[i].torch=t,i==="desktop"&&t.rotation.set(-.45,0,-.15)}function Dd(){const i=Pt&&!me.xr.isPresenting;vn.visible=i&&de.set==="bow"&&de.bow,Ee("crosshair").classList.remove("aiming","overdraw"),Ii.visible=i&&de.set==="bow"&&de.arrow}let Tr=0,Ic=null;const AM=new I(.026,.04,.14),Lc=new I,Da=new I;function xi(){Lt==="bow-draw"&&me.xr.isPresenting&&de.arrow&&(de.arrow=!1,vi()),Lt=Ln=null,Qi=!1,Tr=0}function RM(){const i=_r("Bow"),e=_r("Arrow"),t=Lt==="bow-draw",n=new I(0,0,.14);if(i?.visible&&i.userData.pull?.(n),e?.visible&&(e.position.set(0,0,0),e.rotation.set(-Math.PI/2,0,0)),!i?.visible||!e?.visible){t&&xi();return}if(!t)return;const r=i.worldToLocal(e.parent.getWorldPosition(uM));Ht.includes(Ln)&&(Ic??=r.clone(),r.sub(Ic).add(AM));const s=Oy(r,Qi);Qi=s.engaged,Tr=s.draw,Qi&&(r.z=He.clamp(r.z,.14,.62),r.x=He.lerp(.026,r.x,Tr),r.y=He.lerp(.04,r.y,Tr),i.userData.pull?.(r),i.localToWorld(Da.copy(r)),i.localToWorld(Lc.set(.026,.04,0)).sub(Da).normalize(),e.parent.worldToLocal(e.position.copy(Da)),e.parent.getWorldQuaternion(cf),e.quaternion.setFromUnitVectors(Rr,cM.copy(Lc).applyQuaternion(cf.invert())))}function cu(){for(const i of["left","right"])for(const e of["hand","controller"])for(const[t,n]of Object.entries(mn[i][e])){const r=tu(t[0].toUpperCase()+t.slice(1)),s=e==="hand"?ln[r]:Ht[r==="left"?0:1];n.parent!==s&&s.add(n),n.visible=me.xr.isPresenting&&fl[r]===e&&!!de[t]}Dd()}function CM(){if(me.xr.isPresenting)return RM();const i=Lt==="bow-draw",e=i?Math.max(0,(performance.now()-nu)/1e3):0,t=$c(e),n=ld(e);if(vn.visible||Ii.visible){vn.position.x=-.22+.105*t.draw,vn.position.y=-.23+.14*t.draw,vn.rotation.set(0,-.32+.21*t.draw,-.32+.14*t.draw+n.x*.35);const r=Ee("crosshair");r.classList.toggle("aiming",Ii.visible),r.classList.toggle("ready",t.draw===1),r.classList.toggle("overdraw",t.overdraw>0),r.style.setProperty("--draw",t.draw+"turn");const s=new I(.026,.04,.14+.42*t.draw);vn.userData.pull?.(Ii.visible?s:new I(0,0,.14)),vn.userData.string?.userData.setDraw(t.draw),Ii.position.copy(s).applyQuaternion(vn.quaternion).add(vn.position);const o=new I(.026,.04,0).applyQuaternion(vn.quaternion).add(vn.position);Ii.quaternion.setFromUnitVectors(Rr,o.sub(Ii.position).normalize())}i&&t.misfire&&!Ac&&(Ac=!0,qn(Ln))}function PM(){const i=Lt,e=i==="bow-bash"||i==="shield-bash"?Math.max(0,(performance.now()-(i==="bow-bash"?vd:yd))/1e3):0,t=i==="bow-bash"||i==="shield-bash"?Math.sin(Math.min(1,e/.28)*Math.PI):0;if(Pt&&!me.xr.isPresenting){vn.position.z=-.96-(i==="bow-bash"?t*.18:0),Lo.position.z=-.58-(i==="shield-bash"?t*.18:0),Lo.rotation.y=-.35;const o=Math.sin(Math.PI*Math.min(1,(performance.now()-xd)/340));dl.rotation.set(-.62-.55*o,0,.1+1.25*o);return}const n=fl.left,r=n==="hand"||n==="controller"?mn.left[n].bow:null,s=n==="hand"||n==="controller"?mn.left[n].shield:null;r&&(r.position.z=i==="bow-bash"?-t*.18:0),s&&(s.position.z=i==="shield-bash"?-t*.18:0)}function Nd(){const i=Pt&&!me.xr.isPresenting;mn.left.desktop.torch.visible=i&&de.torch,Lo.visible=i&&de.shield,dl.visible=i&&de.sword}function vi(){Pt&&!me.xr.isPresenting&&za.checked&&de.set==="bow"&&(de.arrow=de.bow,de.bow||(de.set=null));const i=ud(de);if(Cr){for(const e of["left","right"])i[e].icon=Ji[e].toLowerCase(),i[e].status=Ji[e];i.left.active=an("left"),Ji.left==="Bow"&&(i.left.arrows=1/0)}Ft?.setWeaponState(i),Nd(),cu()}function Ud(){if(Pt&&Cr){In("left",!an("left"));return}de.bow&&Ln===Ht[1]&&Lt==="bow-draw"&&xi(),nM(de),vi()}function ws(){if(Pt&&Cr&&!de.bow){In("right",!de.sword);return}iM(de),vi()}function pl(){Object.assign(de,cd(),{torch:!1}),vi()}function Qa(i,e=!0){try{const t=i?.gamepad?.hapticActuators?.[0]??i?.gamepad?.vibrationActuator,n=e?.55:.2,r=e?.4:.15,s=e?130:65;t?.pulse?Promise.resolve(t.pulse(n,s)).catch(()=>{}):t?.playEffect&&Promise.resolve(t.playEffect("dual-rumble",{duration:s,strongMagnitude:n,weakMagnitude:r})).catch(()=>{})}catch(t){console.debug("Controller haptic feedback unavailable",t)}}function ff(i,e,t,n,r){const s=Ht[i==="left"?0:1],o=!!e.gamepad.buttons[0]?.pressed;return n?(o&&!t&&!e.gamepad.buttons[1]?.pressed&&!Id(s.getWorldPosition(ms),s)&&Ot[i]==="Arrow"&&de.bow&&!Lt&&(de.arrow||ws(),Ic=null,Qa(e),lu("right",s)),!o&&t&&(Rt===s&&ri(!0),qn(s)),o):(Ln===s&&xi(),Rt===s&&ri(),o)}function IM(i){i&&(Wn.copy(et.position).sub(We).applyAxisAngle(Rr,i).add(We),et.position.x=Wn.x,et.position.z=Wn.z,et.rotation.y+=i,Qt.applyAxisAngle(Rr,i))}function LM(i){const e=me.xr.getReferenceSpace(),t=i?.getViewerPose(e);if(!t)return null;const n=t.transform.position;ka.checked&&!Ya&&n.y>.5&&(Co=He.clamp(1.65-n.y,0,1.15),Ya=!0,et.position.y=fn+Co-Mr),We.set(n.x,n.y,n.z),et.localToWorld(We);const r=t.transform.orientation;return lf.set(r.x,r.y,r.z,r.w).premultiply(et.quaternion),Qt.set(0,0,-1).applyQuaternion(lf),Qt.y=0,Qt.lengthSq()<.001&&Qt.set(0,0,-1).applyQuaternion(et.quaternion),Qt.normalize(),t}function df(i,e){gt.blocked(We.x+i,We.z+e,fn,.27,bt?1.2:1.65)||(et.position.x+=i,et.position.z+=e,We.x+=i,We.z+=e)}let ts=null,ns=null,pf=0;function DM(i,e){const t=Math.min(.05,Math.max(0,(i-pf)/1e3));pf=i;const n=me.xr.isPresenting;let r=0,s=0,o=!1,a=0,c=!1,l=null,u=null,h={},f=null;if(n){if(f=LM(e),!f){Fo.mesh.visible=!1,iu(!0),di=null;return}di&&gt.blocked(We.x,We.z,fn,.27,bt?1.2:1.65)&&(et.position.x+=di.x-We.x,et.position.z+=di.z-We.z,We.x=di.x,We.z=di.z);const g=me.xr.getSession()?.inputSources??[];l=Q1(e,me.xr.getReferenceSpace(),g);for(const[x,b]of["left","right"].entries()){const w=l.controllers[b];w?od(Ht[x],w,!1):Rt===Ht[x]&&ri()}const _={};for(const x of g)!x.hand&&x.gamepad&&(_[x.handedness]={pad:x.gamepad,source:x});vM(l,_,f,i);let m=!1,p=!1,S=!1;for(const x of g){if(x.hand||!["left","right"].includes(x.handedness))continue;const b=x.gamepad;if(!b)continue;const w=rf(b,0),T=rf(b,1),v=!!b.buttons[3]?.pressed,A=Math.hypot(w,T)>.01||v;h[x.handedness]={x:w,y:T,stickActive:A,pad:b},m||=A;const R=x.handedness,L=l.controllers[R];if(x.handedness==="left"){p=!0;const N=!!b.buttons[5]?.pressed;if(At()||jt.has(R)){if(os=N,as=!!b.buttons[0]?.pressed,At())continue}else Ro.checked&&N&&!os&&In("left",!an("left"),x),as=ff("left",x,as,L);v&&!vo&&(sn=Zy(sn)),os=N,vo=v,r=w,s=T,o=sn}else if(x.handedness==="right"){if(S=!0,At()){Yi=!!b.buttons[0]?.pressed;continue}a=w;const N=!!b.buttons[4]?.pressed,B=!!b.buttons[5]?.pressed;N&&!_o&&$a(),jt.has(R)?Yi=!!b.buttons[0]?.pressed:(Ro.checked&&B&&!go&&Ot.right!=="Arrow"&&In("right",!an("right"),x),Yi=ff("right",x,Yi,L)),v&&!xo&&br(),_o=N,go=B,xo=v}}p||(Ln===Ht[0]&&xi(),os=vo=as=!1),S||(Yi&&Ln===Ht[1]&&xi(),_o=go=xo=Yi=!1);for(const x of["left","right"])fl[x]=l.hands[x]?"hand":l.controllers[x]?"controller":"none";cu();const M={};if(!At()&&!Lt&&!Jt&&!de.arrow)for(const x of Cn){if(an(x)||yn[x]||jt.has(x))continue;const b=l.hands[x],w=_[x]?.pad.buttons;b?.open&&b.gesture==="OPEN"?M[x]=b.center:!b&&w&&!w[0]?.pressed&&!w[1]?.pressed&&(M[x]=l.controllers[x]?.center)}gd.update(f,M,i)&&Nt.greet(We,Qt),u=At()?wc.update(f,{},{},t):wc.update(f,l.hands,l.controllers,t),u.active&&!m&&(r=u.lateral,s=-u.forward,c=!0,o=!u.precision&&!bt&&(!!u.sprint||sn),a=u.twist??0),Jn&&Ki.setScalar(0),At()||m||u.staggered||u.stop?Xi=null:c&&Jn&&(Xi={mx:r,mz:s,sprint:o,time:i});const y=_d.update(At()?{}:l.hands,t,i),E=l.hands.left?.gesture==="PINCH"&&l.hands.right?.gesture==="PINCH";!At()&&E&&y.down?(bt||br(),Pa=i+550):!At()&&E&&y.up&&bt?(br(),Pa=i+550):!At()&&i>=Pa&&y.jump&&Jn&&($a(),Xi&&i-Xi.time<=220&&(to.crossVectors(Qt,Rr).normalize(),Ki.copy(to).multiplyScalar(Xi.mx).addScaledVector(Qt,-Xi.mz).multiplyScalar(Nh*(Xi.sprint?Uh:1)))),(m||At())&&Ki.setScalar(0),IM(sl.angle(a,t,Ga.value)),mM(l.hands)}else{if(Pt){const g=Ft.sticks.right;au(g.x*800*t,g.y*600*t)}We.set(0,1.65,0),et.localToWorld(We),Qt.set(0,0,-1).applyQuaternion(et.quaternion),Pt&&(r=Number($t.has("KeyD"))-Number($t.has("KeyA")),s=Number($t.has("KeyS"))-Number($t.has("KeyW")),bt?(o=!1,sn=!1,Is.reset(),$t.delete("ShiftLeft"),$t.delete("ShiftRight")):o=$y($t.has("ShiftLeft")||$t.has("ShiftRight"),sn),r+=Ft.sticks.left.x,s+=Ft.sticks.left.y,Ft.setStickIndicator("left",r,s),Ft.setActionState("sprint",o,!0,sn),Ft.setActionState("crouch",bt,!0),Ft.setActionState("inventory",At(),!0))}if(At()&&(r=s=a=0),o&&bt&&(o=!1),n||Pt){to.crossVectors(Qt,Rr).normalize();const g=c?1:Math.max(1,Math.hypot(r,s)),_=Nh*(bt?.55:o?Uh:1)*t/g,m=n&&!Jn&&Ki.lengthSq()>.01,p=m?Ki.x*t:(to.x*r-Qt.x*s)*_,S=m?Ki.z*t:(to.z*r-Qt.z*s)*_,M=Math.max(1,Math.ceil(Math.hypot(p,S)/.1));for(let E=0;E<M;E++)df(p/M,0),df(0,S/M);const y=gt.floorHeight(We.x,We.z);Jn&&fn>=y&&fn-y<.3?fn=y:(ds-=9.81*t,fn+=ds*t,fn<=y?(fn=y,ds=0,Jn=!0):Jn=!1),Mr+=((bt?.45:0)-Mr)*(1-Math.exp(-18*t)),et.position.y=fn+(n?Co:0)-Mr}if(Jt){if(Rt==="desktop")vt.getWorldPosition(Wn),vt.getWorldDirection(ms),gt.orb.position.copy(Wn).addScaledVector(ms,.65);else if(Rt){if(Rt.getWorldPosition(gt.orb.position),Sr&&t>.001){const g=gt.orb.position.clone().sub(Sr).multiplyScalar(1/t).clampLength(0,8);ps.lerp(g,.55)}Sr=gt.orb.position.clone()}}else{const g=gt.floorHeight(gt.orb.position.x,gt.orb.position.z)+.13;Rn.y-=9.81*t,gt.orb.position.addScaledVector(Rn,t),gt.orb.position.y<g&&(gt.orb.position.y=g,Rn.y=0,Rn.x*=.6,Rn.z*=.6,Math.hypot(Rn.x,Rn.z)<.12&&Rn.set(0,0,0))}if(ol.position.copy(We),Ec=!1,n&&!At()&&_r(de.bow?"Bow":"Shield")?.visible){const _=_r(de.bow?"Bow":"Shield").getWorldPosition(new I).sub(We);Ec=de.shield&&_.y>-.58&&_.dot(Qt)>.12,ns&&t>0&&_.distanceTo(ns)<.45&&_.dot(Qt)-ns.dot(Qt)>t*1.3&&Nt.melee(We,_.clone().setY(0).normalize(),!1),ns=_}else ns=null;const d=n?_r("Torch"):mn.left.desktop.torch;if(!n&&d&&d.position.set(-Math.min(.32,vt.aspect*.29),-.255,-.63),gt.flame=Fi.update(d?.visible?d:null,i,t),Nt.update(t,We,i,f,(n||Pt)&&!At()),PM(),CM(),hM({balls:l,desktop:Pt,weapons:mn,mounts:Ht,enabled:uf.checked,time:i,heldBy:Rt,controls:h,gripping:g=>!!yn[g]||bs&&qi===g||Pr&&Za[g]}),n&&!At()&&de.sword&&_r("Sword")?.visible){const _=_r("Sword").localToWorld(Wn.set(0,.88,0)).sub(We);ts&&t>0&&_.distanceTo(ts)>t*1.45&&_.distanceTo(ts)<.65&&Nt.melee(We,ms.copy(_).setY(0).normalize(),!0),(ts??=new I).copy(_)}else ts=null;for(let g=0;g<Ia.length;)fM(Ia[g],t)?Ia.splice(g,1):g++;if(!n){const g=hl(),_=Bt.selected?"Eat Apple":Jt&&Rt==="desktop"?"Throw orb (E)":g?.label??"";Ft.setInteractLabel(_.replace(" (E)",""),!!_)}di=n?We.clone():null,n&&l&&Qc.update(l,u,h,We,t,{realistic:uf.checked,crouched:bt,mergedGrip:xr&&!u.staggered?ln.right.position:null})}me.setAnimationLoop((i,e)=>{const t=me.xr.isPresenting;if(!es||!t)try{DM(i,e)}catch(s){t?(es=s,console.error("VR update failed",s),Qc.hide()):console.error("Desktop update failed",s)}let n=null;if(t&&e){try{n=e.getViewerPose(me.xr.getReferenceSpace())}catch(o){console.error("VR viewer pose unavailable",o)}const s=me.xr.getSession();n||s?.visibilityState!=="visible"?oo=null:(oo??=performance.now(),performance.now()-oo>8e3&&(Ee("xr-note").textContent="Head tracking did not start. Check headset tracking and retry VR.",oo=null,s?.end().catch(()=>{})))}const r=es?["VR input paused",`${es.name}: ${es.message||"unknown error"}`,"Exit VR to retry."]:[];if(t&&dd.update(n,r),qa&&t){bc.update(n,["VR rendering fallback","Exit VR and retry with compatibility mode."]);try{me.render(Xa,Sc)}catch(s){console.error("VR fallback rendering failed",s),me.xr.getSession()?.end().catch(()=>{})}return}try{me.render(Yn,vt)}catch(s){if(console.error("Courtyard rendering failed",s),t){qa=s,bc.update(n,["VR rendering fallback","Exit VR and retry with compatibility mode."]);try{me.render(Xa,Sc)}catch(o){console.error("VR fallback rendering failed",o),me.xr.getSession()?.end().catch(()=>{})}}}});function Fd(){if(me.xr.isPresenting)return;const i=hd();vt.aspect=i.width/i.height,vt.updateProjectionMatrix(),me.setSize(i.width,i.height)}window.addEventListener("resize",Fd);window.visualViewport?.addEventListener("resize",Fd);
