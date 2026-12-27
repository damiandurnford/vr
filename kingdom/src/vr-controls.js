import { MathUtils } from 'three';

export function stickAxis(pad,index) {
  const axes=pad?.axes ?? [], base=axes.length>=4 ? 2 : 0;
  const value=axes[base+index] ?? 0;
  return Math.abs(value)>.16 ? Math.sign(value)*(Math.abs(value)-.16)/.84 : 0;
}

export class TurnControl {
  constructor() { this.ready=true; }
  reset() { this.ready=true; }
  angle(input,dt,mode) {
    if (mode==='smooth') {
      this.ready=true;
      return -MathUtils.degToRad(90)*MathUtils.clamp(input,-1,1)*dt;
    }
    if (Math.abs(input)<.35) this.ready=true;
    if (Math.abs(input)>.7 && this.ready) {
      this.ready=false;
      return -Math.sign(input)*MathUtils.degToRad(15);
    }
    return 0;
  }
}
