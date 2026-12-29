import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import { calculateFoodInput } from "../../js/app.js";
import { calculateEnergyTarget } from "../../js/targets/energy-target.js";
import { createProfileTargetCommand } from "../../js/profile/profile-target-command.js";
import { createProfileService } from "../../js/profile/profile-service.js";
import { createFoodLogCommand } from "../../js/logs/food-log-mapper.js";
import { createFoodLogService } from "../../js/logs/food-log-service.js";
import { createSettingsService } from "../../js/settings/settings-service.js";

// Explicit local credentials only. Never use this against the shared hosted DB.
assert.ok(process.env.SECURITY_TEST_CONFIG, "Set SECURITY_TEST_CONFIG to an ignored local credentials file.");
const config = JSON.parse(await readFile(process.env.SECURITY_TEST_CONFIG, "utf8"));
const base = new URL(config.API_URL);
assert.ok(base.protocol === "http:" && ["127.0.0.1", "localhost"].includes(base.hostname)
  && !base.username && !base.password, "Local Docker API only");
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(base.href, config.SERVICE_ROLE_KEY, options);
const users = [];
const checks = [];
async function makeUser() {
  const email = `audit-${randomUUID()}@example.test`;
  const password = `Local-${randomUUID()}-aA1!`;
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  assert.equal(created.error, null, "Local disposable account creation");
  users.push(created.data.user.id);
  const client = createClient(base.href, config.ANON_KEY, options);
  const login = await client.auth.signInWithPassword({ email, password });
  assert.equal(login.error, null, "Local synthetic login");
  return { client, id: created.data.user.id, token: login.data.session.access_token };
}
const profile = { displayName: "Audit synthetic", dateOfBirth: "1990-01-01",
  sexForEnergyEquation: "female", heightCm: 165, weightKg: 63,
  activityCategory: "low_active", goalType: "maintain", timezoneName: "Asia/Manila" };
function command(weightKg = 63) {
  const current = { ...profile, weightKg };
  const target = calculateEnergyTarget({ ...current, ageYears: 36,
    lifeStageEligibilityConfirmed: true });
  assert.equal(target.status, "success");
  return createProfileTargetCommand(current, target);
}
try {
  const a = await makeUser(), b = await makeUser();
  const onboarding = await Promise.all(Array.from({ length: 4 }, () =>
    createProfileService(a.client).completeOnboarding(command())));
  assert.ok(onboarding.some((result) => result.ok));
  const profiles = await a.client.from("profiles").select("user_id");
  const initialTargets = await a.client.from("calorie_targets").select("id");
  assert.equal(profiles.error, null); assert.equal(profiles.data.length, 1);
  assert.equal(initialTargets.error, null); assert.equal(initialTargets.data.length, 1);
  checks.push("concurrent onboarding preserves exactly one profile and target; conflict may safely require retry");

  const calculated = calculateFoodInput("100g regular banana");
  const mapped = createFoodLogCommand({ requestId: randomUUID(), profile,
    result: { food: calculated.matches[0], servingInput: { quantity: 100, unit: "grams", servingDescriptor: null },
      conversion: calculated.conversion, nutritionCalculation: calculated.nutritionCalculation }, consumedAt: new Date() });
  assert.equal(mapped.ok, true);
  const logs = await Promise.all(Array.from({ length: 8 }, () =>
    createFoodLogService(a.client).create(mapped.command)));
  assert.ok(logs.every((result) => result.ok));
  assert.equal(logs.filter((result) => !result.idempotent).length, 1);
  const saved = await a.client.from("food_logs").select("id");
  assert.equal(saved.error, null); assert.equal(saved.data.length, 1);
  checks.push("eight concurrent identical food requests create one row and seven idempotent responses");

  const foreign = await createFoodLogService(b.client).create(mapped.command);
  assert.equal(foreign.ok, false);
  const hidden = await b.client.from("food_logs").select("id");
  assert.equal(hidden.error, null); assert.deepEqual(hidden.data, []);
  checks.push("cross-user request-ID collision neither discloses nor overwrites the original log");

  const edits = await Promise.all([64, 65, 66, 67].map((weight) =>
    createSettingsService(a.client).updateProfile(command(weight))));
  assert.ok(edits.some((result) => result.ok));
  const targets = await a.client.from("calorie_targets").select("effective_from,effective_to")
    .order("effective_from");
  assert.equal(targets.error, null);
  assert.equal(targets.data.filter((row) => row.effective_to === null).length, 1);
  assert.equal(targets.data.length, 1 + edits.filter((result) => result.ok && result.targetChanged).length);
  for (let i = 1; i < targets.data.length; i++) {
    assert.ok(Date.parse(targets.data[i - 1].effective_to) <= Date.parse(targets.data[i].effective_from));
  }
  checks.push("concurrent Settings writes preserve one current target and nonoverlapping atomic history");

  const metadata = await a.client.auth.updateUser({ data: { role: "service_role", is_admin: true } });
  assert.equal(metadata.error, null);
  const forbidden = await a.client.rpc("consume_account_delete_attempt", { p_user_id: b.id });
  assert.ok(forbidden.error, "Untrusted user metadata cannot grant service RPC access");
  const escalation = await fetch(new URL(`/auth/v1/admin/users/${b.id}`, base), {
    headers: { apikey: config.ANON_KEY, Authorization: `Bearer ${a.token}` },
  });
  assert.ok([401, 403].includes(escalation.status));
  checks.push("self-assigned metadata roles do not grant privileged RPC or Auth-admin access");

  const attempts = await Promise.all(Array.from({ length: 12 }, () =>
    admin.rpc("consume_account_delete_attempt", { p_user_id: a.id })));
  assert.ok(attempts.every((result) => !result.error));
  assert.equal(attempts.filter((result) => result.data.allowed).length, 5);
  for (const { data } of attempts) {
    assert.ok(Number.isInteger(data.retryAfterSeconds) && data.retryAfterSeconds >= 0 && data.retryAfterSeconds <= 900,
      `Expected a retry delay within the 900-second window, received ${data.retryAfterSeconds} seconds`);
  }
  checks.push("twelve simultaneous deletion-throttle requests allow exactly five; no password attempts sent");

  const capture = {};
  await createProfileService({ rpc: async (_name, params) => {
    Object.assign(capture, params); return { error: { code: "capture-only" } };
  } }).completeOnboarding(command());
  for (const patch of [
    { p_maintenance_kcal: "NaN", p_target_kcal: "NaN" },
    { p_maintenance_kcal: "Infinity", p_target_kcal: "Infinity" },
    { p_input_snapshot: { ...capture.p_input_snapshot, padding: "x".repeat(65536) } },
  ]) {
    const result = await b.client.rpc("complete_profile_onboarding", { ...capture, ...patch });
    assert.equal(result.error?.code, "23514", "Hardened RPC rejects invalid payload");
  }
  checks.push("direct API rejects NaN, infinity and oversized target metadata after local migration");
  console.log(`Security supplement passed: ${checks.length} grouped checks; local-only, two disposable users.`);
  for (const label of checks) console.log(`PASS ${label}`);
} finally {
  for (const id of users) {
    const result = await admin.auth.admin.deleteUser(id);
    if (result.error && result.error.status !== 404) {
      throw new Error("Local disposable-user cleanup failed; inspect local Auth users.");
    }
  }
}
