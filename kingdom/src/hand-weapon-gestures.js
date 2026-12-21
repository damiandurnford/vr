export function updateFistGesture(previouslyHeld,gesture) {
  const held=gesture==='FIST';
  return {held,pressed:held&&!previouslyHeld,released:!held&&previouslyHeld};
}

export function updateBowNock(nocked,handSeparation,threshold=.48) {
  return !!nocked || (Number.isFinite(handSeparation) && handSeparation<=threshold);
}

export function weaponHeldForGesture(gesture,previouslyHeld) {
  if (gesture==='FIST') return true;
  return gesture==='POINT' && !!previouslyHeld;
}

export function inventoryFacing({left,right},eye,alreadyOpen) {
  const facing=(hand,threshold)=>hand?.open && hand.gesture==='OPEN' &&
    hand.palm?.dot(eye.clone().sub(hand.center).normalize())>threshold;
  return !!(facing(left,alreadyOpen ? .36 : .68) && (alreadyOpen || facing(right,.68)));
}

// The support hand may contact the blade or the pommel. Preserve which
// end it touched so taking a second grip never reverses the blade.
export function supportGrip(offset,previous,open) {
  if (previous) return Math.abs(offset.length()-previous.distance)<.17 ? previous : null;
  if (!open || Math.hypot(offset.x,offset.z)>.085 || offset.y<-.17 || offset.y>.93) return null;
  return {sign:offset.y<0 ? -1 : 1,distance:offset.length()};
}
