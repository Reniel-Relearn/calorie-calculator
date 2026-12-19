import { countMeasurement, validCountConversion } from "./count-reference.js";

export const SERVING_ERROR_CODES = Object.freeze({
  INVALID_FOOD: "INVALID_FOOD",
  MISSING_AMOUNT: "MISSING_AMOUNT",
  INVALID_QUANTITY: "INVALID_QUANTITY",
  UNSUPPORTED_UNIT: "UNSUPPORTED_UNIT",
  UNSUPPORTED_DESCRIPTOR: "UNSUPPORTED_DESCRIPTOR",
  UNSUPPORTED_SERVING: "UNSUPPORTED_SERVING",
  INVALID_CONVERSION_METADATA: "INVALID_CONVERSION_METADATA",
  MEASUREMENT_BASIS_MISMATCH: "MEASUREMENT_BASIS_MISMATCH",
});

const MEASUREMENT_DEFINITIONS = Object.freeze({
  mass: Object.freeze({ directUnit: "grams", normalizedUnit: "g" }),
  volume: Object.freeze({
    directUnit: "milliliters",
    normalizedUnit: "ml",
  }),
});

function createFailure(code, message, servingInput = {}) {
  return {
    ok: false,
    code,
    message,
    originalQuantity: servingInput.quantity ?? null,
    originalUnit: servingInput.unit ?? null,
    descriptor: servingInput.servingDescriptor ?? null,
  };
}

function toSafePrecision(value) {
  return Number(value.toPrecision(12));
}

function validateNormalizedAmount(amount, servingInput) {
  if (!Number.isFinite(amount) || amount <= 0) {
    return createFailure(
      SERVING_ERROR_CODES.INVALID_QUANTITY,
      "The serving amount could not be normalized to a finite value greater than zero.",
      servingInput,
    );
  }

  return null;
}

function createSuccess(
  amount,
  servingInput,
  conversionType,
  measurementBasis,
  normalizedUnit,
) {
  const normalizedAmount = toSafePrecision(amount);
  const result = {
    ok: true,
    normalizedAmount,
    normalizedUnit,
    measurementBasis,
    originalQuantity: servingInput.quantity,
    originalUnit: servingInput.unit ?? null,
    descriptor: servingInput.servingDescriptor ?? null,
    conversionType,
  };

  if (measurementBasis === "mass") result.grams = normalizedAmount;
  if (measurementBasis === "volume") result.milliliters = normalizedAmount;

  return result;
}

export function convertServing(food, servingInput = {}) {
  servingInput =
    servingInput && typeof servingInput === "object" ? servingInput : {};

  if (!food || typeof food !== "object") {
    return createFailure(
      SERVING_ERROR_CODES.INVALID_FOOD,
      "A matched food is required for serving conversion.",
      servingInput,
    );
  }

  const quantity = servingInput.quantity;
  const unit = servingInput.unit ?? null;
  const descriptor = servingInput.servingDescriptor ?? null;

  if (quantity === null || quantity === undefined) {
    return createFailure(
      SERVING_ERROR_CODES.MISSING_AMOUNT,
      "Enter an amount before calculating nutrition.",
      servingInput,
    );
  }

  if (
    typeof quantity !== "number" ||
    !Number.isFinite(quantity) ||
    quantity <= 0
  ) {
    return createFailure(
      SERVING_ERROR_CODES.INVALID_QUANTITY,
      "Amount must be a finite number greater than zero.",
      servingInput,
    );
  }

  const measurement = countMeasurement(food) ?? MEASUREMENT_DEFINITIONS[food.measurementBasis];
  if (!measurement) {
    return createFailure(
      SERVING_ERROR_CODES.MEASUREMENT_BASIS_MISMATCH,
      "This food has invalid measurement-basis metadata.",
      servingInput,
    );
  }

  if (!Array.isArray(food.supportedUnits)) {
    return createFailure(
      SERVING_ERROR_CODES.INVALID_CONVERSION_METADATA,
      "This food has invalid serving-unit metadata.",
      servingInput,
    );
  }

  if (unit && !food.supportedUnits.includes(unit)) {
    return createFailure(
      SERVING_ERROR_CODES.UNSUPPORTED_UNIT,
      `${food.name} does not support ${unit}.`,
      servingInput,
    );
  }

  if (descriptor) {
    const descriptorMap = food.servingDescriptors;
    const hasDescriptor =
      descriptorMap &&
      typeof descriptorMap === "object" &&
      Object.hasOwn(descriptorMap, descriptor);

    if (!hasDescriptor) {
      return createFailure(
        SERVING_ERROR_CODES.UNSUPPORTED_DESCRIPTOR,
        `${food.name} does not support the ${descriptor} descriptor.`,
        servingInput,
      );
    }

    if (food.measurementBasis !== "mass") {
      return createFailure(
        SERVING_ERROR_CODES.MEASUREMENT_BASIS_MISMATCH,
        `The ${descriptor} descriptor for ${food.name} does not normalize to its volume basis.`,
        servingInput,
      );
    }

    const descriptorMetadata = descriptorMap[descriptor];
    if (!descriptorMetadata || typeof descriptorMetadata !== "object") {
      return createFailure(
        SERVING_ERROR_CODES.INVALID_CONVERSION_METADATA,
        `The ${descriptor} conversion for ${food.name} is invalid.`,
        servingInput,
      );
    }

    const descriptorUnit = descriptorMetadata.unit;
    const descriptorQuantity = descriptorMetadata.quantity;
    const descriptorGrams = descriptorMetadata.grams;

    if (
      typeof descriptorUnit !== "string" ||
      !food.supportedUnits.includes(descriptorUnit) ||
      typeof descriptorQuantity !== "number" ||
      !Number.isFinite(descriptorQuantity) ||
      descriptorQuantity <= 0 ||
      typeof descriptorGrams !== "number" ||
      !Number.isFinite(descriptorGrams) ||
      descriptorGrams <= 0
    ) {
      return createFailure(
        SERVING_ERROR_CODES.INVALID_CONVERSION_METADATA,
        `The ${descriptor} conversion for ${food.name} is invalid.`,
        servingInput,
      );
    }

    if (unit && unit !== descriptorUnit) {
      return createFailure(
        SERVING_ERROR_CODES.UNSUPPORTED_SERVING,
        `The ${descriptor} descriptor for ${food.name} uses ${descriptorUnit}, not ${unit}.`,
        servingInput,
      );
    }

    const normalizedAmount =
      quantity * (descriptorGrams / descriptorQuantity);
    const validationFailure = validateNormalizedAmount(
      normalizedAmount,
      servingInput,
    );

    return (
      validationFailure ??
      createSuccess(
        normalizedAmount,
        servingInput,
        "descriptor",
        food.measurementBasis,
        measurement.normalizedUnit,
      )
    );
  }

  if (!unit) {
    return createFailure(
      SERVING_ERROR_CODES.UNSUPPORTED_SERVING,
      `Specify a supported unit or descriptor for ${food.name}.`,
      servingInput,
    );
  }

  if (unit === measurement.directUnit) {
    const validationFailure = validateNormalizedAmount(quantity, servingInput);
    return (
      validationFailure ??
      createSuccess(
        quantity,
        servingInput,
        `direct-${measurement.directUnit}`,
        food.measurementBasis,
        measurement.normalizedUnit,
      )
    );
  }

  if (food.measurementBasis === "count") {
    const metadata = food.servingConversions?.[unit];
    if (!validCountConversion(metadata, food.referenceUnit)) {
      return createFailure(SERVING_ERROR_CODES.INVALID_CONVERSION_METADATA, "A source-specific count conversion is required.", servingInput);
    }
    const amount = quantity * metadata.countPerUnit;
    return validateNormalizedAmount(amount, servingInput) ??
      createSuccess(amount, servingInput, "count-unit", "count", food.referenceUnit);
  }

  if (food.measurementBasis !== "mass") {
    return createFailure(
      SERVING_ERROR_CODES.MEASUREMENT_BASIS_MISMATCH,
      `${unit} does not normalize to the volume basis used by ${food.name}.`,
      servingInput,
    );
  }

  const conversionMap = food.servingConversions;
  const hasConversion =
    conversionMap &&
    typeof conversionMap === "object" &&
    Object.hasOwn(conversionMap, unit);

  if (!hasConversion) {
    return createFailure(
      SERVING_ERROR_CODES.UNSUPPORTED_SERVING,
      `${food.name} requires a supported descriptor or another unit instead of ${unit}.`,
      servingInput,
    );
  }

  const conversion = conversionMap[unit];
  if (
    !conversion ||
    typeof conversion !== "object" ||
    typeof conversion.gramsPerUnit !== "number" ||
    !Number.isFinite(conversion.gramsPerUnit) ||
    conversion.gramsPerUnit <= 0
  ) {
    return createFailure(
      SERVING_ERROR_CODES.INVALID_CONVERSION_METADATA,
      `The ${unit} conversion for ${food.name} is invalid.`,
      servingInput,
    );
  }

  const normalizedAmount = quantity * conversion.gramsPerUnit;
  const validationFailure = validateNormalizedAmount(
    normalizedAmount,
    servingInput,
  );

  return (
    validationFailure ??
    createSuccess(
      normalizedAmount,
      servingInput,
      "unit",
      food.measurementBasis,
      measurement.normalizedUnit,
    )
  );
}

// Retained for callers from the original mass-only engine.
export function convertServingToGrams(food, servingInput = {}) {
  return convertServing(food, servingInput);
}
