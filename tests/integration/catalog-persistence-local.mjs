import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { foods, NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION } from "../../data/foods.js";
import { LEGACY_DATASET_VERSION } from "../../data/foods/catalog-schema.js";
import { convertServing } from "../../js/serving-converter.js";
import { calculateNutrition } from "../../js/nutrition-calculator.js";
import { calculateEnergyTarget } from "../../js/targets/energy-target.js";
import { createProfileTargetCommand } from "../../js/profile/profile-target-command.js";
import { createProfileService } from "../../js/profile/profile-service.js";
import { createFoodLogCommand } from "../../js/logs/food-log-mapper.js";
import { createFoodLogEditCommand } from "../../js/logs/food-log-editor.js";
import { createFoodLogService } from "../../js/logs/food-log-service.js";

assert.ok(process.env.SECURITY_TEST_CONFIG, "An ignored localhost credentials file is required");
const config = JSON.parse(await readFile(process.env.SECURITY_TEST_CONFIG, "utf8"));
const base = new URL(config.API_URL);
assert.ok(base.protocol === "http:" && ["localhost", "127.0.0.1"].includes(base.hostname) && !base.username && !base.password, "Local Docker only");
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(base.href, config.SERVICE_ROLE_KEY, options);
let userId;
try {
  const email = `catalog-f5-${randomUUID()}@example.test`;
  const password = `Local-${randomUUID()}-aA1!`;
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  assert.equal(created.error, null);
  userId = created.data.user.id;
  const owner = createClient(base.href, config.ANON_KEY, options);
  assert.equal((await owner.auth.signInWithPassword({ email, password })).error, null);
  const profile = { displayName: "Catalog local fixture", dateOfBirth: "1990-01-01", sexForEnergyEquation: "female",
    heightCm: 165, weightKg: 63, activityCategory: "low_active", goalType: "maintain", timezoneName: "Asia/Manila" };
  const target = calculateEnergyTarget({ ageYears: 36, ...profile, lifeStageEligibilityConfirmed: true });
  assert.equal((await createProfileService(owner).completeOnboarding(createProfileTargetCommand(profile, target))).ok, true);
  const targetsBefore = await owner.from("calorie_targets").select("*").order("effective_from");
  assert.equal(targetsBefore.error, null);
  const service = createFoodLogService(owner);
  const snapshotBefore = JSON.stringify(foods);
  let legacyRows = 0, priorCatalogRows = 0, currentRows = 0, partialRows = 0;
  for (const [index, food] of foods.entries()) {
    const servingInput = { quantity: food.referenceAmount, unit: food.measurementBasis === "count" ? (food.referenceUnit === "piece" ? "pieces" : "servings") : food.measurementBasis === "volume" ? "milliliters" : "grams", servingDescriptor: null };
    const conversion = convertServing(food, servingInput);
    const nutritionCalculation = calculateNutrition(food, conversion);
    const mapped = createFoodLogCommand({ requestId: randomUUID(), profile,
      result: { food, servingInput, conversion, nutritionCalculation }, consumedAt: new Date() });
    assert.equal(mapped.ok, true);
    // Synthetic old-version logs from unchanged legacy facts; no existing user's log is edited.
    const expectedVersion = index < 11 ? LEGACY_DATASET_VERSION :
      index < 76 ? "v2-filipino-demo-2026-12-16" : NUTRITION_DATASET_VERSION;
    mapped.command.nutritionDatasetVersion = expectedVersion;
    mapped.command.calculationSnapshot.dataset.version = expectedVersion;
    const saved = await service.create(mapped.command);
    assert.equal(saved.ok, true, `${food.id}: ${saved.error?.code ?? saved.code}`);
    assert.equal(saved.log.nutritionDatasetVersion, expectedVersion);
    assert.deepEqual(saved.log.calculationSnapshot, mapped.command.calculationSnapshot);
    for (const key of NUTRIENT_FIELDS) assert.equal(saved.log[key], food.nutritionPerReference[key], `${food.id}/${key}`);
    const replay = await service.create(mapped.command);
    assert.equal(replay.ok, true);
    assert.equal(replay.idempotent, true);
    assert.equal(replay.log.id, saved.log.id);
    const edited = createFoodLogEditCommand(saved.log, { quantity: String(food.referenceAmount * 1.5), localDate: saved.log.localDate, localTime: "12:00" });
    assert.equal(edited.ok, true, food.id);
    const updated = await service.update(edited.command);
    assert.equal(updated.ok, true, `${food.id}: ${updated.error?.code ?? updated.code}`);
    assert.equal(updated.log.normalizedAmount, food.referenceAmount * 1.5);
    assert.equal(updated.log.nutritionDatasetVersion, expectedVersion);
    assert.equal(updated.log.calculationSnapshot.dataset.version, expectedVersion);
    assert.deepEqual(updated.log.calculationSnapshot.food.source, saved.log.calculationSnapshot.food.source);
    for (const key of NUTRIENT_FIELDS) {
      const value = food.nutritionPerReference[key];
      assert.equal(updated.log[key], value === null ? null : Number((value * 1.5).toPrecision(12)), `${food.id}/${key}`);
    }
    if (index < 11) legacyRows++; else if (index < 76) priorCatalogRows++; else currentRows++;
    if (NUTRIENT_FIELDS.some((key) => food.nutritionPerReference[key] === null)) partialRows++;
  }
  const persisted = await owner.from("food_logs").select("id,nutrition_dataset_version");
  assert.equal(persisted.error, null);
  assert.equal(persisted.data.length, foods.length);
  assert.equal(persisted.data.filter((row) => row.nutrition_dataset_version === LEGACY_DATASET_VERSION).length, 11);
  assert.equal(persisted.data.filter((row) => row.nutrition_dataset_version === "v2-filipino-demo-2026-12-16").length, 65);
  assert.equal(persisted.data.filter((row) => row.nutrition_dataset_version === NUTRITION_DATASET_VERSION).length, foods.length - 76);
  const targetsAfter = await owner.from("calorie_targets").select("*").order("effective_from");
  assert.deepEqual(targetsAfter, targetsBefore, "Catalog logs do not mutate target history");
  assert.equal(JSON.stringify(foods), snapshotBefore);
  for (const { id } of persisted.data) assert.equal((await service.delete(id)).ok, true);
  assert.equal((await owner.from("food_logs").select("id")).data.length, 0);
  const report = { localOnly: true, foods: foods.length, legacyRows, priorCatalogRows, currentRows, partialRows,
    createReloadReplayEditDelete: "PASS", targetHistoryUnchanged: true, catalogUnchanged: true };
  await mkdir(".vercel/catalog-f5-review", { recursive: true });
  await writeFile(".vercel/catalog-f5-review/persistence.json", JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report));
} finally {
  if (userId) assert.equal((await admin.auth.admin.deleteUser(userId)).error, null, "Local fixture cleanup");
}
