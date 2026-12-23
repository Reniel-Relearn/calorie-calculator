import assert from "node:assert/strict";
import test from "node:test";
import { normalizeDashboardLog } from "../js/dashboard/dashboard-data.js";
import { createFoodLogService } from "../js/logs/food-log-service.js";

async function normalizeSaved(row) {
  const service = createFoodLogService({
    async rpc() { return { data: { log: row } }; },
  });
  return (await service.create({})).log;
}

test("count snapshots retain historical evidence, explicit zero and unavailable nutrients", async () => {
  const row = {
    id: "fixture", local_date: "2026-12-19", timezone_at_entry: "Asia/Manila",
    consumed_at: "2026-12-19T02:00:00Z", food_id: "fixture",
    food_name_snapshot: "Archived meal", entered_quantity: "2", entered_unit: "pieces",
    entered_descriptor: null, normalized_amount: "2", normalized_unit: "piece",
    calories_kcal: "120.5", protein_g: null, carbohydrates_g: null, fat_g: null,
    fiber_g: "0", sugar_g: null, sodium_mg: "0",
    nutrition_dataset_version: "historical", source_reference: "fixture",
    calculation_snapshot: { version: "historical" },
  };
  const saved = await normalizeSaved(row);
  assert.deepEqual(normalizeDashboardLog(row), saved);
  assert.equal(saved.caloriesKcal, 120.5);
  assert.equal(saved.fiberG, 0);
  assert.equal(saved.sodiumMg, 0);
  assert.equal(saved.sugarG, null);
  assert.equal(saved.normalizedUnit, "piece");
  assert.deepEqual(saved.calculationSnapshot, row.calculation_snapshot);
});

test("baseline difference for an omitted nutrient column stays visible during refactoring", async () => {
  // Diagnostic only. Missing columns differ from explicit SQL nulls.
  const partial = { id: "partial" };
  assert.equal(normalizeDashboardLog(partial).proteinG, null);
  assert.ok(Number.isNaN((await normalizeSaved(partial)).proteinG));
});

test("both log readers preserve the complete mass snapshot and numeric strings", async () => {
  const row = {
    id: "sample", consumed_at: "2026-12-20T16:00:00Z", timezone_at_entry: "Asia/Manila",
    local_date: "2026-12-21", food_id: "test", food_name_snapshot: "Saved name",
    entered_quantity: "1.5", entered_unit: "cups", entered_descriptor: null,
    normalized_amount: "300", normalized_unit: "g", calories_kcal: "311.5",
    protein_g: "12.1", carbohydrates_g: "50", fat_g: "7", fiber_g: "0",
    sugar_g: null, sodium_mg: "37", nutrition_dataset_version: "old",
    source_reference: "test-source", calculation_snapshot: { version: 1 },
  };
  const expected = {
    id: "sample", consumedAt: row.consumed_at, timezoneAtEntry: "Asia/Manila",
    localDate: "2026-12-21", foodId: "test", foodNameSnapshot: "Saved name",
    enteredQuantity: 1.5, enteredUnit: "cups", enteredDescriptor: null,
    normalizedAmount: 300, normalizedUnit: "g", caloriesKcal: 311.5,
    proteinG: 12.1, carbohydratesG: 50, fatG: 7, fiberG: 0, sugarG: null,
    sodiumMg: 37, nutritionDatasetVersion: "old", sourceReference: "test-source",
    calculationSnapshot: { version: 1 },
  };
  assert.deepEqual(normalizeDashboardLog(row), expected);
  assert.deepEqual(await normalizeSaved(row), expected);
});
