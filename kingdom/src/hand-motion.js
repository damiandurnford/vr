import { Vector3 } from 'three';

export class HandFlickDetector {
  constructor(threshold=1.25,cooldown=450) {
    this.threshold=threshold; this.cooldown=cooldown; this.reset();
  }
  reset() {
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
    return flick;
  }
}
