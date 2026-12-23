import { supportedUnitKeys } from "../js/serving-options.js";
import assert from "node:assert/strict";
import test from "node:test";
import { foods } from "../data/foods.js";
import { convertServing } from "../js/serving-converter.js";

test("each catalog unit accepts one unit only where declared", () => {
  const units = ["grams", "milliliters", "cups", "pieces", "servings"];
  for (const food of foods) {
    for (const unit of units) {
      const converted = convertServing(food, { quantity: 1, unit });
      // These two legacy records require an explicit size for pieces.
      const requiresSize = unit === "pieces" && ["fried-egg", "banana"].includes(food.id);
      const expected = food.supportedUnits.includes(unit) && !requiresSize;
      assert.equal(converted.ok, expected, food.id + " " + unit);
      if (requiresSize) assert.ok(Object.keys(food.servingDescriptors).length);
    }
    for (const unit of food.supportedUnits) assert.ok(units.includes(unit), unit);
    for (const servingDescriptor of Object.keys(food.servingDescriptors ?? {})) {
      const result = convertServing(food, { quantity: 1, servingDescriptor });
      assert.equal(result.ok, true, food.id + " " + servingDescriptor);
    }
  }
});

test("advertising cups cannot substitute for missing food-specific evidence", () => {
  const rice = foods.find(food => food.servingConversions?.cups);
  assert.ok(rice);
  const unsupported = { ...rice, servingConversions: {} };
  assert.equal(convertServing(unsupported, { quantity: 1, unit: "cups" }).ok, false);
  assert.equal(convertServing(unsupported, { quantity: 1, unit: "grams" }).ok, true);
});

test("offered units follow catalog order and agree with independent conversion", () => {
  for (const food of foods) {
    const expected = food.supportedUnits.filter(unit =>
      convertServing(food, { quantity: 1, unit }).ok
    );
    assert.deepEqual(supportedUnitKeys(food), expected, food.id);
  }
  const rice = foods.find(food => food.servingConversions?.cups);
  assert.deepEqual(supportedUnitKeys({ ...rice, servingConversions: {} }), ["grams"]);
});
