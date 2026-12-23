// Both queries return the same snapshot fields. Each reader decides how to
// handle missing nutrient columns, which differ from explicit SQL nulls.
export function mapLogRow(row, readNutrient) {
  return {
    id: row.id,
    consumedAt: row.consumed_at,
    timezoneAtEntry: row.timezone_at_entry,
    localDate: row.local_date,
    foodId: row.food_id,
    foodNameSnapshot: row.food_name_snapshot,
    enteredQuantity: Number(row.entered_quantity),
    enteredUnit: row.entered_unit,
    enteredDescriptor: row.entered_descriptor,
    normalizedAmount: Number(row.normalized_amount),
    normalizedUnit: row.normalized_unit,
    caloriesKcal: Number(row.calories_kcal),
    proteinG: readNutrient(row.protein_g),
    carbohydratesG: readNutrient(row.carbohydrates_g),
    fatG: readNutrient(row.fat_g),
    fiberG: readNutrient(row.fiber_g),
    sugarG: readNutrient(row.sugar_g),
    sodiumMg: readNutrient(row.sodium_mg),
    nutritionDatasetVersion: row.nutrition_dataset_version,
    sourceReference: row.source_reference,
    calculationSnapshot: row.calculation_snapshot,
  };
}
