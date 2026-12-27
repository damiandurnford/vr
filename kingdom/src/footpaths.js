// Steer a single stride without consuming the next waypoint while waiting.
const gap=.62;
const turns=[.45,.85,1.25,1.6,2.05,2.55,Math.PI];
export function walkTo(c,target,stride){
  const p=c.group.position,dx=target.x-p.x,dz=target.z-p.z;
  const distance=Math.hypot(dx,dz),step=Math.min(distance,stride);
  if(distance<.0001)return true;
  const heading=Math.atan2(dx,dz);
  function clear(x,z){
    for(const other of c.neighbours){
      if(other===c||other.trip?.pose>0)continue;
      const q=other.group.position;
      const sx=q.x-x,sz=q.z-z;
      if(sx*sx+sz*sz<gap*gap&&sx*sx+sz*sz<(q.x-p.x)**2+(q.z-p.z)**2)return false;
    }
    return !c.blocked?.(x,z);
  }
  function tryStep(angle){
    const x=p.x+Math.sin(angle)*step,z=p.z+Math.cos(angle)*step;
    if(!clear(x,z))return false;
    p.x=x;p.z=z;c.turn=angle;
    return true;
  }
  // Commit to a short sidestep so smaller frame steps cannot alternate in place.
  if(c.bypass>0){
    c.bypass-=c.dt;
    if(tryStep(c.bearing))return false;
    c.bypass=0;
  }
  if(tryStep(heading)){
    c.waitForSpace=0;
    return distance<=stride;
  }
  c.waitForSpace=(c.waitForSpace||0)+c.dt;
  if(c.waitForSpace<1&&!c.detour&&!c.origin){
    c.waiting=true;
    return false;
  }
  // Opposing walkers both favour their own right, passing on opposite sides.
  c.detour=1.2;
  for(const angle of turns){
    for(const bearing of [heading+angle,heading-angle]){
      const look=.42;
      if(!clear(p.x+Math.sin(bearing)*look,p.z+Math.cos(bearing)*look))continue;
      if(tryStep(bearing)){
        c.bearing=bearing;c.bypass=.29;
        return false;
      }
    }
  }
  c.waiting=true;
  return false;
}
