import { CATALOG_PROVENANCE_VERSION, NUTRITION_DATASET_VERSION } from "./catalog-schema.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const PHILFCT_CITATION = "Department of Science and Technology\u2013Food and Nutrition Research Institute (DOST-FNRI). 2026. Philippine Food Composition Table (PhilFCT) Online Database. iFNRI Website. Retrieved December-16-2026, from http://i.fnri.dost.gov.ph/fct/library.";

// Shared provenance/measurement contract; nutrient facts remain explicit in each category.
export function philfctRecord({
  limitations = [],
  accessedOn = "2026-12-16",
  citation = PHILFCT_CITATION,
  ...record
}) {
  const referenceBasis = "100 g edible portion; preparation as described by the source";
  const sourceLimitations = [
    "Indexed official text; direct origin access was not successful. Release 1 December 2019; not a live API.",
    "Grams of edible portion only; no piece, cup, bowl, stick or size conversion. Recipes and brands may differ.",
    ...limitations,
  ];
  return freezeCatalog({
    ...record,
    foodType: "solid",
    measurementBasis: "mass",
    referenceAmount: 100,
    referenceUnit: "g",
    referenceWeightGrams: 100,
    supportedUnits: ["grams"],
    servingConversions: {},
    servingDescriptors: {},
    sourceType: "demo",
    sourceName: "DOST-FNRI PhilFCT",
    sourceReference: `DOST-FNRI. 2026. PhilFCT Online Database, iFNRI; ${record.sourceFoodId}; 100 g E.P.; grams only; Release 2019-12-01. Indexed text accessed ${accessedOn}. Non-commercial, with attribution. http://i.fnri.dost.gov.ph/fct/library.`,
    catalogProvenance: {
      schemaVersion: CATALOG_PROVENANCE_VERSION,
      datasetVersion: NUTRITION_DATASET_VERSION,
      accessedOn,
      accessMethod: "indexed-official-text",
      sourceVersion: "PhilFCT Release 1 December 2019",
      referenceBasis,
      citation,
      usageScope: "non-commercial use with citation and attribution",
      limitations: sourceLimitations,
    },
  });
}
