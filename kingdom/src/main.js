import {createGauntlets} from './gauntlets.js';
import {createAdventure} from './adventure.js';
import { gripPose, loadArmoury, drawPose } from './xr-armoury.js';
import * as THREE from 'three';
import { arrowImpacts } from './arrow-impacts.js';
import { createCourtyard } from './world.js';
import { MoveMode, readInputBalls, WALK_SPEED, SPRINT_MULTIPLIER } from './prayer-travel.js';
import { createMotionDisplay } from './motion-display.js';
import { stickAxis, buttonLabels, TurnControl } from './vr-controls.js';
import { createVrDiagnostics } from './vr-diagnostics.js';
import { createTouchControls } from './touch-controls.js';
import { DoubleTapDetector, updateSprintLock, toggleSprintLock, isSprintActive } from './keyboard-controls.js';
import { updateFistGesture, inventoryFacing, supportGrip } from './hand-weapon-gestures.js';
import { HandFlickDetector } from './hand-motion.js';
import { aimedVelocity, getBowDrawProfile, getBowWobble } from './bow-draw.js';
import { createWeaponState, toggleLeftWeapon as toggleLeftWeaponState,
  toggleRightWeapon as toggleRightWeaponState, weaponPresentation, consumeEquippedArrow } from './weapons.js';
import './style.css';

const $ = (id) => document.getElementById(id);
for (const label of document.querySelectorAll('.app-version')) label.textContent=`v${__APP_VERSION__}`;
for (const button of document.querySelectorAll('.app-refresh')) {
  button.addEventListener('click',() => window.location.reload());
}
const turnControl = new TurnControl();
const seatedOption = $('seated-mode');
try { seatedOption.checked = localStorage.getItem('lost-kingdom-seated') === 'true'; } catch {}
seatedOption.addEventListener('change', () => {
  try { localStorage.setItem('lost-kingdom-seated', String(seatedOption.checked)); } catch {}
});
const turnOption=$('turn-mode');
try {
  const saved=localStorage.getItem('lost-kingdom-turn');
  if (saved==='smooth' || saved==='snap') turnOption.value=saved;
} catch {}
turnOption.addEventListener('change', () => {
  try { localStorage.setItem('lost-kingdom-turn',turnOption.value); } catch {}
  turnControl.reset();
});
function viewportSize() {
  const viewport=window.visualViewport;
  return {width:viewport?.width || innerWidth,height:viewport?.height || innerHeight};
}
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb8c9cd);
scene.fog = new THREE.Fog(0xb8c9cd, 29, 216);
const initialViewport=viewportSize();
const camera = new THREE.PerspectiveCamera(70, initialViewport.width/initialViewport.height, .05, 360);
camera.rotation.order = 'YXZ';
const rig = new THREE.Group();
scene.add(rig); rig.add(camera);
camera.position.y = 1.65;
rig.position.z = -21.85;
const safeOption=$('vr-safe-mode');
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(initialViewport.width, initialViewport.height);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFramebufferScaleFactor(safeOption.checked ? .75 : .85);
safeOption.addEventListener('change', () => renderer.xr.setFramebufferScaleFactor(safeOption.checked ? .75 : .85));
$('viewport').appendChild(renderer.domElement);
const world = createCourtyard(scene);
const skyGeometry=new THREE.SphereGeometry(327,48,32);
const skyColors=[], horizon=new THREE.Color(0xc9d1ca), zenith=new THREE.Color(0x5088b8);
for (let i=0;i<skyGeometry.attributes.position.count;i++) {
  const y=skyGeometry.attributes.position.getY(i)/327;
  const color=horizon.clone().lerp(zenith,THREE.MathUtils.smoothstep(y,0,.85));
  skyColors.push(color.r,color.g,color.b);
}
skyGeometry.setAttribute('color',new THREE.Float32BufferAttribute(skyColors,3));
const sky=new THREE.Mesh(skyGeometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,depthWrite:false,fog:false}));
sky.renderOrder=-100; scene.add(sky);
const vrDiagnostic=createVrDiagnostics(rig);
const fallbackScene=new THREE.Scene(); fallbackScene.background=new THREE.Color(0x20333a);
const fallbackRig=new THREE.Group(); fallbackScene.add(fallbackRig);
const fallbackCamera=new THREE.PerspectiveCamera(70,1,.05,200); fallbackRig.add(fallbackCamera);
const fallbackDiagnostic=createVrDiagnostics(fallbackRig);
let xrInputError=null, xrRenderError=null, noPoseSince=null;
renderer.debug.onShaderError=(gl,program,vertex,fragment) => {
  const detail=[gl.getProgramInfoLog(program),gl.getShaderInfoLog(vertex),gl.getShaderInfoLog(fragment)].filter(Boolean).join('\n');
  console.error('Courtyard shader failed',detail);
  if (renderer.xr.isPresenting) xrRenderError=new Error(detail || 'Shader compilation failed');
};
function refreshMaterials(root) {
  root.traverse(object => {
    if (!object.material) return;
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.needsUpdate=true;
  });
}

const vrButton=document.createElement('button');
vrButton.textContent='Enter VR'; vrButton.disabled=true; $('vr-entry').appendChild(vrButton);
vrButton.addEventListener('click',async () => {
  vrButton.disabled=true;
  let session;
  try {
    session=await navigator.xr.requestSession('immersive-vr',{
      requiredFeatures:['local-floor'], optionalFeatures:['hand-tracking','layers']
    });
    session.addEventListener('end',() => { vrButton.disabled=false; },{once:true});
    await renderer.xr.setSession(session);
  } catch (error) {
    console.error('VR session could not start',error);
    if (session) await session.end().catch(() => {});
    vrButton.disabled=false;
    $('xr-note').textContent=`VR could not start: ${error.message || error.name}. Check headset permissions and retry.`;
  }
});
if (navigator.xr) {
  navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
    if (supported) {
      vrButton.disabled=false;
      $('vr-settings').hidden=false; $('vr-entry').hidden=false;
      $('start-desktop').textContent='Desktop preview';
      $('xr-note').textContent='Select Enter VR for headset controls.';
    }
  }).catch(() => {});
}

let desktop = false, pitch = 0, yaw = 0, verticalSpeed = 0, grounded = true;
let bodyY = 0, seatOffset = 0, seatCalibrated = false, crouched = false, crouchDepth = 0;
let lastX=false,lastY=false,lastB=false,lastJump=false,lastCrouch=false,lastSprintClick=false;
let lastLeftTrigger=false,lastRightTrigger=false,held=false;
let heldBy = null, orbVelocity = new THREE.Vector3(), heldVelocity = new THREE.Vector3(), lastHeldPosition = null;
const touchAvailable=navigator.maxTouchPoints>0 || window.matchMedia?.('(pointer: coarse)').matches ||
  new URLSearchParams(window.location.search).get('touch')==='1';
document.body.classList.toggle('touch-device',!!touchAvailable);
const phone=navigator.userAgentData?.mobile ?? /iPhone|iPod|Android.*Mobile/i.test(navigator.userAgent);
document.body.classList.toggle('phone',phone);
let touchControls=null;
const keys = new Set();
const head = new THREE.Vector3(), forward = new THREE.Vector3(), right = new THREE.Vector3();
const q = new THREE.Quaternion(), temp = new THREE.Vector3(), hand = new THREE.Vector3();
const weaponPoseQ=new THREE.Quaternion(), weaponAim=new THREE.Vector3(), bowRightWorld=new THREE.Vector3();
const jumpMomentum=new THREE.Vector3();
const up = new THREE.Vector3(0,1,0);
let lastHead = null;
const moveMode = new MoveMode();
const motionDisplay = createMotionDisplay(rig);
const handMarkers = {};
const handPinched = { left:false, right:false };
const handFistHeld = { left:false, right:false };
const handWeaponHeld = { left:false, right:false };
let palmInventory=false, inventoryHover=-1, inventorySelection=-1, inventoryLastPointAt=-Infinity;
let handCrouchGestureUntil=0;
const handFlickDetector=new HandFlickDetector();
let sprintLocked=false;
const keyboardSprintTaps=new DoubleTapDetector();
const weaponState=createWeaponState();
let slashStarted=-Infinity;
const openSince={left:0,right:0};
let activeWeaponAction=null, activeWeaponOwner=null, bowDrawStartedAt=0, bowBashStartedAt=0, shieldBashStartedAt=0, bowMisfireTriggered=false;
let bowArrowNocked=false;
const flyingArrows=[];
const gauntlets=createGauntlets(rig,camera);
const showHands=$('show-hands');
const adventure=createAdventure(scene,rig,world,()=>{
  rig.position.x-=head.x; rig.position.z+=-21.85-head.z;
  head.x=0;head.z=-21.85;lastHead=null;
  verticalSpeed=bodyY=crouchDepth=0; grounded=true;crouched=sprintLocked=false;
  keys.clear();jumpMomentum.setScalar(0);
  if(held)drop();
},()=>weaponState.shield);
const stepArrow=arrowImpacts(world.surfaces,adventure.hit);
for (const side of ['left','right']) {
  const marker=new THREE.Object3D();
  marker.visible=false; rig.add(marker); handMarkers[side]=marker;
}
function resetHands() {
  swordSupport=null;
  if (palmInventory) setPanelVisible(false);
  moveMode.reset(); turnControl.reset(); motionDisplay.hide();
  handFlickDetector.reset(); palmInventory=false; inventoryLastPointAt=-Infinity; handCrouchGestureUntil=0; setInventoryHover(-1);
  for (const side of ['left','right']) {
    const marker=handMarkers[side]; marker.visible=false; handPinched[side]=false;
    handFistHeld[side]=false; openSince[side]=0;
    handWeaponHeld[side]=false;
    if (heldBy===marker) drop();
  }
  activeWeaponAction=null; activeWeaponOwner=null; bowArrowNocked=false;
  const bow=weaponModels.left.hand.bow;
  if (bow.userData.string) bow.userData.string.position.z=0;
}
function handHasWeapon(side) {
  return side==='left'
    ? weaponState.set==='bow' && weaponState.bow || weaponState.set==='sword' && weaponState.shield
    : weaponState.set==='bow' && weaponState.arrow || weaponState.set==='sword' && weaponState.sword;
}
function equipHandWeapon(side,marker) {
  if (side==='right' && weaponState.bow) return;
  if (handHasWeapon(side)) return;
  if (side==='left') toggleLeftWeapon(); else toggleRightWeapon();
}
function stowHandWeapon(side,marker) {
  if (side==='left' && activeWeaponAction==='bow-draw') {
    cancelDraw();
    if (weaponState.arrow) toggleRightWeapon();
  }
  if (activeWeaponOwner===marker) endInteraction(marker);
  if (!handHasWeapon(side)) return;
  if (side==='left') toggleLeftWeapon(); else toggleRightWeapon();
}
let swordSupport=null;
function updateSwordSupport(hands) {
  const sword=weaponModels.right.hand.sword;

  if (!hands.left || !hands.right || !weaponState.sword || statusPanel.visible ||
      hands.left.gesture==='PINCH' || hands.left.gesture==='POINT' || hands.right.open || heldBy===handMarkers.left) {
    swordSupport=null; return;
  }
  const offset=hands.left.center.clone().sub(handMarkers.right.position)
    .applyQuaternion(handMarkers.right.quaternion.clone().invert());
  const local=offset.clone().applyQuaternion(sword.quaternion.clone().invert());
  swordSupport=supportGrip(local,swordSupport,hands.left.open && hands.left.gesture==='OPEN');
  if (!swordSupport) return;
  if (weaponState.shield) toggleLeftWeapon();

}
function updateHandMarkers(hands, travelling) {
  for (const side of ['left','right']) {
    const marker=handMarkers[side], hand=hands[side];
    marker.visible=!!hand;
    if (hand) {
      gripPose(marker,hand,true);
    }
  }
  updateSwordSupport(hands);
  let currentHover=-1;
  if (statusPanel.visible) {
    const now=performance.now();
    for (const side of ['left','right']) {
      const hand=hands[side];
      if (hand && side==='right') {
        const hit=inventoryItemAtHand(hand,side);
        if (hit>=0) { currentHover=hit; inventoryLastPointAt=now; }
      }
    }
    // Keep the pointed item available briefly as the player changes that hand to pinch it.
    if (currentHover<0 && now-inventoryLastPointAt<400) {
      currentHover=inventoryHover;
    }
  }
  setInventoryHover(currentHover);
  for (const side of ['left','right']) {
    const marker=handMarkers[side], hand=hands[side];
    if (!hand) {
      handPinched[side]=false;
      if (activeWeaponAction==='bow-draw' && activeWeaponOwner===handMarkers.right) cancelDraw();
      if (handWeaponHeld[side]) stowHandWeapon(side,marker);
      handWeaponHeld[side]=false;
      const fist=updateFistGesture(handFistHeld[side],null);
      handFistHeld[side]=fist.held;
      if (fist.released) endInteraction(marker);
      if (heldBy===marker) drop();
      continue;
    }
    if (statusPanel.visible) {
      if (side==='right' && weaponState.arrow) toggleRightWeapon();
      if (handHasWeapon(side) && (hand.gesture==='OPEN' || hand.gesture==='PINCH')) stowHandWeapon(side,marker);
      if (side==='right' && hand.gesture==='PINCH' && !handPinched.right && inventoryHover>=0) {
        inventorySelection=inventoryHover; drawPanel();
      }
      handPinched[side]=hand.gesture==='PINCH';
      handFistHeld[side]=false;
      if (heldBy===marker) drop();
      continue;
    }
    const fist=updateFistGesture(handFistHeld[side],hand.gesture);
    handFistHeld[side]=fist.held;
    const pinch=hand.gesture==='PINCH' || (handPinched[side] && hand.pinchDistance<.045);
    if(pinch && !handPinched[side] && !travelling && !held){
      const target=adventure.near(marker.getWorldPosition(temp),null);
      if(target){target.interact(marker);handPinched[side]=true;continue;}
    }
    if (side==='right' && weaponState.bow) {
      openSince.right=0;
      if (pinch && hand.pinchPoint) marker.position.copy(hand.pinchPoint);
      if (pinch && !handPinched.right && !activeWeaponAction) {
        if (heldBy===marker) drop();
        if (!weaponState.arrow) toggleRightWeapon();
        startWeaponAction('right',marker);
      }
      if (!pinch && handPinched.right) {
        endInteraction(marker);
        if (weaponState.arrow) toggleRightWeapon();
      }
      handPinched.right=pinch;
      handWeaponHeld.right=weaponState.arrow;
      continue;
    }
    if (side==='left' && swordSupport) {
      handPinched.left=false; handWeaponHeld.left=false; continue;
    }
    if (fist.pressed) equipHandWeapon(side,marker);
    if (fist.released) endInteraction(marker);
    // Ignore brief OPEN frames as the index finger straightens.
    const now=performance.now();
    if (hand.gesture!=='OPEN') openSince[side]=0;
    else if (!openSince[side]) openSince[side]=now;
    const opening=openSince[side] && now-openSince[side]>=180;
    if ((opening || hand.gesture==='PINCH') && handHasWeapon(side)) stowHandWeapon(side,marker);
    handWeaponHeld[side]=handHasWeapon(side);
    if (pinch && !handPinched[side] && !travelling) {
      beginInteraction(side,marker,() => {
          marker.getWorldPosition(temp);
          interactAtHand(temp,marker);
        });
    }
    if (!pinch && handPinched[side]) endInteraction(marker);
    if (!pinch && handPinched[side] && heldBy===marker) drop(true);
    handPinched[side]=pinch;
  }

}

// The status panel is visible in both desktop and immersive modes.
const panelCanvas = document.createElement('canvas'); panelCanvas.width=512; panelCanvas.height=256;
const panelContext = panelCanvas.getContext('2d');
const panelTexture = new THREE.CanvasTexture(panelCanvas); panelTexture.colorSpace = THREE.SRGBColorSpace;
const statusPanel = new THREE.Mesh(new THREE.PlaneGeometry(.8,.4), new THREE.MeshBasicMaterial({map:panelTexture, side:THREE.DoubleSide}));
statusPanel.visible=false; camera.add(statusPanel);
const inventoryItems=['Bow','Arrow ×∞','Sword','Practice Orb'];
const inventoryRaycaster=new THREE.Raycaster();
const inventoryOrigin=new THREE.Vector3(), inventoryDirection=new THREE.Vector3();
function drawPanel() {
  const c=panelContext;
  c.fillStyle='#203332'; c.fillRect(0,0,512,256);
  c.strokeStyle='#bda675'; c.lineWidth=8; c.strokeRect(8,8,496,240);
  c.textAlign='center'; c.fillStyle='#f1dfb6'; c.font='32px Georgia'; c.fillText('Field inventory',256,52);
  inventoryItems.forEach((item,index)=>{
    const x=20+index*120, y=82, selected=index===inventorySelection, hovered=index===inventoryHover;
    c.fillStyle=selected ? '#b99a59' : hovered ? '#397e70' : '#294641';
    c.beginPath(); c.roundRect(x,y,112,90,12); c.fill();
    c.strokeStyle=selected ? '#f4d48a' : hovered ? '#b7e7bf' : '#789087'; c.lineWidth=hovered||selected ? 5 : 2;
    c.stroke(); c.fillStyle='#fff4d5'; c.font='bold 19px system-ui'; c.fillText(item,x+56,y+49,100);
  });
  c.fillStyle='#e8ddc1'; c.font='17px system-ui';
  c.fillText(inventorySelection>=0 ? `Selected: ${inventoryItems[inventorySelection]}` : 'Tap a card or point and pinch',256,204);
  c.fillText(palmInventory ? 'Turn your left palm away to close' : 'Inventory · toggle to close',256,232); panelTexture.needsUpdate=true;
}
function togglePanel() {
  setPanelVisible(!statusPanel.visible);
}
function setPanelVisible(visible) {
  camera.add(statusPanel); statusPanel.scale.setScalar(1);
  statusPanel.visible=visible;
  inventoryLastPointAt=-Infinity; inventoryHover=-1;
  if (visible) {
    drawPanel(); statusPanel.position.set(0,-.15,-1.6); statusPanel.rotation.set(0,0,0);
  }
}
function setInventoryHover(index) {
  if (inventoryHover===index) return;
  inventoryHover=index; if (statusPanel.visible) drawPanel();
}
function inventoryItemAtHand(hand,side) {
  if (!statusPanel.visible || !hand.pointDirection) return -1;
  statusPanel.updateWorldMatrix(true,false);
  if (hand.indexTip) rig.localToWorld(inventoryOrigin.copy(hand.indexTip));
  else handMarkers[side].getWorldPosition(inventoryOrigin);
  const tip=statusPanel.worldToLocal(inventoryOrigin.clone());
  const card=inventoryCard(tip);
  if (Math.abs(tip.z)<.05 && card>=0) {
    if (lastTap!==card) { inventorySelection=card; drawPanel(); }
    lastTap=card; return card;
  }
  if (Math.abs(tip.z)>.09) lastTap=-1;
  if (hand.gesture!=='POINT') return -1;
  inventoryDirection.copy(hand.pointDirection).applyQuaternion(rig.quaternion).normalize();
  inventoryRaycaster.set(inventoryOrigin,inventoryDirection);
  const hit=inventoryRaycaster.intersectObject(statusPanel,false)[0];
  if (!hit) return -1;
  const local=statusPanel.worldToLocal(hit.point.clone());
  return inventoryCard(local);
}
function inventoryCard(local) {
  const x=(local.x+.4)/.8*512, y=(.2-local.y)/.4*256;
  if (y<78 || y>176) return -1;
  const index=Math.floor((x-20)/120);
  return index>=0 && index<inventoryItems.length && x>=20+index*120 && x<=132+index*120 ? index : -1;
}
let palmLastSeen=-Infinity, lastTap=-1;
function updatePalmInventory(hands,pose) {
  const left=hands.left, now=performance.now();
  const eye=new THREE.Vector3().copy(pose.transform.position);
  if (inventoryFacing(hands,eye,palmInventory)) {
    palmLastSeen=now;
    if (!palmInventory) {
      palmInventory=true;
      if (activeWeaponAction==='bow-draw') cancelDraw();
      setPanelVisible(true);
      rig.add(statusPanel);
      statusPanel.scale.setScalar(.48);
      statusPanel.quaternion.copy(pose.transform.orientation);
      statusPanel.position.set(.17,.06,.035).applyQuaternion(statusPanel.quaternion).add(left.center);
    }
  } else if (palmInventory && now-palmLastSeen>280) {
    palmInventory=false; lastTap=-1; setPanelVisible(false);
  }
}
function showPlay(active, xr=false) {
  if (!active) { sprintLocked=false; keyboardSprintTaps.reset(); }
  syncDesktopWeaponMeshes(); syncDesktopAimWeapons();
  $('welcome').hidden=active; $('hud').hidden=!active || xr;
  const touchPlaying=!!(active && !xr);
  document.body.classList.toggle('touch-playing',touchPlaying);
  touchControls?.setVisible(touchPlaying);
}
function jump(direction=null) {
  if (!grounded) return;
  crouched=false; verticalSpeed=4.2; grounded=false;
  jumpMomentum.set(0,0,0);
  if (direction?.lengthSq()>.01) jumpMomentum.copy(direction).normalize().multiplyScalar(3.2);
}
function toggleCrouch() {
  if (!grounded) return;
  if (crouched && world.blocked(head.x,head.z,bodyY,.27,1.65)) return;
  crouched=!crouched;
  if (crouched && desktop) {
    sprintLocked=false; keyboardSprintTaps.reset();
    keys.delete('ShiftLeft'); keys.delete('ShiftRight');
  }
}
let menuPaused=false;
function pauseDesktop() {
  if (!desktop) return;
  menuPaused=true;
  desktop=false;
  keys.clear();
  statusPanel.visible=false;
  if (activeWeaponAction==='bow-draw') cancelDraw();
  activeWeaponAction=activeWeaponOwner=null;
  $('start-desktop').textContent='Resume';
  $('error').hidden=true;
  showPlay(false);
}
function enterDesktop() {
  desktop=true;
  if (!menuPaused) clearWeapons();
  menuPaused=false;
  showPlay(true);
  syncWeaponState();
}
$('start-desktop').addEventListener('click',enterDesktop);
// Wait for the complete click so dismissing the notice cannot also shoot or interact.
$('app').addEventListener('click',event => {
  if ($('welcome').contains(event.target) || $('touch-menu').contains(event.target)) return;
  if (menuPaused && !renderer.xr.isPresenting) enterDesktop();
});
renderer.domElement.addEventListener('pointerdown', event => {
  if (desktop && !renderer.xr.isPresenting && event.pointerType==='mouse') {
    touchControls.flashAction('interact',240,'right'); beginInteraction('right','desktop-mouse');
  }
});
document.addEventListener('pointerup', event => {
  if (event.pointerType==='mouse') endInteraction('desktop-mouse');
});
document.addEventListener('pointercancel', () => endInteraction('desktop-mouse'));
renderer.domElement.addEventListener('lostpointercapture', () => endInteraction('desktop-mouse'));
renderer.domElement.addEventListener('webglcontextlost',() => {
  $('error').hidden=false;
  $('error').textContent='Graphics context lost. Exit VR and reload the page.';
  renderer.xr.getSession()?.end().catch(() => {});
});
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement) $('error').hidden=true;
  if (touchAvailable && !document.pointerLockElement) return;
  if (!document.pointerLockElement && !renderer.xr.isPresenting) {
    pauseDesktop();
  }
});
function desktopLook(dx,dy) {
  yaw-=dx*.002; pitch=THREE.MathUtils.clamp(pitch-dy*.002,-1.45,1.45);
  rig.rotation.y=yaw; camera.rotation.set(pitch,0,0);
}
let lookIndicatorTimer=null;
function indicateLook(dx,dy) {
  touchControls?.setStickIndicator('right',THREE.MathUtils.clamp(dx/40,-1,1),THREE.MathUtils.clamp(dy/40,-1,1));
  clearTimeout(lookIndicatorTimer);
  lookIndicatorTimer=setTimeout(() => touchControls?.setStickIndicator('right',0,0),180);
}
document.addEventListener('mousemove', (e) => {
  if (!desktop || renderer.xr.isPresenting || document.pointerLockElement!==renderer.domElement) return;
  desktopLook(e.movementX,e.movementY); indicateLook(e.movementX,e.movementY);
});
document.addEventListener('keydown', (e) => {
  if (menuPaused && e.code==='Escape' && !e.repeat) { enterDesktop(); return; }
  if (!desktop || renderer.xr.isPresenting) return;
  if (e.code==='Escape' && !document.pointerLockElement) {
    pauseDesktop(); return;
  }
  if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  if (e.code==='ShiftLeft' || e.code==='ShiftRight') {
    if (crouched) toggleCrouch();
    const wasLocked=sprintLocked;
    sprintLocked=updateSprintLock(sprintLocked,keyboardSprintTaps,e.timeStamp);
    if (wasLocked) keys.delete(e.code);
  }
  if (e.code==='Space') { jump(); touchControls.flashAction('jump'); }
  if (e.code==='KeyC') toggleCrouch();
  if (e.code==='KeyQ') { touchControls.flashAction('interact',240,'left'); beginInteraction('left','keyboard-left'); }
  if (e.code==='KeyE') { touchControls.flashAction('interact',240,'right'); beginInteraction('right','keyboard-right'); }
  if (e.code==='KeyI') togglePanel();
  if (e.code==='Digit1' || e.code==='Numpad1') toggleLeftWeapon();
  if (e.code==='Digit2' || e.code==='Numpad2') toggleRightWeapon();
});
document.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code==='KeyQ') endInteraction('keyboard-left');
  if (e.code==='KeyE') endInteraction('keyboard-right');
});
window.addEventListener('blur', () => {
  endInteraction('keyboard-left'); endInteraction('keyboard-right'); endInteraction('desktop-mouse');
  keys.clear(); sprintLocked=false; keyboardSprintTaps.reset(); touchControls?.reset(); syncWeaponState();
});
touchControls=createTouchControls($('touch-controls'),renderer.domElement,{
  onLook(dx,dy) { desktopLook(dx,dy); indicateLook(dx,dy); },
  onAction(action,pressed,handSide) {
    if (action==='sprint') { if (pressed && crouched) toggleCrouch(); sprintLocked=pressed && !crouched; return; }
    if (action==='inventory') { setPanelVisible(pressed); return; }
    if (action==='crouch') {
      if (crouched!==pressed) toggleCrouch();
      return;
    }
    if (action==='interact') {
      const side=handSide==='left' ? 'left' : 'right', owner=`touch-${side}`;
      if (pressed) { touchControls.flashAction('interact',240,side); beginInteraction(side,owner); }
      else endInteraction(owner);
      return;
    }
    if (!pressed) return;
    if (action==='jump') jump();
    if (action==='weapon-left') toggleLeftWeapon();
    if (action==='weapon-right') toggleRightWeapon();
  }
});
touchControls.setWeaponState(weaponPresentation(weaponState));

$('touch-menu').addEventListener('click',pauseDesktop);

renderer.xr.addEventListener('sessionstart', () => {
  menuPaused=false;
  $('start-desktop').textContent='Desktop preview';
  if (heldBy==='desktop') drop();
  desktop=false; keys.clear(); sprintLocked=false; keyboardSprintTaps.reset();
  clearWeapons();
  handFistHeld.left=handFistHeld.right=false; bowArrowNocked=false;
  lastX=lastY=lastB=lastJump=lastCrouch=lastSprintClick=lastLeftTrigger=lastRightTrigger=false; pitch=0; camera.position.set(0,0,0); camera.rotation.set(0,0,0);
  seatOffset=0; seatCalibrated=false; crouched=false; crouchDepth=0; statusPanel.visible=false;
  rig.position.y=bodyY;
  verticalSpeed=0; lastHead=null; resetHands(); showPlay(true,true);
  xrInputError=null; xrRenderError=null; noPoseSince=null;
  renderer.shadowMap.enabled=!safeOption.checked;
  renderer.shadowMap.needsUpdate=true;
  refreshMaterials(scene);
  const session=renderer.xr.getSession();
  const rates=Array.from(session?.supportedFrameRates ?? []);
  const target=rates.find(rate => Math.abs(rate-90)<.1) ?? rates.find(rate => Math.abs(rate-72)<.1);
  if (target && session.updateTargetFrameRate) session.updateTargetFrameRate(target).catch(() => {});
});
renderer.xr.addEventListener('sessionend', () => {
  camera.position.set(0,1.65,0); camera.rotation.set(pitch,0,0);
  yaw=rig.rotation.y; turnControl.reset(); lastX=lastY=lastB=lastJump=lastCrouch=lastSprintClick=lastLeftTrigger=lastRightTrigger=false;
  seatOffset=0; seatCalibrated=false; crouched=false; crouchDepth=0; rig.position.y=bodyY;
  lastHead=null; resetHands(); if (held) drop();
  showPlay(false); desktop=false;
  renderer.shadowMap.enabled=true; renderer.shadowMap.needsUpdate=true;
  refreshMaterials(scene);
  vrDiagnostic.update(null,[]); fallbackDiagnostic.update(null,[]);
});

function beginGrab(owner) {
  if (held) return;
  held=true; heldBy=owner; orbVelocity.set(0,0,0); heldVelocity.set(0,0,0);
  lastHeldPosition=world.orb.position.clone();
  if (owner!=='desktop') owner.getWorldPosition(lastHeldPosition);
}
function tryGrab(position, owner) {
  if (held) return;
  if (position.distanceTo(world.orb.position)<.5) beginGrab(owner);
}
function drop(thrown=false) {
  held=false; heldBy=null;
  orbVelocity.set(0,0,0);
  if (thrown && heldVelocity.length()>.75) orbVelocity.copy(heldVelocity).clampLength(0,8);
  heldVelocity.set(0,0,0); lastHeldPosition=null;
}
function orbInView() {
  return crosshairTarget()?.kind==='orb';
}
function crosshairTarget() {
  if (held && heldBy==='desktop') return {kind:'orb',label:'Throw orb (E)'};
  camera.getWorldDirection(temp);
  const nearby=adventure.near(head,temp);
  if(nearby)return nearby;
  const targets=[
    {kind:'orb',position:world.orb.position,max:2.5,radius:.28,label:'Pick up Orb (E)'},
    {kind:'beacon',position:new THREE.Vector3(0,1.45,-10),max:4,radius:.42,label:'Change beacon light (E)'}
  ];
  return targets.map(target=>{
    const offset=target.position.clone().sub(head), distance=offset.dot(temp);
    return {...target,along:distance,miss:offset.addScaledVector(temp,-distance).length()};
  }).filter(target=>target.along>.1 && target.along<target.max && target.miss<target.radius)
    .sort((a,b)=>a.along-b.along)[0] ?? null;
}
function interact() {
  if (renderer.xr.isPresenting) return;
  if (held && heldBy==='desktop') {
    camera.getWorldDirection(hand); held=false; heldBy=null;
    orbVelocity.copy(hand).multiplyScalar(5.5); orbVelocity.y+=1.35;
    heldVelocity.set(0,0,0); lastHeldPosition=null; return;
  }
  const target=crosshairTarget();
  if (target?.interact) target.interact();
  else if (target?.kind==='beacon') world.toggleBeacon();
  else if (target?.kind==='orb') {
    beginGrab('desktop');
  }
}
function interactAtHand(position,owner) {
  if (held) return;
  const nearby=adventure.near(position,null);
  if(nearby) nearby.interact(owner);
  else if (position.distanceTo(world.orb.position)<.5) tryGrab(position,owner);
  else if (position.distanceTo(new THREE.Vector3(0,1.45,-10))<.75) world.toggleBeacon();
}
function createArrowProjectile(owner,direction) {
  const group=new THREE.Group();
  const model=weaponModels.right.hand.arrow.children[0];
  const shared=model?.name==='Arrow';
  if (shared) group.add(model.clone()); else addArrowGeometry(group);
  scene.add(group);
  if (desktop && !renderer.xr.isPresenting) desktopAimArrow.getWorldPosition(group.position);
  else if (owner && typeof owner.getWorldPosition==='function') owner.getWorldPosition(group.position);
  else camera.localToWorld(group.position.set(.3,-.3,-.62));
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction);
  return {group,shared,velocity:direction.clone(),age:0};
}
function fireArrow(owner) {
  const duration=renderer.xr.isPresenting ? physicalDraw*.9 : Math.max(0,(performance.now()-bowDrawStartedAt)/1000);
  const profile=getBowDrawProfile(duration), wobble=getBowWobble(duration);
  if (!consumeEquippedArrow(weaponState)) { syncWeaponState(); return; }
  const cameraRotation=camera.getWorldQuaternion(new THREE.Quaternion());
  const shotDirection=camera.getWorldDirection(new THREE.Vector3()).normalize();
  const cameraRight=new THREE.Vector3(1,0,0).applyQuaternion(cameraRotation);
  const cameraUp=new THREE.Vector3(0,1,0).applyQuaternion(cameraRotation);
  const missX=profile.misfire ? .18+Math.sin(duration*17)*.12 : 0;
  const missY=profile.misfire ? -.14+Math.cos(duration*13)*.1 : 0;
  const lightDrawLob=(1-profile.draw)*.36;
  shotDirection.addScaledVector(cameraRight,wobble.x+missX).addScaledVector(cameraUp,lightDrawLob+wobble.y+missY).normalize();
  if (renderer.xr.isPresenting) shotDirection.copy(physicalAim);
  const projectile=createArrowProjectile(owner,shotDirection);
  if (renderer.xr.isPresenting) projectile.group.position.copy(physicalOrigin);
  projectile.velocity.multiplyScalar(profile.speed);
  if (!renderer.xr.isPresenting) {
    projectile.velocity.y+=.25;
    if (profile.draw>=1 && !profile.overdraw) {
      const sight=new THREE.Raycaster();
      sight.setFromCamera(new THREE.Vector2(),camera);
      const hit=sight.intersectObjects(world.surfaces,false)[0];
      if (hit) projectile.velocity.copy(aimedVelocity(projectile.group.position,hit.point,profile.speed,projectile.shared ? .85 : 1.04));
    }
  }
  flyingArrows.push(projectile); syncWeaponState();
}
function startWeaponAction(handSide,owner) {
  if (activeWeaponAction) return false;
  let action=null;
  if (weaponState.set==='bow' && weaponState.bow && handSide==='left') action='bow-bash';
  else if (weaponState.set==='bow' && weaponState.bow && weaponState.arrow && handSide==='right') action='bow-draw';
  else if (weaponState.set==='sword' && handSide==='left' && weaponState.shield) action='shield-bash';
  else if (weaponState.set==='sword' && handSide==='right' && weaponState.sword) action='sword-slash';
  if (!action) return false;
  activeWeaponAction=action; activeWeaponOwner=owner;
  if (action==='bow-draw') { bowDrawStartedAt=performance.now(); bowArrowNocked=!renderer.xr.isPresenting; physicalDraw=0; bowMisfireTriggered=false; }
  if (action==='bow-bash') { bowBashStartedAt=performance.now(); }
  if (action==='shield-bash') { shieldBashStartedAt=performance.now(); }
  if (action==='sword-slash') slashStarted=performance.now();
  if (action!=='bow-draw') adventure.melee(head,forward,action==='sword-slash');
  return true;
}
function beginInteraction(handSide='right',owner='desktop',fallback=interact) {
  if (desktop && !held && !renderer.xr.isPresenting) {
    const target=crosshairTarget();
    if(target?.interact){target.interact();return;}
  }
  if (!startWeaponAction(handSide,owner)) fallback();
}
function endInteraction(owner='desktop') {
  if (!activeWeaponAction || activeWeaponOwner!==owner) return;
  const action=activeWeaponAction; activeWeaponAction=null; activeWeaponOwner=null;
  if (action==='bow-draw') {
    if (!renderer.xr.isPresenting || (bowArrowNocked && physicalDraw>.045)) fireArrow(owner);
    if (owner===grips[1] && weaponState.arrow) toggleRightWeapon();
    bowArrowNocked=false;
    const bow=weaponModels.left.hand.bow;
    bow.userData.string?.userData.setDraw(0);
  }
}
const grips = [0,1].map((i) => {
  const grip=renderer.xr.getControllerGrip(i); rig.add(grip);
  grip.addEventListener('squeezestart', () => {
    grip.getWorldPosition(hand); interactAtHand(hand,grip);
  });
  grip.addEventListener('squeezeend', () => { if (heldBy===grip) drop(true); });
  return grip;
});
const weaponMaterials={
  wood:new THREE.MeshStandardMaterial({color:0x74482f,roughness:.62}),
  string:new THREE.MeshStandardMaterial({color:0xd8d0b9,roughness:.9}),
  steel:new THREE.MeshStandardMaterial({color:0xaab7c1,metalness:.65,roughness:.28}),
  leather:new THREE.MeshStandardMaterial({color:0x503248,roughness:.75}),
  shield:new THREE.MeshStandardMaterial({color:0x704057,metalness:.3,roughness:.42})
};
function addArrowGeometry(group) {
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.9,6),weaponMaterials.wood); shaft.position.y=.45;
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.028,.14,6),weaponMaterials.steel); tip.position.y=.97;
  group.add(shaft,tip);
  for (let i=0;i<3;i++) {
    const feather=new THREE.Mesh(new THREE.BoxGeometry(.006,.105,.028),weaponMaterials.leather);
    feather.position.y=.085; feather.rotation.y=i*Math.PI/3;
    group.add(feather);
  }
}
function makeWeaponProp(parent,type) {
  const group=new THREE.Group(); parent.add(group);
  if (type==='bow') {
    // The limbs curve away from the player in depth. The rest string sits
    // one centimetre behind the centre of the stave.
    const arc=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,-.3,0),new THREE.Vector3(0,0,-.02),new THREE.Vector3(0,.3,0));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(arc,18,.018,6,false),weaponMaterials.wood));
    const string=new THREE.Group(); string.name='BowString';
    const linkGeometry=new THREE.CylinderGeometry(.003,.003,1,5);
    const lower=new THREE.Mesh(linkGeometry,weaponMaterials.string), upper=new THREE.Mesh(linkGeometry,weaponMaterials.string);
    string.add(lower,upper); group.add(string);
    string.userData.setDraw=(amount=0)=>{
      const centerZ=-.01+THREE.MathUtils.clamp(amount,0,1)*.01;
      for (const [link,y] of [[lower,-.29],[upper,.29]]) {
        const start=new THREE.Vector3(0,y,-.01), end=new THREE.Vector3(0,0,centerZ);
        const delta=end.clone().sub(start), length=delta.length();
        link.position.copy(start).add(end).multiplyScalar(.5);
        link.quaternion.setFromUnitVectors(up,delta.normalize()); link.scale.set(1,length,1);
      }
    };
    string.userData.setDraw(0); group.userData.string=string;
  } else if (type==='arrow') {
    addArrowGeometry(group);
    group.rotation.x=-Math.PI/2;
  } else if (type==='sword') {
    const blade=new THREE.Mesh(new THREE.BoxGeometry(.065,.48,.025),weaponMaterials.steel); blade.position.y=.34; group.add(blade);
    const guard=new THREE.Mesh(new THREE.BoxGeometry(.22,.035,.06),weaponMaterials.leather); guard.position.y=.085; group.add(guard);
    const handle=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.17,8),weaponMaterials.leather); group.add(handle);
    const pommel=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),weaponMaterials.steel); pommel.position.y=-.11; group.add(pommel);
    group.rotation.x=-Math.PI/2;
  } else {
    const face=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.04,8),weaponMaterials.shield); face.rotation.x=Math.PI/2; face.position.z=.035; group.add(face);
    const boss=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),weaponMaterials.steel); boss.position.z=.07; group.add(boss);
  }
  group.visible=false; return group;
}
const weaponTracking={left:'none',right:'none'};
const controllerMounts=[new THREE.Group(),new THREE.Group()];
rig.add(...controllerMounts);
const weaponModels={
  left:{hand:{bow:makeWeaponProp(handMarkers.left,'bow'),shield:makeWeaponProp(handMarkers.left,'shield')},
    controller:{bow:makeWeaponProp(controllerMounts[0],'bow'),shield:makeWeaponProp(controllerMounts[0],'shield')}},
  right:{hand:{arrow:makeWeaponProp(handMarkers.right,'arrow'),sword:makeWeaponProp(handMarkers.right,'sword')},
    controller:{arrow:makeWeaponProp(controllerMounts[1],'arrow'),sword:makeWeaponProp(controllerMounts[1],'sword')}}
};
const desktopAimBow=makeWeaponProp(camera,'bow');
const desktopAimArrow=makeWeaponProp(camera,'arrow');
const desktopShield=makeWeaponProp(camera,'shield');
const desktopSword=makeWeaponProp(camera,'sword');
weaponModels.left.desktop={bow:desktopAimBow,shield:desktopShield};
weaponModels.right.desktop={arrow:desktopAimArrow,sword:desktopSword};
loadArmoury(weaponModels);
desktopAimBow.position.set(-.02,-.04,-.96);
desktopShield.position.set(-.38,-.32,-.58);
desktopSword.position.set(.34,-.36,-.55);
function syncDesktopAimWeapons() {
  const active=desktop && !renderer.xr.isPresenting;
  desktopAimBow.visible=active && weaponState.set==='bow' && weaponState.bow;
  $('crosshair').classList.remove('aiming','overdraw');
  desktopAimArrow.visible=active && weaponState.set==='bow' && weaponState.arrow;
}
let physicalDraw=0, triggerStart=null;
const controllerNock=new THREE.Vector3(.026,.04,.14);
const physicalAim=new THREE.Vector3(), physicalOrigin=new THREE.Vector3();
function cancelDraw() {
  if (activeWeaponAction==='bow-draw' && activeWeaponOwner===grips[1] && weaponState.arrow) toggleRightWeapon();
  activeWeaponAction=activeWeaponOwner=null;
  bowArrowNocked=false; physicalDraw=0;
}
function updatePhysicalBow() {
  const bow=weaponModels.left[weaponTracking.left]?.bow;
  const arrow=weaponModels.right[weaponTracking.right]?.arrow;
  const drawing=activeWeaponAction==='bow-draw';
  const rest=new THREE.Vector3(0,0,.14);
  if (bow?.visible) bow.userData.pull?.(rest);
  if (arrow?.visible) {
    arrow.position.set(0,0,0); arrow.rotation.set(-Math.PI/2,0,0);
  }
  if (!bow?.visible || !arrow?.visible) {
    if (drawing) cancelDraw();
    return;
  }
  if (!drawing) return;
  const local=bow.worldToLocal(arrow.parent.getWorldPosition(bowRightWorld));
  if (activeWeaponOwner===grips[1]) {
    // Start at the nock even when the controllers cannot physically touch.
    triggerStart ??= local.clone();
    local.sub(triggerStart).add(controllerNock);
  }
  const pose=drawPose(local,bowArrowNocked);
  bowArrowNocked=pose.engaged;
  physicalDraw=pose.draw;
  if (!bowArrowNocked) return;
  local.z=THREE.MathUtils.clamp(local.z,.14,.62);
  local.x=THREE.MathUtils.lerp(.026,local.x,physicalDraw);
  local.y=THREE.MathUtils.lerp(.04,local.y,physicalDraw);
  bow.userData.pull?.(local);
  bow.localToWorld(physicalOrigin.copy(local));
  bow.localToWorld(physicalAim.set(.026,.04,0)).sub(physicalOrigin).normalize();
  arrow.parent.worldToLocal(arrow.position.copy(physicalOrigin));
  arrow.parent.getWorldQuaternion(weaponPoseQ);
  arrow.quaternion.setFromUnitVectors(up,weaponAim.copy(physicalAim).applyQuaternion(weaponPoseQ.invert()));
}
function syncWeaponVisuals() {
  for (const side of ['left','right']) {
    const type=side==='left'
      ? weaponState.set==='bow' && weaponState.bow ? 'bow' : weaponState.set==='sword' && weaponState.shield ? 'shield' : null
      : weaponState.set==='bow' && weaponState.arrow ? 'arrow' : weaponState.set==='sword' && weaponState.sword ? 'sword' : null;
    for (const location of ['hand','controller']) {
      for (const [item,prop] of Object.entries(weaponModels[side][location])) {
        prop.visible=weaponTracking[side]===location && item===type;
      }
    }
  }
  syncDesktopAimWeapons();
}
function updateBowDrawPresentation() {
  if (renderer.xr.isPresenting) return updatePhysicalBow();
  const active=activeWeaponAction==='bow-draw';
  const elapsed=active ? Math.max(0,(performance.now()-bowDrawStartedAt)/1000) : 0;
  const profile=getBowDrawProfile(elapsed), wobble=getBowWobble(elapsed);
  if (desktopAimBow.visible || desktopAimArrow.visible) {
    desktopAimBow.position.x=-.22+.105*profile.draw;
    desktopAimBow.position.y=-.23+.14*profile.draw;
    desktopAimBow.rotation.set(0,-.32+.21*profile.draw,-.32+.14*profile.draw+wobble.x*.35);
    const sight=$('crosshair');
    sight.classList.toggle('aiming',desktopAimArrow.visible);
    sight.classList.toggle('ready',profile.draw===1);
    sight.classList.toggle('overdraw',profile.overdraw>0);
    sight.style.setProperty('--draw',profile.draw+'turn');
    const nock=new THREE.Vector3(.026,.04,.14+.42*profile.draw);
    desktopAimBow.userData.pull?.(desktopAimArrow.visible ? nock : new THREE.Vector3(0,0,.14));
    desktopAimBow.userData.string?.userData.setDraw(profile.draw);
    desktopAimArrow.position.copy(nock).applyQuaternion(desktopAimBow.quaternion).add(desktopAimBow.position);
    const rest=new THREE.Vector3(.026,.04,0).applyQuaternion(desktopAimBow.quaternion).add(desktopAimBow.position);
    desktopAimArrow.quaternion.setFromUnitVectors(up,rest.sub(desktopAimArrow.position).normalize());
  }
  if (active && profile.misfire && !bowMisfireTriggered) {
    bowMisfireTriggered=true;
    endInteraction(activeWeaponOwner);
  }
}
function updateBashPresentation() {
  const action=activeWeaponAction;
  const elapsed=action==='bow-bash' || action==='shield-bash'
    ? Math.max(0,(performance.now()-(action==='bow-bash' ? bowBashStartedAt : shieldBashStartedAt))/1000) : 0;
  const pulse=action==='bow-bash' || action==='shield-bash' ? Math.sin(Math.min(1,elapsed/.28)*Math.PI) : 0;
  if (desktop && !renderer.xr.isPresenting) {
    desktopAimBow.position.z=-.96-(action==='bow-bash' ? pulse*.18 : 0);
    desktopShield.position.z=-.58-(action==='shield-bash' ? pulse*.18 : 0);
    desktopShield.rotation.y=-.35;
    const slash=Math.sin(Math.PI*Math.min(1,(performance.now()-slashStarted)/340));
    desktopSword.rotation.set(-.62-.55*slash,0,.1+1.25*slash);
    return;
  }
  const leftLocation=weaponTracking.left;
  const bow=leftLocation==='hand' || leftLocation==='controller' ? weaponModels.left[leftLocation].bow : null;
  const shield=leftLocation==='hand' || leftLocation==='controller' ? weaponModels.left[leftLocation].shield : null;
  if (bow) bow.position.z=action==='bow-bash' ? -pulse*.18 : 0;
  if (shield) shield.position.z=action==='shield-bash' ? -pulse*.18 : 0;
}
function syncDesktopWeaponMeshes() {
  const active=desktop && !renderer.xr.isPresenting;
  desktopShield.visible=active && weaponState.shield;
  desktopSword.visible=active && weaponState.sword;
}
function syncWeaponState() {
  touchControls?.setWeaponState(weaponPresentation(weaponState));
  syncDesktopWeaponMeshes();
  syncWeaponVisuals();
}
function toggleLeftWeapon() {
  if (weaponState.bow && activeWeaponOwner===grips[1] && activeWeaponAction==='bow-draw') cancelDraw();
  toggleLeftWeaponState(weaponState); syncWeaponState();
}
function toggleRightWeapon() { toggleRightWeaponState(weaponState); syncWeaponState(); }
function clearWeapons() {
  Object.assign(weaponState,createWeaponState()); syncWeaponState();
}
function pulseController(source, equipped=true) {
  try {
    const actuator=source?.gamepad?.hapticActuators?.[0] ?? source?.gamepad?.vibrationActuator;
    const strong=equipped?.55:.2, weak=equipped?.4:.15, duration=equipped?130:65;
    if (actuator?.pulse) Promise.resolve(actuator.pulse(strong,duration)).catch(() => {});
    else if (actuator?.playEffect) Promise.resolve(actuator.playEffect('dual-rumble',{duration,strongMagnitude:strong,weakMagnitude:weak})).catch(() => {});
  } catch (error) {
    console.debug('Controller haptic feedback unavailable',error);
  }
}
function equippedOnSide(side) {
  return side==='left'
    ? weaponState.set==='bow' ? weaponState.bow : weaponState.set==='sword' && weaponState.shield
    : weaponState.set==='bow' ? weaponState.arrow : weaponState.set==='sword' && weaponState.sword;
}
function rotateRig(angle) {
  if (!angle) return;
  // Rotate around the tracked head so room scale offsets stay in place.
  temp.copy(rig.position).sub(head).applyAxisAngle(up,angle).add(head);
  rig.position.x=temp.x; rig.position.z=temp.z; rig.rotation.y+=angle;
  forward.applyAxisAngle(up,angle);
}
function updateXR(frame) {
  const ref=renderer.xr.getReferenceSpace();
  const pose=frame?.getViewerPose(ref);
  if (!pose) return null;
  const p=pose.transform.position;
  // Calibrate once from the seated head pose while preserving live head tracking.
  if (seatedOption.checked && !seatCalibrated && p.y>.5) {
    seatOffset=THREE.MathUtils.clamp(1.65-p.y,0,1.15);
    seatCalibrated=true;
    rig.position.y=bodyY+seatOffset-crouchDepth;
  }
  head.set(p.x,p.y,p.z); rig.localToWorld(head);
  const o=pose.transform.orientation;
  q.set(o.x,o.y,o.z,o.w).premultiply(rig.quaternion);
  forward.set(0,0,-1).applyQuaternion(q); forward.y=0;
  if (forward.lengthSq()<.001) forward.set(0,0,-1).applyQuaternion(rig.quaternion);
  forward.normalize();
  return pose;
}
function moveAxis(dx,dz) {
  if (!world.blocked(head.x+dx,head.z+dz,bodyY,.27,crouched ? 1.2 : 1.65)) {
    rig.position.x+=dx; rig.position.z+=dz; head.x+=dx; head.z+=dz;
  }
}
let lastBlade=null,previousTime=0;
function updateFrame(time,frame) {
  const dt=Math.min(.05,Math.max(0,(time-previousTime)/1000)); previousTime=time;
  const xr=renderer.xr.isPresenting;
  let mx=0,mz=0,sprint=false,turn=0, handMovement=false;
  let balls=null, travel=null, controls={},viewerPose=null;
  if (xr) {
    viewerPose=updateXR(frame);
    if (!viewerPose) { resetHands(); lastHead=null; return; }
    // Keep the virtual body outside walls when the player physically steps into one.
    if (lastHead && world.blocked(head.x,head.z,bodyY,.27,crouched ? 1.2 : 1.65)) {
      rig.position.x+=lastHead.x-head.x; rig.position.z+=lastHead.z-head.z;
      head.x=lastHead.x; head.z=lastHead.z;
    }
    const sources=renderer.xr.getSession()?.inputSources ?? [];
    let manualStick=false,leftSeen=false,rightSeen=false;
    for (const source of sources) {
      if (source.hand || !['left','right'].includes(source.handedness)) continue;
      const pad=source.gamepad; if (!pad) continue;
      const sx=stickAxis(pad,0), sy=stickAxis(pad,1), click=!!pad.buttons[3]?.pressed;
      const stickActive=Math.hypot(sx,sy)>.01 || click;
      controls[source.handedness]={x:sx,y:sy,stickActive,pad};
      manualStick ||= stickActive;
      if (source.handedness==='left') {
        leftSeen=true;
        const x=!!pad.buttons[4]?.pressed, y=!!pad.buttons[5]?.pressed;
        if (x&&!lastX) togglePanel();
        if (y&&!lastY) { toggleLeftWeapon(); pulseController(source,equippedOnSide('left')); }
        const trigger=!!pad.buttons[0]?.pressed;
        if (trigger&&!lastLeftTrigger) startWeaponAction('left',grips[0]);
        if (!trigger&&lastLeftTrigger) endInteraction(grips[0]);
        lastLeftTrigger=trigger;
        if (click&&!lastSprintClick) {
          sprintLocked=toggleSprintLock(sprintLocked);
        }
        lastX=x; lastY=y; lastSprintClick=click;
        mx=sx; mz=sy; sprint=sprintLocked;
      } else if (source.handedness==='right') {
        rightSeen=true;
        turn=sx;
        const a=!!pad.buttons[4]?.pressed, b=!!pad.buttons[5]?.pressed;
        if (a&&!lastJump) jump();
        if (b&&!lastB && weaponState.set!=='bow') { toggleRightWeapon(); pulseController(source,equippedOnSide('right')); }
        const trigger=!!pad.buttons[0]?.pressed;
        if (trigger&&!lastRightTrigger && !activeWeaponAction) {
          if (weaponState.bow) {
            if (!weaponState.arrow) toggleRightWeapon();
            triggerStart=null;
            pulseController(source);
          }
          startWeaponAction('right',grips[1]);
        }
        if (!trigger&&lastRightTrigger) endInteraction(grips[1]);
        lastRightTrigger=trigger;
        if (click&&!lastCrouch) toggleCrouch();
        lastJump=a; lastB=b; lastCrouch=click;
      }
    }
    if (!leftSeen) { if (lastLeftTrigger) endInteraction(grips[0]); lastX=lastY=lastSprintClick=lastLeftTrigger=false; }
    if (!rightSeen) { if (lastRightTrigger && activeWeaponOwner===grips[1]) cancelDraw(); lastJump=lastB=lastCrouch=lastRightTrigger=false; }
    for (const side of ['left','right']) {
      if (controls[side]) {
        const weaponLabel=weaponState.set==='bow'
          ? side==='left' ? 'BOW' : 'ARROW'
          : weaponState.set==='sword'
            ? side==='left' ? 'SHIELD' : 'SWORD'
            : side==='left' ? 'BOW' : 'SWORD';
        controls[side].labels=buttonLabels(controls[side].pad,side,crouched,weaponLabel);
      }
    }
    balls=readInputBalls(frame,renderer.xr.getReferenceSpace(),sources);
    for (const [i,side] of ['left','right'].entries()) {
      const pose=balls.controllers[side];
      if (pose) gripPose(controllerMounts[i],pose,false);
    }
    updatePalmInventory(balls.hands,viewerPose);
    for (const side of ['left','right']) weaponTracking[side]=balls.hands[side] ? 'hand' : balls.controllers[side] ? 'controller' : 'none';
    syncWeaponVisuals();
    const viewOrientation=new THREE.Quaternion(viewerPose.transform.orientation.x,viewerPose.transform.orientation.y,
      viewerPose.transform.orientation.z,viewerPose.transform.orientation.w).invert();
    const viewPosition=new THREE.Vector3(viewerPose.transform.position.x,viewerPose.transform.position.y,viewerPose.transform.position.z);
    travel=statusPanel.visible ? moveMode.update(viewerPose,{}, {},dt) : moveMode.update(viewerPose,balls.hands,balls.controllers,dt);
    if (travel.active && !manualStick) {
      mx=travel.lateral; mz=-travel.forward; handMovement=true;
      sprint=!crouched && (!!travel.sprint || sprintLocked);
      turn=travel.twist ?? 0;
    }
    const handFlicks=handFlickDetector.update(balls.hands,dt,time);
    const bothPinched=balls.hands.left?.gesture==='PINCH' && balls.hands.right?.gesture==='PINCH';
    if (!statusPanel.visible && bothPinched && handFlicks.down) {
      if (!crouched) toggleCrouch();
      handCrouchGestureUntil=time+550;
    } else if (!statusPanel.visible && bothPinched && handFlicks.up && crouched) {
      toggleCrouch(); handCrouchGestureUntil=time+550;
    } else if (!statusPanel.visible && time>=handCrouchGestureUntil && handFlicks.up && !crouched) {
      if (handFlicks.upSides.some(side=>balls.hands[side]?.open && balls.hands[side].gesture==='OPEN')) jump();
    }
    rotateRig(turnControl.angle(turn,dt,turnOption.value));
    const travelling=travel.active && !manualStick &&
      (Math.hypot(travel.forward,travel.lateral)>.08 || Math.abs(travel.twist)>.15);
    updateHandMarkers(balls.hands,travelling);
  } else {
    if (desktop) {
      const look=touchControls.sticks.right;
      desktopLook(look.x*800*dt,look.y*600*dt);
    }
    head.set(0,1.65,0); rig.localToWorld(head);
    forward.set(0,0,-1).applyQuaternion(rig.quaternion);
    if (desktop) {
      mx=Number(keys.has('KeyD'))-Number(keys.has('KeyA'));
      mz=Number(keys.has('KeyS'))-Number(keys.has('KeyW'));
      if (crouched) {
        sprint=false; sprintLocked=false; keyboardSprintTaps.reset();
        keys.delete('ShiftLeft'); keys.delete('ShiftRight');
      } else sprint=isSprintActive(keys.has('ShiftLeft')||keys.has('ShiftRight'),sprintLocked);
      mx+=touchControls.sticks.left.x; mz+=touchControls.sticks.left.y;
      touchControls.setStickIndicator('left',mx,mz);
      touchControls.setActionState('sprint',sprint,true,sprintLocked);
      touchControls.setActionState('crouch',crouched,true);
      touchControls.setActionState('inventory',statusPanel.visible,true);
    }
  }
  if (sprint && crouched) sprint=false;
  if (xr || desktop) {
    right.crossVectors(forward,up).normalize();
    const length=handMovement ? 1 : Math.max(1,Math.hypot(mx,mz));
    const speed=WALK_SPEED*(crouched ? .55 : sprint ? SPRINT_MULTIPLIER : 1)*dt/length;
    const dx=(right.x*mx-forward.x*mz)*speed, dz=(right.z*mx-forward.z*mz)*speed;
    // Small steps prevent passing through thin obstacles at low frame rates.
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1));
    for (let i=0;i<steps;i++) { moveAxis(dx/steps,0); moveAxis(0,dz/steps); }
    if (jumpMomentum.lengthSq()>.01) {
      moveAxis(jumpMomentum.x*dt,jumpMomentum.z*dt);
      jumpMomentum.multiplyScalar(Math.exp(-4.5*dt));
    } else jumpMomentum.set(0,0,0);
    const floor=world.floorHeight(head.x,head.z);
    if (grounded && bodyY>=floor && bodyY-floor<.3) bodyY=floor;
    else {
      verticalSpeed-=9.81*dt; bodyY+=verticalSpeed*dt;
      if (bodyY<=floor) { bodyY=floor; verticalSpeed=0; grounded=true; }
      else grounded=false;
    }
    crouchDepth+=( (crouched ? .45 : 0)-crouchDepth )*(1-Math.exp(-18*dt));
    rig.position.y=bodyY+(xr ? seatOffset : 0)-crouchDepth;
  }
  if (held) {
    if (heldBy==='desktop') {
      camera.getWorldPosition(temp); camera.getWorldDirection(hand);
      world.orb.position.copy(temp).addScaledVector(hand,.65);
    } else if (heldBy) {
      heldBy.getWorldPosition(world.orb.position);
      if (lastHeldPosition && dt>.001) {
        const instant=world.orb.position.clone().sub(lastHeldPosition).multiplyScalar(1/dt).clampLength(0,8);
        heldVelocity.lerp(instant,.55);
      }
      lastHeldPosition=world.orb.position.clone();
    }
  } else {
    const floor=world.floorHeight(world.orb.position.x,world.orb.position.z)+.13;
    orbVelocity.y-=9.81*dt; world.orb.position.addScaledVector(orbVelocity,dt);
    if (world.orb.position.y<floor) {
      world.orb.position.y=floor; orbVelocity.y=0; orbVelocity.x*=.6; orbVelocity.z*=.6;
      if (Math.hypot(orbVelocity.x,orbVelocity.z)<.12) orbVelocity.set(0,0,0);
    }
  }
  sky.position.copy(head);
  adventure.update(dt,head,time,viewerPose,xr||desktop);
  updateBashPresentation();
  updateBowDrawPresentation();
  gauntlets({balls,desktop,weapons:weaponModels,mounts:controllerMounts,enabled:showHands.checked,time,heldBy});
  if(xr && weaponState.sword && balls?.hands.right) {
    const blade=weaponModels.right.hand.sword;
    const tip=blade.localToWorld(temp.set(0,.88,0));
    if(lastBlade && dt>0 && tip.distanceTo(lastBlade)>dt*1.45 && tip.distanceTo(lastBlade)<.65) {
      adventure.melee(head,hand.copy(tip).sub(head).setY(0).normalize(),true);
    }
    (lastBlade ??= new THREE.Vector3()).copy(tip);
  }else lastBlade=null;
  for (let i=0;i<flyingArrows.length;) {
    if (stepArrow(flyingArrows[i],dt)) flyingArrows.splice(i,1);
    else i++;
  }
  if (!xr) {
    const target=crosshairTarget();
    const label=held && heldBy==='desktop' ? 'Throw orb (E)' : target?.label ?? '';
    touchControls.setInteractLabel(label.replace(' (E)',''),!!label);
  }
  lastHead=xr ? head.clone() : null;
  if (xr && balls) motionDisplay.update(balls,travel,controls,head,dt,{
    realistic:showHands.checked,near:adventure.near,crouched,mergedGrip:swordSupport ? handMarkers.right.position : null,
    held,orb:world.orb.position,beacon:new THREE.Vector3(0,1.45,-10),gaze:crosshairTarget()?.kind
  });
}
renderer.setAnimationLoop((time,frame) => {
  const xr=renderer.xr.isPresenting;
  if (!xrInputError || !xr) {
    try { updateFrame(time,frame); }
    catch (error) {
      if (!xr) { console.error('Desktop update failed',error); }
      else {
        xrInputError=error; console.error('VR update failed',error);
        motionDisplay.hide();
      }
    }
  }
  let pose=null;
  if (xr && frame) {
    try { pose=frame.getViewerPose(renderer.xr.getReferenceSpace()); }
    catch (error) { console.error('VR viewer pose unavailable',error); }
    const session=renderer.xr.getSession();
    if (pose || session?.visibilityState!=='visible') noPoseSince=null;
    else {
      noPoseSince ??= performance.now();
      if (performance.now()-noPoseSince>8000) {
        $('xr-note').textContent='Head tracking did not start. Check headset tracking and retry VR.';
        noPoseSince=null; session?.end().catch(() => {});
      }
    }
  }
  const message=xrInputError ? ['VR input paused',`${xrInputError.name}: ${xrInputError.message || 'unknown error'}`,'Exit VR to retry.'] : [];
  if (xr) vrDiagnostic.update(pose,message);
  if (xrRenderError && xr) {
    fallbackDiagnostic.update(pose,['VR rendering fallback','Exit VR and retry with compatibility mode.']);
    try { renderer.render(fallbackScene,fallbackCamera); } catch (error) {
      console.error('VR fallback rendering failed',error);
      renderer.xr.getSession()?.end().catch(() => {});
    }
    return;
  }
  try { renderer.render(scene,camera); }
  catch (error) {
    console.error('Courtyard rendering failed',error);
    if (xr) {
      xrRenderError=error;
      fallbackDiagnostic.update(pose,['VR rendering fallback','Exit VR and retry with compatibility mode.']);
      try { renderer.render(fallbackScene,fallbackCamera); } catch (fallbackError) {
        console.error('VR fallback rendering failed',fallbackError);
        renderer.xr.getSession()?.end().catch(() => {});
      }
    }
  }
});
function resizeGameViewport() {
  if (renderer.xr.isPresenting) return;
  const size=viewportSize();
  camera.aspect=size.width/size.height; camera.updateProjectionMatrix(); renderer.setSize(size.width,size.height);
}
window.addEventListener('resize',resizeGameViewport);
window.visualViewport?.addEventListener('resize',resizeGameViewport);
