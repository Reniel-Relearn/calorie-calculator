import assert from "node:assert/strict";
import test from "node:test";
import * as analysis from "../js/analysis.js";
import * as app from "../js/app.js";

test("the existing app entry exposes the same pure analysis functions", () => {
  assert.equal(app.analyzeFoodInput, analysis.analyzeFoodInput);
  assert.equal(app.calculateFoodInput, analysis.calculateFoodInput);
  assert.deepEqual(analysis.analyzeFoodInput("banana", []).matches, []);
  assert.equal(analysis.calculateFoodInput("100g regular banana").eligibleForSuccess, true);
});
