import * as T from "three";
import { player } from "../shared/player.js";
import { sequence } from "../shared/travel.mjs";
import { interior } from "./interior.js";

const room =
  rooms.find(
    (r) => r.id === new URLSearchParams(location.search).get("room"),
  ) || rooms[0];
const { accent, code, symbols } = room;
const $ = (s) => document.querySelector(s);
document.documentElement.style.setProperty("--accent", accent);
document.title = $("#name").textContent = room.name;
$("#menu").href = "./#" + room.id;
const scene = new T.Scene(),
  targets = [];
const status = $("aside");
const vr = $("#vr");
vr.disabled = true;
const machine = sequence(code);
const engine = player(scene, room, {
  spawn: room.id === "lab" ? 0.32 : 1.25,
  constrain(pos) {
    pos.x = T.MathUtils.clamp(pos.x, -1.46, 1.46);
    pos.z = T.MathUtils.clamp(pos.z, -1.69, room.id === "lab" ? 0.85 : 1.48);
  },
  select(ray) {
    const hit = ray.intersectObjects(targets, false)[0];
    hit?.object.userData.press();
  },
});
vr.onclick = async () => {
  try {
    await engine.enter();
  } catch {
    status.textContent =
      "VR unavailable. Use Quest Browser on HTTPS or play here.";
  }
};
function box(parent, x, y, z, w, h, d, color) {
  const mesh = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshStandardMaterial({ color }),
  );
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function panel(parent, x, y, z, w, h, press) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = Math.round((768 * h) / w);
  const ctx = canvas.getContext("2d");
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const face = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: texture }),
  );
  face.position.set(x, y, z);
  parent.add(face);
  if (press) {
    face.userData.press = press;
    targets.push(face);
  }
  return (text, color = accent) => {
    const { width, height } = canvas;
    ctx.fillStyle = "#0d1620";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = 8;
    ctx.strokeRect(9, 9, width - 18, height - 18);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold " + Math.round(height * 0.53) + "px Arial, sans-serif";
    ctx.fillText(text, width / 2, height * 0.53, width * 0.88);
    texture.needsUpdate = true;
  };
}
async function build() {
  const { dark, trim } = await interior(scene, room);
  const door = new T.Group();
  scene.add(door);
  door.position.z = -3.02;
  box(door, 0, 1.43, 0, 2.14, 2.86, 0.22, dark);
  for (const x of [-1.05, 1.05])
    box(door, x, 1.44, 0.12, 0.11, 2.88, 0.18, trim);
  for (const y of [0.1, 0.81, 2.7])
    box(door, 0, y, 0.12, 2.1, 0.09, 0.16, trim);
  panel(door, 0, 2.36, 0.13, 1.86, 0.34)(room.hint);
  const feedback = panel(door, 0, 1.93, 0.135, 1.85, 0.28);
  feedback("Find clues 1, 2 and 3");
  const keys = [];
  let solved = false;
  const unlock = panel(door, 0, 0.52, 0.136, 1.65, 0.35, async () => {
    if (!solved) {
      feedback("Locked • find the clues");
      return;
    }
    if (engine.renderer.xr.isPresenting)
      await engine.renderer.xr.getSession().end();
    location.href = "./#" + room.id;
  });
  unlock("LOCKED");
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.47;
    box(door, x, 1.36, 0.19, 0.45, 0.5, 0.16, trim);
    const label = panel(door, x, 1.36, 0.28, 0.414, 0.46, () => {
      if (solved) return;
      const result = machine(i);
      if (result === "reset") {
        keys.forEach((write, j) => write(symbols[j]));
        feedback("Try again • reset", "#ff8d76");
        return;
      }
      label(symbols[i], "#6cfdbc");
      solved = result === "solved";
      feedback(solved ? "ROOM ESCAPED" : result + " of 3", "#6cfdbc");
      if (solved) {
        unlock("RETURN TO ROOMS", "#6cfdbc");
        status.textContent = "Room escaped! Select RETURN TO ROOMS.";
      }
    });
    keys.push(label);
    label(symbols[i]);
  }
  code.forEach((key, i) => {
    const group = new T.Group();
    group.rotation.y = ((i + 1) * Math.PI) / 2;
    scene.add(group);
    const z = i === 1 && room.id === "lab" ? -1.26 : -1.98;
    box(group, 0, 0.78, z, 0.1, 1.56, 0.1, trim);
    box(group, 0, 0.06, z, 0.76, 0.12, 0.49, dark);
    box(group, 0, 1.53, z, 1.02, 1.22, 0.12, trim);
    panel(group, 0, 1.92, z + 0.07, 0.95, 0.31)(room.clue + " 0" + (i + 1));
    const reveal = panel(group, 0, 1.37, z + 0.07, 0.95, 0.76, () =>
      reveal(symbols[key]),
    );
    reveal("?");
  });
  status.textContent =
    "Look around for three clues • Drag to look • WASD to walk • Select ? to reveal";
  vr.disabled = false;
}
build().catch((e) => {
  console.error(e);
  status.textContent = "Room failed to load. Return to Rooms and retry.";
});
