import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { foods, NUTRIENT_FIELDS, validateFoodDataset } from "../data/foods.js";
import { recipeEstimateFoods } from "../data/foods/recipe-estimates.js";
import { calculateFoodInput, createApplicationController } from "../js/app.js";
import { convertServing } from "../js/serving-converter.js";
import { calculateNutrition } from "../js/nutrition-calculator.js";
import { createFoodLogCommand } from "../js/logs/food-log-mapper.js";
import { createFoodLogEditCommand } from "../js/logs/food-log-editor.js";
import { formatLoggedServing } from "../js/dashboard/daily-view.js";
import { aggregateDailyLogs } from "../js/dashboard/daily-summary.js";
import { buildWeeklySummary } from "../js/dashboard/weekly-summary.js";

const fixture = name => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url)));
const evidence = fixture("shanghai-source-evidence.json");
const ids = recipeEstimateFoods.map(food => food.id);
const [pork, chicken, related] = recipeEstimateFoods;
function resultFor(food, quantity, unit) {
  const servingInput = { quantity, unit, servingDescriptor: null };
  const conversion = convertServing(food, servingInput);
  return { food, servingInput, conversion, nutritionCalculation: calculateNutrition(food, conversion) };
}
function logFor(food, quantity, unit) {
  const mapped = createFoodLogCommand({ requestId: "71000000-0000-0000-0000-000000000003", profile: { timezoneName: "Asia/Manila" },
    result: resultFor(food, quantity, unit), consumedAt: new Date("2026-12-19T04:00:00Z") });
  assert.equal(mapped.ok, true);
  return { ...mapped.command, id: "local-recipe" };
}

test("84-food candidate preserves every original 81 record apart from active dataset tag", () => {
  assert.equal(foods.length, 84);
  assert.deepEqual(validateFoodDataset(), { ok: true, errors: [] });
  const actual = structuredClone(foods.slice(0, 81));
  for (const food of actual) if (food.catalogProvenance) delete food.catalogProvenance.datasetVersion;
  assert.deepEqual(actual, fixture("pre-shanghai-81.json"));
  assert.equal(foods.filter(food => food.sourceFoodId === "R077").length, 1);
});

for (const source of evidence.records) {
  test(`publisher transcription, fractions, basis safety and history: ${source.id}`, () => {
    const food = foods.find(item => item.id === source.id);
    assert.equal(food.sourceUrl, source.url);
    assert.equal(food.referenceAmount, source.amount);
    assert.equal(food.referenceUnit, source.unit);
    assert.deepEqual(NUTRIENT_FIELDS.map(key => food.nutritionPerReference[key]), source.nutrients);
    const direct = source.unit === "piece" ? "pieces" : "servings";
    for (const quantity of [0.25, 1, 2, 12.75]) {
      const result = resultFor(food, quantity, direct);
      assert.equal(result.conversion.normalizedUnit, source.unit);
      assert.equal(result.conversion.normalizedAmount, quantity);
      assert.equal(result.conversion.grams, undefined);
      const log = logFor(food, quantity, direct);
      assert.equal(log.calculationSnapshot.schemaVersion, "1.1.0");
      assert.deepEqual(log.calculationSnapshot.food.nutritionEvidence, food.nutritionEvidence);
      const saved = JSON.stringify(log);
      const edited = createFoodLogEditCommand(log, { quantity: "0.5", localDate: "2026-12-18", localTime: "12:00" });
      assert.equal(edited.ok, true);
      assert.deepEqual(edited.command.calculationSnapshot.food, log.calculationSnapshot.food);
      assert.deepEqual(edited.command.calculationSnapshot.reference, log.calculationSnapshot.reference);
      for (const key of NUTRIENT_FIELDS) {
        const value = food.nutritionPerReference[key];
        assert.equal(result.nutritionCalculation.nutrition[key], value === null ? null : Number((value * quantity / source.amount).toPrecision(12)));
        assert.equal(edited.command[key], value === null ? null : Number((value * 0.5 / source.amount).toPrecision(12)));
      }
      assert.equal(JSON.stringify(log), saved);
    }
    for (const unit of ["grams", "milliliters", "cups"]) assert.equal(convertServing(food, { quantity: 1, unit }).ok, false);
    for (const quantity of [0, -1, null, undefined, Infinity, NaN, "1"]) assert.equal(convertServing(food, { quantity, unit: direct }).ok, false);
    assert.equal(convertServing(food, { quantity: 1, unit: direct, servingDescriptor: "small" }).ok, false);
    assert.equal(calculateNutrition(food, { normalizedAmount: 100, normalizedUnit: "g", measurementBasis: "mass" }).ok, false);
  });
}

test("source-specific piece/serving arithmetic and approximate chicken relation", () => {
  assert.equal(resultFor(pork, 1, "pieces").nutritionCalculation.nutrition.caloriesKcal, 130.5);
  assert.equal(resultFor(pork, 1, "servings").nutritionCalculation.nutrition.caloriesKcal, 261);
  assert.equal(resultFor(chicken, 1, "pieces").nutritionCalculation.nutrition.caloriesKcal, 48.2);
  assert.equal(resultFor(chicken, 5, "pieces").nutritionCalculation.nutrition.caloriesKcal, 241);
  assert.equal(resultFor(related, 1, "servings").nutritionCalculation.nutrition.caloriesKcal, 176);
  assert.equal(chicken.servingConversions.pieces.approximate, true);
  for (const [food, unit] of [[pork, "servings"], [chicken, "pieces"], [related, "servings"]]) {
    const saved = logFor(food, 1, unit);
    const edited = createFoodLogEditCommand(saved, { quantity: "2", localDate: "2026-12-19", localTime: "12:00" });
    assert.equal(edited.ok, true);
    assert.equal(edited.command.caloriesKcal, saved.caloriesKcal * 2);
    assert.deepEqual(edited.command.calculationSnapshot.serving.conversionMetadata, saved.calculationSnapshot.serving.conversionMetadata);
  }
});

test("generic Shanghai and spring-roll discovery is grouped, deterministic and always explicit", () => {
  for (const query of ["shanghai", "lumpiang shanghai", "lumpia shanghai", "spring roll", "spring rolls", "fried shanghai"]) {
    const result = calculateFoodInput(`2 pieces ${query}`);
    assert.equal(result.applicationState, "AMBIGUOUS", query);
    assert.deepEqual(result.matches.map(food => food.id), ids);
    assert.deepEqual(result.matchGroups.map(group => group.foodIds), [ids.slice(0, 2), ids.slice(2)]);
    assert.equal(result.nutritionCalculation, null);
    assert.deepEqual(calculateFoodInput(`2 pieces ${query}`), result);
  }
  for (const [query, expected] of [["pork shanghai", [ids[0], ids[2]]], ["shanghai pork", [ids[0], ids[2]]],
    ["pork spring rolls", [ids[0], ids[2]]], ["chicken shanghai", [ids[1]]], ["lumpiang shanghai chicken", [ids[1]]]]) {
    const result = calculateFoodInput(query);
    assert.equal(result.applicationState, "AMBIGUOUS");
    assert.deepEqual(result.matches.map(food => food.id), expected);
  }
  for (const query of ["raw shanghai", "uncooked shanghai", "fresh spring roll", "vegetarian shanghai", "shanghai without pork", "japanese spring roll", "yacon shanghai", "shanghai with cheese", "steamed shanghai"]) {
    assert.equal(calculateFoodInput(query).applicationState, "NOT_FOUND", query);
  }
});

test("controller retains amounts, labels grouped choices and permits fractional recipe portions", () => {
  const calls = { results: [], groups: [], errors: [] };
  const ui = new Proxy({ renderSuccess: value => calls.results.push(value), renderAmbiguous: (matches, groups) => calls.groups.push(groups),
    showInvalid: text => calls.errors.push(text), showServingError: text => calls.errors.push(text) }, { get: (target, key) => target[key] ?? (() => {}) });
  const controller = createApplicationController(ui);
  controller.analyze("0.5 pieces shanghai");
  assert.equal(calls.groups[0].length, 2);
  controller.selectFood(pork.id);
  assert.equal(calls.results.at(-1).nutritionCalculation.nutrition.caloriesKcal, 65.25);
  controller.analyze("1 serving chicken shanghai");
  controller.selectFood(chicken.id);
  controller.adjustServing(1);
  assert.equal(calls.results.at(-1).servingInput.quantity, 1.25);
  controller.analyze("100g shanghai");
  controller.selectFood(pork.id);
  assert.match(calls.errors.at(-1), /pieces.*servings/);
});

test("calorie-only portions contribute energy while daily/weekly nutrients remain partial", () => {
  const recipe = logFor(related, 1, "pieces");
  const full = logFor(chicken, 1, "servings");
  const legacy = logFor(foods[0], 100, "grams");
  assert.equal(legacy.calculationSnapshot.schemaVersion, "1.0.0");
  const oldEdit = createFoodLogEditCommand(legacy, { quantity: "50", localDate: "2026-12-19", localTime: "12:00" });
  assert.equal(oldEdit.ok, true);
  assert.equal(formatLoggedServing(recipe), "1 piece");
  assert.equal(formatLoggedServing(full), "1 serving");
  const alone = aggregateDailyLogs([recipe]);
  const mixed = aggregateDailyLogs([recipe, full]);
  assert.equal(alone.caloriesKcal, 176);
  assert.equal(mixed.caloriesKcal, 417);
  for (const key of NUTRIENT_FIELDS.slice(1)) {
    assert.deepEqual(alone.nutrients[key], { value: null, availability: "unavailable" });
    assert.equal(mixed.nutrients[key].availability, "partial");
  }
  const week = buildWeeklySummary({ logs: [recipe, full], targets: [], selectedWeekStart: "2026-12-14", timezoneName: "Asia/Manila", now: new Date("2026-12-19T05:00:00Z") });
  assert.equal(week.ok, true);
  assert.equal(week.rows[5].totals.caloriesKcal, 417);
  assert.equal(week.rows[5].totals.nutrients.proteinG.availability, "partial");
});

test("malformed count metadata and cross-basis snapshot edits fail closed", () => {
  for (const mutation of [food => { food.referenceUnit = "g"; }, food => { food.nutritionEvidence = null; },
    food => { food.servingConversions.servings.countPerUnit = 0; }, food => { food.supportedUnits.push("grams"); },
    food => { food.servingConversions.servings.gramsPerUnit = 30; }]) {
    const food = structuredClone(pork); mutation(food);
    assert.equal(validateFoodDataset([food]).ok, false);
  }
  for (const mutation of [snapshot => { snapshot.reference.unit = "g"; }, snapshot => { snapshot.food.nutritionEvidence = null; },
    snapshot => { snapshot.serving.conversionMetadata.countPerUnit = -1; }, snapshot => { snapshot.serving.conversionMetadata.nativeUnit = "g"; }]) {
    const log = logFor(pork, 1, "servings"); mutation(log.calculationSnapshot);
    assert.equal(createFoodLogEditCommand(log, { quantity: "2", localDate: "2026-12-19", localTime: "12:00" }).ok, false);
  }
});
