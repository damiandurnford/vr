import * as T from "three";
import { floatingHands } from "./hands.js";
import { pointJoystick } from "./travel.mjs";

export function player(scene, style, { constrain, select, spawn = 1.2 }) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  document.body.prepend(canvas);
  renderer.xr.enabled = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const rig = new T.Group(),
    camera = new T.PerspectiveCamera(68, 1, 0.025, 60);
  scene.add(rig);
  rig.add(camera);
  camera.rotation.order = "YXZ";
  function reset() {
    rig.position.set(0, 0, spawn);
    rig.rotation.set(0, 0, 0);
    camera.position.set(0, renderer.xr.isPresenting ? 0 : 1.6, 0);
    camera.rotation.set(0, 0, 0);
  }
  reset();
  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener("resize", resize);
  const units = floatingHands(renderer, rig, style);
  const cast = new T.Raycaster();
  const beam = new T.BufferGeometry().setFromPoints([
    new T.Vector3(),
    new T.Vector3(0, 0, -1),
  ]);
  for (const u of units) {
    const line = new T.Line(
      beam,
      new T.LineBasicMaterial({
        color: style.trim,
        transparent: true,
        opacity: 0.65,
      }),
    );
    line.scale.z = 6;
    u.ray.add(line);
    u.ray.addEventListener("select", () => {
      if (!u.ray.visible) return;
      cast.setFromXRController(u.ray);
      select(cast);
    });
  }
  const keys = new Set(),
    point = pointJoystick();
  addEventListener("keydown", (e) => keys.add(e.code));
  addEventListener("keyup", (e) => keys.delete(e.code));
  addEventListener("blur", () => keys.clear());
  let drag;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = {
      x: e.clientX,
      y: e.clientY,
      yaw: rig.rotation.y,
      pitch: camera.rotation.x,
    };
  };
  canvas.onpointercancel = () => (drag = null);
  canvas.onpointermove = (e) => {
    if (!drag || renderer.xr.isPresenting) return;
    rig.rotation.y = drag.yaw + (drag.x - e.clientX) * 0.005;
    camera.rotation.x = T.MathUtils.clamp(
      drag.pitch + (drag.y - e.clientY) * 0.005,
      -1.45,
      1.45,
    );
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 6) {
      cast.setFromCamera(
        {
          x: (e.clientX / innerWidth) * 2 - 1,
          y: 1 - (e.clientY / innerHeight) * 2,
        },
        camera,
      );
      select(cast);
    }
    drag = null;
  };
  let last = 0,
    turnReady = true;
  const pivot = new T.Vector3(),
    offset = new T.Vector3();
  const move = new T.Vector3(),
    front = new T.Vector3(),
    up = new T.Vector3(0, 1, 0);
  const pressed = (k) => Number(keys.has(k));
  function frame(time) {
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    let x = pressed("KeyD") - pressed("KeyA"),
      z = pressed("KeyS") - pressed("KeyW");
    let sprint = keys.has("ShiftLeft") || keys.has("ShiftRight"),
      turn = 0,
      left,
      right;
    for (const unit of units) {
      const hand = unit.draw(),
        src = unit.source;
      if (!src || (!src.hand && !unit.ray.visible)) continue;
      const pad = src.gamepad;
      if (src.handedness === "left") {
        left = hand;
        if (pad && !src.hand) {
          x = pad.axes[2] || 0;
          z = pad.axes[3] || 0;
          sprint = pad.buttons[3]?.pressed;
        }
      } else {
        right = hand;
        if (pad && !src.hand) turn = pad.axes[2] || 0;
      }
    }
    if (Math.abs(turn) < 0.3) turnReady = true;
    if (turnReady && Math.abs(turn) > 0.7) {
      // Pivot around the tracked head even after physical room-scale movement.
      camera.getWorldPosition(pivot);
      rig.rotation.y -= (Math.sign(turn) * Math.PI) / 12;
      camera.getWorldPosition(offset);
      rig.position.add(pivot.sub(offset));
      turnReady = false;
    }
    const stick = Math.hypot(x, z) > 0.15;
    const travel = point(
      left?.dir,
      left && right ? left.wrist.distanceTo(right.wrist) : Infinity,
      stick || Math.abs(turn) > 0.3,
    );
    if (stick) {
      camera.getWorldDirection(front);
      move
        .set(x, 0, z)
        .clampLength(0, 1)
        .applyAxisAngle(up, Math.atan2(-front.x, -front.z));
    } else {
      move.set(travel.x, 0, travel.z);
      sprint = travel.sprint;
    }
    rig.position.addScaledVector(move, dt * (sprint ? 2.9 : 1.45));
    constrain(rig.position);
    renderer.render(scene, camera);
  }
  renderer.xr.addEventListener("sessionstart", () => {
    keys.clear();
    reset();
  });
  renderer.xr.addEventListener("sessionend", () => {
    reset();
    camera.position.y = 1.6;
    point(null);
    resize();
  });
  renderer.setAnimationLoop(frame);
  return {
    renderer,
    rig,
    camera,
    async enter() {
      const session = await navigator.xr.requestSession("immersive-vr", {
        requiredFeatures: ["local-floor"],
        optionalFeatures: ["hand-tracking"],
      });
      await renderer.xr.setSession(session);
    },
  };
}
