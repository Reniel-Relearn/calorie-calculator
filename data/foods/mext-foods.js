/** Separate Japanese reference; not a relabeling of PhilFCT D225. */
import { CATALOG_PROVENANCE_VERSION, NUTRITION_DATASET_VERSION } from "./catalog-schema.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const mextFoods = freezeCatalog([{
  id: "boiled-winter-squash-mext-06049",
  name: "Boiled Winter Squash (Japan Reference)",
  aliases: ["boiled winter squash japan reference", "boiled kabocha japan reference", "mext 06049 squash"],
  preparation: "boiled",
  foodType: "solid",
  measurementBasis: "mass",
  referenceAmount: 100,
  referenceUnit: "g",
  referenceWeightGrams: 100,
  supportedUnits: ["grams"],
  servingConversions: {},
  servingDescriptors: {},
  nutritionPerReference: {
    caloriesKcal: 80, proteinG: 1.6, carbohydratesG: 21.3, fatG: 0.3,
    fiberG: 4.1, sugarG: null, sodiumMg: 1,
  },
  sourceType: "demo",
  sourceName: "MEXT Japan Food Composition Tables",
  sourceFoodId: "06049",
  sourceDescription: "Winter squash, fruit, boiled (Cucurbita maxima); Japan reference",
  sourceUrl: "https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06049_7",
  sourceReference: "MEXT Japan. Standard Tables of Food Composition, 8th ed., Supplement 2023; 06049; boiled winter squash; 100 g edible portion; grams only. Accessed 2026-12-18. Japanese reference, not every kalabasa variety.",
  catalogProvenance: {
    schemaVersion: CATALOG_PROVENANCE_VERSION,
    datasetVersion: NUTRITION_DATASET_VERSION,
    accessedOn: "2026-12-18",
    accessMethod: "direct-source",
    sourceVersion: "Standard Tables of Food Composition in Japan, 8th edition, Supplement 2023",
    referenceBasis: "100 g edible boiled winter squash; cavity contents, seeds and ends removed; drained",
    citation: "MEXT Japan. Standard Tables of Food Composition in Japan (8th edition), Supplement 2023. Food 06049. Accessed December-18-2026. 出典：日本食品標準成分表（八訂）増補2023年. https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06049_7",
    usageScope: "MEXT permits food-composition data reuse, including applications, with source acknowledgement; https://www.mext.go.jp/a_menu/syokuhinseibun/",
    limitations: [
      "Japanese winter squash reference (Cucurbita maxima), not a universal Philippine kalabasa profile. Separate from PhilFCT D225, whose preparation remains unspecified.",
      "Boiled and drained edible fruit; no added oil or sauce. The source does not establish a peeled-only reference. Weigh edible food; do not apply a second edible-portion adjustment.",
      "Total carbohydrate is 21.3 g, not the 17.6 g available-carbohydrate value. Total sugars remain unavailable; individual estimated sugars are not treated as a verified total.",
      "The source notes estimates from raw reference 06048 for some components. No cup, piece or serving mass is established.",
    ],
  },
}]);
