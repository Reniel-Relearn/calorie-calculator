/** Count references never imply mass or volume. Shared catalog/snapshot checks. */
export function countMeasurement(food) {
  if (food?.measurementBasis !== "count" || food.foodType !== "solid") return null;
  if (food.referenceUnit === "piece") return { directUnit: "pieces", normalizedUnit: "piece" };
  if (food.referenceUnit === "serving") return { directUnit: "servings", normalizedUnit: "serving" };
  return null;
}

export function validCountConversion(value, nativeUnit) {
  return value !== null && typeof value === "object" &&
    Number.isFinite(value.countPerUnit) && value.countPerUnit > 0 &&
    value.nativeUnit === nativeUnit && typeof value.sourceReference === "string" &&
    value.sourceReference.trim().length > 0 &&
    (value.approximate === undefined || typeof value.approximate === "boolean") &&
    !Object.hasOwn(value, "gramsPerUnit");
}

export function validRecipeEvidence(value) {
  const text = (item) => typeof item === "string" && item.trim().length > 0;
  const date = new Date(`${value?.accessedOn}T00:00:00.000Z`);
  return value?.kind === "PUBLISHED_RECIPE_ESTIMATE" && value.version === "1.0.0" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.accessedOn ?? "") &&
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value.accessedOn &&
    text(value.citation) && text(value.servingDefinition) &&
    [value.assumptions, value.limitations].every((items) => Array.isArray(items) && items.length > 0 && items.every(text));
}
