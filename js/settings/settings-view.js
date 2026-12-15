import { goalLabel, methodLabel, formatEffectiveTime } from "./target-history-view.js";
import { validateProfileInput } from "../profile/profile-validation.js";
import { hasTargetAffectingProfileChanges } from "./settings-validation.js";

const PROFILE_FIELD_IDS = Object.freeze({
  activityCategory: "settings-activity-inactive",
  dateOfBirth: "settings-date-of-birth",
  displayName: "settings-display-name",
  goalType: "settings-goal-maintain",
  heightCm: "settings-height-cm",
  lifeStageEligibilityConfirmed: "settings-life-stage-confirmation",
  directionalSafetyEligibilityConfirmed:
    "settings-directional-safety-confirmation",
  sexForEnergyEquation: "settings-equation-sex-female",
  timezoneName: "settings-timezone",
  weightKg: "settings-weight-kg",
});

const DELETE_FIELD_IDS = Object.freeze({
  confirmation: "settings-delete-confirmation",
  currentPassword: "settings-current-password",
});

function requiredElement(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required settings element: #${id}`);
  return element;
}

function formValues(form) {
  const data = new FormData(form);
  return {
    activityCategory: data.get("activityCategory"),
    dateOfBirth: data.get("dateOfBirth"),
    displayName: data.get("displayName"),
    goalType: data.get("goalType"),
    heightCm: data.get("heightCm"),
    lifeStageEligibilityConfirmed: data.has("lifeStageEligibilityConfirmed"),
    directionalSafetyEligibilityConfirmed: data.has(
      "directionalSafetyEligibilityConfirmed",
    ),
    sexForEnergyEquation: data.get("sexForEnergyEquation"),
    timezoneName: data.get("timezoneName"),
    weightKg: data.get("weightKg"),
  };
}

function setRadio(form, name, value) {
  const field = form.querySelector(`[name="${name}"][value="${value}"]`);
  if (field) field.checked = true;
}

export function createSettingsView(handlers, captcha) {
  const elements = {
    close: requiredElement("settings-close"),
    deleteConfirmation: requiredElement("settings-delete-confirmation"),
    deleteDialog: requiredElement("settings-delete-dialog"),
    deleteOpen: requiredElement("settings-delete-open"),
    deleteCancel: requiredElement("settings-delete-cancel"),
    deleteError: requiredElement("settings-delete-error"),
    deleteForm: requiredElement("settings-delete-form"),
    deletePassword: requiredElement("settings-current-password"),
    deleteSubmit: requiredElement("settings-delete-submit"),
    heading: requiredElement("settings-heading"),
    open: requiredElement("settings-open"),
    panel: requiredElement("settings-panel"),
    profileError: requiredElement("settings-profile-error"),
    profileForm: requiredElement("settings-profile-form"),
    profileSubmit: requiredElement("settings-profile-submit"),
  };
  let currentProfile = null;
  let profileBusy = false;
  let deleteBusy = false;

  function refreshAvailability() {
    if (profileBusy) {
      elements.profileSubmit.disabled = true;
      requiredElement("settings-save-help").textContent = "Saving your settings…";
    } else {
      const values = formValues(elements.profileForm);
      const validation = currentProfile && validateProfileInput(values, {
        requireEligibilityConfirmation: hasTargetAffectingProfileChanges(currentProfile, values),
      });
      const nativeValid = [...elements.profileForm.elements].every(field => !field.validity || field.validity.valid);
      elements.profileSubmit.disabled = !validation?.ok || !nativeValid;
      requiredElement("settings-save-help").textContent = !validation?.ok
        ? (validation?.errors[validation.firstField] ?? "Complete the required profile fields.")
        : !nativeValid ? "Check the field format and supported range." : "Required fields are complete. Saving revalidates the estimate.";
    }
    elements.deleteSubmit.disabled = deleteBusy || !elements.deletePassword.value
      || elements.deleteConfirmation.value !== "DELETE";
  }
  function closeDeletion({ focus = false } = {}) {
    if (elements.deleteDialog.open) elements.deleteDialog.close();
    captcha.reset("delete");
    elements.deleteForm.reset();
    clearErrors(elements.deleteError, elements.deleteForm);
    refreshAvailability();
    if (focus && !elements.panel.closest("[hidden]")) elements.deleteOpen.focus();
  }

  function clearErrors(errorElement, form) {
    errorElement.hidden = true;
    errorElement.textContent = "";
    for (const field of form.elements) {
      if (field instanceof HTMLElement) field.removeAttribute("aria-invalid");
    }
  }

  function showErrors(errorElement, errors, firstField, ids) {
    errorElement.textContent = Object.values(errors).join(" ");
    errorElement.hidden = false;
    for (const name of Object.keys(errors)) {
      requiredElement(ids[name]).setAttribute("aria-invalid", "true");
    }
    requiredElement(ids[firstField]).focus();
  }

  elements.open.addEventListener("click", handlers.onOpen);
  elements.profileForm.addEventListener("input", refreshAvailability);
  elements.profileForm.addEventListener("change", refreshAvailability);
  elements.deleteForm.addEventListener("input", refreshAvailability);
  elements.deleteOpen.addEventListener("click", () => {
    if (deleteBusy || profileBusy) return;
    closeDeletion();
    elements.deleteDialog.showModal();
    captcha.prepare("delete");
    elements.deleteCancel.focus();
  });
  elements.deleteCancel.addEventListener("click", () => {
    if (!deleteBusy) closeDeletion({ focus: true });
  });
  elements.deleteDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    if (!deleteBusy) closeDeletion({ focus: true });
  });
  elements.deleteDialog.addEventListener("keydown", (event) => {
    if (deleteBusy && event.key === "Escape") event.preventDefault();
  });
  elements.close.addEventListener("click", handlers.onClose);
  elements.profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handlers.onSubmit(formValues(event.currentTarget));
  });
  elements.deleteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    handlers.onDeleteAccount({
      confirmation: data.get("confirmation"),
      currentPassword: data.get("currentPassword"),
    });
  });

  return Object.freeze({
    clearDeleteErrors: () => clearErrors(elements.deleteError, elements.deleteForm),
    clearProfileErrors: () =>
      clearErrors(elements.profileError, elements.profileForm),
    getDeleteCaptchaToken: () => captcha.getToken("delete"),
    close() {
      closeDeletion();
      elements.panel.hidden = true;
      elements.open.setAttribute("aria-expanded", "false");
      if (handlers.onClosed) handlers.onClosed();
      else elements.open.focus();
    },
    hide() {
      closeDeletion();
      elements.panel.hidden = true;
      elements.open.setAttribute("aria-expanded", "false");
      elements.deletePassword.value = "";
      elements.deleteConfirmation.value = "";
    },
    open(profile, target) {
      this.setProfile(profile, target);
      this.resume();
    },
    resume({ focus = true } = {}) {
      elements.panel.hidden = false;
      elements.open.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => {
        if (focus && !elements.panel.closest("[hidden]")) elements.heading.focus();
      });
    },
    reset() {
      currentProfile = null;
      closeDeletion();
      elements.panel.hidden = true;
      elements.open.setAttribute("aria-expanded", "false");
      elements.profileForm.reset();
      elements.deleteForm.reset();
      this.clearProfileErrors();
      this.clearDeleteErrors();
      requiredElement("settings-current-target").textContent = "";
      requiredElement("settings-current-context").textContent = "";
    },
    setDeleteBusy(isBusy) {
      deleteBusy = isBusy;
      elements.deleteDialog.setAttribute("closedby", isBusy ? "none" : "closerequest");
      for (const field of elements.deleteForm.elements) field.disabled = isBusy;
      elements.deleteOpen.disabled = isBusy;
      elements.deleteDialog.setAttribute("aria-busy", String(isBusy));
      elements.deleteSubmit.setAttribute("aria-busy", String(isBusy));
      elements.deleteSubmit.textContent = isBusy
        ? "Deleting account…"
        : "Permanently Delete Account";
      refreshAvailability();
    },
    resetDeleteCaptcha: () => captcha.reset("delete"),
    setProfile(profile, target) {
      if (!profile) return;
      currentProfile = profile;
      requiredElement("settings-current-target").textContent = Number.isFinite(target?.targetKcal)
        ? `${Math.round(target.targetKcal).toLocaleString()} kcal/day` : "Target unavailable";
      requiredElement("settings-current-context").textContent = `${goalLabel(profile.goalType)} · ${methodLabel(target?.methodology)} · version ${target?.methodologyVersion ?? "unavailable"}. Effective from ${formatEffectiveTime(target?.effectiveFrom, profile.timezoneName)} (${profile.timezoneName}).`;
      elements.profileForm.elements.displayName.value = profile.displayName;
      elements.profileForm.elements.dateOfBirth.value = profile.dateOfBirth;
      elements.profileForm.elements.heightCm.value = profile.heightCm;
      elements.profileForm.elements.weightKg.value = profile.weightKg;
      elements.profileForm.elements.timezoneName.value = profile.timezoneName;
      elements.profileForm.elements.lifeStageEligibilityConfirmed.checked = false;
      elements.profileForm.elements.directionalSafetyEligibilityConfirmed.checked = false;
      setRadio(
        elements.profileForm,
        "sexForEnergyEquation",
        profile.sexForEnergyEquation,
      );
      setRadio(
        elements.profileForm,
        "activityCategory",
        profile.activityCategory,
      );
      setRadio(elements.profileForm, "goalType", profile.goalType);
      refreshAvailability();
    },
    setProfileBusy(isBusy) {
      profileBusy = isBusy;
      for (const field of elements.profileForm.elements) field.disabled = isBusy;
      elements.profileSubmit.setAttribute("aria-busy", String(isBusy));
      elements.profileSubmit.textContent = isBusy ? "Saving…" : "Save Settings";
      refreshAvailability();
    },
    showDeleteError(message) {
      elements.deleteError.textContent = message;
      elements.deleteError.hidden = false;
      elements.deleteError.focus();
    },
    showDeleteErrors(errors, firstField) {
      showErrors(
        elements.deleteError,
        errors,
        firstField,
        DELETE_FIELD_IDS,
      );
    },
    showProfileError(message) {
      elements.profileError.textContent = message;
      elements.profileError.hidden = false;
      elements.profileError.focus();
    },
    showProfileErrors(errors, firstField) {
      showErrors(
        elements.profileError,
        errors,
        firstField,
        PROFILE_FIELD_IDS,
      );
    },
  });
}
