import { Raycaster, Vector3 } from 'three';

// Sweep the tip through the entire frame, including the shaft on launch.
export function arrowImpacts(surfaces,onHit) {
  const ray=new Raycaster(), direction=new Vector3(), tip=new Vector3();
  const lodged=[];
  const candidates=surfaces.filter(obj=>obj.isMesh);
  function discard(arrow) {
    arrow.group.removeFromParent();
    if (!arrow.shared) arrow.group.traverse(part=>part.geometry?.dispose());
  }
  return function step(arrow,dt) {
    const {group,velocity}=arrow;
    arrow.lastTip ??= group.position.clone();
    arrow.age+=dt;
    group.position.y-=4.905*dt*dt;
    group.position.addScaledVector(velocity,dt);
    velocity.y-=9.81*dt;
    direction.copy(velocity).normalize();
    group.quaternion.setFromUnitVectors(tip.set(0,1,0),direction);
    const length=arrow.shared ? .85 : 1.04;
    tip.copy(group.position).addScaledVector(direction,length);
    ray.ray.origin.copy(arrow.lastTip);
    ray.ray.direction.subVectors(tip,arrow.lastTip);
    ray.far=ray.ray.direction.length();
    ray.ray.direction.normalize();
    arrow.lastTip.copy(tip);
    const hit=ray.intersectObjects(candidates,false)[0];
    if (hit) {
      group.position.copy(hit.point).addScaledVector(direction,.045-length);
      // Static instances share their batch transform. Moving props carry their arrows.
      hit.object.attach(group);
      onHit?.(hit.object,velocity);
      lodged.push(arrow);
      if (lodged.length>10) discard(lodged.shift());
      return true;
    }
    if (arrow.age>8 || tip.y < -2) { discard(arrow); return true; }
    return false;
  };
}
