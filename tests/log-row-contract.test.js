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
