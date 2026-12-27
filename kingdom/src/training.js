import * as T from 'three';

export function trainingCamp(group,box,material){
  const oak=0x70482e, dark=0x452f25, straw=0xb88b4b, iron=0x434343;
  function board(x,z,title,lines){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=560;
    const c=canvas.getContext('2d');
    for(let i=0;i<5;i++){
      c.fillStyle=i%2?'#503521':'#462e1e';c.fillRect(0,i*112,1024,112);
      c.fillStyle='#291a11';c.fillRect(0,i*112,1024,5);
      for(let j=0;j<16;j++){
        c.strokeStyle='#a875452e';c.lineWidth=2;c.beginPath();
        const y=i*112+j*7;
        c.moveTo(0,y);c.bezierCurveTo(310,y+Math.sin(j)*20,640,y-16,1024,y);c.stroke();
      }
    }
    c.strokeStyle='#b8955d';c.lineWidth=4;c.strokeRect(15,15,994,530);
    c.fillStyle='#f6d490';c.textAlign='center';c.font='bold 58px Georgia';
    c.fillText(title,512,80,915);
    c.font='44px Georgia';c.fillStyle='#fff1d1';
    lines.forEach((line,i)=>c.fillText(line,512,182+110*i,925));
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
    const face=new T.Mesh(new T.PlaneGeometry(2.16,1.18),new T.MeshBasicMaterial({map}));
    face.rotation.y=Math.PI;face.position.set(x,1.48,z-.071);group.add(face);
    box(x,1.48,z,2.21,1.23,.13,dark,true);
    for(const s of [-1,1])box(x+s*.76,1,z+.09,.12,2.18,.14,oak,true);
  }
  board(2.55,18.4,'ARCHERY   ·   CONTROLLERS',[
    'Hold left grip. Pull with right grip.','Release, then grip Bow & Arrow.',
    'Pull the other trigger and draw back.','Release the drawing trigger to shoot.'
  ]);
  board(-2.55,18.4,'ARCHERY   ·   HANDS',[
    'Make a left fist. Pull with the right.','Open, then grab Bow & Arrow.',
    'Pinch at the string. Draw to your cheek.','Release your drawing hand to shoot.'
  ]);
  board(6.85,13.8,'01   /   FIELD INVENTORY',[
    'Hold a left fist or left grip.','Grab the far edge and pull to open.',
    'Release the right edge. Grab a card.','Release the left hand to close.'
  ]);
  board(-6.85,13.8,'02   /   THE FOLDED MAP',[
    'Grab the map with your right hand.','Grab the other coloured edge and spread.',
    'Release the left edge to refold.','Release the right to put it away.'
  ]);
  board(-10.8,18.4,'03   /   SWORD & SHIELD',[
    'Grip at your shoulder to draw or stow.','Raise your shield to soften a bite.',
    'Thrust forward to bash. Swing to strike.','Approach open, then grab to pass.'
  ]);
  board(10.8,18.4,'04   /   FIRELIGHT',[
    'Grab the torch. Pass it to either hand.','Carry it to a brass wall bracket.',
    'Interact at the ring to mount it.','Trigger or pinch the ring to retrieve it.'
  ]);
  function piece(geometry,color,x,y,z){
    const mesh=new T.Mesh(geometry,material(color));mesh.position.set(x,y,z);
    mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
  }
  for(const side of [-1,1]){
    const leg=piece(new T.BoxGeometry(.105,1.82,.11),oak,side*.39,.9,20.4);
    leg.rotation.z=side*.33;
    for(const x of [5,8.5]){
      box(x*side,1,21,.13,2,.15,oak,true);
      box(x*side,1.46,21,1.6,.12,.15,oak);
      piece(new T.CylinderGeometry(.26,.31,.82,9),straw,x*side,1.27,21);
      piece(new T.IcosahedronGeometry(.23,1),straw,x*side,1.93,21);
      for(const y of [1.04,1.58])piece(new T.CylinderGeometry(.305,.305,.05,10),dark,x*side,y,21);
    }
    for(let i=0;i<2;i++){
      const x=side*(11.5+i*.79);
      piece(new T.CylinderGeometry(.36,.36,1,12),oak,x,.5,21);
      for(const y of [.14,.84])piece(new T.CylinderGeometry(.37,.37,.07,12),iron,x,y,21);
      box(x,.45,21,.49,.85,.49,dark,true);
    }
  }
  box(0,.25,20.4,1.45,.5,.24,oak,true);
  [straw,0xf2e1b1,0x332923,0x295d7a,0xa53227,0xf9bd37].forEach((color,i)=>{
    const radius=[.98,.86,.71,.55,.38,.19][i];
    piece(new T.CylinderGeometry(radius,radius,i?.016:.16,48),color,0,1.56,20.25-(i?.08+i*.018:0)).rotation.x=Math.PI/2;
  });
  for(let i=-31;i<=31;i++){
    const x=i*.44,h=2.25+.17*Math.sin(i*33);
    if(Math.abs(x)>12.4)continue;
    box(x,h/2,23.2,.42,h,.17,i%2?oak:dark,true);
  }
  for(const y of [.42,1.74])box(0,y,23.04,25,.15,.12,oak);
  box(0,.009,10,4,.013,.08,straw);
  const banner=document.createElement('canvas');banner.width=1024;banner.height=144;
  const c=banner.getContext('2d');
  c.fillStyle='#183b39';c.fillRect(0,0,1024,144);c.strokeStyle='#d1ac65';c.lineWidth=7;c.strokeRect(7,7,1010,130);
  c.fillStyle='#ffe5ad';c.font='bold 84px Georgia';c.textAlign='center';c.fillText('TRAINING CAMP',512,103);
  const map=new T.CanvasTexture(banner);map.colorSpace=T.SRGBColorSpace;
  const header=new T.Mesh(new T.PlaneGeometry(5,.7),new T.MeshBasicMaterial({map}));
  header.position.set(0,3.26,22.93);header.rotation.y=Math.PI;group.add(header);
  for(const x of [-2.28,2.28])box(x,1.82,23.04,.15,3.64,.15,oak);
}
