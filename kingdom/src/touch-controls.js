export function normalizeStick(dx,dy,radius,deadZone=.12) {
  if (radius<=0) return {x:0,y:0};
  const distance=Math.hypot(dx,dy), magnitude=Math.min(1,distance/radius);
  if (magnitude<=deadZone) return {x:0,y:0};
  const scale=(magnitude-deadZone)/(1-deadZone)/distance;
  return {x:dx*scale,y:dy*scale};
}

const weaponIcons={
  torch:'<path d="M13 16h6l-2 14h-2zM11 17h10"/><path fill="currentColor" d="M16 15Q7 12 13 5L15 9 18 1Q25 12 16 15Z"/>',
  empty:'<circle cx="16" cy="16" r="11"/><path d="M8 24 24 8"/>',
  bow:'<path d="M3 5Q12 17 27 29" stroke-width="1.3"/><path d="M3 5C13 8 15 1 22 10S25 21 27 29" stroke-width="3"/><path d="M6 26 26 6" stroke-width="2.5"/><path fill="currentColor" stroke="none" d="M20 6 30 2 26 12ZM3 25l6-6 1 4 4 1-6 6-1-4z"/>',
  arrow:'<path stroke-width="2.7" d="M6 26 24 8"/><path fill="currentColor" stroke="none" d="M17 7 30 2 25 15 23 9ZM2 24l7-7 1 5-7 7zm2 6 7-7 5 1-7 6Z"/>',
  sword:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M10 17 23 4 30 2 28 9 15 22ZM14 18 26 6 16 19Z"/><path stroke-width="3.5" d="M7 15 17 25M5 27 11 21"/><circle cx="4.5" cy="27.5" r="2" fill="currentColor"/>',
  shield:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M16 1 29 6Q30 24 16 31 2 24 3 6ZM16 5 6 9Q6 21 16 27ZM21 10l-3 5 3 5 4-5Z"/>' 
};

export function createTouchControls(root,canvas,{onLook,onAction}) {
  const sticks={left:{x:0,y:0},right:{x:0,y:0}}, pressed=new Set();
  const actionButtons=[...root.querySelectorAll('[data-action]')];
  const buttonsByAction=new Map();
  for (const button of actionButtons) {
    const group=buttonsByAction.get(button.dataset.action) ?? [];
    group.push(button); buttonsByAction.set(button.dataset.action,group);
  }
  const interactButtons=buttonsByAction.get('interact') ?? [];
  const flashTimers=new Map();
  const stickPointers={}, actionPointers=new Map(), toggleActions=new Set();
  let lookPointer=null, lastX=0, lastY=0;
  const elements={};
  function renderStick(side,value) {
    const element=elements[side];
    if (!element) return;
    const radius=element.getBoundingClientRect().width*.34;
    element.firstElementChild.style.transform=`translate(calc(-50% + ${value.x*radius}px), calc(-50% + ${value.y*radius}px))`;
    element.classList.toggle('is-active',Math.hypot(value.x,value.y)>.12);
  }
  function moveStick(side,event) {
    const element=elements[side], rect=element.getBoundingClientRect();
    const radius=rect.width*.34;
    const value=normalizeStick(event.clientX-rect.left-rect.width/2,event.clientY-rect.top-rect.height/2,radius);
    sticks[side]=value;
    renderStick(side,value);
  }
  function clearStick(side) {
    delete stickPointers[side]; sticks[side]={x:0,y:0};
    renderStick(side,sticks[side]);
  }
  function setStickIndicator(side,x,y) {
    if (stickPointers[side]!==undefined) return;
    const length=Math.hypot(x,y), scale=Math.max(1,length);
    renderStick(side,{x:x/scale,y:y/scale});
  }
  for (const element of root.querySelectorAll('[data-stick]')) {
    const side=element.dataset.stick; elements[side]=element;
    element.addEventListener('pointerdown',event => {
      if (stickPointers[side]!==undefined) return;
      event.preventDefault(); stickPointers[side]=event.pointerId;
      element.setPointerCapture(event.pointerId); moveStick(side,event);
    });
    element.addEventListener('pointermove',event => {
      if (stickPointers[side]===event.pointerId) moveStick(side,event);
    });
    for (const type of ['pointerup','pointercancel','lostpointercapture']) element.addEventListener(type,event => {
      if (stickPointers[side]===event.pointerId) clearStick(side);
    });
  }
  for (const button of actionButtons) {
    const action=button.dataset.action, toggle=button.dataset.toggle==='true';
    if (action==='weapon-left' || action==='weapon-right') {
      // iPad Safari can miss pointer capture events for overlaid touch buttons.
      // The synthesized click is the reliable activation signal for equipment.
      button.addEventListener('click',event => {
        if (root.hidden) return;
        event.preventDefault(); onAction(action,true,button.dataset.hand);
      });
      continue;
    }
    button.addEventListener('pointerdown',event => {
      if (toggle) {
        event.preventDefault();
        const active=!pressed.has(action);
        if (active) pressed.add(action); else pressed.delete(action);
        if (active) toggleActions.add(action); else toggleActions.delete(action);
        setActionState(action,active); onAction(action,active); return;
      }
      if (actionPointers.has(button)) return;
      event.preventDefault(); actionPointers.set(button,event.pointerId); pressed.add(action);
      button.setPointerCapture(event.pointerId); button.classList.add('is-pressed'); onAction(action,true,button.dataset.hand);
    });
    for (const type of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(type,event => {
      if (toggle) return;
      if (actionPointers.get(button)!==event.pointerId) return;
      actionPointers.delete(button); pressed.delete(action); button.classList.remove('is-pressed'); onAction(action,false,button.dataset.hand);
    });
  }
  canvas.addEventListener('pointerdown',event => {
    if (root.hidden || lookPointer!==null) return;
    if (event.pointerType!=='mouse') event.preventDefault();
    lookPointer=event.pointerId; lastX=event.clientX; lastY=event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event => {
    if (event.pointerId!==lookPointer) return;
    onLook(event.clientX-lastX,event.clientY-lastY); lastX=event.clientX; lastY=event.clientY;
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(type,event => {
    if (event.pointerId===lookPointer) lookPointer=null;
  });
  function reset() {
    for (const side of Object.keys(elements)) clearStick(side);
    for (const [button] of actionPointers) onAction(button.dataset.action,false,button.dataset.hand);
    for (const action of toggleActions) onAction(action,false);
    pressed.clear(); toggleActions.clear(); actionPointers.clear(); lookPointer=null;
    for (const timer of flashTimers.values()) clearTimeout(timer);
    flashTimers.clear();
    for (const button of actionButtons) {
      button.classList.remove('is-pressed'); button.classList.remove('is-flashing');
      if (button.dataset.toggle==='true') button.setAttribute('aria-pressed','false');
    }
  }
  function setActionState(action,active,syncPressed=false,pressedState=active) {
    active=!!active;
    if (syncPressed) {
      if (pressedState) { pressed.add(action); toggleActions.add(action); }
      else { pressed.delete(action); toggleActions.delete(action); }
    }
    for (const button of buttonsByAction.get(action) ?? []) {
      button.classList.toggle('is-pressed',active);
      if (button.dataset.toggle==='true') button.setAttribute('aria-pressed',String(active));
    }
  }
  function flashAction(action,duration=240,handSide=null) {
    const timerKey=handSide ? `${action}:${handSide}` : action;
    const buttons=(buttonsByAction.get(action) ?? []).filter(button=>!handSide || button.dataset.hand===handSide);
    for (const button of buttons) {
      button.classList.remove('is-flashing'); void button.offsetWidth;
      button.classList.add('is-flashing');
    }
    clearTimeout(flashTimers.get(timerKey));
    flashTimers.set(timerKey,setTimeout(() => {
      for (const button of buttons) button.classList.remove('is-flashing');
      flashTimers.delete(timerKey);
    },duration));
  }
  function setWeaponState(presentation) {
    for (const side of ['left','right']) {
      const button=(buttonsByAction.get(`weapon-${side}`) ?? [])[0];
      if (!button) continue;
      const state=presentation[side];
      const svg=button.querySelector('svg');
      if (svg) svg.innerHTML=weaponIcons[state.icon] ?? weaponIcons[side==='left'?'bow':'sword'];
      const label=button.querySelector('.button-label');
      if (label) label.textContent=state.icon[0].toUpperCase()+state.icon.slice(1);
      button.classList.toggle('is-pressed',state.active);
      button.setAttribute('aria-pressed',String(state.active));
      button.setAttribute('aria-label',`Weapon, ${state.status}`);
      button.title=`Weapon, ${state.status}`;
      const count=button.querySelector('.weapon-count');
      if (count) { count.textContent=state.icon==='bow' && state.active ? state.arrows===Infinity ? '∞' : String(state.arrows) : ''; count.hidden=!count.textContent; }
    }
  }
  let currentInteractLabel='Interact', currentTargetActive=false;
  function setInteractLabel(text,active=!!text) {
    const label=text || 'Interact';
    if (label===currentInteractLabel && !!active===currentTargetActive) return;
    currentInteractLabel=label; currentTargetActive=!!active;
    for (const button of interactButtons) {
      const visibleLabel=button.querySelector?.('.button-label');
      if (visibleLabel) visibleLabel.textContent=label;
      else button.textContent=label;
      button.title=label;
      button.setAttribute('aria-label',label);
      button.classList.toggle?.('target-active',active);
    }
  }
  return {sticks,pressed,reset,setActionState,flashAction,setStickIndicator,setInteractLabel,setWeaponState,setVisible(visible) { root.hidden=!visible; if (!visible) reset(); }};
}
