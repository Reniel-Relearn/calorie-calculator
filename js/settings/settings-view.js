import { goalLabel, methodLabel, formatEffectiveTime } from "./target-history-view.js";
import { createProfileEditor } from "./profile-editor.js";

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
  const editor = createProfileEditor(elements, handlers.onSubmit, () =>
    clearErrors(elements.profileError, elements.profileForm));
  let profileBusy = false;
  let deleteBusy = false;

  function refreshAvailability() {
    elements.deleteSubmit.disabled = deleteBusy || !elements.deletePassword.value
      || elements.deleteConfirmation.value !== "DELETE";
  }
  function closeDeletion({ focus = false } = {}) {
    if (elements.deleteDialog.open) elements.deleteDialog.close();
    captcha.reset("delete");
    elements.deleteForm.reset();
    clearErrors(elements.deleteError, elements.deleteForm);
    refreshAvailability();
    if (focus && !elements.panel.closest("[hidden]")) elements.deleteTrigger.focus();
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
  elements.deleteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    handlers.onDeleteAccount({
      confirmation: data.get("confirmation"),
      currentPassword: data.get("currentPassword"),
    });
  });

  return Object.freeze({
    hasDraft: editor.hasDraft,
    allowConfirmedReload: editor.allowConfirmedReload,
    clearDeleteErrors: () => clearErrors(elements.deleteError, elements.deleteForm),
    clearProfileErrors: () =>
      clearErrors(elements.profileError, elements.profileForm),
    getDeleteCaptchaToken: () => captcha.getToken("delete"),
    close({ savedProfile, savedTarget } = {}) {
      if (savedProfile) {
        this.setProfile(savedProfile, savedTarget);
        return;
      }
      closeDeletion();
      elements.panel.hidden = true;
      elements.open.setAttribute("aria-expanded", "false");
      if (handlers.onClosed) handlers.onClosed();
      else elements.open.focus();
    },
    hide() {
      editor.close();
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
      editor.reset();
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
      editor.setProfile(profile);
      requiredElement("settings-current-target").textContent = "Target unavailable";
      if (Number.isFinite(target?.targetKcal)) {
        const unit = document.createElement("small");
        unit.textContent = " kcal/day";
        requiredElement("settings-current-target").replaceChildren(Math.round(target.targetKcal).toLocaleString(), unit);
      }
      requiredElement("settings-current-context").textContent = `${goalLabel(profile.goalType)} · ${methodLabel(target?.methodology)} · version ${target?.methodologyVersion ?? "unavailable"}. Effective from ${formatEffectiveTime(target?.effectiveFrom, profile.timezoneName)} (${profile.timezoneName}).`;
      refreshAvailability();
    },
    setProfileBusy(isBusy) {
      profileBusy = isBusy;
      for (const field of elements.profileForm.elements) field.disabled = isBusy;
      elements.profileSubmit.setAttribute("aria-busy", String(isBusy));
      editor.busy(isBusy);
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
