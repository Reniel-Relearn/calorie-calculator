import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { foods, NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION, validateFoodDataset } from "../data/foods.js";
import { calculateFoodInput } from "../js/app.js";
import { searchFoods } from "../js/food-search.js";
import { normalizeSearchPhrase } from "../js/search-normalization.js";
import { LEGACY_DATASET_VERSION } from "../data/foods/catalog-schema.js";

const baseline = JSON.parse(readFileSync(new URL("./fixtures/catalog-v1-baseline.json", import.meta.url)));
const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const TEST_VERSION = "test-fixture-1";
const options = { datasetVersion: TEST_VERSION };

// Synthetic validation cases only. These are never exported as application foods.
function fixture(id = "fixture-a") {
  return {
    ...structuredClone(foods[0]),
    id,
    name: id,
    aliases: [id],
    catalogProvenance: {
      schemaVersion: "1.0.0",
      datasetVersion: TEST_VERSION,
      accessedOn: "2026-12-16",
      accessMethod: "indexed-official-text",
      sourceVersion: "synthetic validation fixture",
      referenceBasis: "100 g edible portion",
      citation: "Synthetic test fixture; not an application food/source claim",
      usageScope: "test-only",
      limitations: ["Test-only data, not for consumption tracking"],
    },
  };
}

test("catalog facade preserves frozen records/order and versions content changes", () => {
  assert.equal(LEGACY_DATASET_VERSION, baseline.datasetVersion);
  if (foods.length === 11) assert.equal(NUTRITION_DATASET_VERSION, baseline.datasetVersion);
  else assert.notEqual(NUTRITION_DATASET_VERSION, baseline.datasetVersion);
  assert.deepEqual(foods.slice(0, 11).map(({ id }) => id), Object.keys(baseline.recordHashes));
  for (const food of foods.slice(0, 11)) {
    assert.equal(digest(food), baseline.recordHashes[food.id], food.id);
  }
  assert.deepEqual(validateFoodDataset(), { ok: true, errors: [] });
});

test("preserves seven baseline outcomes; generic banana changes under approved ADR-040", () => {
  for (const [query, expected] of Object.entries(baseline.calculationHashes)) {
    // Keep the original fixture intact as evidence of the explicitly superseded behavior.
    if (query === "1 medium banana") {
      const result = calculateFoodInput(query, foods.slice(0, 11));
      assert.equal(result.status, "AMBIGUOUS");
      assert.deepEqual(result.matches.map(({ id }) => id), ["banana", "saba-banana"]);
      assert.equal(result.parsedInput.quantity, 1);
      assert.equal(result.parsedInput.servingDescriptor, "medium");
      continue;
    }
    assert.equal(digest(calculateFoodInput(query, foods.slice(0, 11))), expected, query);
  }
});

test("catalog records and nested nutrition, aliases and conversions are immutable", () => {
  const visit = (value) => {
    if (value === null || typeof value !== "object") return;
    assert.equal(Object.isFrozen(value), true);
    for (const child of Object.values(value)) visit(child);
  };
  visit(foods);
  assert.throws(() => { foods[0].nutritionPerReference.proteinG = 999; }, TypeError);
  assert.throws(() => { foods[0].aliases.push("unexpected alias"); }, TypeError);
  assert.throws(() => { foods[5].servingConversions.cups.gramsPerUnit = 1; }, TypeError);
});

test("new records need a version change and reproducible provenance", () => {
  assert.equal(validateFoodDataset([fixture()], options).ok, true);
  assert.equal(validateFoodDataset([fixture()]).ok, false);
  const missing = fixture();
  delete missing.catalogProvenance;
  assert.equal(validateFoodDataset([missing], options).ok, false);
});

test("validation preserves null, numeric zero and arbitrary finite reference sizes", () => {
  const food = fixture();
  food.referenceAmount = 10000;
  food.referenceWeightGrams = 10000;
  food.nutritionPerReference.fiberG = null;
  food.nutritionPerReference.sugarG = 0;
  const before = structuredClone(food);
  assert.equal(validateFoodDataset([food], options).ok, true);
  assert.deepEqual(food, before);
  assert.equal(food.nutritionPerReference.fiberG, null);
  assert.equal(food.nutritionPerReference.sugarG, 0);
  assert.equal(NUTRIENT_FIELDS.length, 7);
});

const invalidRecords = [
  ["duplicate or invalid ID spelling", (f) => { f.id = " Leading-ID "; }],
  ["unsearchable alias", (f) => { f.aliases = ["!!!"]; }],
  ["malformed alias list", (f) => { f.aliases = "fixture"; }],
  ["missing preparation", (f) => { f.preparation = ""; }],
  ["zero reference", (f) => { f.referenceAmount = 0; }],
  ["negative reference", (f) => { f.referenceAmount = -1; }],
  ["non-finite reference", (f) => { f.referenceAmount = Infinity; }],
  ["contradictory legacy weight", (f) => { f.referenceWeightGrams = 1; }],
  ["mismatched mass/volume reference", (f) => { f.referenceUnit = "ml"; }],
  ["cross-basis unit", (f) => { f.supportedUnits.push("milliliters"); }],
  ["unknown unit", (f) => { f.supportedUnits.push("bowls"); }],
  ["duplicate unit", (f) => { f.supportedUnits.push("grams"); }],
  ["unit without conversion", (f) => { f.supportedUnits.push("cups"); }],
  ["malformed conversion container", (f) => { f.servingConversions = []; }],
  ["non-finite conversion", (f) => { f.servingConversions.pieces.gramsPerUnit = Infinity; }],
  ["unsourced conversion", (f) => { f.servingConversions.pieces.sourceReference = ""; }],
  ["descriptor with unsupported unit", (f) => {
    f.servingDescriptors.large = { unit: "cups", quantity: 1, grams: 100, sourceReference: "fixture" };
  }],
  ["zero descriptor quantity", (f) => {
    f.servingDescriptors.large = { unit: "pieces", quantity: 0, grams: 100, sourceReference: "fixture" };
  }],
  ["missing nutrient", (f) => { delete f.nutritionPerReference.fiberG; }],
  ["string nutrient", (f) => { f.nutritionPerReference.proteinG = "10"; }],
  ["negative nutrient", (f) => { f.nutritionPerReference.fatG = -1; }],
  ["NaN nutrient", (f) => { f.nutritionPerReference.caloriesKcal = NaN; }],
  ["unavailable calories", (f) => { f.nutritionPerReference.caloriesKcal = null; }],
  ["misspelled nutrient", (f) => { f.nutritionPerReference.fibreG = 1; }],
  ["missing source ID", (f) => { f.sourceFoodId = ""; }],
  ["source reference exceeds the saved-log limit", (f) => { f.sourceReference = "x".repeat(241); }],
  ["live-source misrepresentation", (f) => { f.sourceType = "api"; }],
  ["executable source URL", (f) => { f.sourceUrl = "javascript:alert(1)"; }],
  ["credentialed source URL", (f) => { f.sourceUrl = "https://user:password@example.test/food"; }],
  ["invalid access date", (f) => { f.catalogProvenance.accessedOn = "2026-02-30"; }],
  ["unknown access method", (f) => { f.catalogProvenance.accessMethod = "guessed"; }],
  ["mismatched provenance version", (f) => { f.catalogProvenance.datasetVersion = "other"; }],
  ["missing citation", (f) => { f.catalogProvenance.citation = ""; }],
  ["missing usage scope", (f) => { f.catalogProvenance.usageScope = ""; }],
  ["missing limitations", (f) => { f.catalogProvenance.limitations = []; }],
];

for (const [name, mutate] of invalidRecords) {
  test(`catalog rejects ${name} without mutating input`, () => {
    const food = fixture();
    mutate(food);
    const before = structuredClone(food);
    const result = validateFoodDataset([food], options);
    assert.equal(result.ok, false);
    assert.ok(result.errors.length > 0);
    assert.deepEqual(food, before);
  });
}

test("malformed catalogs and records return errors rather than throwing", () => {
  for (const catalog of [null, {}, [], [null], [[]], ["food"], [true]]) {
    assert.equal(validateFoodDataset(catalog).ok, false);
  }
  assert.equal(validateFoodDataset([fixture()], null).ok, false);
  assert.equal(validateFoodDataset([fixture()], { datasetVersion: "" }).ok, false);
  assert.equal(validateFoodDataset([fixture(), fixture()], options).ok, false);
});

test("mass/volume mixing and unsupported liquid conversions fail validation", () => {
  const volume = structuredClone(foods.find(({ id }) => id === "whole-milk"));
  volume.supportedUnits.push("cups");
  volume.servingConversions.cups = { gramsPerUnit: 240, sourceReference: "fixture" };
  assert.equal(validateFoodDataset([volume]).ok, false);
  volume.supportedUnits = ["milliliters"];
  volume.servingConversions = {};
  volume.referenceWeightGrams = 100;
  assert.equal(validateFoodDataset([volume]).ok, false);
  delete volume.referenceWeightGrams;
  volume.derivation.servingVolumeMilliliters = 0;
  assert.equal(validateFoodDataset([volume]).ok, false);
});

test("matching and collision validation share Unicode, punctuation and plural normalization", () => {
  const first = fixture();
  const second = fixture("fixture-b");
  first.aliases = ["shared-items"];
  second.aliases = ["ＳＨＡＲＥＤ item"];
  assert.equal(normalizeSearchPhrase(first.aliases[0]), "shared item");
  assert.equal(normalizeSearchPhrase(second.aliases[0]), "shared item");
  const result = validateFoodDataset([first, second], options);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('collision "shared item"')));

  const allowance = { phrase: "shared item", foodIds: [first.id, second.id], reason: "Synthetic intentional ambiguity" };
  const allowed = { ...options, intentionalAliasCollisions: [allowance] };
  const before = structuredClone(allowed);
  assert.equal(validateFoodDataset([first, second], allowed).ok, true);
  assert.deepEqual(allowed, before);
  const search = searchFoods({ foodText: "shared item", isValid: true }, [first, second]);
  assert.equal(search.status, "AMBIGUOUS");
  assert.deepEqual(search.matches.map(({ id }) => id), [first.id, second.id]);

  const third = fixture("fixture-c");
  third.aliases = ["shared item"];
  assert.equal(validateFoodDataset([first, second, third], allowed).ok, false);
  assert.equal(validateFoodDataset([first], allowed).ok, false);
  assert.equal(validateFoodDataset([first, second], { ...options, intentionalAliasCollisions: "*" }).ok, false);
  assert.equal(validateFoodDataset([first, second], {
    ...options, intentionalAliasCollisions: [{ ...allowance, reason: "" }],
  }).ok, false);
});
