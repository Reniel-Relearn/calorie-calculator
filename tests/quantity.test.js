import assert from "node:assert/strict";
import test from "node:test";
import { foods } from "../data/foods.js";
import { calculateFoodInput } from "../js/analysis.js";
import { convertServing } from "../js/serving-converter.js";
import { normalizedQuantityError, quantityError } from "../js/quantity.js";
import { createFoodLogService } from "../js/logs/food-log-service.js";
import { logWriteMessage } from "../js/logs/log-write-message.js";

for (const [unit, max] of Object.entries({
  grams: 10000, milliliters: 10000, pieces: 100, servings: 100, cups: 50,
})) {
  test(unit + " accepts the limit and rejects larger entries before scaling", () => {
    const food = foods.find(item => convertServing(item, { quantity: 1, unit }).ok);
    assert.ok(food);
    assert.ok(convertServing(food, { quantity: max, unit }).ok);
    const result = convertServing(food, { quantity: max + 0.01, unit });
    assert.equal(result.code, "INVALID_QUANTITY");
    assert.match(result.message, /per entry/);
  });
}

test("rejects the fried rice overflow and preserves normal calculations", () => {
  const rejected = calculateFoodInput("203143314g fried rice");
  assert.equal(rejected.eligibleForSuccess, false);
  assert.equal(rejected.nutritionCalculation, null);
  assert.match(rejected.conversion.message, /10,000 g/);
  assert.equal(calculateFoodInput("203g fried rice").nutritionCalculation.nutrition.caloriesKcal, 379.61);
});

test("descriptor limits, tiny portions and storage boundaries", () => {
  const banana = foods.find(food => food.id === "banana");
  const servingDescriptor = Object.keys(banana.servingDescriptors)[0];
  assert.ok(convertServing(banana, { quantity: 100, servingDescriptor }).ok);
  assert.equal(convertServing(banana, { quantity: 101, servingDescriptor }).code, "INVALID_QUANTITY");
  for (const value of [null, 0, -1, NaN, Infinity, 0.0000001]) assert.ok(quantityError(value, "grams"));
  assert.equal(quantityError(0.000001, "grams"), null);
  assert.ok(normalizedQuantityError(0.0000002));
  assert.ok(normalizedQuantityError(100000000));
  assert.equal(normalizedQuantityError(99999999.999999), null);
});

test("create and edit distinguish range, session, validation, transport and unknown errors", async () => {
  for (const [error, expected] of [
    [{ code: "22003" }, /too large/],
    [{ code: "23514" }, /serving details/],
    [{ status: 401 }, /session/],
    [{ message: "TypeError: Failed to fetch" }, /connection/],
    [{ message: "private detail" }, /Please try again/],
  ]) {
    const service = createFoodLogService({ rpc: async () => ({ error }) });
    for (const action of ["create", "update"]) {
      const result = await service[action]({});
      const message = logWriteMessage(result.code, action === "update");
      assert.match(message, expected);
      assert.doesNotMatch(message, /private detail/);
      if (result.code !== "LOG_NETWORK_ERROR") assert.doesNotMatch(message, /connection/);
    }
  }
});
