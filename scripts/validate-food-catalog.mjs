import { foods, NUTRITION_DATASET_VERSION, validateFoodDataset } from "../data/foods.js";

const result = validateFoodDataset();
if (!result.ok) {
  console.error("Food catalog validation failed:");
  for (const error of result.errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Food catalog valid: ${foods.length} records; dataset ${NUTRITION_DATASET_VERSION}.`);
}
