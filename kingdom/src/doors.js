import * as T from 'three';

const limit=Math.PI/2;
const clamp=T.MathUtils.clamp;

// Door coordinates are relative to the hinge, with +z pointing outdoors.
export function doorMotion(b){
  const radius=-b.hinge.position.x,lever=b.hinge.getObjectByName('Lever');
  let speed=0,unlatched=0,direction=1,press=0,grip=null,manual=false;
  function local(p){
    const x=b.sign*(b.doorZ-p.z)+radius,z=b.sign*(p.x-b.doorX);
    const a=b.hinge.rotation.y,c=Math.cos(a),s=Math.sin(a);
    return {x:x*c-z*s,z:x*s+z*c};
  }
  function push(point,r){
    if(!manual||!unlatched)return;
    const {x,z}=local(point),depth=direction*z;
    if(x<.1||x>2*radius+r||depth>r+.06||depth<-.3)return;
    // Contact further from the hinge produces more torque. Let the leaf coast.
    const impulse=clamp((r+.10-depth)*24*x,0,3.8);
    speed=direction*Math.max(speed*direction,impulse);
  }
  return {
    get free(){return unlatched>0;},
    blocks(x,z,pad){
      const p=local({x,z});
      return Math.abs(p.z)<pad&&p.x>-pad&&p.x<radius*2+pad;
    },
    release(player,desktop=false){
      direction=b.inside(player.x,player.z)?-1:1;
      manual=true;unlatched=5;
      if(desktop)press=.32;
    },
    hands(inputs,player,onKnock,onTurn){
      if(grip){
        const hand=inputs[grip.side];
        if(!hand?.down||hand.point.distanceTo(grip.start)>.48)grip=null;
        else{
          lever.rotation.z=clamp((grip.start.y-hand.point.y)*7,0,.78);
          if(lever.rotation.z>.48&&!grip.turned){
            grip.turned=true;onTurn(b);
          }
        }
      }
      for(const [side,hand] of Object.entries(inputs)){
        const {point,down,fresh,previous}=hand;
        if(point.y<.15||point.y>2.28)continue;
        const {x,z}=local(point);
        if(x<0||x>radius*2||Math.abs(z)>.34)continue;
        if(manual)push(point,.105);
        if(b.progress>.03||b.timer>0)continue;
        const handle=Math.abs(x-lever.position.x+.11)<.19&&Math.abs(point.y-lever.position.y)<.14&&Math.abs(Math.abs(z)-.17)<.15;
        if(handle&&fresh&&!grip)grip={side,start:point.clone(),turned:false};
        if(down)hand.used=true;
        if(!handle&&!grip&&down&&previous&&Math.abs(z)<.14&&Math.abs(local(previous).z)>=.14&&
           previous.distanceTo(point)<.28)onKnock(b);
      }
      if(grip&&inputs[grip.side])inputs[grip.side].used=true;
    },
    reset(){grip=null;},
    update(dt,head){
      if(b.timer>0){manual=false;unlatched=0;speed=0;grip=null;}
      if(!grip)lever.rotation.z=T.MathUtils.damp(lever.rotation.z,(press>0||b.timer>0&&b.progress<.25) ? .72 : 0,18,dt);
      press=Math.max(0,press-dt);
      const near=Math.abs(head.z-b.doorZ)<1.4&&Math.abs(head.x-b.doorX)<2.15;
      if(manual){
        if(near&&b.progress>.02)unlatched=Math.max(unlatched,.5);
        unlatched=Math.max(0,unlatched-dt);
        push(head,.36);
        const closing=!unlatched&&(!near||!b.progress);
        for(let remaining=dt;remaining>0;remaining-=1/60){
          const step=Math.min(remaining,1/60);
          let angle=b.hinge.rotation.y;
          if(closing)speed-=angle*19*step;
          speed*=Math.exp(-(closing?7:1.75)*step);
          angle+=speed*step;
          if(angle*direction<=0||Math.abs(angle)>=limit)speed=0;
          b.hinge.rotation.y=direction*clamp(direction*angle,0,limit);
        }
        if(closing&&Math.abs(b.hinge.rotation.y)<.004){
          manual=false;b.hinge.rotation.y=0;speed=0;
        }
        b.progress=Math.abs(b.hinge.rotation.y)/limit;
        return;
      }
      // Villagers operate doors automatically while following their routes.
      if(b.progress&&near)b.timer=Math.max(b.timer,.6);
      b.timer=Math.max(0,b.timer-dt);
      b.progress=clamp(b.progress+(b.timer?1:-1)*dt*1.65,0,1);
      b.hinge.rotation.y=T.MathUtils.smoothstep(b.progress,0,1)*limit;
    }
  };
}

export function knockCaption(scene){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=120;
  const ctx=canvas.getContext('2d');
  ctx.font='bold 58px "Chalkboard SE", "Comic Sans MS", cursive';
  ctx.textAlign='center';ctx.lineWidth=6;ctx.lineJoin='round';
  ctx.strokeStyle='#3a251b';ctx.fillStyle='#fff2c8';
  ctx.strokeText('Knock! Knock!',256,80,490);ctx.fillText('Knock! Knock!',256,80,490);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));
  sprite.scale.set(.8,.19,1);sprite.visible=false;scene.add(sprite);
  let ttl=0;
  return {
    show(b,player){
      if(ttl>.75)return false;
      ttl=1.1;
      sprite.position.set(b.doorX+b.sign*(b.inside(player.x,player.z)?-.24:.24),1.54,b.doorZ);
      return true;
    },
    update(dt){
      ttl=Math.max(0,ttl-dt);sprite.visible=ttl>0;
      sprite.position.y+=dt*.16;sprite.material.opacity=Math.min(.8,ttl*2);
    }
  };
}
