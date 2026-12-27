import * as T from 'three';

// Measure the raised hand in the headset's horizontal frame, not world axes.
export function createWave(){
  const strokes={};
  let ready=0;
  const right=new T.Vector3(),rotation=new T.Quaternion(),offset=new T.Vector3();
  return {
    reset(){strokes.left=strokes.right=null;ready=0;},
    update(viewer,open,time){
      if(time<ready)return false;
      right.set(1,0,0).applyQuaternion(rotation.copy(viewer.transform.orientation));
      right.y=0;right.normalize();
      for(const side of ['left','right']){
        const point=open[side];
        if(!point||point.y<viewer.transform.position.y-.21){
          strokes[side]=null;continue;
        }
        const x=offset.copy(point).sub(viewer.transform.position).dot(right);
        const s=strokes[side];
        if(!s||time-s.start>1200||time-s.last>140){
          strokes[side]={start:time,last:time,edge:x,direction:0,turns:0};
          continue;
        }
        s.last=time;
        const dx=x-s.edge;
        if(Math.sign(dx)===s.direction){s.edge=x;continue;}
        if(Math.abs(dx)<.095)continue;
        if(s.direction)s.turns++;
        s.direction=Math.sign(dx);s.edge=x;
        if(s.turns>=2){
          strokes.left=strokes.right=null;
          ready=time+3000;
          return true;
        }
      }
      return false;
    }
  };
}

export const readingTime=text=>T.MathUtils.clamp(2+text.length*.057,4,12);

export function createSpeech(scene){
  const canvas=document.createElement('canvas');
  canvas.width=1280;canvas.height=448;
  const ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));
  sprite.visible=false;scene.add(sprite);
  let speaker,ttl=0;
  return {
    show(group,text){
      speaker=group;ttl=readingTime(text);
      ctx.clearRect(0,0,1280,448);
      ctx.font='bold 54px "Chalkboard SE", "Comic Sans MS", cursive';
      ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=8;
      ctx.strokeStyle='#35251b';ctx.fillStyle='#fff2c8';
      const lines=[];
      let line='';
      for(const word of text.split(/\s+/)){
        if(ctx.measureText(line+' '+word).width>1200&&line){lines.push(line);line='';}
        line+=(line?' ':'')+word;
      }
      lines.push(line);
      const spacing=Math.min(68,384/lines.length);
      lines.forEach((line,i)=>{
        const y=422-(lines.length-1-i)*spacing;
        ctx.strokeText(line,640,y,1210);ctx.fillText(line,640,y,1210);
      });
      map.needsUpdate=true;
    },
    update(dt,head,playing){
      ttl=Math.max(0,ttl-dt);
      sprite.visible=playing&&ttl>0&&speaker.visible;
      if(!sprite.visible)return;
      const distance=head.distanceTo(speaker.position);
      if(distance>6){ttl=0;sprite.visible=false;return;}
      const width=T.MathUtils.clamp(distance*.78,1.05,2.65);
      sprite.scale.set(width,width*.35,1);
      sprite.position.copy(speaker.position);
      sprite.position.y+=1.89+width*.175;
      sprite.material.opacity=.88*Math.min(1,ttl*2);
    }
  };
}
