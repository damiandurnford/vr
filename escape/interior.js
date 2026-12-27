import * as T from "three";
import { GLTFLoader } from "../shared/vendor/gltf.js";

export async function interior(scene, r) {
  const { id, wall, floor, accent } = r;
  const study = id === "study",
    lab = id === "lab",
    tomb = id === "tomb";
  const trim = study
    ? "#aa6c32"
    : lab
      ? "#82aaba"
      : tomb
        ? "#f4b641"
        : "#252633";
  const dark = study
    ? "#26161a"
    : lab
      ? "#152837"
      : tomb
        ? "#193459"
        : "#151728";
  const groups = new Map();
  let seed = 45;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function block(parent, x, y, z, w, h, d, color) {
    const obj = new T.Object3D();
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    parent.add(obj);
    obj.updateWorldMatrix(true, false);
    if (!groups.has(color)) groups.set(color, []);
    groups.get(color).push(obj.matrixWorld.clone());
    parent.remove(obj);
  }
  scene.background = new T.Color("#0a1019");
  scene.add(new T.HemisphereLight(0xfff2de, 0xbccfff, 1.65));
  const light = new T.PointLight(lab ? 0xdeffff : 0xffdfa7, 16, 8);
  light.position.set(0, 3, 0);
  scene.add(light);
  const shade = (color) =>
    new T.Color(color)
      .multiplyScalar(0.72 + 0.08 * Math.floor(5 * random()))
      .getHex();
  for (let i = -4; i < 4; i++)
    for (let j = -4; j < 4; j++) {
      block(scene, i + 0.5, -0.055, j + 0.5, 0.99, 0.11, 0.99, shade(floor));
      block(scene, i + 0.5, 3.96, j + 0.5, 0.99, 0.14, 0.99, shade(wall));
    }
  for (let k = 0; k < 4; k++) {
    const side = new T.Group();
    side.rotation.y = (k * Math.PI) / 2;
    scene.add(side);
    const box = (...args) => block(side, ...args);
    box(0, 2, -4.1, 8.3, 4.1, 0.2, dark);
    for (let j = 0; j < 8; j++)
      for (let i = -4; i < 4; i++) {
        const shift = study || lab ? 0 : (j % 2) * 0.5;
        box(
          i + 0.5 + shift,
          j * 0.5 + 0.25,
          -4,
          0.984,
          0.483,
          0.12,
          shade(wall),
        );
      }
    for (const y of [0.13, 3.48, 3.79]) box(0, y, -3.84, 8, 0.14, 0.29, trim);
    for (const x of [-3.58, 3.58, -1.3, 1.3]) {
      box(x, 1.95, -3.68, 0.27, 3.9, 0.38, dark);
      for (const y of [0.3, 3.35]) box(x, y, -3.68, 0.39, 0.25, 0.52, trim);
      box(x, 1.85, -3.47, 0.048, 2.88, 0.04, lab ? accent : trim);
    }
    if (study)
      for (const x of [-2.45, 2.45]) {
        box(x, 1.8, -3.77, 1.95, 3.3, 0.28, dark);
        for (let j = 0; j < 6; j++) {
          const y = 0.35 + j * 0.51;
          box(x, y, -3.54, 1.97, 0.07, 0.48, wall);
          for (let b = 0; b < 15; b++) {
            const h = 0.26 + 0.16 * random();
            box(
              x - 0.86 + b * 0.122,
              y + 0.035 + h / 2,
              -3.5,
              0.11,
              h,
              0.29,
              shade(
                ["#7a3023", "#314b46", "#764627", "#30304c"][
                  Math.floor(random() * 4)
                ],
              ),
            );
            box(
              x - 0.86 + b * 0.122,
              y + 0.12,
              -3.35,
              0.105,
              0.022,
              0.012,
              trim,
            );
          }
        }
      }
    if (id === "dungeon")
      for (let i = -4; i <= 4; i++) {
        box(i * 0.24, 1.77, -3.78, 0.06, 3.42, 0.08, trim);
        if (i === 0) box(0, 0.8, -3.79, 2.4, 0.08, 0.1, trim);
      }
    if (id === "dungeon" || lab)
      for (const sign of [-1, 1]) {
        for (let j = 0; j < 8; j++)
          box(sign * (1.55 + j * 0.245), 1.87, -3.77, 0.065, 3.15, 0.09, trim);
        for (const y of [1, 2.85])
          box(sign * 2.45, y, -3.66, 2.06, 0.095, 0.1, lab ? accent : trim);
      }
    if (tomb)
      for (let i = -9; i <= 9; i++)
        box(i * 0.38, 3.63, -3.77, 0.21, 0.14, 0.05, dark);
    for (const x of [-1.12, 1.12]) {
      box(x, 2.35, -3.23, 0.18, 0.52, 0.2, dark);
      box(x, 2.35, -3.1, 0.116, 0.38, 0.08, accent);
    }
    const fill = new T.PointLight(accent, 5, 4);
    fill.position.set(0, 2.6, -2.2);
    side.add(fill);
    box(0, 3.82, 0, 8, 0.2, 0.17, dark);
  }
  const cube = new T.BoxGeometry();
  for (const [color, matrices] of groups) {
    const material =
      color === accent
        ? new T.MeshBasicMaterial({ color })
        : new T.MeshStandardMaterial({ color });
    const mesh = new T.InstancedMesh(cube, material, matrices.length);
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    scene.add(mesh);
  }
  // Split the disconnected Meshy islands into props, retaining the original UVs.
  const glb = await new GLTFLoader().loadAsync("assets/" + id + ".glb");
  const original = glb.scene.children[0],
    g = original.geometry;
  const p = g.attributes.position,
    indices = g.index.array;
  function prop(filter, size, x, z, angle = 0, y = 0) {
    const faces = [];
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i],
        b = indices[i + 1],
        c = indices[i + 2];
      if (filter(p.getX(a), p.getY(a), p.getZ(a))) faces.push(a, b, c);
    }
    if (!faces.length) return;
    const geo = new T.BufferGeometry();
    for (const key of Object.keys(g.attributes))
      geo.setAttribute(key, g.attributes[key]);
    geo.setIndex(faces);
    const mesh = new T.Mesh(geo, original.material);
    const bounds = new T.Box3();
    const v = new T.Vector3();
    for (const i of faces) bounds.expandByPoint(v.fromBufferAttribute(p, i));
    const centre = bounds.getCenter(v);
    centre.y = bounds.min.y;
    mesh.scale.setScalar(size);
    mesh.rotation.y = angle;
    mesh.position
      .set(x, y, z)
      .sub(centre.multiplyScalar(size).applyQuaternion(mesh.quaternion));
    scene.add(mesh);
  }
  if (study) {
    prop((x, y, z) => z < -0.29 && y < 1.3, 2, -2.25, -2.6, 0.5);
    prop(
      (x, y, z) => z > 0 && z < 0.4 && x < 0 && x > -0.45,
      2.5,
      2.32,
      -2.42,
      -0.65,
    );
  } else if (lab) {
    prop((x) => x > -3, 0.62, 0, 2.72, Math.PI);
    for (const s of [-1, 1])
      prop((x) => x < -3, 0.76, 2.6 * s, -2.32, s > 0 ? Math.PI + 0.65 : -0.65);
  } else if (tomb) {
    for (const s of [-1, 1]) {
      prop((x, y, z) => z < -1, 1.9, s * 2.95, -3);
      prop((x, y, z) => x < -1.32 && z > 0, 2.7, s * 2.05, -2.45, -s * 0.35);
    }
    prop((x, y, z) => x > -0.95 && x < 0, 2.7, 0, 2.78, Math.PI);
  } else {
    prop((x) => x < 0, 1.65, -3.15, -0.45);
    prop((x) => x > 0, 1.46, 3.04, -0.5);
  }
  return { dark, trim };
}
