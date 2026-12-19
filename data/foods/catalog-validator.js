import { countMeasurement, validCountConversion, validRecipeEvidence } from "../../js/count-reference.js";
import { CANONICAL_UNITS } from "../../js/input-parser.js";
import { normalizeSearchPhrase } from "../../js/search-normalization.js";
import {
  CATALOG_PROVENANCE_VERSION,
  INTENTIONAL_ALIAS_COLLISIONS,
  LEGACY_DATASET_VERSION,
  LEGACY_FOOD_IDS,
  NUTRIENT_FIELDS,
  NUTRITION_DATASET_VERSION,
} from "./catalog-schema.js";

const isText = (value) => typeof value === "string" && value.trim().length > 0;
const isPositive = (value) => typeof value === "number" && Number.isFinite(value) && value > 0;
const isNutrient = (value) => value === null ||
  (typeof value === "number" && Number.isFinite(value) && value >= 0);
const isRecord = (value) => value !== null && typeof value === "object" &&
  [Object.prototype, null].includes(Object.getPrototypeOf(value));

function isSourceUrl(value) {
  if (!isText(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateNutrients(nutrition, label, errors) {
  if (!isRecord(nutrition)) {
    errors.push(`${label}: nutrition must be a record with all seven nutrient keys.`);
    return;
  }
  for (const field of NUTRIENT_FIELDS) {
    if (!Object.hasOwn(nutrition, field) || !isNutrient(nutrition[field])) {
      errors.push(`${label}: ${field} must be a finite non-negative number or explicit null.`);
    }
  }
  for (const field of Object.keys(nutrition)) {
    if (!NUTRIENT_FIELDS.includes(field)) errors.push(`${label}: unknown nutrient ${field}.`);
  }
}

function validateServings(food, label, errors) {
  const units = Array.isArray(food.supportedUnits) ? food.supportedUnits : [];
  const isMass = food.measurementBasis === "mass";
  const count = countMeasurement(food);
  const directUnit = count?.directUnit ?? (isMass ? "grams" : "milliliters");
  if (units.length === 0 || units.some((unit) => !CANONICAL_UNITS.includes(unit)) ||
      new Set(units).size !== units.length) {
    errors.push(`${label}: supportedUnits must be a non-empty unique list of canonical units.`);
  }
  if (!units.includes(directUnit)) errors.push(`${label}: ${directUnit} is required for its measurement basis.`);
  if ((isMass && units.includes("milliliters")) ||
      (!isMass && !count && units.some((unit) => unit !== "milliliters")) ||
      (count && units.some((unit) => !["pieces", "servings"].includes(unit)))) {
    errors.push(`${label}: supported units cannot cross mass/volume bases.`);
  }

  const conversions = isRecord(food.servingConversions) ? food.servingConversions : {};
  const descriptors = isRecord(food.servingDescriptors) ? food.servingDescriptors : {};
  if (!isRecord(food.servingConversions) || !isRecord(food.servingDescriptors)) {
    errors.push(`${label}: servingConversions and servingDescriptors must be records.`);
  }
  for (const [unit, conversion] of Object.entries(conversions)) {
    if (count) {
      if (unit === directUnit || !units.includes(unit) || !validCountConversion(conversion, food.referenceUnit)) {
        errors.push(`${label}: ${unit} requires source-specific count conversion metadata.`);
      }
      continue;
    }
    if (!isMass || !units.includes(unit) || ["grams", "milliliters"].includes(unit) ||
        !isRecord(conversion) || !isPositive(conversion.gramsPerUnit) ||
        !isText(conversion.sourceReference)) {
      errors.push(`${label}: ${unit} conversion requires compatible units, positive grams and source provenance.`);
    }
  }
  for (const [descriptor, conversion] of Object.entries(descriptors)) {
    if (!isMass || !isText(descriptor) || !isRecord(conversion) ||
        !units.includes(conversion.unit) || ["grams", "milliliters"].includes(conversion.unit) ||
        !isPositive(conversion.quantity) || !isPositive(conversion.grams) ||
        !isText(conversion.sourceReference)) {
      errors.push(`${label}: ${descriptor} descriptor requires a supported unit, positive quantity/grams and source provenance.`);
    }
  }
  for (const unit of units) {
    if (unit === directUnit) continue;
    const hasDescriptor = Object.values(descriptors).some((entry) => isRecord(entry) && entry.unit === unit);
    if (!Object.hasOwn(conversions, unit) && !hasDescriptor) {
      errors.push(`${label}: ${unit} has no food-specific conversion or descriptor.`);
    }
  }
}

function validateDerivation(food, label, errors) {
  if (food.derivation === undefined) return;
  const value = food.derivation;
  if (!isRecord(value) || food.measurementBasis !== "volume" ||
      !isPositive(value.originalReferenceAmount) || value.originalReferenceUnit !== "g" ||
      !isPositive(value.servingWeightGrams) || !isPositive(value.servingVolumeMilliliters) ||
      !isText(value.formula) || value.resultingReferenceAmount !== food.referenceAmount ||
      value.resultingReferenceUnit !== food.referenceUnit) {
    errors.push(`${label}: mass-to-volume derivation metadata is malformed.`);
    return;
  }
  validateNutrients(value.originalNutritionPerReference, `${label} derivation`, errors);
}

function validateProvenance(food, label, datasetVersion, errors) {
  // Preserve the original records exactly; only new IDs require the added contract.
  if (LEGACY_FOOD_IDS.includes(food.id) && food.catalogProvenance === undefined) return;
  if (datasetVersion === LEGACY_DATASET_VERSION && !LEGACY_FOOD_IDS.includes(food.id)) {
    errors.push(`${label}: adding a food requires a new dataset version.`);
  }
  const source = food.catalogProvenance;
  if (!isRecord(source)) {
    errors.push(`${label}: new foods require catalogProvenance.`);
    return;
  }
  if (source.schemaVersion !== CATALOG_PROVENANCE_VERSION || source.datasetVersion !== datasetVersion) {
    errors.push(`${label}: provenance schema/dataset version must match the catalog.`);
  }
  if (!isDate(source.accessedOn)) errors.push(`${label}: accessedOn must be a real YYYY-MM-DD date.`);
  if (!["direct-source", "indexed-official-text"].includes(source.accessMethod)) {
    errors.push(`${label}: source access method must be explicit.`);
  }
  for (const field of ["sourceVersion", "referenceBasis", "citation", "usageScope"]) {
    if (!isText(source[field])) errors.push(`${label}: provenance ${field} is required.`);
  }
  if (!Array.isArray(source.limitations) || source.limitations.length === 0 || !source.limitations.every(isText)) {
    errors.push(`${label}: provenance limitations must explicitly describe source/serving limits.`);
  }
}

function validateCollisions(phrases, allowances, errors) {
  if (!Array.isArray(allowances)) {
    errors.push("Intentional alias collisions must be an array.");
    allowances = [];
  }
  const approved = new Map();
  for (const allowance of allowances) {
    if (!isRecord(allowance) || !isText(allowance.phrase) ||
        normalizeSearchPhrase(allowance.phrase) !== allowance.phrase ||
        !Array.isArray(allowance.foodIds) || allowance.foodIds.length < 2 ||
        !allowance.foodIds.every(isText) || new Set(allowance.foodIds).size !== allowance.foodIds.length ||
        !isText(allowance.reason)) {
      errors.push("Collision allowances require a normalized phrase, distinct food IDs and review reason.");
      continue;
    }
    if (approved.has(allowance.phrase)) errors.push(`Duplicate collision allowance: ${allowance.phrase}.`);
    approved.set(allowance.phrase, new Set(allowance.foodIds));
  }
  const sameIds = (left, right) => left?.size === right.size && [...right].every((id) => left.has(id));
  for (const [phrase, ids] of phrases) {
    if (ids.size > 1 && !sameIds(approved.get(phrase), ids)) {
      errors.push(`Unreviewed exact phrase collision "${phrase}": ${[...ids].join(", ")}.`);
    }
  }
  for (const [phrase, ids] of approved) {
    if (!sameIds(phrases.get(phrase), ids)) errors.push(`Stale or mismatched collision allowance: ${phrase}.`);
  }
}

/** Validate curated data without modifying it or asserting scientific accuracy. */
export function validateCatalog(catalog, options = {}) {
  const errors = [];
  if (!Array.isArray(catalog)) return { ok: false, errors: ["Food catalog must be an array."] };
  if (!isRecord(options)) return { ok: false, errors: ["Catalog validation options must be a record."] };
  const { datasetVersion = NUTRITION_DATASET_VERSION,
    intentionalAliasCollisions = INTENTIONAL_ALIAS_COLLISIONS } = options;
  if (!isText(datasetVersion)) errors.push("A non-empty dataset version is required.");
  if (catalog.length === 0) errors.push("Food catalog must not be empty.");

  const ids = new Set();
  const phrases = new Map();
  for (const [index, food] of catalog.entries()) {
    if (!isRecord(food)) {
      errors.push(`record ${index}: food must be a record.`);
      continue;
    }
    const label = isText(food.id) ? food.id : `record ${index}`;
    if (!isText(food.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(food.id) || ids.has(food.id)) {
      errors.push(`${label}: id must be unique and use lowercase hyphen-separated words.`);
    }
    ids.add(food.id);
    for (const field of ["name", "preparation", "sourceName", "sourceReference", "sourceFoodId", "sourceDescription"]) {
      if (!isText(food[field])) errors.push(`${label}: ${field} is required.`);
    }
    if (isText(food.sourceReference) && food.sourceReference.trim().length > 240) {
      errors.push(`${label}: sourceReference exceeds the existing saved-log limit of 240 characters.`);
    }
    if (!Array.isArray(food.aliases) || food.aliases.length === 0 || !food.aliases.every(isText)) {
      errors.push(`${label}: aliases must be non-empty strings.`);
    }
    const terms = [food.name, ...(Array.isArray(food.aliases) ? food.aliases : [])];
    for (const term of terms) {
      const phrase = normalizeSearchPhrase(term);
      if (!phrase) {
        errors.push(`${label}: names/aliases must contain searchable characters.`);
        continue;
      }
      if (!phrases.has(phrase)) phrases.set(phrase, new Set());
      phrases.get(phrase).add(food.id);
    }
    if (!isPositive(food.referenceAmount)) errors.push(`${label}: referenceAmount must be positive and finite.`);
    const mass = food.foodType === "solid" && food.measurementBasis === "mass" && food.referenceUnit === "g";
    const volume = food.foodType === "liquid" && food.measurementBasis === "volume" && food.referenceUnit === "ml";
    const count = countMeasurement(food);
    if (count && !validRecipeEvidence(food.nutritionEvidence)) errors.push(`${label}: count references require published recipe evidence.`);
    if (food.nutritionEvidence !== undefined && !validRecipeEvidence(food.nutritionEvidence)) errors.push(`${label}: invalid recipe evidence.`);
    if (!mass && !volume && !count) errors.push(`${label}: food type, measurement basis and reference unit disagree.`);
    if (Object.hasOwn(food, "referenceWeightGrams") &&
        (!mass || !isPositive(food.referenceWeightGrams) || food.referenceWeightGrams !== food.referenceAmount)) {
      errors.push(`${label}: referenceWeightGrams must match a mass reference.`);
    }
    if (volume && (!isText(food.measurementSource) || !isText(food.measurementReference))) {
      errors.push(`${label}: volume records require measurement provenance.`);
    }
    validateServings(food, label, errors);
    validateNutrients(food.nutritionPerReference, label, errors);
    if (food.nutritionPerReference?.caloriesKcal === null) errors.push(`${label}: calories cannot be unavailable.`);
    validateDerivation(food, label, errors);
    if (food.sourceType !== "demo") errors.push(`${label}: sourceType must remain demo.`);
    if (!isSourceUrl(food.sourceUrl)) errors.push(`${label}: sourceUrl must be an HTTPS URL without credentials.`);
    validateProvenance(food, label, datasetVersion, errors);
  }
  validateCollisions(phrases, intentionalAliasCollisions, errors);
  return { ok: errors.length === 0, errors };
}
