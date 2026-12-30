import { GLTFLoader } from '../kingdom/node_modules/three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
export async function mill(scene) {
  scene.background = new T.Color(0xcbe6ee)
  scene.fog = new T.Fog(0xddebdc, 24, 62)
  scene.add(new T.HemisphereLight(0xfffaff, 0xb6b799, 1.65))
  const sun = new T.DirectionalLight(0xffe4b7, 2.35)
  sun.position.set(8, 16, 9); sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: .1, far: 55 })
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .025
  scene.add(sun)
  const cube = new T.BoxGeometry(), rock = new T.DodecahedronGeometry(), mats = new Map()
  function mesh(g, c, x, y, z, w, h, d, parent = scene) {
    if (!mats.has(c)) mats.set(c, new T.MeshStandardMaterial(c.isTexture ? { map: c } : { color: c }))
    const m = new T.Mesh(g, mats.get(c)); parent.add(m); m.position.set(x, y, z); m.scale.set(w, h, d)
    m.castShadow = m.receiveShadow = true; return m
  }
  const box = (...args) => mesh(cube, ...args)
  const atlas = await new T.TextureLoader().loadAsync('./textures/watermill.jpeg')
  atlas.colorSpace = T.SRGBColorSpace
  function crop(x, y, w, h) {
    const t = atlas.clone(); t.offset.set(x / 2048, 1 - (y + h) / 2048); t.repeat.set(w / 2048, h / 2048); t.anisotropy = 8; t.needsUpdate = true; return t
  }
  const wood = crop(80, 1754, 435, 42), dark = 0x573623, oak = 0xad703b, stone = crop(1171, 327, 376, 281)
  box(stone, 0, 3.3, 0, 10, 6.6, 7)
  for (const s of [-1, 1]) {
    box(crop(625, 316, 505, 294), 0, 3.3, s * 3.51, 10, 6.6, .03)
    for (const x of [-2.65, 2.65]) {
      box(dark, x, 5.2, s * 3.58, 1.36, 1.87, .16)
      box(crop(1853, 1166, 113, 147), x, 5.2, s * 3.68, 1.27, 1.81, .06)
      box(wood, x, 4.24, s * 3.66, 1.6, .14, .36)
    }
    for (let i = 0; i < 14; i++)box(wood, s * 4.96, 6.7 + i * .2, 0, .19, .198, 7 - i * .49)
    for (const [y, w, h, map] of [[1.91, 1.65, 2.95, crop(1512, 1238, 166, 267)], [5.15, 1.26, 1.76, crop(1853, 1166, 113, 147)]]) {
      box(map, s * 5.08, y, 0, w, h, .16).rotation.y = s * Math.PI / 2
      box(wood, s * 5.11, y + h / 2, 0, .35, .19, w + .42)
    }
    box(crop(80, 799, 410, 210), 0, 8.03, s * 2.04, 11.25, .23, 5.25).rotation.x = s * .68
    box(wood, 0, 6.34, s * 4.07, 11.4, .24, .2)
    for (const side of [-1, 1]) box(wood, side * 5.64, 8.03, s * 2.04, 5.36, .29, .18).rotation.set(s * .68, Math.PI / 2, 0)
  }
  box(wood, 0, 9.72, 0, 11.5, .23, .34)
  box(crop(1758, 814, 71, 198), -3.6, 9, 0, 1, 3.6, 1)
  box(0x635950, -3.6, 10.84, 0, 1.23, .28, 1.23)
  const wheel = new T.Group(); scene.add(wheel); wheel.position.set(.4, 2.58, 4.7)
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16, X = Math.cos(a), Y = Math.sin(a)
    box(wood, 2.45 * X, 2.45 * Y, 0, 1.48, .13, .48, wheel).rotation.set(0, Math.PI / 2, a, 'ZYX')
    for (const z of [-.77, .77]) {
      box(wood, 2.47 * X, 2.47 * Y, z, .53, .32, .19, wheel).rotation.z = a + Math.PI / 2
      if (i % 4 === 0) {
        box(oak, 1.24 * X, 1.24 * Y, z, 2.47, .22, .21, wheel).rotation.z = a
        mesh(rock, 0x342924, 2.4 * X, 2.4 * Y, z * 1.16, .074, .074, .07, wheel)
      }
    }
  }
  mesh(new T.CylinderGeometry(.32, .32, 3, 12), dark, .4, 2.58, 4.86, 1, 1, 1).rotation.x = Math.PI / 2
  box(stone, .4, 1.12, 6.08, 1.4, 2.37, .83)
  for (const z of [4.03, 5.37]) {
    box(wood, -6, 5.73, z, 13, .52, .14)
    for (let x = -12; x < 1; x += 1.5)box(dark, x, 5.72, z, .13, .73, .22)
    for (let x = -11; x < -1; x += 3) {
      box(dark, x, 2.77, z, .25, 5.55, .25)
      if (x < -2) for (const s of [-1, 1]) box(wood, x + 1.5, 3, z, 4.95, .16, .15).rotation.z = s * .93
    }
  }
  box(0x59b7ba, -6, 5.65, 4.7, 13, .15, 1.25)
  let seed = 37
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const river = box(0x258e97, 0, -.19, 7, 100, .36, 9)
  river.material.roughness = .28
  box(0x86a843, 0, .1, -22, 100, .74, 51)
  box(0x75953c, 0, .02, 35, 100, .64, 48)
  for (let i = 0; i < 155; i++) {
    const x = rand() * 45 - 22, z = i % 2 ? 3.4 : 11, r = .32 + rand() * .59
    mesh(rock, i % 3 ? 0x747263 : 0x899449, x, .04, z + rand() * .54, r, r * .72, r * .75).rotation.y = i
  }
  // Leave the mill, flume and orbit camera's approach clear.
  async function plantOaks() {
    const { scene: oak } = await new GLTFLoader().loadAsync('./oaktree.glb')
    const bounds = new T.Box3().setFromObject(oak)
    const center = bounds.getCenter(new T.Vector3())
    const height = bounds.max.y - bounds.min.y
    const grove = [[-10, 0, 12], [-16, 1, 15], [-21, 2, 10], [-25, 0, 14], [-13, 2, 5], [-18, 2, 6], [13, 1, 6], [8, -5, 7], [10, -2, 13], [16, 1, 11], [-6, -8, 14], [2, -10, 15], [-14, 13, 10], [21, 14, 13]]
    for (let i = 0; i < 200; i++) {
      const x = rand() * 60 - 30, z = rand() * 60 - 31
      if (z < -10 || z > 22 || Math.abs(x) > 17 && (z < 2 || z > 12)) {
        if (grove.every(([a, b]) => Math.hypot(a - x, b - z) > 6)) grove.push([x, z, 9 + rand() * 9])
      }
    }
    const transforms = grove.map(([x, z, h]) => {
      const scale = h / height, width = scale * (.88 + rand() * .28)
      return new T.Matrix4().makeTranslation(x, z > 10 ? .25 : .39, z)
        .multiply(new T.Matrix4().makeRotationY(rand() * Math.PI * 2))
        .scale(new T.Vector3(width, scale, width))
        .multiply(new T.Matrix4().makeTranslation(-center.x, -bounds.min.y, -center.z))
    })
    const shades = grove.map(() => new T.Color().setHSL(.21 + rand() * .1, .32, .68 + rand() * .2))
    oak.traverse(part => {
      if (!part.isMesh) return
      const mat = part.material
      const leaves = mat.name.startsWith('Leaf')
      mat.transparent = false; mat.depthWrite = true; mat.alphaTest = leaves ? .42 : 0
      mat.roughness = .9
      const trees = new T.InstancedMesh(part.geometry, mat, grove.length)
      transforms.forEach((matrix, i) => {
        trees.setMatrixAt(i, matrix.clone().multiply(part.matrixWorld))
        if (leaves) trees.setColorAt(i, shades[i])
      })
      trees.castShadow = trees.receiveShadow = true
      scene.add(trees)
    })
  }
  plantOaks().catch(console.error)
  const ripples = Array.from({ length: 190 }, () => box(0x86d6ce, rand() * 40 - 20, 0, 4 + rand() * 6.7, .15 + rand(), .012, .045))
  const drops = Array.from({ length: 110 }, () => mesh(rock, 0xb6e6e7, 0, 0, 4.15 + rand() * 1.1, .046, .17, .046))
  return t => {
    wheel.rotation.z = -t * .32
    ripples.forEach((m, i) => m.position.x = (i * 3.73 + t * 1.2) % 40 - 20)
    drops.forEach((m, i) => {
      const f = (t * .85 + i / 110) % 1
      m.position.x = .52 + 2.92 * Math.sin(f * 1.61) + .12 * Math.sin(i)
      m.position.y = 5.66 * (1 - f * f)
      m.rotation.z = 1.5 * (1 - f)
    })
  }
}
