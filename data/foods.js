/** Stable public facade for the curated local demo catalog. */
import { legacyFoods } from "./foods/legacy-v1.js";
import { validateCatalog } from "./foods/catalog-validator.js";

export { NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION } from "./foods/catalog-schema.js";

// Preserve original IDs, objects and ordering; append reviewed category batches.
export const foods = Object.freeze([
  ...legacyFoods,
]);

export function validateFoodDataset(catalog = foods, options = {}) {
  return validateCatalog(catalog, options);
}
