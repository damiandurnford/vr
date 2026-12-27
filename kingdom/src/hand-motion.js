import { Vector3 } from 'three';

export class HandFlickDetector {
  constructor(threshold=1.25,cooldown=450) {
    this.threshold=threshold; this.cooldown=cooldown; this.reset();
  }
  reset() {
    this.rise={left:-Infinity,right:-Infinity};
    this.previous={left:null,right:null};
    this.lastFlick={left:-Infinity,right:-Infinity};
  }
  update(hands,dt,time) {
    const flick={up:false,down:false,upSides:[],downSides:[]};
    for (const side of ['left','right']) {
      const center=hands?.[side]?.center;
      if (!center) { this.previous[side]=null; continue; }
      const previous=this.previous[side];
      if (previous && dt>.001 && time-this.lastFlick[side]>=this.cooldown) {
        const verticalSpeed=(center.y-previous.y)/dt;
        if (verticalSpeed>=this.threshold) {
          flick.up=true; flick.upSides.push(side); this.lastFlick[side]=time;
        } else if (verticalSpeed<=-this.threshold) {
          flick.down=true; flick.downSides.push(side); this.lastFlick[side]=time;
        }
      }
      this.previous[side]=new Vector3(center.x,center.y,center.z);
    }
    for(const side of ['left','right']){
      const hand=hands?.[side];
      if(!(hand?.gesture==='POINT'||hand?.gesture==='OPEN'&&hand.open))this.rise[side]=-Infinity;
      else if(flick.upSides.includes(side))this.rise[side]=time;
    }
    flick.jump=time-Math.min(this.rise.left,this.rise.right)<=180;
    if(flick.jump)this.rise.left=this.rise.right=-Infinity;
    return flick;
  }
}
