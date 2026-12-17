/** Reviewed PhilFCT facts; 100 g edible portion, grams only. */
import { philfctRecord } from "./philfct-record.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const proteinFoods = freezeCatalog([
  philfctRecord({
    "id": "boiled-lean-beef-chuck",
    "name": "Boiled Lean Beef Chuck",
    "aliases": [
      "boiled beef chuck",
      "nilagang baka paypay"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 109,
      "proteinG": 11.4,
      "carbohydratesG": 10.4,
      "fatG": 2.4,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 42
    },
    "sourceFoodId": "F007",
    "sourceDescription": "Beef chuck, lean, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3714"
  }),
  philfctRecord({
    "id": "grilled-lean-beef",
    "name": "Grilled Lean Beef",
    "aliases": [
      "grilled beef",
      "inihaw na baka"
    ],
    "preparation": "grilled",
    "nutritionPerReference": {
      "caloriesKcal": 149,
      "proteinG": 30.4,
      "carbohydratesG": 0,
      "fatG": 3,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 67
    },
    "sourceFoodId": "F017",
    "sourceDescription": "Beef lean meat, broiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3724",
    "limitations": [
      "Source says broiled; catalog uses the reviewed grilled search convention, not a separate cooking-yield estimate."
    ]
  }),
  philfctRecord({
    "id": "fried-lean-beef",
    "name": "Fried Lean Beef",
    "aliases": [
      "fried beef",
      "pritong baka"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 183,
      "proteinG": 30.2,
      "carbohydratesG": 0,
      "fatG": 6.9,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 55
    },
    "sourceFoodId": "F018",
    "sourceDescription": "Beef lean meat, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3725"
  }),
  philfctRecord({
    "id": "grilled-pork-belly",
    "name": "Grilled Pork Belly",
    "aliases": [
      "grilled liempo",
      "inihaw na liempo"
    ],
    "preparation": "grilled",
    "nutritionPerReference": {
      "caloriesKcal": 213,
      "proteinG": 14,
      "carbohydratesG": 0,
      "fatG": 17.4,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 56
    },
    "sourceFoodId": "F148",
    "sourceDescription": "Pork belly, broiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3855",
    "limitations": [
      "Source says broiled; catalog uses the reviewed grilled search convention, not a separate cooking-yield estimate."
    ]
  }),
  philfctRecord({
    "id": "fried-pork-belly",
    "name": "Fried Pork Belly",
    "aliases": [
      "fried liempo",
      "pritong liempo"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 245,
      "proteinG": 12.3,
      "carbohydratesG": 0,
      "fatG": 21.8,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 61
    },
    "sourceFoodId": "F149",
    "sourceDescription": "Pork belly, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3856"
  }),
  philfctRecord({
    "id": "boiled-chicken-white-meat",
    "name": "Boiled Chicken White Meat",
    "aliases": [
      "boiled chicken meat",
      "nilagang laman ng manok"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 173,
      "proteinG": 32.9,
      "carbohydratesG": 0,
      "fatG": 4.6,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 81
    },
    "sourceFoodId": "F111",
    "sourceDescription": "Chicken, white meat, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3818"
  }),
  philfctRecord({
    "id": "fried-chicken-white-meat",
    "name": "Fried Chicken White Meat",
    "aliases": [
      "fried chicken meat",
      "pritong laman ng manok"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 226,
      "proteinG": 40.3,
      "carbohydratesG": 0,
      "fatG": 7.2,
      "fiberG": 0.1,
      "sugarG": 0,
      "sodiumMg": 104
    },
    "sourceFoodId": "F112",
    "sourceDescription": "Chicken, white meat, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3819"
  }),
  philfctRecord({
    "id": "grilled-milkfish",
    "name": "Grilled Milkfish",
    "aliases": [
      "grilled bangus",
      "inihaw na bangus"
    ],
    "preparation": "grilled",
    "nutritionPerReference": {
      "caloriesKcal": 137,
      "proteinG": 23.4,
      "carbohydratesG": 0,
      "fatG": 4.8,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 82
    },
    "sourceFoodId": "G075",
    "sourceDescription": "Milkfish, broiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4055",
    "limitations": [
      "Source says broiled; catalog uses the reviewed grilled search convention, not a separate cooking-yield estimate."
    ]
  }),
  philfctRecord({
    "id": "fried-milkfish",
    "name": "Fried Milkfish",
    "aliases": [
      "fried bangus",
      "pritong bangus"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 188,
      "proteinG": 23.6,
      "carbohydratesG": 0,
      "fatG": 10.4,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 106
    },
    "sourceFoodId": "G076",
    "sourceDescription": "Milkfish, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4056"
  }),
  philfctRecord({
    "id": "fried-hasa-hasa",
    "name": "Fried Hasa-Hasa",
    "aliases": [
      "fried short-bodied mackerel",
      "pritong hasa-hasa"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 221,
      "proteinG": 21.6,
      "carbohydratesG": 0,
      "fatG": 14.9,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 117
    },
    "sourceFoodId": "G071",
    "sourceDescription": "Mackerel, short-bodied, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4051"
  }),
  philfctRecord({
    "id": "smoked-galunggong",
    "name": "Smoked Galunggong",
    "aliases": [
      "tinapang galunggong",
      "smoked round scad"
    ],
    "preparation": "smoked",
    "nutritionPerReference": {
      "caloriesKcal": 158,
      "proteinG": 31.6,
      "carbohydratesG": 0,
      "fatG": 3.5,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 1478
    },
    "sourceFoodId": "G208",
    "sourceDescription": "Scad, round, smoked",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4188"
  }),
  philfctRecord({
    "id": "boiled-quail-egg",
    "name": "Boiled Quail Egg",
    "aliases": [
      "boiled quail eggs",
      "nilagang itlog ng pugo"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 150,
      "proteinG": 11.8,
      "carbohydratesG": 2.2,
      "fatG": 10.4,
      "fiberG": 0,
      "sugarG": 0.4,
      "sodiumMg": 105
    },
    "sourceFoodId": "H011",
    "sourceDescription": "Egg, quail, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4223"
  }),
  philfctRecord({
    "id": "firm-tofu",
    "name": "Firm Tofu",
    "aliases": [
      "tokwa",
      "hard tofu",
      "soybean hard curd"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 123,
      "proteinG": 12.9,
      "carbohydratesG": 2,
      "fatG": 7,
      "fiberG": 0.5,
      "sugarG": 0.8,
      "sodiumMg": 114
    },
    "sourceFoodId": "C064",
    "sourceDescription": "Soybean cheese, hard curd",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3274"
  }),
]);
