import { bugReportUrl, SUPPORT_EMAIL, prepareFoodRequest, seedFoodRequest } from "./request-links.js";

export function createFoodRequestView() {
  // Native GitHub forms activate on main after release. Preview keeps a usable
  // normal issue draft without depending on a template not yet published there.
  const useIssueForms = import.meta.env?.VITE_APP_ENV === "production";
  const get = id => document.getElementById(id);
  const trigger = get("request-food-open"), panel = get("food-request-panel"), form = get("food-request-form");
  const fields = Object.fromEntries(["food", "preparation", "brand", "source", "context", "privacyReviewed"].map(key => [key, get(`request-${key}`)]));
  const delivery = get("food-request-delivery"), preview = get("food-request-preview"), status = get("food-request-status");
  let seed = {}, revision = 0;
  for (const link of document.querySelectorAll("[data-bug-report-link]")) link.href = bugReportUrl({ useIssueForms });
  function clearErrors() {
    for (const [key, field] of Object.entries(fields)) {
      field.removeAttribute("aria-invalid");
      get(`request-${key}-error`).textContent = "";
      get(`request-${key}-error`).hidden = true;
    }
  }
  function invalidate() {
    revision++;
    delivery.hidden = true;
    preview.value = "";
    get("food-request-email").removeAttribute("href");
    get("food-request-github").removeAttribute("href");
    status.textContent = "";
  }
  function reset(parsed = {}) {
    invalidate(); clearErrors(); form.reset();
    seed = seedFoodRequest(parsed);
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  }
  trigger.addEventListener("click", () => {
    if (!panel.hidden) { get("food-request-heading").focus(); return; }
    fields.food.value = seed.food ?? "";
    fields.preparation.value = seed.preparation ?? "";
    get("food-request-seed-note").textContent = seed.shortened ? "The suggested name was shortened. Review and edit it before preparing your request." : "Review the suggested name and preparation. Nothing is sent automatically.";
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    get("food-request-heading").focus();
  });
  get("food-request-cancel").addEventListener("click", () => { const previous = seed; reset(); seed = previous; trigger.focus(); });
  form.addEventListener("input", () => { invalidate(); clearErrors(); });
  form.addEventListener("submit", event => {
    event.preventDefault(); invalidate(); clearErrors();
    const values = Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, key === "privacyReviewed" ? field.checked : field.value]));
    const result = prepareFoodRequest(values, { useIssueForms });
    if (!result.ok) {
      for (const [key, message] of Object.entries(result.errors)) {
        fields[key].setAttribute("aria-invalid", "true");
        get(`request-${key}-error`).textContent = message;
        get(`request-${key}-error`).hidden = false;
      }
      fields[Object.keys(result.errors)[0]].focus();
      return;
    }
    preview.value = result.details;
    for (const [id, href] of [["food-request-email", result.mailtoUrl], ["food-request-github", result.githubUrl]]) {
      const link = get(id); link.hidden = !href;
      if (href) link.href = href;
    }
    get("food-request-link-note").hidden = Boolean(result.mailtoUrl && result.githubUrl);
    delivery.hidden = false;
    status.textContent = "Request details ready. Nothing has been sent.";
    get("food-request-delivery-heading").focus();
  });
  get("food-request-email").addEventListener("click", () => { status.textContent = "Email draft requested. If a mail app opens, review it and choose Send there. If nothing opens, copy the details below. Nothing has been sent by CalorieCheck."; });
  get("food-request-github").addEventListener("click", () => { status.textContent = "GitHub issue draft requested. Sign in, review the public details and submit there. CalorieCheck cannot confirm submission."; });
  async function copy(text, fallback) {
    const token = revision;
    try {
      if (!navigator.clipboard?.writeText) throw new Error();
      await navigator.clipboard.writeText(text);
      if (token === revision) status.textContent = "Copied. Nothing has been sent.";
    } catch {
      if (token !== revision) return;
      fallback.focus(); fallback.select();
      status.textContent = "Automatic copying is unavailable. The text is selected; use your device's Copy command. Nothing has been sent.";
    }
  }
  get("food-request-copy").addEventListener("click", () => { if (!delivery.hidden) void copy(preview.value, preview); });
  get("food-request-copy-address").addEventListener("click", () => { void copy(SUPPORT_EMAIL, get("food-request-address")); });
  reset();
  return Object.freeze({ reset });
}
