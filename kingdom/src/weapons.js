export function createWeaponState() {
  return {set:null,bow:false,arrow:false,sword:false,shield:false,arrows:Infinity};
}

export function toggleLeftWeapon(state) {
  if (state.set==='bow') {
    state.bow=!state.bow;
    if (!state.bow && !state.arrow) state.set=null;
  } else if (state.set==='sword') {
    if (state.sword || state.shield) {
      state.shield=!state.shield;
      if (!state.sword && !state.shield) state.set=null;
    } else {
      state.set='bow'; state.bow=true; state.arrow=false; state.sword=false; state.shield=false;
    }
  } else {
    state.set='bow'; state.bow=true; state.arrow=false; state.sword=false; state.shield=false;
  }
  return state;
}

export function toggleRightWeapon(state) {
  if (state.set==='bow') {
    state.arrow=!state.arrow;
    if (!state.bow && !state.arrow) state.set=null;
  } else if (state.set==='sword') {
    state.sword=!state.sword;
    if (!state.sword && !state.shield) state.set=null;
  } else {
    state.set='sword'; state.sword=true; state.shield=false; state.bow=false; state.arrow=false;
  }
  return state;
}

export function consumeEquippedArrow(state) {
  if (state.set!=='bow' || !state.bow || !state.arrow) return false;
  state.arrow=false;
  return true;
}

export function weaponPresentation(state) {
  return {
    left:{icon:state.set==='bow' ? 'bow' : state.set==='sword' ? 'shield' : 'bow',
      active:!!(state.set==='bow' && state.bow || state.set==='sword' && state.shield),
      status:state.set==='bow' ? state.bow ? `bow equipped, unlimited arrows` : `bow stored, unlimited arrows` : state.set==='sword' ? state.shield ? 'shield equipped' : 'shield ready' : 'empty',
      ...(state.set==='bow' ? {arrows:state.arrows} : {})},
    right:{icon:state.set==='bow' ? 'arrow' : state.set==='sword' ? 'sword' : 'sword',
      active:!!(state.set==='bow' && state.arrow || state.set==='sword' && state.sword),
      status:state.set==='bow' ? state.arrow ? 'arrow equipped' : 'arrow ready' : state.set==='sword' ? state.sword ? 'sword equipped' : 'sword ready' : 'empty'}
  };
}
