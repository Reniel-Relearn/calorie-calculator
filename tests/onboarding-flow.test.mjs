import test from "node:test";
import assert from "node:assert/strict";
import { createProfileReview, validateOnboardingStep } from "../js/profile/onboarding-flow.js";
import { calculateEnergyTarget } from "../js/targets/energy-target.js";
import { validateProfileInput } from "../js/profile/profile-validation.js";
import { formatNutrient } from "../js/ui.js";

const options = { asOfDate: "2026-12-01" };
const values = { displayName: "Test Person", dateOfBirth: "1990-01-01", sexForEnergyEquation: "female", heightCm: "165", weightKg: "63", activityCategory: "low_active", goalType: "maintain", timezoneName: "Asia/Manila", lifeStageEligibilityConfirmed: true, directionalSafetyEligibilityConfirmed: true };

test("presentation preserves zero and unavailable nutrition as different values", () => {
  assert.equal(formatNutrient(0, 1, "g"), "0 g");
  for (const missing of [null, undefined, NaN, Infinity]) assert.equal(formatNutrient(missing, 1, "g"), "—");
  assert.equal(formatNutrient(1.25, 1, "g"), "1.3 g");
});

test("progressive validation checks the current fields without requiring unfinished stages", () => {
  const partial = { displayName: "Test", dateOfBirth: "1990-01-01", sexForEnergyEquation: "female", timezoneName: "Asia/Manila" };
  assert.equal(validateOnboardingStep(partial, 1, options).ok, true);
  assert.equal(validateOnboardingStep(partial, 2, options).firstField, "heightCm");
  assert.equal(validateOnboardingStep(partial, 3, options).firstField, "activityCategory");
  assert.equal(createProfileReview(partial, options).ok, false);
});

test("review uses the authoritative engine for every approved goal and preserves source values", () => {
  for (const goalType of ["maintain", "lose", "gain"]) {
    const input = Object.freeze({ ...values, goalType });
    const result = createProfileReview(input, options);
    assert.equal(result.ok, true);
    assert.deepEqual(result.target, calculateEnergyTarget(validateProfileInput(input, options).targetInput));
    assert.equal(result.profile.goalType, goalType);
    assert.equal(Object.hasOwn(result.profile, "directionalSafetyEligibilityConfirmed"), false);
  }
});

test("review fails safely for missing confirmations and unsupported directional outcomes", () => {
  assert.equal(validateOnboardingStep({ ...values, goalType: "lose", directionalSafetyEligibilityConfirmed: false }, 4, options).ok, false);
  assert.equal(validateOnboardingStep({ ...values, directionalSafetyEligibilityConfirmed: false }, 4, options).ok, true);
  const result = createProfileReview({ ...values, goalType: "lose", weightKg: "45" }, options);
  assert.equal(result.ok, false);
  assert.equal(result.target.code, "DIRECTIONAL_BMI_UNAVAILABLE");
});
