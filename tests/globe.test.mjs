import assert from "node:assert/strict";
import test from "node:test";
import { Texture, Vector3 } from "three";
import { createEarth } from "../src/components/public/home/network.ts";

test("The globe turns east at constant speed through two full revolutions", () => {
  const degreesPerSecond = 1.53;
  const period = 360 / degreesPerSecond;
  for (const compact of [true, false]) {
    const { model, update } = createEarth(compact, new Texture());
    const earth = model.children[0];
    update(0);
    const start = earth.rotation.clone();
    const pole = new Vector3(0, 1, 0).applyEuler(start);
    for (let step = 1; step <= 720; step++) {
      const seconds = (step * period) / 360;
      update(seconds);
      const degrees = ((earth.rotation.y - start.y) * 180) / Math.PI;
      assert.ok(Math.abs(degrees - step) < 1e-8, "uniform forward motion");
      const currentPole = new Vector3(0, 1, 0).applyEuler(earth.rotation);
      assert.ok(currentPole.distanceTo(pole) < 1e-8, "fixed rotation axis");
    }
    const final = earth.rotation.clone();
    update(2 * period);
    assert.ok(
      earth.rotation.equals(final),
      "redrawing a paused frame must not advance time",
    );
  }
});
