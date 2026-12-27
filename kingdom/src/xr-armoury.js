import { textureWeapons } from './weapon-textures.js';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const up = new T.Vector3(0, 1, 0);
export function gripPose(anchor, pose, hand) {
  anchor.position.copy(pose.center);
  if (!hand || !pose.across || Math.abs(pose.across.dot(pose.fingersOut)) > .95) {
    anchor.quaternion.copy(pose.orientation);
    return;
  }
  // Grip runs from the little finger to the index finger.
  const x = pose.fingersOut.clone().cross(pose.across).normalize();
  const z = x.clone().cross(pose.across);
  anchor.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, pose.across, z));
  anchor.position.addScaledVector(pose.palm, .022);
}

export function loadArmoury(models) {
  new GLTFLoader().load('./assets/armoury.glb', ({ scene }) => {
    textureWeapons(scene);
    for (const location of ['controller', 'hand', 'desktop']) {
      for (const [side, type, name] of [['left', 'bow', 'Longbow'], ['right', 'arrow', 'Arrow'], ['left', 'shield', 'Shield'], ['right', 'sword', 'Sword']]) {
        const mount = models[side][location][type];
        const asset = scene.getObjectByName(name);
        if (!asset) continue;
        mount.clear(); mount.add(asset.clone()); mount.rotation.set(0, 0, 0);
        if (type === 'sword') mount.rotation.x = -.32;
        if (type === 'shield') mount.rotation.y = .25;
        if (type === 'bow') {
          const line = new T.MeshBasicMaterial({ color: 0xf0d6a0 });
          const links = [-1, 1].map(() => new T.Mesh(new T.CylinderGeometry(.002, .002, 1, 5), line));
          mount.add(...links);
          mount.userData.string = null;
          mount.userData.pull = nock => {
            links.forEach((link, i) => {
              const tip = new T.Vector3(0, i ? .69 : -.69, .14);
              link.position.lerpVectors(tip, nock, .5);
              const delta = tip.sub(nock);
              link.scale.y = delta.length();
              link.quaternion.setFromUnitVectors(up, delta.normalize());
            });
          };
        }
      }
    }
  }, undefined, error => console.error('Armoury load failed', error));
}

export function drawPose(nock, latched) {
  const lateral = Math.hypot(nock.x - .026, nock.y - .04);
  const engaged = latched ? lateral < .36 && nock.z > 0 : lateral < .15 && Math.abs(nock.z - .14) < .15;
  return { engaged, draw: engaged ? T.MathUtils.clamp((nock.z - .14) / .48, 0, 1) : 0 };
}
