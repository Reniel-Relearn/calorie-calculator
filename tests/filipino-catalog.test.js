import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { foods, NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION, validateFoodDataset } from "../data/foods.js";
import { calculateFoodInput, createApplicationController } from "../js/app.js";
import { calculateNutrition } from "../js/nutrition-calculator.js";
import { convertServing } from "../js/serving-converter.js";
import { createFoodLogCommand } from "../js/logs/food-log-mapper.js";
import { foodFamilies, getFoodVariety } from "../data/foods/food-families.js";

const evidence = JSON.parse(readFileSync(new URL("./fixtures/filipino-source-evidence.json", import.meta.url)));
// Retain the original F3 acceptance gate independently of later approved batches.
const additions = foods.slice(11, 76);
const sourceFields = ["energy", "protein", "carbs", "fat", "fiber", "sugar", "sodium"];
const ids = (result) => result.matches.map((food) => food.id);
const bananaIds = ["banana", "saba-banana", "banana-lakatan"];

for (const count of [36, 65, 76]) {
  test(`verified category-batch catalog replay: ${count} records`, () => {
    const catalog = foods.slice(0, count);
    assert.deepEqual(validateFoodDataset(catalog), { ok: true, errors: [] });
    for (const food of catalog.slice(11)) {
      const result = calculateFoodInput(`100g ${food.name}`, catalog);
      assert.equal(result.eligibleForSuccess, true, food.name);
      assert.equal(result.matches[0].id, food.id);
      assert.deepEqual(result.nutritionCalculation.nutrition, food.nutritionPerReference);
    }
  });
}

test("F3 prefix retains exactly the approved 65 additions; five deferred identities remain absent", () => {
  assert.equal(foods.slice(0, 76).length, 76);
  assert.equal(additions.length, 65);
  assert.equal(evidence.records.length, 65);
  assert.equal(new Set(evidence.records.map(({ id }) => id)).size, 65);
  for (const id of ["boiled-squid", "boiled-eggplant", "beef-jerky-tapa", "pork-tocino", "pork-longganisa"]) {
    assert.equal(foods.some((food) => food.id === id), false, id);
  }
  const reviewed = readFileSync(new URL("../docs/catalog/V2_F1_SOURCE_REVALIDATION.md", import.meta.url), "utf8")
    .split("\n").filter((line) => /^\| (?:\d+|Client) \|/.test(line))
    .map((line) => line.split("|").map((cell) => cell.trim()))
    .filter((row) => !row[11].includes("DEFER"));
  assert.deepEqual(new Set(additions.map(({ id }) => id)), new Set(reviewed.map((row) => row[2].replaceAll("`", ""))));
  for (const row of reviewed) {
    const food = additions.find(({ id }) => id === row[2].replaceAll("`", ""));
    assert.deepEqual(Object.values(food.nutritionPerReference), row.slice(4, 11).map((value) => value === "null" ? null : Number(value)), food.id);
  }
});

for (const food of additions) {
  test(`source, scaling, units and log-command compatibility: ${food.id}`, () => {
    const fact = evidence.records.find(({ id }) => id === food.sourceFoodId);
    assert.ok(fact?.basis100g);
    assert.equal(food.sourceUrl, fact.url);
    assert.equal(food.sourceDescription, fact.description);
    assert.deepEqual(NUTRIENT_FIELDS.map((field) => food.nutritionPerReference[field]), sourceFields.map((field) => fact.fields[field]));
    assert.deepEqual(food.supportedUnits, ["grams"]);
    assert.deepEqual(food.servingConversions, {});
    assert.deepEqual(food.servingDescriptors, {});
    assert.equal(food.referenceAmount, 100);
    assert.equal(food.referenceUnit, "g");
    assert.equal(food.catalogProvenance.datasetVersion, NUTRITION_DATASET_VERSION);
    assert.equal(food.catalogProvenance.accessMethod, "indexed-official-text");
    assert.equal(food.catalogProvenance.accessedOn, evidence.accessedOn);
    assert.ok(food.sourceReference.length <= 240, "Existing hosted source-reference constraint");
    assert.match(food.sourceReference, /DOST-FNRI.*2026.*100 g E\.P\..*2019-12-01.*2026-12-16.*Non-commercial/);
    const before = JSON.stringify(food);
    for (const quantity of [25, 100, 150, 10000]) {
      const servingInput = { quantity, unit: "grams", servingDescriptor: null };
      const conversion = convertServing(food, servingInput);
      const nutritionCalculation = calculateNutrition(food, conversion);
      assert.equal(conversion.ok, true);
      assert.equal(nutritionCalculation.ok, true);
      for (const field of NUTRIENT_FIELDS) {
        const reference = food.nutritionPerReference[field];
        assert.equal(nutritionCalculation.nutrition[field], reference === null ? null : Number((reference * quantity / 100).toPrecision(12)), field);
      }
      const mapped = createFoodLogCommand({
        requestId: "71000000-0000-0000-0000-000000000001",
        profile: { timezoneName: "Asia/Manila" },
        consumedAt: new Date("2026-12-16T04:00:00Z"),
        result: { food, servingInput, conversion, nutritionCalculation },
      });
      assert.equal(mapped.ok, true);
      assert.equal(mapped.command.nutritionDatasetVersion, NUTRITION_DATASET_VERSION);
      assert.equal(mapped.command.calculationSnapshot.food.source.sourceReference, food.sourceReference);
      assert.deepEqual(mapped.command.calculationSnapshot.reference.nutrition, food.nutritionPerReference);
    }
    for (const unit of ["pieces", "cups", "milliliters"]) {
      assert.equal(convertServing(food, { quantity: 1, unit }).ok, false, unit);
    }
    assert.equal(JSON.stringify(food), before);
  });
}

test("only the five approved partial records contain unavailable fields; zeros remain numeric", () => {
  const partial = Object.fromEntries(additions.filter((food) => NUTRIENT_FIELDS.some((key) => food.nutritionPerReference[key] === null))
    .map((food) => [food.sourceFoodId, NUTRIENT_FIELDS.filter((key) => food.nutritionPerReference[key] === null)]));
  assert.deepEqual(partial, {
    R004: ["fiberG", "sugarG", "sodiumMg"], R005: ["fiberG", "sugarG", "sodiumMg"],
    F267: ["sugarG"], G163: ["fiberG", "sugarG", "sodiumMg"], R019: ["fiberG", "sugarG", "sodiumMg"],
  });
  assert.equal(foods.find(({ id }) => id === "fried-milkfish").nutritionPerReference.carbohydratesG, 0);
});

test("parent banana searches offer three raw choices without calculating or choosing a variety", () => {
  for (const query of ["banana", "100g banana", "150g raw bananas", "100g saging"]) {
    const result = calculateFoodInput(query);
    assert.equal(result.applicationState, "AMBIGUOUS", query);
    assert.deepEqual(ids(result), bananaIds);
    assert.equal(result.eligibleForSuccess, false);
    assert.equal(result.nutritionCalculation, null);
  }
  assert.equal(Object.isFrozen(foodFamilies[0].members), true);
  assert.equal(getFoodVariety("banana"), "Variety unspecified");
  assert.equal(getFoodVariety("saba-banana"), "Saba");
  assert.equal(getFoodVariety("banana-lakatan"), "Lakatan");
  assert.equal(getFoodVariety("turon"), null);
});

test("specific banana varieties match exactly; unsupported preparations never become Turon", () => {
  for (const [query, id] of [["regular banana", "banana"], ["generic banana", "banana"], ["unspecified banana", "banana"],
    ["saba banana", "saba-banana"], ["banana saba", "saba-banana"], ["saging saba", "saba-banana"],
    ["lakatan", "banana-lakatan"], ["lacatan", "banana-lakatan"], ["banana lakatan", "banana-lakatan"]]) {
    const result = calculateFoodInput(`100g ${query}`);
    assert.equal(result.eligibleForSuccess, true, query);
    assert.deepEqual(ids(result), [id]);
    assert.equal(result.strategy, "exact");
  }
  for (const query of ["fried banana", "fried saba banana", "boiled banana", "dried banana", "banana latundan", "senorita banana"]) {
    assert.equal(calculateFoodInput(`100g ${query}`).applicationState, "NOT_FOUND", query);
  }
  assert.deepEqual(ids(calculateFoodInput("100g turon")), ["turon"]);
  assert.equal(calculateFoodInput("1 medium lakatan").applicationState, "INVALID");
});

function choiceController() {
  const calls = { results: [], choices: [], amounts: [], errors: [] };
  const view = new Proxy({
    renderSuccess: (result) => calls.results.push(result),
    renderAmbiguous: (matches) => calls.choices.push(matches),
    renderNeedsAmount: (food) => calls.amounts.push(food),
    showInvalid: (message) => calls.errors.push(message),
  }, { get: (target, key) => target[key] ?? (() => {}) });
  return { controller: createApplicationController(view), calls };
}

test("choosing a banana preserves entered quantity and never writes a log automatically", () => {
  for (const foodId of bananaIds) {
    const { controller, calls } = choiceController();
    controller.analyze("150g banana");
    assert.equal(calls.choices.length, 1);
    assert.equal(calls.results.length, 0);
    controller.selectFood(foodId);
    assert.equal(calls.results.length, 1);
    assert.equal(calls.results[0].food.id, foodId);
    assert.equal(calls.results[0].conversion.normalizedAmount, 150);
    assert.equal(calls.results[0].servingInput.unit, "grams");
  }
});

test("choice preserves missing-amount and unsupported-descriptor states", () => {
  const missing = choiceController();
  missing.controller.analyze("banana");
  missing.controller.selectFood("banana-lakatan");
  assert.equal(missing.calls.amounts[0].id, "banana-lakatan");
  assert.equal(missing.calls.results.length, 0);
  for (const foodId of ["saba-banana", "banana-lakatan"]) {
    const unsupported = choiceController();
    unsupported.controller.analyze("1 medium banana");
    unsupported.controller.selectFood(foodId);
    assert.equal(unsupported.calls.results.length, 0);
    assert.equal(unsupported.calls.errors.length, 1);
  }
  const supported = choiceController();
  supported.controller.analyze("1 medium banana");
  supported.controller.selectFood("banana");
  assert.equal(supported.calls.results[0].conversion.normalizedAmount, 118);
});
