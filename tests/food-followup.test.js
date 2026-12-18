import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { foods, NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION, validateFoodDataset } from "../data/foods.js";
import { followupFoods } from "../data/foods/followup-foods.js";
import { mextFoods } from "../data/foods/mext-foods.js";
import { foodFamilies } from "../data/foods/food-families.js";
import { calculateFoodInput, createApplicationController } from "../js/app.js";
import { convertServing } from "../js/serving-converter.js";
import { calculateNutrition } from "../js/nutrition-calculator.js";
import { createFoodLogCommand } from "../js/logs/food-log-mapper.js";
import { createFoodLogEditCommand } from "../js/logs/food-log-editor.js";

const read = name => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url)));
const baseline = read("catalog-2026-12-16-baseline.json");
const evidence = read("followup-source-evidence.json");
const ids = result => result.matches.map(f => f.id);

test("the reconciled follow-up adds exactly five evidenced foods and preserves all 76 prior records", () => {
  assert.equal(foods.length, 81);
  assert.deepEqual(validateFoodDataset(), { ok: true, errors: [] });
  assert.deepEqual(foods.slice(0, 76).map(f => f.id), Object.keys(baseline.fingerprints));
  assert.deepEqual(foods.slice(76).map(f => f.id), evidence.records.map(f => f.foodId));
  for (const food of foods.slice(0, 76)) {
    const copy = JSON.parse(JSON.stringify(food));
    if (copy.catalogProvenance) delete copy.catalogProvenance.datasetVersion;
    assert.equal(createHash("sha256").update(JSON.stringify(copy)).digest("hex"), baseline.fingerprints[food.id], food.id);
  }
});

for (const food of [...followupFoods, ...mextFoods]) {
  test(`independent source transcription, scaling and historical snapshots: ${food.id}`, () => {
    const source = evidence.records.find(s => s.foodId === food.id);
    assert.equal(food.sourceFoodId, source.id);
    assert.equal(food.sourceDescription, source.description);
    assert.equal(food.sourceUrl, source.url);
    assert.deepEqual(NUTRIENT_FIELDS.map(k => food.nutritionPerReference[k]), ["energy", "protein", "carbs", "fat", "fiber", "sugar", "sodium"].map(k => source.fields[k]));
    assert.equal(food.catalogProvenance.accessedOn, "2026-12-18");
    assert.equal(food.catalogProvenance.datasetVersion, NUTRITION_DATASET_VERSION);
    assert.ok(food.sourceReference.length <= 240);
    assert.match(food.catalogProvenance.citation, /December-18-2026/);
    assert.deepEqual(food.supportedUnits, ["grams"]);
    for (const quantity of [25, 100, 150]) {
      const servingInput = { quantity, unit: "grams", servingDescriptor: null };
      const conversion = convertServing(food, servingInput);
      const nutritionCalculation = calculateNutrition(food, conversion);
      const mapped = createFoodLogCommand({ requestId: "71000000-0000-0000-0000-000000000002", profile: { timezoneName: "Asia/Manila" }, consumedAt: new Date("2026-12-18T04:00:00Z"), result: { food, servingInput, conversion, nutritionCalculation } });
      assert.equal(mapped.ok, true);
      const saved = { ...mapped.command, id: "local-fixture" };
      const edited = createFoodLogEditCommand(saved, { quantity: "50", localDate: "2026-12-17", localTime: "12:00" });
      assert.equal(edited.ok, true);
      for (const key of NUTRIENT_FIELDS) {
        const value = food.nutritionPerReference[key];
        assert.equal(nutritionCalculation.nutrition[key], value === null ? null : Number((value * quantity / 100).toPrecision(12)));
        assert.equal(edited.command[key], value === null ? null : Number((value / 2).toPrecision(12)));
      }
      assert.equal(edited.command.calculationSnapshot.dataset.version, NUTRITION_DATASET_VERSION);
      assert.deepEqual(edited.command.calculationSnapshot.food.source, saved.calculationSnapshot.food.source);
    }
    for (const unit of ["pieces", "cups", "milliliters", "servings"]) assert.equal(convertServing(food, { quantity: 1, unit }).ok, false);
  });
}

test("munggo parent spellings and dish names require explicit choice, including one supported dish", () => {
  for (const word of ["mungo", "munggo", "monggo", "mongo", "mung bean"]) {
    const r = calculateFoodInput(`150g ${word}`);
    assert.equal(r.applicationState, "AMBIGUOUS", word);
    assert.deepEqual(ids(r), ["mung-bean-soup-with-shrimp", "boiled-green-mung-beans"]);
    assert.equal(r.nutritionCalculation, null);
  }
  for (const word of ["ginisang mungo", "ginisang munggo", "ginisang monggo", "mung bean soup", "mungo bean soup"]) {
    const r = calculateFoodInput(`150g ${word}`);
    assert.equal(r.applicationState, "AMBIGUOUS", word);
    assert.deepEqual(ids(r), ["mung-bean-soup-with-shrimp"]);
    assert.equal(r.nutritionCalculation, null);
  }
});

test("qualified spellings retain exact soup identity and never discard extra ingredients", () => {
  for (const word of ["mungo", "munggo", "monggo", "mongo"]) {
    for (const query of [`${word} with shrimp`, `${word} bean soup with shrimp`]) {
      const r = calculateFoodInput(`100g ${query}`);
      assert.equal(r.eligibleForSuccess, true, query);
      assert.deepEqual(ids(r), ["mung-bean-soup-with-shrimp"]);
    }
    for (const query of [`ginisang ${word} with shrimp`, `ginisang ${word} sa hipon`]) {
      const r = calculateFoodInput(`100g ${query}`);
      assert.equal(r.applicationState, "AMBIGUOUS", query);
      assert.deepEqual(ids(r), ["mung-bean-soup-with-shrimp"]);
      assert.equal(r.nutritionCalculation, null);
    }
  }
  for (const query of ["ginisang munggo with pork", "mungo with pumpkin shrimp okra", "munggo with kalabasa hipon and okra", "munggo without shrimp", "munggo with no shrimp", "mungo with tinapa", "munggo vegetarian", "shrimp soup", "mongol", "shanghai", "lumpiang shanghai", "pork shanghai", "chicken shanghai", "fried shanghai", "fried lumpiang shanghai", "fried kalabasa", "raw pumpkin", "fried suwahe", "raw okra"]) {
    assert.equal(calculateFoodInput(`100g ${query}`).applicationState, "NOT_FOUND", query);
  }
});

test("ingredient family queries cannot silently imply a cooking method, species or recipe", () => {
  for (const [query, expected] of [["okra", ["boiled-okra"]], ["shrimp", ["boiled-suwahe-shrimp"]], ["boiled hipon", ["boiled-suwahe-shrimp"]], ["pumpkin", ["kalabasa-squash-unspecified", "boiled-winter-squash-mext-06049"]], ["kalabasa", ["kalabasa-squash-unspecified", "boiled-winter-squash-mext-06049"]], ["boiled kalabasa", ["boiled-winter-squash-mext-06049"]], ["boiled pumpkin", ["boiled-winter-squash-mext-06049"]]]) {
    const r = calculateFoodInput(`100g ${query}`);
    assert.equal(r.applicationState, "AMBIGUOUS", query);
    assert.deepEqual(ids(r), expected);
    assert.equal(r.nutritionCalculation, null);
  }
  assert.equal(calculateFoodInput("100g boiled okra").eligibleForSuccess, true);
  assert.equal(calculateFoodInput("100g boiled green mung beans").eligibleForSuccess, true);
  assert.equal(foods.find(f => f.id === "kalabasa-squash-unspecified").preparation, "unspecified");
  for (const group of foodFamilies) for (const member of group.members) assert.ok(foods.some(f => f.id === member.foodId));
});

test("R077 remains one original cooked reference, not a new sauteed or four-ingredient dish", () => {
  const matching = foods.filter(f => f.sourceFoodId === "R077");
  assert.equal(matching.length, 1);
  assert.equal(matching[0].id, "mung-bean-soup-with-shrimp");
  assert.equal(matching[0].preparation, "cooked");
  assert.deepEqual(matching[0].nutritionPerReference, { caloriesKcal: 50, proteinG: 3.1, carbohydratesG: 8.3, fatG: 0.5, fiberG: 2.8, sugarG: 1.4, sodiumMg: 180 });
});

test("MEXT acknowledgement and unknown total sugars stay distinct from D225", () => {
  const food = mextFoods[0];
  assert.equal(food.sourceFoodId, "06049");
  assert.equal(food.catalogProvenance.accessMethod, "direct-source");
  assert.match(food.catalogProvenance.citation, /日本食品標準成分表/);
  assert.match(food.catalogProvenance.usageScope, /source acknowledgement/);
  assert.equal(food.nutritionPerReference.carbohydratesG, 21.3);
  assert.equal(food.nutritionPerReference.sugarG, null);
  assert.equal(foods.find(f => f.sourceFoodId === "D225").preparation, "unspecified");
});

test("G120 correction affects new calculations without backfilling older null snapshots", () => {
  const current = followupFoods.find(f => f.sourceFoodId === "G120");
  assert.deepEqual([current.nutritionPerReference.fiberG, current.nutritionPerReference.sugarG, current.nutritionPerReference.sodiumMg], [0, 0, 94]);
  const old = { ...current, nutritionPerReference: { ...current.nutritionPerReference, fiberG: null, sugarG: null, sodiumMg: null } };
  const servingInput = { quantity: 100, unit: "grams", servingDescriptor: null };
  const conversion = convertServing(old, servingInput);
  const mapped = createFoodLogCommand({ requestId: "71000000-0000-0000-0000-000000000002", profile: { timezoneName: "Asia/Manila" }, consumedAt: new Date("2026-12-18T04:00:00Z"), result: { food: old, servingInput, conversion, nutritionCalculation: calculateNutrition(old, conversion) } });
  assert.equal(mapped.ok, true);
  const saved = { ...mapped.command, id: "prior-g120-fixture", nutritionDatasetVersion: "v2-filipino-demo-2026-12-18" };
  saved.calculationSnapshot.dataset.version = saved.nutritionDatasetVersion;
  const before = JSON.stringify(saved);
  const edited = createFoodLogEditCommand(saved, { quantity: "150", localDate: "2026-12-18", localTime: "12:00" });
  assert.equal(edited.ok, true);
  for (const key of ["fiberG", "sugarG", "sodiumMg"]) assert.equal(edited.command[key], null);
  assert.equal(edited.command.calculationSnapshot.dataset.version, "v2-filipino-demo-2026-12-18");
  assert.equal(JSON.stringify(saved), before);
});

test("choosing a family member preserves quantity and requests amount when missing", () => {
  for (const query of ["150g mungo", "mungo"]) {
    const calls = { results: [], amounts: [] };
    const view = new Proxy({ renderSuccess: r => calls.results.push(r), renderNeedsAmount: f => calls.amounts.push(f) }, { get: (o, k) => o[k] ?? (() => {}) });
    const controller = createApplicationController(view);
    controller.analyze(query);
    controller.selectFood("boiled-green-mung-beans");
    if (query.startsWith("150")) assert.equal(calls.results[0].conversion.normalizedAmount, 150);
    else assert.equal(calls.amounts[0].id, "boiled-green-mung-beans");
  }
});
