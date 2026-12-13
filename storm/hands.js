// storm/hands.js — v0.21a
import * as THREE from 'three';

export function createStormHands({
  scene,
  camera,
  renderer,
  controllers = [],
  playerRig = null
} = {}) {
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#e5b18c',
    roughness: 0.72,
    flatShading: true
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#dfd5be',
    roughness: 0.85,
    flatShading: true
  });
  const rollingPinMat = new THREE.MeshStandardMaterial({
    color: '#b98552',
    roughness: 0.76,
    flatShading: true
  });
  const pinHandleMat = new THREE.MeshStandardMaterial({
    color: '#8c5c30',
    roughness: 0.8,
    flatShading: true
  });

  let preset = 'nobody'; // 'nobody' | 'cook'
  const HAND_SCALE = 1.28;
  const ELBOW_OFFSET_Y = 0.18;
  const HALF_HAND_FORWARD_Z = -0.09; // forward half a hand height away from elbow

  const desktopPose = {
    trigger: 0,
    grip: 0,
    thumb: 0
  };

  function makePart(geo, mat, parent, pos, rot = [0, 0, 0]) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rot[0], rot[1], rot[2]);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function buildFinger(parent, x, y, z, length, thickness, segments = 2) {
    const rootJoint = new THREE.Group();
    rootJoint.position.set(x, y, z);
    parent.add(rootJoint);

    const segLen = length / segments;
    let curParent = rootJoint;
    const joints = [rootJoint];

    for (let i = 0; i < segments; i++) {
      const t = 1 - i * 0.14;
      makePart(
        new THREE.BoxGeometry(thickness * t, segLen, thickness * t),
        skinMat,
        curParent,
        [0, -segLen * 0.5, 0]
      );
      if (i < segments - 1) {
        const nextJoint = new THREE.Group();
        nextJoint.position.set(0, -segLen, 0);
        curParent.add(nextJoint);
        joints.push(nextJoint);
        curParent = nextJoint;
      }
    }

    return joints;
  }

  function buildSingleHand(sideSign) {
    const root = new THREE.Group();
    root.scale.setScalar(HAND_SCALE);

    // Offset toward elbow (+Y), forward half a hand height (-Z), and spun 180°
    const wrist = new THREE.Group();
    wrist.position.set(0, ELBOW_OFFSET_Y, HALF_HAND_FORWARD_Z);
    wrist.rotation.set(0, Math.PI, 0);
    root.add(wrist);

    makePart(new THREE.CylinderGeometry(0.044, 0.052, 0.11, 7), cuffMat, wrist, [0, 0.055, 0]);
    makePart(new THREE.BoxGeometry(0.072, 0.036, 0.058), skinMat, wrist, [0, -0.012, 0]);
    makePart(new THREE.BoxGeometry(0.078, 0.082, 0.034), skinMat, wrist, [0, -0.068, 0.002]);

    const thumbBase = new THREE.Group();
    thumbBase.position.set(sideSign * 0.044, -0.058, 0.012);
    thumbBase.rotation.z = sideSign * -0.42;
    wrist.add(thumbBase);

    makePart(new THREE.BoxGeometry(0.024, 0.036, 0.024), skinMat, thumbBase, [0, -0.016, 0]);
    const thumbTip = new THREE.Group();
    thumbTip.position.set(0, -0.034, 0);
    thumbBase.add(thumbTip);
    makePart(new THREE.BoxGeometry(0.021, 0.03, 0.021), skinMat, thumbTip, [0, -0.014, 0]);

    const indexJoints = buildFinger(wrist, sideSign * 0.028, -0.108, 0.002, 0.066, 0.018, 2);

    const fingerOffsets = [
      { x: sideSign * 0.009, len: 0.072, thick: 0.018 },
      { x: sideSign * -0.009, len: 0.066, thick: 0.017 },
      { x: sideSign * -0.027, len: 0.054, thick: 0.015 }
    ];
    const gripFingerJoints = fingerOffsets.map((f) =>
      buildFinger(wrist, f.x, -0.108, 0.002, f.len, f.thick, 2)
    );

    const rollingPin = new THREE.Group();
    rollingPin.visible = false;
    rollingPin.position.set(sideSign * 0.008, -0.108, 0.016);
    rollingPin.rotation.set(Math.PI * 0.5, 0.15 * sideSign, 0.25 * sideSign);
    wrist.add(rollingPin);

    const barrel = makePart(
      new THREE.CylinderGeometry(0.024, 0.024, 0.23, 10),
      rollingPinMat,
      rollingPin,
      [0, 0, 0],
      [0, 0, Math.PI * 0.5]
    );
    barrel.castShadow = true;

    for (const endSign of [-1, 1]) {
      const handle = makePart(
        new THREE.CylinderGeometry(0.01, 0.012, 0.068, 8),
        pinHandleMat,
        rollingPin,
        [endSign * 0.145, 0, 0],
        [0, 0, Math.PI * 0.5]
      );
      handle.castShadow = true;
    }

    const desktopAnchor = new THREE.Group();
    desktopAnchor.position.set(sideSign * 0.24, -0.20, -0.42);
    desktopAnchor.rotation.set(0.32, sideSign * -0.18, 0);
    desktopAnchor.add(root);

    return {
      sideSign,
      root,
      wrist,
      desktopAnchor,
      thumbBase,
      thumbTip,
      indexJoints,
      gripFingerJoints,
      rollingPin
    };
  }

  const rightHand = buildSingleHand(1);
  const leftHand = buildSingleHand(-1);

  const desktopRig = new THREE.Group();
  desktopRig.add(rightHand.desktopAnchor);
  desktopRig.add(leftHand.desktopAnchor);
  camera.add(desktopRig);

  const fallbackXrControllers = [null, null];
  const attachedTargetByHand = { right: null, left: null };

  function resolveControllerObject(slotIndex) {
    const item = Array.isArray(controllers) ? controllers[slotIndex] : null;
    if (item && typeof item.add === 'function') {
      return item;
    }
    if (item && item.controller && typeof item.controller.add === 'function') {
      return item.controller;
    }
    if (renderer?.xr && typeof renderer.xr.getController === 'function') {
      if (!fallbackXrControllers[slotIndex]) {
        const xrCtrl = renderer.xr.getController(slotIndex);
        const parent = playerRig || scene;
        if (parent && typeof parent.add === 'function' && xrCtrl.parent !== parent) {
          parent.add(xrCtrl);
        }
        fallbackXrControllers[slotIndex] = xrCtrl;
      }
      return fallbackXrControllers[slotIndex];
    }
    return null;
  }

  // Hand models match their respective physical left/right sides
  function resolveHandedness(slotIndex) {
    const item = Array.isArray(controllers) ? controllers[slotIndex] : null;
    const session = renderer?.xr?.getSession?.();
    const src =
      item?.userData?.inputSource ||
      item?.inputSource ||
      (item?.handedness ? item : null) ||
      session?.inputSources?.[slotIndex] ||
      null;

    if (src?.handedness === 'right' || src?.handedness === 'left') {
      return src.handedness;
    }
    return slotIndex === 0 ? 'right' : 'left';
  }

  function attachHandToObject(handObj, targetObj) {
    if (!targetObj || typeof targetObj.add !== 'function') return false;
    if (handObj.root.parent === targetObj) return true;
    handObj.root.position.set(0, 0, 0);
    handObj.root.rotation.set(Math.PI * 0.42, 0, 0);
    targetObj.add(handObj.root);
    return true;
  }

  function syncXrAttachments() {
    if (!renderer?.xr?.isPresenting) return;

    for (let i = 0; i < 2; i++) {
      const targetObj = resolveControllerObject(i);
      if (!targetObj) continue;
      const handedness = resolveHandedness(i);
      const handObj = handedness === 'left' ? leftHand : rightHand;
      if (attachedTargetByHand[handedness] !== targetObj || handObj.root.parent !== targetObj) {
        if (attachHandToObject(handObj, targetObj)) {
          attachedTargetByHand[handedness] = targetObj;
        }
      }
    }
  }

  function readGamepadForHand(handedness) {
    let trigger = desktopPose.trigger;
    let grip = desktopPose.grip;
    let thumb = desktopPose.thumb;

    const session = renderer?.xr?.getSession?.();
    const sources = session?.inputSources || [];
    let matchedGp = null;

    for (let i = 0; i < sources.length; i++) {
      const src = sources[i];
      if (!src) continue;
      if (
        src.handedness === handedness ||
        (!src.handedness && ((handedness === 'right' && i === 0) || (handedness === 'left' && i === 1)))
      ) {
        matchedGp = src.gamepad || null;
        break;
      }
    }

    if (!matchedGp && Array.isArray(controllers)) {
      for (let i = 0; i < controllers.length; i++) {
        const c = controllers[i];
        const h = c?.userData?.inputSource?.handedness || c?.inputSource?.handedness || c?.handedness;
        if (h === handedness) {
          matchedGp = c?.userData?.inputSource?.gamepad || c?.inputSource?.gamepad || c?.gamepad || null;
          break;
        }
      }
    }

    if (matchedGp?.buttons) {
      if (matchedGp.buttons.length > 0) {
        const b0 = matchedGp.buttons[0];
        trigger = Math.max(b0?.value || 0, b0?.pressed ? 1 : 0);
      }
      if (matchedGp.buttons.length > 1) {
        const b1 = matchedGp.buttons[1];
        grip = Math.max(b1?.value || 0, b1?.pressed ? 1 : 0);
      }

      // Detect resting touch or press on A/B (right) or X/Y (left)
      // Standard XR mapping: buttons[3] & buttons[4] are primary/secondary face buttons
      const faceIndices = [3, 4, 5, 6];
      let thumbActive = false;
      for (const idx of faceIndices) {
        const btn = matchedGp.buttons[idx];
        if (!btn) continue;
        if (btn.pressed || btn.touched || (typeof btn.value === 'number' && btn.value > 0.05)) {
          thumbActive = true;
          break;
        }
      }
      thumb = thumbActive ? 1 : 0;
    }

    return { trigger, grip, thumb };
  }

  function applyPoseToHand(hand, { trigger, grip, thumb }, lockFingersClenched = false) {
    const effTrigger = lockFingersClenched ? 1.0 : trigger;
    const effGrip = lockFingersClenched ? 1.0 : grip;
    const effThumb = lockFingersClenched ? 1.0 : thumb;

    const idxCurl = effTrigger * 1.28;
    hand.indexJoints.forEach((joint, idx) => {
      joint.rotation.x = idx === 0 ? -idxCurl * 0.72 : -idxCurl * 0.68;
      joint.rotation.z = hand.sideSign * -effTrigger * 0.12;
    });

    const gripCurl = effGrip * 1.32;
    hand.gripFingerJoints.forEach((fJoints, fIdx) => {
      const stagger = 1 - fIdx * 0.06;
      fJoints.forEach((joint, jIdx) => {
        joint.rotation.x = jIdx === 0 ? -gripCurl * 0.74 * stagger : -gripCurl * 0.68 * stagger;
        joint.rotation.z = hand.sideSign * -effGrip * 0.14;
      });
    });

    hand.thumbBase.rotation.z = hand.sideSign * (-0.42 + effThumb * 0.78);
    hand.thumbBase.rotation.x = -effThumb * 0.45;
    hand.thumbTip.rotation.x = -effThumb * 0.55;
  }

  function setPreset(nextPreset) {
    preset = nextPreset === 'cook' ? 'cook' : 'nobody';
    rightHand.rollingPin.visible = preset === 'cook';
  }

  function setDesktopPose({ trigger, grip, thumb } = {}) {
    if (typeof trigger === 'number') desktopPose.trigger = THREE.MathUtils.clamp(trigger, 0, 1);
    if (typeof grip === 'number') desktopPose.grip = THREE.MathUtils.clamp(grip, 0, 1);
    if (typeof thumb === 'number') desktopPose.thumb = THREE.MathUtils.clamp(thumb, 0, 1);
  }

  function update() {
    const inXr = Boolean(renderer?.xr?.isPresenting);
    desktopRig.visible = !inXr;

    if (inXr) {
      syncXrAttachments();
    } else {
      attachedTargetByHand.right = null;
      attachedTargetByHand.left = null;
      if (!rightHand.desktopAnchor.children.includes(rightHand.root)) {
        rightHand.desktopAnchor.add(rightHand.root);
      }
      if (!leftHand.desktopAnchor.children.includes(leftHand.root)) {
        leftHand.desktopAnchor.add(leftHand.root);
      }
      rightHand.root.position.set(0, 0, 0);
      rightHand.root.rotation.set(0, 0, 0);
      leftHand.root.position.set(0, 0, 0);
      leftHand.root.rotation.set(0, 0, 0);
    }

    const rightPose = readGamepadForHand('right');
    const leftPose = readGamepadForHand('left');

    const isCook = preset === 'cook';
    applyPoseToHand(rightHand, rightPose, isCook);
    applyPoseToHand(leftHand, leftPose, false);
  }

  return {
    update,
    setPreset,
    getPreset: () => preset,
    setDesktopPose
  };
}
