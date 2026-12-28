import { validateProfileInput } from "../profile/profile-validation.js";
import { createOverview, displayValue } from "./overview.js";
import { node } from "../sheets.js";

export function createProfileEditor(elements, submit, clearErrors) {
  const form = elements.profileForm;
  const dialog = document.getElementById("edit-sheet");
  const changes = document.getElementById("changes");
  const cancel = document.getElementById("cancel-field");
  const help = document.getElementById("settings-save-help");
  const save = elements.profileSubmit;
  const overview = createOverview(elements, open, discard);
  const fields = form.elements;
  const confirmations = ["lifeStageEligibilityConfirmed", "directionalSafetyEligibilityConfirmed"];
  let saved = null;
  let draft = {};
  let mode = null;
  let busy = false;
  function changed() {
    return Object.keys(overview.labels).filter(key => draft[key] !== saved[key]);
  }
  function render() { overview.render(saved, draft, changed()); }
  function discard() {
    draft = { ...saved };
    render();
    elements.heading.focus();
  }
  function close() {
    dialog.close();
    form.reset();
    changes.replaceChildren();
    mode = null;
  }
  function reset() {
    close();
    saved = null;
    draft = {};
    overview.reset();
  }
  function values() {
    const next = mode === "displayName" ? {...saved} : {...draft};
    if (mode !== "review") next[mode] = fields[mode].value;
    for (const key of confirmations) next[key] = mode === "review" && fields[key].checked;
    return next;
  }
  function validate() {
    if (!mode || !saved) return;
    const next = values();
    const result = validateProfileInput(next, { requireEligibilityConfirmation: mode === "review" });
    const valid = [...fields].every(field => !field.validity || field.validity.valid);
    save.disabled = busy || !valid || !result.ok;
    help.textContent = busy ? "Saving…" : !result.ok ? result.errors[result.firstField] :
      !valid ? "Check the field format and supported range." : mode === "review" ? "Saving revalidates your estimate." : "";
    return result;
  }
  function open(key) {
    if (!saved || busy) return;
    clearErrors();
    form.reset();
    mode = key;
    const review = key === "review";
    const name = key === "displayName";
    dialog.classList.toggle("full", review || key === "goalType");
    document.getElementById("edit-title").textContent = review ? "Review changes" : name ? "Edit profile" : overview.labels[key];
    changes.replaceChildren();
    for (const child of form.children) child.hidden = true;
    for (const field of form.querySelectorAll("input")) {
      if (field.type === "radio") field.checked = draft[field.name] === field.value;
      else if (field.type === "checkbox") field.checked = false;
      else field.value = draft[field.name];
      const container = field.closest("fieldset, .form-field, .profile-confirmation");
      const visible = field.name === key || (review && (field.name === confirmations[0] ||
        (field.name === confirmations[1] && draft.goalType !== "maintain")));
      container.hidden = !visible;
      if (visible) {
        container.parentElement.hidden = false;
        if (field.type === "checkbox") container.nextElementSibling.hidden = false;
      }
    }
    if (review) {
      for (const field of changed()) {
        changes.append(node("p", overview.labels[field] + ": " + displayValue(field,saved[field]) + " → " + displayValue(field,draft[field])));
      }
      form.querySelector(".settings-form__note").hidden = false;
    }
    if (name) changes.append(node("p","Account email (read only): " + document.getElementById("account-email").textContent));
    if (key === "sexForEnergyEquation") changes.append(node("p","This selects the published equation used for your energy estimate."));
    if (review || key === "goalType") {
      changes.append(node("p","For adults only. Lose and Gain require age 19+ and additional safety checks. Estimates cannot predict weight change. Seek professional advice if you need supervised nutrition care. These rules have not been independently reviewed by a licensed professional."));
    }
    save.textContent = review ? "Confirm changes" : name ? "Save changes" : key === "goalType" ? "Continue" : "Apply";
    help.hidden = save.hidden = false;
    validate();
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  const zones = document.getElementById("profile-timezone-options");
  if (Intl.supportedValuesOf) {
    const all = new Set(["UTC", ...Intl.supportedValuesOf("timeZone"), ...Array.from(zones.options, option => option.value)]);
    zones.replaceChildren(...Array.from(all, value => new Option(value,value)));
  }
  for (const input of form.querySelectorAll('[name="activityCategory"]')) {
    const detail = document.querySelector('#profile-activity-' + input.value.replace("_","-") + " + span small");
    if (detail) input.nextElementSibling.append(detail.cloneNode(true));
  }
  form.addEventListener("input",validate);
  form.addEventListener("change",validate);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const result = validate();
    if (!result?.ok || save.disabled) return;
    if (mode === "review" || mode === "displayName") return submit(values());
    draft[mode] = result.profile[mode];
    close();
    render();
  });
  cancel.onclick = () => { if (!busy) close(); };
  dialog.oncancel = event => {
    event.preventDefault();
    if (!busy) close();
  };
  let confirmedReload = false;
  window.addEventListener("beforeunload", event => {
    if (confirmedReload) { confirmedReload = false; return; }
    if (saved && (changed().length || mode)) {
      event.preventDefault();
      event.returnValue = true;
    }
  });
  return {
    reset, close,
    hasDraft: (userId = saved?.userId) => Boolean(saved && saved.userId === userId && (mode || changed().length)),
    allowConfirmedReload() {
      confirmedReload = true;
      setTimeout(() => { confirmedReload = false; }, 0);
    },
    busy(value) {
      busy = cancel.disabled = value;
      save.setAttribute("aria-busy", String(value));
      validate();
    },
    setProfile(profile) {
      const keep = saved && saved.userId === profile.userId && mode === "displayName";
      saved = profile;
      draft = keep ? { ...draft, displayName: profile.displayName } : { ...profile };
      close();
      render();
    },
  };
}
