import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { foods, NUTRIENT_FIELDS } from "../../data/foods.js";
import { convertServing } from "../../js/serving-converter.js";
import { calculateNutrition } from "../../js/nutrition-calculator.js";
import { createFoodLogCommand } from "../../js/logs/food-log-mapper.js";
import { createFoodLogEditCommand } from "../../js/logs/food-log-editor.js";

const literal = value => value === null ? "null" : typeof value === "number" ? String(value) : `'${String(value).replaceAll("'", "''")}'`;
const snapshotLiteral = value => `${literal(JSON.stringify(value))}::jsonb`;
function rpc(command, edit = false) {
  const values = edit
    ? [command.id, command.consumedAt, command.timezoneAtEntry, command.localDate, command.enteredQuantity,
      command.enteredUnit, command.enteredDescriptor, command.normalizedAmount, command.normalizedUnit]
    : [command.requestId, command.consumedAt, command.timezoneAtEntry, command.localDate, command.foodId,
      command.foodNameSnapshot, command.enteredQuantity, command.enteredUnit, command.enteredDescriptor,
      command.normalizedAmount, command.normalizedUnit];
  values.push(...NUTRIENT_FIELDS.map(key => command[key]));
  if (!edit) values.push(command.nutritionDatasetVersion, command.sourceReference);
  return `select public.${edit ? "update" : "create"}_food_log(${values.map(literal).join(",")},${snapshotLiteral(command.calculationSnapshot)});`;
}

/** sql() is supplied only by the disposable local replay harness. No hosted client. */
export function verifyRecipeCatalogPersistence(sql, database) {
  const owner = randomUUID();
  const expectations = [];
  let statements = `begin; insert into auth.users(id,email) values ('${owner}','recipe-replay@example.test');
    set local role authenticated;
    select set_config('request.jwt.claims','{"sub":"${owner}","role":"authenticated"}',true);\n`;
  for (const food of foods) {
    const unit = food.measurementBasis === "count" ? (food.referenceUnit === "piece" ? "pieces" : "servings") :
      food.measurementBasis === "volume" ? "milliliters" : "grams";
    const servingInput = { quantity: food.referenceAmount, unit, servingDescriptor: null };
    const conversion = convertServing(food, servingInput);
    const nutritionCalculation = calculateNutrition(food, conversion);
    const mapped = createFoodLogCommand({ requestId: randomUUID(), profile: { timezoneName: "Asia/Manila" },
      result: { food, servingInput, conversion, nutritionCalculation }, consumedAt: new Date("2026-12-19T04:00:00Z") });
    assert.equal(mapped.ok, true, food.id);
    // Synthetic old versions demonstrate mixed histories; never rewrite an existing log.
    if (food.measurementBasis !== "count") {
      mapped.command.nutritionDatasetVersion = "synthetic-pre-count-history";
      mapped.command.calculationSnapshot.dataset.version = "synthetic-pre-count-history";
    }
    const log = { ...mapped.command, id: mapped.command.requestId };
    const edited = createFoodLogEditCommand(log, { quantity: String(food.referenceAmount * 1.5), localDate: "2026-12-18", localTime: "12:00" });
    assert.equal(edited.ok, true, food.id);
    statements += `${rpc(mapped.command)}\n${rpc(mapped.command)}\n${rpc(edited.command, true)}\n`;
    expectations.push({ food, command: mapped.command, edit: edited.command });
  }
  statements += "select jsonb_build_object('targetCount',(select count(*) from public.calorie_targets)); rollback;";
  const rows = sql(database, statements).split(/\r?\n/).filter(line => line.startsWith("{")).map(line => JSON.parse(line));
  assert.equal(rows.shift().sub, owner);
  for (const { food, command, edit } of expectations) {
    const [created, retry, updated] = rows.splice(0, 3);
    assert.equal(created.idempotent, false, food.id);
    assert.equal(retry.idempotent, true, food.id);
    assert.equal(created.log.id, retry.log.id);
    assert.deepEqual(created.log.calculation_snapshot, command.calculationSnapshot);
    assert.deepEqual(updated.log.calculation_snapshot, edit.calculationSnapshot);
    assert.equal(Number(updated.log.normalized_amount), edit.normalizedAmount);
    assert.equal(updated.log.local_date, "2026-12-18");
    const columns = ["calories_kcal", "protein_g", "carbohydrates_g", "fat_g", "fiber_g", "sugar_g", "sodium_mg"];
    for (const [index, key] of NUTRIENT_FIELDS.entries()) {
      assert.equal(created.log[columns[index]] === null ? null : Number(created.log[columns[index]]), command[key]);
      assert.equal(updated.log[columns[index]] === null ? null : Number(updated.log[columns[index]]), edit[key]);
    }
  }
  assert.deepEqual(rows, [{ targetCount: 0 }]);
  console.log(`Local catalog persistence passed: ${foods.length} foods saved, idempotently retried and edited; mixed snapshot versions; target history unchanged.`);
}
