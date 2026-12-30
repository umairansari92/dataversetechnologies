import assert from "node:assert/strict";
import test from "node:test";
import { revealGeometry } from "../src/components/layout/theme-transition.ts";

test("The reveal starts at the precise center of the header button", () => {
  const button = { left: 178.359375, top: 13.1875, width: 44, height: 44 };
  const { centerX, centerY } = revealGeometry(button, 390, 844);
  assert.equal(centerX, 200.359375);
  assert.equal(centerY, 35.1875);
});

test("The smallest whole-pixel radius reaches every viewport corner", () => {
  for (const [width, height, left, top] of [
    [360, 780, 157, 10],
    [768, 1024, 542.75, 20],
    [1440, 900, 1162.640625, 20],
    [2560, 1440, 1945, 20],
    [844, 390, 12, 312],
  ]) {
    const button = { left, top, width: 44, height: 44 };
    const { centerX, centerY, radius } = revealGeometry(button, width, height);
    const distances = [0, width].flatMap((cornerX) =>
      [0, height].map((cornerY) => Math.hypot(centerX - cornerX, centerY - cornerY)),
    );
    assert.equal(radius, Math.ceil(Math.max(...distances)));
  }
});
