/** Reviewed PhilFCT facts; 100 g edible portion, grams only. */
import { philfctRecord } from "./philfct-record.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const stapleFoods = freezeCatalog([
  philfctRecord({
    "id": "fried-rice",
    "name": "Fried Rice",
    "aliases": [
      "fried rice",
      "sinangag"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 187,
      "proteinG": 2.6,
      "carbohydratesG": 35.2,
      "fatG": 4,
      "fiberG": 0.5,
      "sugarG": 0.1,
      "sodiumMg": 4
    },
    "sourceFoodId": "A021",
    "sourceDescription": "Rice, well-milled, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/2983",
    "limitations": [
      "Generic fried rice; not a garlic-specific recipe."
    ]
  }),
  philfctRecord({
    "id": "cooked-purple-glutinous-rice",
    "name": "Boiled Purple Glutinous Rice",
    "aliases": [
      "purple sticky rice",
      "pirurutong rice",
      "sinaing na pirurutong"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 124,
      "proteinG": 2.4,
      "carbohydratesG": 27.8,
      "fatG": 0.4,
      "fiberG": 1.3,
      "sugarG": 0.1,
      "sodiumMg": 7
    },
    "sourceFoodId": "A016",
    "sourceDescription": "Rice, undermilled, glutinous, purple, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/2978"
  }),
  philfctRecord({
    "id": "boiled-yellow-corn",
    "name": "Boiled Yellow Corn",
    "aliases": [
      "boiled corn",
      "nilagang mais",
      "boiled corn on the cob"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 167,
      "proteinG": 3.3,
      "carbohydratesG": 35.7,
      "fatG": 1.2,
      "fiberG": 3.7,
      "sugarG": 7,
      "sodiumMg": 1
    },
    "sourceFoodId": "A005",
    "sourceDescription": "Corn on cob, yellow, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/2967"
  }),
  philfctRecord({
    "id": "pandesal",
    "name": "Pandesal",
    "aliases": [
      "pan de sal",
      "Filipino bread roll"
    ],
    "preparation": "baked",
    "nutritionPerReference": {
      "caloriesKcal": 330,
      "proteinG": 10.1,
      "carbohydratesG": 62.9,
      "fatG": 4.2,
      "fiberG": 2.5,
      "sugarG": 7.6,
      "sodiumMg": 596
    },
    "sourceFoodId": "A042",
    "sourceDescription": "Bread, pan de sal",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3004"
  }),
  philfctRecord({
    "id": "ensaymada",
    "name": "Ensaymada",
    "aliases": [
      "ensaimada",
      "sweet bread roll"
    ],
    "preparation": "baked",
    "nutritionPerReference": {
      "caloriesKcal": 326,
      "proteinG": 8.6,
      "carbohydratesG": 61.6,
      "fatG": 5,
      "fiberG": 1.3,
      "sugarG": 8.8,
      "sodiumMg": 383
    },
    "sourceFoodId": "A045",
    "sourceDescription": "Bread, sweet roll",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3007"
  }),
  philfctRecord({
    "id": "pan-de-coco",
    "name": "Pan de Coco",
    "aliases": [
      "coconut bread",
      "pan de coco"
    ],
    "preparation": "baked",
    "nutritionPerReference": {
      "caloriesKcal": 349,
      "proteinG": 9.2,
      "carbohydratesG": 60.9,
      "fatG": 7.6,
      "fiberG": 6.6,
      "sugarG": 16.7,
      "sodiumMg": 262
    },
    "sourceFoodId": "A038",
    "sourceDescription": "Bread, pan de coco",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3000"
  }),
  philfctRecord({
    "id": "cooked-sotanghon-noodles",
    "name": "Boiled Sotanghon Noodles",
    "aliases": [
      "sotanghon",
      "boiled sotanghon",
      "glass noodles"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 78,
      "proteinG": 0,
      "carbohydratesG": 19.3,
      "fatG": 0.1,
      "fiberG": 0.1,
      "sugarG": 0,
      "sodiumMg": 2
    },
    "sourceFoodId": "A135",
    "sourceDescription": "Noodles, mung bean starch, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3097"
  }),
  philfctRecord({
    "id": "cooked-bihon-noodles",
    "name": "Boiled Bihon Noodles",
    "aliases": [
      "bihon",
      "boiled bihon",
      "rice vermicelli"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 115,
      "proteinG": 0.5,
      "carbohydratesG": 26.9,
      "fatG": 0.6,
      "fiberG": 1.1,
      "sugarG": 0,
      "sodiumMg": 4
    },
    "sourceFoodId": "A138",
    "sourceDescription": "Noodles, rice, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3100"
  }),
  philfctRecord({
    "id": "cooked-misua-noodles",
    "name": "Boiled Misua Noodles",
    "aliases": [
      "misua",
      "miswa",
      "boiled misua"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 100,
      "proteinG": 0.9,
      "carbohydratesG": 23.8,
      "fatG": 0.1,
      "fiberG": 1.2,
      "sugarG": 1.4,
      "sodiumMg": 395
    },
    "sourceFoodId": "A145",
    "sourceDescription": "Noodles, wheat, thin, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3107"
  }),
  philfctRecord({
    "id": "cooked-miki-noodles",
    "name": "Boiled Miki Noodles",
    "aliases": [
      "miki",
      "boiled miki"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 110,
      "proteinG": 1.7,
      "carbohydratesG": 19.2,
      "fatG": 2.9,
      "fiberG": 0.9,
      "sugarG": 0.3,
      "sodiumMg": 4
    },
    "sourceFoodId": "A147",
    "sourceDescription": "Noodles, wheat, miki, dry, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3109",
    "limitations": [
      "Dry miki, boiled; not fresh miki."
    ]
  }),
  philfctRecord({
    "id": "cooked-spaghetti-noodles",
    "name": "Boiled Spaghetti Noodles",
    "aliases": [
      "boiled spaghetti",
      "plain spaghetti noodles"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 156,
      "proteinG": 5.5,
      "carbohydratesG": 33.3,
      "fatG": 0.1,
      "fiberG": 1.9,
      "sugarG": 0.6,
      "sodiumMg": 1
    },
    "sourceFoodId": "A154",
    "sourceDescription": "Pasta, spaghetti, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3116"
  }),
  philfctRecord({
    "id": "plain-lugaw",
    "name": "Plain Lugaw",
    "aliases": [
      "lugaw",
      "rice porridge",
      "thin rice gruel"
    ],
    "preparation": "cooked",
    "nutritionPerReference": {
      "caloriesKcal": 71,
      "proteinG": 1.4,
      "carbohydratesG": 13.9,
      "fatG": 1.1,
      "fiberG": 0.1,
      "sugarG": 0.1,
      "sodiumMg": 1
    },
    "sourceFoodId": "A183",
    "sourceDescription": "Rice gruel, thin",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3145"
  }),
]);
