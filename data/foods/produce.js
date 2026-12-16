/** Reviewed PhilFCT facts; 100 g edible portion, grams only. */
import { philfctRecord } from "./philfct-record.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const produceFoods = freezeCatalog([
  philfctRecord({
    "id": "ripe-carabao-mango",
    "name": "Ripe Carabao Mango",
    "aliases": [
      "ripe mango",
      "manggang kalabaw",
      "hinog na mangga"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 70,
      "proteinG": 0.6,
      "carbohydratesG": 16.4,
      "fatG": 0.2,
      "fiberG": 1.7,
      "sugarG": 13.8,
      "sodiumMg": 4
    },
    "sourceFoodId": "E051",
    "sourceDescription": "Mango, Manila super, ripe",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3633"
  }),
  philfctRecord({
    "id": "ripe-papaya",
    "name": "Ripe Papaya",
    "aliases": [
      "papaya",
      "hinog na papaya"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 53,
      "proteinG": 0.5,
      "carbohydratesG": 12.1,
      "fatG": 0.3,
      "fiberG": 1.9,
      "sugarG": 8.8,
      "sodiumMg": 3
    },
    "sourceFoodId": "E069",
    "sourceDescription": "Papaya fruit, ripe",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3651"
  }),
  philfctRecord({
    "id": "pineapple",
    "name": "Pineapple",
    "aliases": [
      "pinya",
      "fresh pineapple"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 55,
      "proteinG": 0.4,
      "carbohydratesG": 13,
      "fatG": 0.2,
      "fiberG": 1.4,
      "sugarG": 9.9,
      "sodiumMg": 2
    },
    "sourceFoodId": "E073",
    "sourceDescription": "Pineapple",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3655"
  }),
  philfctRecord({
    "id": "red-guava",
    "name": "Red Guava",
    "aliases": [
      "guava",
      "red guava",
      "bayabas na pula"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 102,
      "proteinG": 0.9,
      "carbohydratesG": 23.8,
      "fatG": 0.4,
      "fiberG": 7.2,
      "sugarG": 11.9,
      "sodiumMg": 5
    },
    "sourceFoodId": "E031",
    "sourceDescription": "Guava, red",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3613"
  }),
  philfctRecord({
    "id": "guyabano",
    "name": "Guyabano",
    "aliases": [
      "soursop",
      "guyabano fruit"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 70,
      "proteinG": 1.1,
      "carbohydratesG": 16.2,
      "fatG": 0.1,
      "fiberG": 3.2,
      "sugarG": 12.9,
      "sodiumMg": 4
    },
    "sourceFoodId": "E083",
    "sourceDescription": "Soursop",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3665"
  }),
  philfctRecord({
    "id": "chico",
    "name": "Chico",
    "aliases": [
      "sapodilla",
      "tsiko"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 108,
      "proteinG": 0.5,
      "carbohydratesG": 24.5,
      "fatG": 0.9,
      "fiberG": 6.3,
      "sugarG": 16.3,
      "sodiumMg": 5
    },
    "sourceFoodId": "E079",
    "sourceDescription": "Sapodilla",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3661"
  }),
  philfctRecord({
    "id": "atis",
    "name": "Atis",
    "aliases": [
      "sugar apple",
      "sweetsop"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 104,
      "proteinG": 1.3,
      "carbohydratesG": 23.7,
      "fatG": 0.4,
      "fiberG": 4.3,
      "sugarG": 17.7,
      "sodiumMg": 4
    },
    "sourceFoodId": "E089",
    "sourceDescription": "Sugar apple/Sweetsop",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/food_content/E"
  }),
  philfctRecord({
    "id": "watermelon",
    "name": "Watermelon",
    "aliases": [
      "pakwan"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 31,
      "proteinG": 0.1,
      "carbohydratesG": 7.2,
      "fatG": 0.2,
      "fiberG": 0.4,
      "sugarG": 5.6,
      "sodiumMg": 1
    },
    "sourceFoodId": "E064",
    "sourceDescription": "Melon, watermelon",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3646"
  }),
  philfctRecord({
    "id": "calamansi",
    "name": "Calamansi",
    "aliases": [
      "kalamansi",
      "calamondin",
      "Philippine lemon"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 44,
      "proteinG": 0.4,
      "carbohydratesG": 8.3,
      "fatG": 1,
      "fiberG": 2.4,
      "sugarG": 1.5,
      "sodiumMg": 3
    },
    "sourceFoodId": "E023",
    "sourceDescription": "Calamansi/Philippine lemon",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3605"
  }),
  philfctRecord({
    "id": "boiled-ampalaya",
    "name": "Boiled Ampalaya",
    "aliases": [
      "boiled bitter melon",
      "nilagang ampalaya"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 19,
      "proteinG": 0.4,
      "carbohydratesG": 3.8,
      "fatG": 0.2,
      "fiberG": 1.6,
      "sugarG": 1.5,
      "sodiumMg": 1
    },
    "sourceFoodId": "D019",
    "sourceDescription": "Bitter melon/gourd fruit, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3298"
  }),
  philfctRecord({
    "id": "boiled-pechay-leaves",
    "name": "Boiled Pechay Leaves",
    "aliases": [
      "boiled pechay",
      "nilagang petsay"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 21,
      "proteinG": 1.7,
      "carbohydratesG": 2.4,
      "fatG": 0.5,
      "fiberG": 1.1,
      "sugarG": 0.8,
      "sodiumMg": 12
    },
    "sourceFoodId": "D161",
    "sourceDescription": "Pechay lvs, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3440"
  }),
  philfctRecord({
    "id": "boiled-kangkong-leaves",
    "name": "Boiled Kangkong Leaves",
    "aliases": [
      "boiled kangkong",
      "nilagang kangkong",
      "boiled water spinach"
    ],
    "preparation": "boiled",
    "nutritionPerReference": {
      "caloriesKcal": 28,
      "proteinG": 1.5,
      "carbohydratesG": 4.7,
      "fatG": 0.4,
      "fiberG": 2.6,
      "sugarG": 0.4,
      "sodiumMg": 78
    },
    "sourceFoodId": "D243",
    "sourceDescription": "Swamp cabbage lvs, boiled",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3522"
  }),
  philfctRecord({
    "id": "banana-lakatan",
    "name": "Banana Lakatan",
    "aliases": [
      "lakatan banana",
      "lakatan",
      "lacatan banana",
      "saging lakatan"
    ],
    "preparation": "raw",
    "nutritionPerReference": {
      "caloriesKcal": 126,
      "proteinG": 1.4,
      "carbohydratesG": 29.6,
      "fatG": 0.2,
      "fiberG": 3.3,
      "sugarG": 15.6,
      "sodiumMg": 2
    },
    "sourceFoodId": "E011",
    "sourceDescription": "Banana, lacatan",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/food_content/E"
  }),
]);
