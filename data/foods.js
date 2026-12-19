/** Stable public facade for the curated local demo catalog. */
import { legacyFoods } from "./foods/legacy-v1.js";
import { stapleFoods } from "./foods/staples.js";
import { proteinFoods } from "./foods/proteins.js";
import { preparedFoods } from "./foods/prepared-foods.js";
import { produceFoods } from "./foods/produce.js";
import { snackFoods } from "./foods/snacks.js";
import { followupFoods } from "./foods/followup-foods.js";
import { recipeEstimateFoods } from "./foods/recipe-estimates.js";
import { mextFoods } from "./foods/mext-foods.js";
import { validateCatalog } from "./foods/catalog-validator.js";

export { NUTRIENT_FIELDS, NUTRITION_DATASET_VERSION } from "./foods/catalog-schema.js";

// Preserve original IDs, objects and ordering; append reviewed category batches.
export const foods = Object.freeze([
  ...legacyFoods,
  ...stapleFoods,
  ...proteinFoods,
  ...preparedFoods,
  ...produceFoods,
  ...snackFoods,
  ...followupFoods,
  ...mextFoods,
  ...recipeEstimateFoods,
]);

export function validateFoodDataset(catalog = foods, options = {}) {
  return validateCatalog(catalog, options);
}
