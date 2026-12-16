import { validateProfileInput } from "./profile-validation.js";
import { calculateEnergyTarget } from "../targets/energy-target.js";
import { roundKcalForDisplay } from "../targets/target-format.js";

export const ONBOARDING_FIELDS = Object.freeze([
  ["displayName", "dateOfBirth", "sexForEnergyEquation"],
  ["heightCm", "weightKg"],
  ["activityCategory"],
  ["goalType", "timezoneName", "lifeStageEligibilityConfirmed", "directionalSafetyEligibilityConfirmed"],
]);

export function validateOnboardingStep(values, step, options = {}) {
  const validation = validateProfileInput(values, options);
  const fields = ONBOARDING_FIELDS[step - 1] ?? ONBOARDING_FIELDS.flat();
  const errors = Object.fromEntries(fields.filter((name) => validation.errors?.[name]).map((name) => [name, validation.errors[name]]));
  return { ok: Object.keys(errors).length === 0, errors, firstField: Object.keys(errors)[0] ?? null };
}

export function createProfileReview(values, options = {}) {
  const validation = validateProfileInput(values, options);
  if (!validation.ok) return validation;
  const target = calculateEnergyTarget(validation.targetInput);
  return { ok: target.ok, profile: validation.profile, target };
}

// Presentation-only progression. The controller still owns the single final RPC.
export function createOnboardingFlow({ form, readValues, fieldIds, showErrors }) {
  let step = 1;
  let busy = false;
  const panels = [...form.querySelectorAll("[data-onboarding-step]")];
  const back = document.getElementById("profile-back");
  const next = document.getElementById("profile-continue");
  const save = document.getElementById("profile-submit");
  const help = document.getElementById("profile-submit-help");
  const context = document.getElementById("profile-step-context");
  const progress = document.getElementById("profile-step-progress");
  const reviewContent = document.getElementById("profile-review-values");
  const reviewEstimate = document.getElementById("profile-review-estimate");
  const reviewOutcome = document.getElementById("profile-review-outcome");
  const inline = new Map();
  const labels = ["Personal information", "Body measurements", "Activity level", "Goal and eligibility", "Review estimate"];

  for (const [name, id] of Object.entries(fieldIds)) {
    const field = document.getElementById(id);
    const error = document.createElement("p");
    error.id = `profile-inline-${name}`;
    error.className = "form-error";
    error.hidden = true;
    const container = field.closest(".form-field, fieldset, .profile-confirmation");
    if (container.tagName === "LABEL") container.after(error);
    else container.append(error);
    const fields = [...form.querySelectorAll("[name]")].filter((candidate) => candidate.name === name);
    for (const candidate of fields) candidate.setAttribute("aria-describedby", `${candidate.getAttribute("aria-describedby") ?? ""} ${error.id}`.trim());
    inline.set(name, { error, fields });
  }

  function setFieldError(name, message) {
    const entry = inline.get(name);
    if (!entry) return;
    entry.error.textContent = message ?? "";
    entry.error.hidden = !message;
    for (const field of entry.fields) {
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
  }

  function review() {
    const result = createProfileReview(readValues());
    reviewContent.replaceChildren();
    reviewEstimate.textContent = result.ok ? `${roundKcalForDisplay(result.target.targetKcal)} kcal / day` : "Estimate unavailable";
    reviewOutcome.textContent = result.ok
      ? "Starting estimate, not a prescription or a prediction. Review your information before saving."
      : result.target?.message ?? "Complete the required information before saving.";
    if (result.profile) {
      const p = result.profile;
      const details = {
        "Display name": p.displayName, "Date of birth": p.dateOfBirth,
        "Source equation": p.sexForEnergyEquation, Height: `${p.heightCm} cm`, Weight: `${p.weightKg} kg`,
        Activity: p.activityCategory.replaceAll("_", " "),
        Goal: { maintain: "Maintain Weight", lose: "Lose Weight", gain: "Gain Weight" }[p.goalType],
        Timezone: p.timezoneName,
        Method: result.target?.methodology ? `${result.target.methodology.id} · ${result.target.methodology.version}` : "Unavailable",
      };
      for (const [label, value] of Object.entries(details)) {
        const row = document.createElement("div");
        const term = document.createElement("dt"); term.textContent = label;
        const definition = document.createElement("dd"); definition.textContent = value;
        row.append(term, definition); reviewContent.append(row);
      }
    }
    return result;
  }

  function refresh(isBusy = busy) {
    busy = isBusy;
    if (busy) {
      back.disabled = true; next.disabled = true; save.disabled = true;
      help.textContent = "Saving your profile and target together. Keep this page open.";
      return;
    }
    for (const panel of panels) panel.hidden = Number(panel.dataset.onboardingStep) !== step;
    const validation = validateOnboardingStep(readValues(), step);
    const currentFields = [...form.querySelectorAll("input, select")].filter((field) => !field.closest("[hidden]"));
    const nativeValid = busy || currentFields.every((field) => field.checkValidity());
    back.disabled = busy || step === 1;
    next.hidden = step === 5;
    next.disabled = busy || !validation.ok || !nativeValid;
    save.hidden = step !== 5;
    save.disabled = busy || step !== 5 || !review().ok || !form.checkValidity();
    context.textContent = `Step ${step} of 5 · ${labels[step - 1]}`;
    progress.value = step;
    help.textContent = step === 5
      ? "Nothing is saved until you choose Save Profile and Calculate. Back lets you review or change your answers."
      : validation.ok ? "Continue when ready. These answers are not saved yet." : validation.errors[validation.firstField];
  }

  function goTo(nextStep, { focus = true } = {}) {
    for (const id of ["profile-form-error", "profile-error-message"]) {
      const message = document.getElementById(id);
      message.hidden = true; message.textContent = "";
    }
    step = nextStep;
    refresh();
    if (focus) {
      const heading = panels.find((panel) => Number(panel.dataset.onboardingStep) === step).querySelector("h2");
      heading?.focus();
    }
  }

  function advance() {
    if (busy || step === 5) return;
    const validation = validateOnboardingStep(readValues(), step);
    if (!validation.ok) { showErrors(validation.errors, validation.firstField); return; }
    if ([...form.querySelectorAll("input, select")].some((field) => !field.closest("[hidden]") && !field.checkValidity())) return;
    goTo(step + 1);
  }
  next.addEventListener("click", advance);
  back.addEventListener("click", () => { if (!busy && step > 1) goTo(step - 1); });
  form.addEventListener("focusout", (event) => {
    const name = event.target.name;
    if (!inline.has(name) || step === 5 || busy) return;
    const validation = validateOnboardingStep(readValues(), step);
    setFieldError(name, validation.errors[name]);
  });
  form.addEventListener("input", (event) => setFieldError(event.target.name, null));
  return Object.freeze({
    advance, refresh,
    getStep: () => step,
    revealField(name) {
      const index = ONBOARDING_FIELDS.findIndex((fields) => fields.includes(name));
      if (index >= 0) goTo(index + 1, { focus: false });
    },
    clearErrors: () => { for (const name of inline.keys()) setFieldError(name, null); },
    showErrors(errors) { for (const [name, message] of Object.entries(errors)) setFieldError(name, message); },
    reset() { for (const name of inline.keys()) setFieldError(name, null); goTo(1, { focus: false }); },
  });
}
