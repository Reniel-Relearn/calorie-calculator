/** Approved publisher estimates. Count references do not establish gram conversions. */
import { CATALOG_PROVENANCE_VERSION, NUTRITION_DATASET_VERSION } from "./catalog-schema.js";
import { freezeCatalog } from "./freeze-catalog.js";

const definitions = [
  {
    id: "fried-pork-shanghai-ajinomoto-estimate",
    name: "Fried Pork Lumpiang Shanghai (Recipe Estimate)",
    aliases: ["ajinomoto pork shanghai", "cookmunity pork lumpiang shanghai"],
    sourceName: "Ajinomoto Cookmunity", sourceFoodId: "cookmunity-lumpiang-shanghai",
    sourceUrl: "https://www.cookmunitybyajinomoto.com/recipes/lumpiang-shanghai/",
    referenceAmount: 2, referenceUnit: "piece",
    servingConversions: { servings: { countPerUnit: 2, nativeUnit: "piece" } },
    nutritionPerReference: { caloriesKcal: 261, proteinG: 2.3, carbohydratesG: 3.6, fatG: 26.4, fiberG: 0.9, sugarG: null, sodiumMg: 458.5 },
    servingDefinition: "1 recipe serving = 2 source-specific pieces.",
    assumptions: ["Publisher nutrition estimate retained as published, including its high fat value; not independently calculated or laboratory verified."],
    limitations: ["Piece size and seasoning are specific to this recipe. Frying-oil uptake and pork fat grade are not quantified; optional sauce inclusion is unclear.", "Total sugars are unavailable. The published 60 g serving weight is context, not a universal piece-to-gram conversion."],
  },
  {
    id: "fried-chicken-shanghai-panlasang-estimate",
    name: "Fried Chicken Lumpiang Shanghai (Recipe Estimate)",
    aliases: ["panlasang pinoy chicken lumpia", "panlasang chicken shanghai"],
    sourceName: "Panlasang Pinoy", sourceFoodId: "panlasang-chicken-lumpia",
    sourceUrl: "https://panlasangpinoy.com/chicken-lumpia/",
    referenceAmount: 1, referenceUnit: "serving",
    servingConversions: { pieces: { countPerUnit: 0.2, nativeUnit: "serving", approximate: true } },
    nutritionPerReference: { caloriesKcal: 241, proteinG: 18, carbohydratesG: 7, fatG: 16, fiberG: 1, sugarG: 2, sodiumMg: 108 },
    servingDefinition: "1 recipe serving is approximately 5 rolls. Piece values are approximate.",
    assumptions: ["Publisher estimated nutrition per serving; approximate roll yield is divided equally among six servings."],
    limitations: ["About 30 rolls divided into 6 servings. Recipe-specific chicken, wrapper and seasoning; no cooked gram reference. Oil uptake is not quantified. Rounded nutrient values are retained as published."],
  },
  {
    id: "pork-vegetable-spring-roll-recipetin-estimate",
    name: "Pork and Vegetable Spring Roll (RecipeTin Estimate)",
    aliases: ["recipetin spring roll", "recipetin pork vegetable spring roll"],
    sourceName: "RecipeTin Eats", sourceFoodId: "recipetin-spring-rolls",
    sourceUrl: "https://www.recipetineats.com/spring-rolls/",
    referenceAmount: 1, referenceUnit: "piece",
    servingConversions: { servings: { countPerUnit: 1, nativeUnit: "piece" } },
    nutritionPerReference: { caloriesKcal: 176, proteinG: null, carbohydratesG: null, fatG: null, fiberG: null, sugarG: null, sodiumMg: null },
    servingDefinition: "1 recipe serving = 1 larger Chinese-style pork and vegetable roll; not a Filipino Shanghai piece.",
    assumptions: ["Publisher calorie estimate assumes 1 teaspoon of oil absorbed per roll. This assumption is not transferred to other recipes."],
    limitations: ["Precooked pork, vegetable and mushroom filling in thin wheat wrappers; sauce excluded. Only calories were verified for this record; other nutrients remain unavailable.", "Related recipe alternative, not nutritionally interchangeable with Filipino Shanghai. No gram conversion."],
  },
];

export const recipeEstimateFoods = freezeCatalog(definitions.map((entry) => {
  const sourceReference = `${entry.sourceName}. ${entry.sourceFoodId}; published recipe estimate; ${entry.referenceAmount} ${entry.referenceUnit}(s). Accessed 2026-12-19.`;
  return {
    ...entry, preparation: "fried", foodType: "solid", measurementBasis: "count",
    supportedUnits: entry.referenceUnit === "piece" ? ["pieces", "servings"] : ["servings", "pieces"],
    servingDescriptors: {},
    servingConversions: Object.fromEntries(Object.entries(entry.servingConversions).map(([unit, value]) => [unit, { ...value, sourceReference }])),
    sourceType: "demo", sourceReference,
    sourceDescription: `${entry.servingDefinition} ${entry.limitations.join(" ")}`,
    nutritionEvidence: {
      kind: "PUBLISHED_RECIPE_ESTIMATE", version: "1.0.0", accessedOn: "2026-12-19",
      citation: sourceReference, servingDefinition: entry.servingDefinition,
      assumptions: entry.assumptions, limitations: entry.limitations,
    },
    catalogProvenance: {
      schemaVersion: CATALOG_PROVENANCE_VERSION, datasetVersion: NUTRITION_DATASET_VERSION,
      accessedOn: "2026-12-19", accessMethod: "direct-source", sourceVersion: "Published recipe inspected 2026-12-19",
      referenceBasis: entry.servingDefinition, citation: `${sourceReference} ${entry.sourceUrl}`,
      usageScope: "Attributed factual nutrition summary and source link; no recipe text or images reproduced.",
      limitations: entry.limitations,
    },
  };
}));
