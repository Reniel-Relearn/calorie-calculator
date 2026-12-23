import { quantityError } from "./quantity.js";

export function fieldQuantityError(field, unit, optional = false) {
  if (field.validity.badInput) return "Enter a valid number.";
  if (!field.value && optional) return null;
  return quantityError(field.value ? field.valueAsNumber : null, unit);
}

export function renderQuantityError(field, region, message) {
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  region.hidden = !message;
  if (region.textContent !== (message ?? "")) region.textContent = message ?? "";
}
