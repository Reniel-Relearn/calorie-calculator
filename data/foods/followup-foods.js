/** Follow-up source facts: edible portion only; no household-measure estimates. */
import { philfctRecord, PHILFCT_CITATION } from "./philfct-record.js";
import { freezeCatalog } from "./freeze-catalog.js";

const provenance = {
  accessedOn: "2026-12-18",
  citation: PHILFCT_CITATION.replace("December-16-2026", "December-18-2026"),
};

export const followupFoods = freezeCatalog([
  philfctRecord({
    ...provenance,
    id: "boiled-green-mung-beans",
    name: "Boiled Green Mung Beans",
    aliases: ["plain boiled mung beans", "boiled munggo beans", "nilagang munggo", "nilagang monggo", "nilagang mungo", "green mung beans boiled"],
    preparation: "boiled",
    nutritionPerReference: {
      caloriesKcal: 155, proteinG: 11, carbohydratesG: 27.1, fatG: 0.3,
      fiberG: 11.1, sugarG: 2.9, sodiumMg: 3,
    },
    sourceFoodId: "C028",
    sourceDescription: "Mung bean seed, green, dried, boiled",
    sourceUrl: "https://i.fnri.dost.gov.ph/fct/library/report/3238",
    limitations: ["Plain boiled green seeds; not sprouts, a sweet dessert or a sautéed mixed munggo dish."],
  }),
  philfctRecord({
    ...provenance,
    id: "boiled-okra",
    name: "Boiled Okra",
    aliases: ["nilagang okra", "okra boiled", "boiled ladyfinger"],
    preparation: "boiled",
    nutritionPerReference: {
      caloriesKcal: 30, proteinG: 1, carbohydratesG: 6.1, fatG: 0.2,
      fiberG: 2.6, sugarG: 2.5, sodiumMg: 6,
    },
    sourceFoodId: "D140",
    sourceDescription: "Okra, boiled",
    sourceUrl: "https://i.fnri.dost.gov.ph/fct/library/report/3419",
    limitations: ["Boiled edible portion; added oil, sauces and other ingredients are not included."],
  }),
  philfctRecord({
    ...provenance,
    id: "boiled-suwahe-shrimp",
    name: "Boiled Suwahe Shrimp",
    aliases: ["boiled greasy back shrimp", "boiled suwahe", "nilagang suwahe", "nilagang hipon suwahe", "suwahe shrimp boiled"],
    preparation: "boiled",
    nutritionPerReference: {
      caloriesKcal: 84, proteinG: 18.2, carbohydratesG: 1.9, fatG: 0.4,
      fiberG: 0, sugarG: 0, sodiumMg: 94,
    },
    sourceFoodId: "G120",
    sourceDescription: "Shrimp, greasy back, boiled",
    sourceUrl: "https://i.fnri.dost.gov.ph/fct/library/report/4100",
    limitations: [
      "Metapenaeus ensis (suwahe), boiled; not every shrimp species or cooking method. Weigh edible flesh, not whole shell-on shrimp.",
      "The reconciled source explicitly reports fiber 0 g, total sugars 0 g and sodium 94 mg per 100 g edible flesh. Earlier saved snapshots are not revised.",
    ],
  }),
  philfctRecord({
    ...provenance,
    id: "kalabasa-squash-unspecified",
    name: "Kalabasa Squash (Preparation Unspecified)",
    aliases: ["kalabasa fruit preparation unspecified", "squash fruit preparation unspecified", "cucurbita maxima fruit"],
    preparation: "unspecified",
    nutritionPerReference: {
      caloriesKcal: 68, proteinG: 1.2, carbohydratesG: 15.3, fatG: 0.2,
      fiberG: 1.6, sugarG: 5.1, sodiumMg: 8,
    },
    sourceFoodId: "D225",
    sourceDescription: "Squash fruit",
    sourceUrl: "https://i.fnri.dost.gov.ph/fct/library/report/3504",
    limitations: [
      "Cucurbita maxima fruit. The source does not specify a cooking method; this record does not represent boiled, fried, roasted or mixed-dish squash.",
      "Other pumpkin species, squash leaves, seeds, peel and strained squash are not equivalent to this edible-fruit reference.",
    ],
  }),
]);
