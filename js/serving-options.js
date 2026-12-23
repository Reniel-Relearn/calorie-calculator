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

export function parseServingChoice(value) {
  const [type, name] = value.split(":");

  if (type === "descriptor") {
    return { unit: null, servingDescriptor: name };
  }

  return { unit: name ?? null, servingDescriptor: null };
}

export function getAdjustmentStep(servingInput) {
  if (servingInput.servingDescriptor) return 1;

  return {
    grams: 10,
    milliliters: 10,
    pieces: 1,
    cups: 0.25,
    servings: 0.25,
  }[servingInput.unit] ?? 1;
}

export function validateDiscreteServing(servingInput, food) {
  if (food?.measurementBasis === "count" && !servingInput.servingDescriptor) return null;
  if (
    (servingInput.servingDescriptor || servingInput.unit === "pieces") &&
    !Number.isInteger(servingInput.quantity)
  ) {
    return "Use a whole number for pieces or described servings.";
  }

  return null;
}
