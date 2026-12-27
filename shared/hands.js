import * as T from "three";

// WebXR joint locations are relative to the player's reference space.
export function floatingHands(renderer, rig, { glove, trim, wire = false }) {
  const bones = new T.CapsuleGeometry(1, 1, 3, 8);
  const materials = [glove, trim].map(
    (color, i) =>
      new T.MeshStandardMaterial({
        color,
        metalness: i ? 0.6 : 0.12,
        roughness: 0.48,
        wireframe: wire && !i,
        emissive: color,
        emissiveIntensity: i ? 0.42 : 0.16,
      }),
  );
  const Y = new T.Vector3(0, 1, 0),
    delta = new T.Vector3(),
    pose = new T.Object3D();
  const V = (...args) => new T.Vector3(...args);
  const fingers = [
    "thumb",
    "index-finger",
    "middle-finger",
    "ring-finger",
    "pinky-finger",
  ];
  const tips = fingers.map((f) => f + "-tip");
  const units = [0, 1].map((i) => {
    const hand = renderer.xr.getHand(i),
      grip = renderer.xr.getControllerGrip(i);
    const ray = renderer.xr.getController(i);
    rig.add(hand, grip, ray);
    const shell = new T.Group();
    const parts = materials.map((m) => new T.InstancedMesh(bones, m, 40));
    parts.forEach((p) => (p.frustumCulled = false));
    shell.add(...parts);
    rig.add(shell);
    let source;
    ray.addEventListener("connected", (e) => (source = e.data));
    ray.addEventListener("disconnected", () => (source = null));
    function segment(a, b, r, accent = 0) {
      delta.subVectors(b, a);
      pose.position.lerpVectors(a, b, 0.5);
      pose.scale.set(r, Math.max(0.003, (delta.length() + r) / 3), r);
      pose.quaternion.setFromUnitVectors(Y, delta.normalize());
      pose.updateMatrix();
      const p = parts[accent];
      p.setMatrixAt(p.count++, pose.matrix);
    }
    function draw() {
      const h = !!source?.hand;
      const j = hand.joints;
      shell.visible =
        !!source &&
        (h
          ? hand.visible &&
            !!j.wrist?.visible &&
            !!j["index-finger-phalanx-proximal"]?.visible &&
            tips.every((k) => j[k]?.visible)
          : grip.visible);
      if (!shell.visible) return null;
      parts.forEach((p) => (p.count = 0));
      const sign = source.handedness === "left" ? -1 : 1;
      const transform = (v) => v.applyMatrix4(grip.matrix);
      const wrist = h ? j.wrist.position : transform(V(0, -0.045, 0.062));
      for (let f = 0; f < 5; f++) {
        const chain = h
          ? [
              "metacarpal",
              "phalanx-proximal",
              ...(f ? ["phalanx-intermediate"] : []),
              "phalanx-distal",
              "tip",
            ].map((k) => j[fingers[f] + "-" + k].position)
          : [0, 1, 2, 3].map((k) =>
              transform(
                V(
                  sign * (f - 2.5) * 0.019,
                  0.007 - Math.max(0, k - 1) * 0.018,
                  -0.038 * k + (f === 0 ? 0.027 : 0),
                ),
              ),
            );
        segment(wrist, chain[1], 0.018);
        for (let n = 1; n < chain.length; n++)
          segment(
            chain[n - 1],
            chain[n],
            f === 0 ? 0.012 : 0.01,
            n === chain.length - 1 ? 1 : 0,
          );
      }
      segment(
        wrist,
        wrist
          .clone()
          .lerp(
            h
              ? j["middle-finger-phalanx-proximal"].position
              : transform(V(0, 0, 0)),
            0.23,
          ),
        0.032,
        1,
      );
      parts.forEach((p) => (p.instanceMatrix.needsUpdate = true));
      if (!h) return null;
      const dir = j[tips[1]].position
        .clone()
        .sub(j["index-finger-phalanx-proximal"].position);
      const pointing =
        dir.length() > 0.052 &&
        tips.slice(2).every((k) => j[k].position.distanceTo(wrist) < 0.135);
      return {
        wrist,
        dir: pointing ? dir.applyQuaternion(rig.quaternion) : null,
      };
    }
    return {
      ray,
      draw,
      get source() {
        return source;
      },
    };
  });
  return units;
}
