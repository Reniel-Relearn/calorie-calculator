import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { foods, NUTRIENT_FIELDS } from "../data/foods.js";
import { calculateFoodInput, createApplicationController } from "../js/app.js";
import { parseFoodInput } from "../js/input-parser.js";
import { searchFoods } from "../js/food-search.js";
import { convertServing } from "../js/serving-converter.js";
import { calculateNutrition } from "../js/nutrition-calculator.js";
import { foodSearchRules } from "../data/foods/search-rules.js";
import { createFoodLogCommand } from "../js/logs/food-log-mapper.js";
import { createFoodLogEditCommand } from "../js/logs/food-log-editor.js";
import { aggregateDailyLogs } from "../js/dashboard/daily-summary.js";
import { buildWeeklySummary } from "../js/dashboard/weekly-summary.js";

const matchingMatrix = JSON.parse(readFileSync(new URL("./fixtures/catalog-matching-matrix.json", import.meta.url)));
const matchingOverrides = JSON.parse(readFileSync(new URL("./fixtures/followup-matching-overrides.json", import.meta.url)));
const catalogFingerprint = JSON.stringify(foods);

test("the listed boiled-white-rice alias resolves only to its sourced boiled record", () => {
  const result = calculateFoodInput("100g boiled white rice");
  assert.equal(result.eligibleForSuccess, true);
  assert.deepEqual(result.matches.map(({ id }) => id), ["cooked-white-rice"]);
  assert.equal(calculateFoodInput("100g boiled chicken instant noodles").applicationState, "NOT_FOUND");
});

test("generic munggo requires a choice and never silently substitutes the shrimp-containing dish", () => {
  for (const query of ["shrimp soup", "soup with shrimp", "ginisang munggo with pork", "munggo with pumpkin shrimp okra"]) {
    const result = calculateFoodInput(`100g ${query}`);
    assert.equal(result.applicationState, "NOT_FOUND", query);
    assert.equal(result.nutritionCalculation, null);
  }
  for (const query of ["munggo with shrimp", "mung bean soup with shrimp"]) {
    const result = calculateFoodInput(`100g ${query}`);
    assert.equal(result.eligibleForSuccess, true, query);
    assert.deepEqual(result.matches.map(({ id }) => id), ["mung-bean-soup-with-shrimp"]);
  }
});

test("supported explicit preparation words filter before matching", () => {
  for (const [query, id, preparation] of [
    ["baked pandesal", "pandesal", "baked"],
    ["steamed pork siopao", "pork-siopao", "steamed"],
    ["smoked galunggong", "smoked-galunggong", "smoked"],
    ["barbecued pork", "pork-barbecue", "barbecued"],
  ]) {
    const result = calculateFoodInput(`100g ${query}`);
    assert.equal(result.parsedInput.preparation, preparation, query);
    assert.equal(result.eligibleForSuccess, true, query);
    assert.deepEqual(result.matches.map(({ id }) => id), [id]);
  }
  assert.equal(calculateFoodInput("100g steamed fried fishball").applicationState, "INVALID");
  assert.equal(calculateFoodInput("100g smoked grilled bangus").applicationState, "INVALID");
  assert.equal(calculateFoodInput("100g dried banana").applicationState, "NOT_FOUND");
});

for (const food of foods) {
  test(`all listed aliases keep their exact identity/preparation: ${food.id}`, () => {
    for (const alias of new Set([food.name, ...food.aliases])) {
      const result = searchFoods(parseFoodInput(`100g ${alias}`));
      assert.ok(result.matches.some(({ id }) => id === food.id), `${alias}: ${JSON.stringify(result)}`);
      assert.ok(["MATCH", "AMBIGUOUS"].includes(result.status), alias);
      if (food.id !== "banana") {
        assert.equal(result.matches.length, 1, alias);
      }
    }
  });
}

for (const historical of matchingMatrix.cases) {
  const entry = matchingOverrides.cases.find(({ query }) => query === historical.query) ?? historical;
  test(`reviewed query matrix: ${entry.query}`, () => {
    const before = JSON.stringify(parseFoodInput(entry.query));
    const result = calculateFoodInput(entry.query);
    assert.equal(result.applicationState, entry.status);
    assert.deepEqual(result.matches.map(({ id }) => id), entry.foodIds);
    assert.deepEqual(calculateFoodInput(entry.query), result, "Stable repeated result/order");
    assert.equal(JSON.stringify(parseFoodInput(entry.query)), before);
    assert.equal(JSON.stringify(foods), catalogFingerprint);
    if (entry.status !== "SUCCESS") assert.equal(result.nutritionCalculation, null);
  });
}

test("sidecar constraints refer to exact existing sources and stay immutable", () => {
  assert.equal(foods.find(({ id }) => id === "cooked-white-rice").sourceFoodId, "A020");
  assert.equal(foods.find(({ id }) => id === "mung-bean-soup-with-shrimp").sourceFoodId, "R077");
  for (const [id, rule] of Object.entries(foodSearchRules)) {
    assert.ok(foods.some((food) => food.id === id));
    assert.ok(rule.reason);
    assert.equal(Object.isFrozen(rule), true);
  }
});

function mapFood(food, quantity = 100) {
  const servingInput = { quantity, unit: food.measurementBasis === "volume" ? "milliliters" : "grams", servingDescriptor: null };
  const conversion = convertServing(food, servingInput);
  const nutritionCalculation = calculateNutrition(food, conversion);
  const mapped = createFoodLogCommand({
    requestId: "71000000-0000-0000-0000-000000000001",
    profile: { timezoneName: "Asia/Manila" }, consumedAt: new Date("2026-12-16T04:00:00Z"),
    result: { food, servingInput, conversion, nutritionCalculation },
  });
  assert.equal(mapped.ok, true);
  return { ...mapped.command, id: "local-fixture", timezoneAtEntry: "Asia/Manila" };
}

for (const food of foods.filter(food => food.measurementBasis !== "count")) {
  test(`serving boundaries, basis separation and captured correction: ${food.id}`, () => {
    const unit = food.measurementBasis === "volume" ? "milliliters" : "grams";
    for (const quantity of [0, -1, Number.NaN, Number.POSITIVE_INFINITY, "100", null, undefined]) {
      assert.equal(convertServing(food, { quantity, unit }).ok, false, String(quantity));
    }
    for (const quantity of [0.25, 12.75, 10000]) {
      assert.equal(convertServing(food, { quantity, unit }).normalizedAmount, quantity);
      assert.equal(calculateNutrition(food, convertServing(food, { quantity, unit })).ok, true);
    }
    const incompatible = food.measurementBasis === "volume" ? "grams" : "milliliters";
    assert.equal(convertServing(food, { quantity: 100, unit: incompatible }).ok, false);
    const original = mapFood(food);
    const before = JSON.stringify(original);
    const edited = createFoodLogEditCommand(original, { quantity: "150", localDate: "2026-12-16", localTime: "12:00" });
    assert.equal(edited.ok, true);
    assert.equal(edited.command.normalizedAmount, 150);
    assert.equal(edited.command.calculationSnapshot.dataset.version, original.calculationSnapshot.dataset.version);
    assert.deepEqual(edited.command.calculationSnapshot.food.source, original.calculationSnapshot.food.source);
    for (const key of NUTRIENT_FIELDS) {
      const expected = food.nutritionPerReference[key];
      assert.equal(edited.command[key], expected === null ? null : Number((expected * 1.5).toPrecision(12)));
    }
    assert.equal(JSON.stringify(original), before);
    assert.equal(JSON.stringify(foods), catalogFingerprint);
  });
}

test("household weights remain food-specific; none leak into new foods", () => {
  for (const [query, grams] of [["1 cup cooked white rice", 158], ["0.5 cup boiled white rice", 79],
    ["1 piece grilled chicken breast", 196], ["1 large fried egg", 46], ["1 medium regular banana", 118]]) {
    const result = calculateFoodInput(query);
    assert.equal(result.eligibleForSuccess, true, query);
    assert.equal(result.conversion.normalizedAmount, grams, query);
  }
  for (const food of foods.slice(11, 81)) {
    for (const unit of ["cups", "pieces", "servings", "milliliters"]) {
      assert.equal(convertServing(food, { quantity: 1, unit }).ok, false, `${food.id}: ${unit}`);
    }
    for (const servingDescriptor of ["small", "medium", "large", "slice"]) {
      assert.equal(convertServing(food, { quantity: 1, unit: null, servingDescriptor }).ok, false, `${food.id}: ${servingDescriptor}`);
    }
  }
});

test("partial source fields remain unavailable/partial through calculation, correction and summaries", () => {
  const partials = foods.filter((food) => food.measurementBasis !== "count" && food.catalogProvenance && NUTRIENT_FIELDS.some((key) => food.nutritionPerReference[key] === null));
  assert.deepEqual(partials.map(food => food.sourceFoodId).sort(), ["R004", "R005", "F267", "G163", "R019", "06049"].sort());
  for (const food of partials) {
    const log = mapFood(food);
    const summary = aggregateDailyLogs([log]);
    const week = buildWeeklySummary({ logs: [log], targets: [], selectedWeekStart: "2026-12-14", timezoneName: "Asia/Manila", now: new Date("2026-12-16T05:00:00Z") });
    assert.equal(week.ok, true);
    for (const key of NUTRIENT_FIELDS.filter((field) => food.nutritionPerReference[field] === null)) {
      assert.deepEqual(summary.nutrients[key], { value: null, availability: "unavailable" });
      assert.deepEqual(week.rows[2].totals.nutrients[key], { value: null, availability: "unavailable" });
    }
  }
  const missing = mapFood(foods.find(({ id }) => id === "pork-siopao"));
  const knownZero = mapFood(foods.find(({ id }) => id === "fried-milkfish"));
  assert.deepEqual(aggregateDailyLogs([missing, knownZero]).nutrients.sugarG, { value: 0, availability: "partial" });
});

test("oversized arithmetic fails safely without an arbitrary serving cap", () => {
  const food = foods.find(({ id }) => id === "pandesal");
  assert.equal(calculateNutrition(food, convertServing(food, { quantity: Number.MAX_VALUE, unit: "grams" })).ok, false);
  assert.equal(calculateFoodInput("10000g pandesal").eligibleForSuccess, true);
  for (const query of ["0g pandesal", "-1g pandesal", "1..5g pandesal", "100g rice and egg", "100g rice 50g egg"]) {
    assert.equal(calculateFoodInput(query).eligibleForSuccess, false, query);
  }
});

function recordingController() {
  const calls = { results: [], choices: [], amounts: [], errors: [], saves: 0 };
  const ui = new Proxy({
    renderSuccess: (result) => calls.results.push(result),
    renderAmbiguous: (matches) => calls.choices.push(matches),
    renderNeedsAmount: (food) => calls.amounts.push(food),
    showInvalid: (message) => calls.errors.push(message),
    showServingError: (message) => calls.errors.push(message),
  }, { get: (target, key) => target[key] ?? (() => {}) });
  const foodLogController = { reset() {}, clearResult() {}, setResult() {}, save() { calls.saves++; return { ok: true }; } };
  return { calls, controller: createApplicationController(ui, foods, { foodLogController }) };
}

test("ambiguous selection keeps amount; amount requests/edits never save automatically", () => {
  for (const query of ["rice", "beef", "pork", "egg", "bangus", "banana"]) {
    const { calls, controller } = recordingController();
    controller.analyze(`125g ${query}`);
    assert.equal(calls.choices.length, 1, query);
    const selected = calls.choices[0][0];
    controller.selectFood(selected.id);
    assert.equal(calls.results.at(-1).conversion.normalizedAmount, 125);
    controller.adjustServing(1);
    assert.equal(calls.results.at(-1).conversion.normalizedAmount, 135);
    controller.setServingAmount("12.75");
    assert.equal(calls.results.at(-1).conversion.normalizedAmount, 12.75);
    controller.setServingAmount("0");
    assert.equal(calls.errors.length, 1);
    assert.equal(calls.saves, 0);
  }
  const { calls, controller } = recordingController();
  controller.analyze("pandesal");
  assert.equal(calls.amounts[0].id, "pandesal");
  assert.equal(calls.results.length, 0);
  controller.provideAmount({ amount: "25", servingChoice: "unit:grams" });
  assert.equal(calls.results.at(-1).conversion.normalizedAmount, 25);
  controller.adjustServing(-1);
  controller.adjustServing(-1);
  controller.adjustServing(-1);
  assert.equal(calls.results.at(-1).conversion.normalizedAmount, 5);
  assert.equal(calls.saves, 0);
});

test("Advanced Input recognizes the supported added preparations without interpreting cooked as boiled", () => {
  for (const [food, preparation, id] of [["pandesal", "baked", "pandesal"], ["pork siopao", "steamed", "pork-siopao"],
    ["galunggong", "smoked", "smoked-galunggong"], ["pork", "barbecued", "pork-barbecue"]]) {
    const { calls, controller } = recordingController();
    controller.analyzeAdvanced({ food, amount: "100", unit: "grams", preparation });
    assert.equal(calls.results.at(-1).food.id, id);
    assert.equal(calls.saves, 0);
  }
  assert.equal(calculateFoodInput("100g cooked bangus").applicationState, "NOT_FOUND");
});

test("case, supported punctuation and plural aliases normalize deterministically without fuzzy guesses", () => {
  for (const [query, id] of [["100 g PAN-DE-SAL", "pandesal"], ["100g ＰＡＮＤＥＳＡＬ", "pandesal"],
    ["100g fried eggs", "fried-egg"], ["100g fried HASA-HASA", "fried-hasa-hasa"]]) {
    const result = calculateFoodInput(query);
    assert.equal(result.eligibleForSuccess, true, query);
    assert.deepEqual(result.matches.map(({ id: value }) => value), [id]);
  }
  assert.equal(calculateFoodInput("100g pandesel").applicationState, "NOT_FOUND");
});
