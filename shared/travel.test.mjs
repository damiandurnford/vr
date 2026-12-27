import test from "node:test";
import assert from "node:assert/strict";
import { pointJoystick, sequence } from "./travel.mjs";

test("upright arms travel, tilt controls speed and proximity only changes sprint", () => {
  const move = pointJoystick();
  const up = { x: 0, y: 1, z: 0 },
    forward = { x: 0, y: 0, z: -1 };
  assert.equal(move(forward).z, 0);
  assert.equal(move(up, 0.1).sprint, false);
  assert.equal(move({ ...up, x: 0.03 }).x, 0);
  assert.ok(
    Math.abs(move({ ...up, z: -0.3 }).z) < Math.abs(move({ ...up, z: -1 }).z),
  );
  assert.equal(move(forward).z, -1);
  assert.equal(move(forward, 0.1).sprint, true);
  assert.equal(move(forward, 0.16).sprint, true);
  assert.equal(move(forward, 0.21).sprint, false);
  assert.ok(Math.abs(move({ x: -1, y: 0, z: 1 }).x + Math.SQRT1_2) < 1e-6);
});
test("tracking loss and controller override require fresh engagement", () => {
  const move = pointJoystick(),
    right = { x: 1, y: 0, z: 0 };
  for (const blocked of [true, false]) {
    move({ x: 0, y: 1, z: 0 });
    assert.equal(move(right).x, 1);
    move(blocked ? right : null, 0.1, blocked);
    assert.equal(move(right).x, 0);
  }
});
test("wrong inputs reset and solving fires once", () => {
  const push = sequence([2, 3, 1]);
  assert.deepEqual([2, 0, 2, 3, 1, 1].map(push), [
    1,
    "reset",
    1,
    2,
    "solved",
    "complete",
  ]);
});
