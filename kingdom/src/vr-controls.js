import { MathUtils } from 'three';

export function stickAxis(pad,index) {
  const axes=pad?.axes ?? [], base=axes.length>=4 ? 2 : 0;
  const value=axes[base+index] ?? 0;
  return Math.abs(value)>.16 ? Math.sign(value)*(Math.abs(value)-.16)/.84 : 0;
}

export function buttonLabels(pad,side,crouched,weaponLabel=side==='left' ? 'BOW' : 'SWORD') {
  const names=side==='left'
    ? ['TRIGGER','GRAB','BUTTON','SPRINT','INVENTORY',weaponLabel]
    : [weaponLabel==='ARROW' ? 'NOCK / DRAW' : 'TRIGGER','GRAB','BUTTON',crouched ? 'CROUCH' : 'STAND','JUMP',weaponLabel==='ARROW' ? 'B' : weaponLabel];
  const labels=[];
  for (let i=0;i<(pad?.buttons?.length ?? 0);i++) {
    if (pad.buttons[i]?.pressed) labels.push(names[i] ?? `BUTTON ${i}`);
  }
  if (side==='right' && crouched && !labels.includes('CROUCH')) labels.push('CROUCH');
  return labels;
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
