import { chromium } from "../breach/node_modules/playwright-core/index.mjs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 750 } });
  p.setDefaultTimeout(5500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const root = process.env.VR_URL || "http://127.0.0.1:8142/";
  await p.goto(root + "vista/");
  await p.click("#help");
  await p.click("#close");
  await p.goto(root + "escape/");
  for (const [i, code] of [
    [3, 1, 2],
    [1, 3, 0],
    [2, 0, 3],
    [1, 2, 0],
  ].entries()) {
    await p.locator("#choices button").nth(i).click();
    await p.click("#start");
    await p.waitForFunction(() =>
      document.querySelector("aside").textContent.startsWith("Look"),
    );
    await p.evaluate(async () => {
      const T = await import("three");
      const { floatingHands } = await import("../shared/hands.js");
      for (const r of rooms) {
        const rig = new T.Group();
        const hand = new T.Group(),
          grip = new T.Group();
        hand.joints = { wrist: new T.Group() };
        for (const f of [
          "thumb",
          "index-finger",
          "middle-finger",
          "ring-finger",
          "pinky-finger",
        ]) {
          for (const bone of [
            "metacarpal",
            "phalanx-proximal",
            "phalanx-intermediate",
            "phalanx-distal",
            "tip",
          ]) {
            const joint = new T.Group();
            joint.position.set(
              0.01,
              bone === "tip" && f === "index-finger" ? 0.17 : 0.07,
              0.01,
            );
            hand.joints[f + "-" + bone] = joint;
          }
        }
        const units = floatingHands(
          {
            xr: {
              getHand: () => hand,
              getControllerGrip: () => grip,
              getController: () => new T.Group(),
            },
          },
          rig,
          r,
        );
        const [l, rt] = units;
        l.ray.dispatchEvent({
          type: "connected",
          data: { hand: true, handedness: "left" },
        });
        rt.ray.dispatchEvent({
          type: "connected",
          data: { handedness: "right" },
        });
        if (!l.draw()?.dir?.y) throw Error("point gesture");
        rt.draw();
        let meshes = 0;
        rig.traverse((o) => {
          if (
            o.isInstancedMesh &&
            o.count &&
            o.instanceMatrix.array.every(Number.isFinite)
          )
            meshes++;
        });
        if (meshes !== 4) throw Error("missing hand geometry");
        hand.joints.wrist.visible = false;
        if (l.draw()) throw Error("lost tracking");
      }
    });
    console.log("Simulated hand and grip geometry passed in all rooms");
    const spawn = i === 2 ? 0.32 : 1.25,
      focal = 375 / Math.tan((34 * Math.PI) / 180);
    let yaw = 0;
    async function look(target) {
      while (Math.abs(target - yaw) > 0.003) {
        let dx = Math.round(
          Math.max(-480, Math.min(480, (yaw - target) * 200)),
        );
        await p.mouse.move(600, 375);
        await p.mouse.down();
        await p.mouse.move(600 + dx, 375);
        await p.mouse.up();
        yaw -= dx * 0.005;
      }
      await p.waitForTimeout(140);
    }
    for (const x of [-1.91, 0, 1.91]) {
      const z = x ? spawn : spawn - (i === 2 ? 1.19 : 1.91);
      await look(Math.atan2(-x, z));
      await p.mouse.click(600, 375 + (0.23 * focal) / Math.hypot(x, z));
    }
    await look(0);
    for (const k of [0, ...code])
      await p.mouse.click(
        600 + ((k - 1.5) * 0.47 * focal) / (spawn + 2.74),
        375 + (0.24 * focal) / (spawn + 2.74),
      );
    console.log(await p.textContent("aside"));
    assert.match(await p.textContent("aside"), /Room escaped/);
    await p.mouse.click(600, 375 + (1.08 * focal) / (spawn + 2.884));
    await p.waitForSelector("#choices");
  }
  await p.setViewportSize({ width: 375, height: 750 });
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    375,
  );
  await p.click("#vr");
  await p.click("#close");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
