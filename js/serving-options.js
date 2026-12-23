// Descriptors are separate choices. A declared unit alone cannot supply a conversion.
export function supportedUnitKeys(food) {
  return food.supportedUnits.filter((unit) => {
    if (food.measurementBasis === "mass" && unit === "grams") return true;
    if (food.measurementBasis === "volume" && unit === "milliliters") return true;
    if (food.measurementBasis === "count") {
      const directUnit = food.referenceUnit === "piece" ? "pieces" : "servings";
      if (unit === directUnit) return true;
    }
    return Boolean(food.servingConversions?.[unit]);
  });
}
