import { Vector3, Quaternion, MathUtils } from 'three';

export const WALK_SPEED = 1.7;
export const SPRINT_MULTIPLIER = 2.2;
const up = new Vector3(0, 1, 0);
// Rotate the local grip frame so the orb's +Z mark and weapon share the same pitch.
const gripCorrection=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),-Math.PI/2);
const fingers=['index','middle','ring','pinky'];
const jointNames=[...fingers,'thumb'].flatMap(finger=>
  ['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip']
    .filter(id=>finger!=='thumb'||id!=='phalanx-intermediate')
    .map(id=>finger+'-'+(finger==='thumb'?'':'finger-')+id));

export function classifyGesture(extension, pinchDistance) {
  if (extension.length!==4 || extension.some(v => !Number.isFinite(v))) return 'OPEN';
  const extended=extension.map(v => v>1.55), curled=extension.map(v => v<1.45);
  if (pinchDistance<.035 && (extension[0]>1.35 || !curled.slice(1).every(Boolean))) return 'PINCH';
  if (curled.every(Boolean)) return 'FIST';
  if (extended[0] && curled.slice(1).every(Boolean)) return 'POINT';
  if (extended.every(Boolean)) return 'OPEN';
  return 'OPEN';
}

function position(pose) {
  const p=pose.transform.position;
  return new Vector3(p.x,p.y,p.z);
}
function orientation(pose) {
  const q=pose.transform.orientation;
  return q ? new Quaternion(q.x,q.y,q.z,q.w) : new Quaternion();
}

function readHand(frame, source, reference) {
  const joints={};
  const joint=(name) => {
    if (name in joints) return joints[name];
    const space=source.hand?.get(name);
    return joints[name]=space && frame.getJointPose ? frame.getJointPose(space,reference) : null;
  };
  const wrist=joint('wrist'), knuckle=joint('middle-finger-phalanx-proximal');
  if (!wrist || !knuckle) return null;
  const thumb=joint('thumb-tip'), index=joint('index-finger-tip');
  const indexBase=joint('index-finger-phalanx-proximal');
  const w=position(wrist);
  const pinky=joint('pinky-finger-phalanx-proximal');
  const across=indexBase && pinky ? position(indexBase).sub(position(pinky)).normalize() : null;
  const fingersOut=position(knuckle).sub(w).normalize();
  const palm=across?.clone().cross(fingersOut).normalize().multiplyScalar(source.handedness==='left'?-1:1);
  const extension=fingers.map(finger => {
    const base=joint(`${finger}-finger-phalanx-proximal`);
    const tip=finger==='index' ? index : joint(`${finger}-finger-tip`);
    if (!base || !tip) return NaN;
    return position(tip).distanceTo(w)/Math.max(.03,position(base).distanceTo(w));
  });
  const pinchDistance=thumb && index ? position(thumb).distanceTo(position(index)) : Infinity;
  const pointDirection=indexBase && index ? position(index).sub(position(indexBase)).normalize() : null;
  const open=extension.length===4 && extension.every(value=>Number.isFinite(value) && value>1.55);
  for (const name of jointNames) joint(name);
  const jointPositions={};
  for(const name in joints) if(joints[name]) jointPositions[name]=position(joints[name]);
  return {
    joints:jointPositions,
    center:position(wrist).lerp(position(knuckle),.65),
    orientation:orientation(wrist),pointDirection,palm,across,fingersOut,pinchPoint:thumb && index ? position(thumb).lerp(position(index),.5) : null,indexTip:index && position(index),
    pinchDistance,open,gesture:classifyGesture(extension,pinchDistance)
  };
}

export function readInputBalls(frame, reference, sources) {
  const hands={}, controllers={};
  if (!frame || !reference) return {hands,controllers};
  for (const source of sources) {
    if (!['left','right'].includes(source.handedness)) continue;
    if (source.hand) {
      const hand=readHand(frame,source,reference);
      if (hand) hands[source.handedness]=hand;
    } else if (source.gripSpace) {
      const pose=frame.getPose(source.gripSpace,reference);
      if (pose) controllers[source.handedness]={center:position(pose),orientation:orientation(pose).multiply(gripCorrection)};
    }
  }
  return {hands,controllers};
}

// Point with one tracked hand to travel. Point with both hands to average their directions.
export class MoveMode {
  constructor() { this.reset(); }
  reset() {
    this.lastHead=null; this.walkTime=0; this.stillTime=0; this.walking=false;
  }
  pointTravel(viewerPose,hands,controllers) {
    const pointers=['left','right']
      .map(side=>hands[side])
      .filter(hand=>hand?.gesture==='POINT' && hand.pointDirection?.lengthSq()>.01);
    if (!pointers.length) return null;
    const o=viewerPose.transform.orientation;
    const viewRotation=new Quaternion(o.x,o.y,o.z,o.w);
    const facing=new Vector3(0,0,-1).applyQuaternion(viewRotation); facing.y=0;
    if (facing.lengthSq()<.001) return null;
    facing.normalize();
    const right=new Vector3().crossVectors(facing,up).normalize();
    const direction=pointers.reduce((sum,hand)=>sum.add(hand.pointDirection.clone()),new Vector3());
    direction.y=0;
    if (direction.lengthSq()<.02) return null;
    direction.normalize();
    const forward=direction.dot(facing), lateral=direction.dot(right);
    const centers=['left','right'].map(side=>hands[side]?.center ?? controllers[side]?.center).filter(Boolean);
    const center=centers.length===2 ? centers[0].clone().lerp(centers[1],.5) : centers[0]?.clone() ?? pointers[0].center?.clone() ?? null;
    const sprint=pointers.length>0 && centers.length===2 && centers[0].distanceTo(centers[1])<.25;
    return {active:true,mode:'point',side:Math.abs(lateral)>.12 ? Math.sign(lateral) : 0,
      forward:this.walking ? 0 : forward,lateral:this.walking ? 0 : lateral,twist:0,cadence:0,
      paused:this.walking,sprint:!!sprint && !this.walking,center};
  }
  update(viewerPose,hands,controllers,dt) {
    const idle={active:false,mode:'stop',side:0,forward:0,lateral:0,twist:0,cadence:0,paused:false,sprint:false,center:null};
    if (!viewerPose) { this.reset(); return idle; }
    const head=position(viewerPose);
    // Brief head movements should not interrupt pointing travel. Pause for sustained walking.
    if (this.lastHead && dt>0) {
      const speed=Math.hypot(head.x-this.lastHead.x,head.z-this.lastHead.z)/dt;
      if (speed>.45) { this.walkTime+=dt; this.stillTime=0; }
      else { this.stillTime+=dt; this.walkTime=0; }
      if (this.walkTime>.25) this.walking=true;
      if (this.stillTime>.2) this.walking=false;
    }
    this.lastHead=head.clone();
    return this.pointTravel(viewerPose,hands,controllers) ?? idle;
  }
}
