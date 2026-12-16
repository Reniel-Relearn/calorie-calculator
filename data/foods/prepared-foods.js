/** Reviewed PhilFCT facts; 100 g edible portion, grams only. */
import { philfctRecord } from "./philfct-record.js";
import { freezeCatalog } from "./freeze-catalog.js";

export const preparedFoods = freezeCatalog([
  philfctRecord({
    "id": "mung-bean-siopao",
    "name": "Mung Bean Siopao",
    "aliases": [
      "siopao munggo",
      "munggo siopao"
    ],
    "preparation": "steamed",
    "nutritionPerReference": {
      "caloriesKcal": 279,
      "proteinG": 6.7,
      "carbohydratesG": 56.4,
      "fatG": 2.9,
      "fiberG": null,
      "sugarG": null,
      "sodiumMg": null
    },
    "sourceFoodId": "R004",
    "sourceDescription": "Steamed bun, mung bean filling",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4424",
    "limitations": [
      "Source-unavailable nutrients remain null, not zero."
    ]
  }),
  philfctRecord({
    "id": "pork-siopao",
    "name": "Pork Siopao",
    "aliases": [
      "siopao baboy",
      "pork steamed bun"
    ],
    "preparation": "steamed",
    "nutritionPerReference": {
      "caloriesKcal": 294,
      "proteinG": 9.2,
      "carbohydratesG": 39,
      "fatG": 11.2,
      "fiberG": null,
      "sugarG": null,
      "sodiumMg": null
    },
    "sourceFoodId": "R005",
    "sourceDescription": "Steamed bun, pork filling",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4425",
    "limitations": [
      "Source-unavailable nutrients remain null, not zero."
    ]
  }),
  philfctRecord({
    "id": "meat-empanada",
    "name": "Meat Empanada",
    "aliases": [
      "empanada",
      "meat pie"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 435,
      "proteinG": 11.9,
      "carbohydratesG": 41.1,
      "fatG": 24.8,
      "fiberG": 2.5,
      "sugarG": 2.3,
      "sodiumMg": 555
    },
    "sourceFoodId": "R009",
    "sourceDescription": "Meat pie",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4429"
  }),
  philfctRecord({
    "id": "arroz-caldo",
    "name": "Arroz Caldo",
    "aliases": [
      "chicken rice gruel",
      "lugaw with chicken"
    ],
    "preparation": "cooked",
    "nutritionPerReference": {
      "caloriesKcal": 63,
      "proteinG": 2,
      "carbohydratesG": 12.8,
      "fatG": 0.4,
      "fiberG": 0.5,
      "sugarG": 0.7,
      "sodiumMg": 453
    },
    "sourceFoodId": "R011",
    "sourceDescription": "Rice gruel w/ chicken",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4431"
  }),
  philfctRecord({
    "id": "goto",
    "name": "Goto",
    "aliases": [
      "lugaw with tripe",
      "rice gruel with tripe"
    ],
    "preparation": "cooked",
    "nutritionPerReference": {
      "caloriesKcal": 53,
      "proteinG": 2,
      "carbohydratesG": 8.3,
      "fatG": 1.3,
      "fiberG": 0.1,
      "sugarG": 0.2,
      "sodiumMg": 179
    },
    "sourceFoodId": "R013",
    "sourceDescription": "Rice gruel w/ tripe",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4433"
  }),
  philfctRecord({
    "id": "mung-bean-soup-with-shrimp",
    "name": "Mung Bean Soup with Shrimp",
    "aliases": [
      "munggo with shrimp",
      "ginisang munggo with shrimp"
    ],
    "preparation": "cooked",
    "nutritionPerReference": {
      "caloriesKcal": 50,
      "proteinG": 3.1,
      "carbohydratesG": 8.3,
      "fatG": 0.5,
      "fiberG": 2.8,
      "sugarG": 1.4,
      "sodiumMg": 180
    },
    "sourceFoodId": "R077",
    "sourceDescription": "Soup, mungbean w/ shrimp, ckd",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4497",
    "limitations": [
      "Shrimp-containing dish; not a generic munggo, pork or vegetarian recipe."
    ]
  }),
  philfctRecord({
    "id": "pork-siomai",
    "name": "Pork Siomai",
    "aliases": [
      "siomai",
      "pork dumpling",
      "pork wonton"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 298,
      "proteinG": 10.5,
      "carbohydratesG": 26.4,
      "fatG": 16.7,
      "fiberG": 0.6,
      "sugarG": 1.2,
      "sodiumMg": 291
    },
    "sourceFoodId": "R108",
    "sourceDescription": "Pork ball, wrapped",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4528"
  }),
  philfctRecord({
    "id": "lechon-manok",
    "name": "Lechon Manok",
    "aliases": [
      "roasted seasoned chicken",
      "litson manok"
    ],
    "preparation": "roasted",
    "nutritionPerReference": {
      "caloriesKcal": 226,
      "proteinG": 24.8,
      "carbohydratesG": 4.7,
      "fatG": 12,
      "fiberG": 0,
      "sugarG": 1.5,
      "sodiumMg": 716
    },
    "sourceFoodId": "F265",
    "sourceDescription": "Chicken, whole, seasoned, roasted",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3972"
  }),
  philfctRecord({
    "id": "pork-barbecue",
    "name": "Pork Barbecue",
    "aliases": [
      "pork bbq",
      "barbekyung baboy"
    ],
    "preparation": "barbecued",
    "nutritionPerReference": {
      "caloriesKcal": 408,
      "proteinG": 21.5,
      "carbohydratesG": 13.5,
      "fatG": 29.8,
      "fiberG": 0,
      "sugarG": null,
      "sodiumMg": 340
    },
    "sourceFoodId": "F267",
    "sourceDescription": "Pork, bbq",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3974",
    "limitations": [
      "Source-unavailable nutrients remain null, not zero."
    ]
  }),
  philfctRecord({
    "id": "fried-fish-ball",
    "name": "Fried Fish Ball",
    "aliases": [
      "fishball",
      "fried fishball"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 266,
      "proteinG": 10.3,
      "carbohydratesG": 33.3,
      "fatG": 10.2,
      "fiberG": 0,
      "sugarG": 0.8,
      "sodiumMg": 1723
    },
    "sourceFoodId": "G162",
    "sourceDescription": "Fish ball, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4142"
  }),
  philfctRecord({
    "id": "kikiam",
    "name": "Kikiam",
    "aliases": [
      "quekiam",
      "fish preparation kikiam"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 129,
      "proteinG": 4.2,
      "carbohydratesG": 23.4,
      "fatG": 2.1,
      "fiberG": null,
      "sugarG": null,
      "sodiumMg": null
    },
    "sourceFoodId": "G163",
    "sourceDescription": "Fish preparation, quekiam",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4143",
    "limitations": [
      "Source-unavailable nutrients remain null, not zero."
    ]
  }),
  philfctRecord({
    "id": "pork-chicharon",
    "name": "Pork Chicharon",
    "aliases": [
      "chicharon balat",
      "pork crackling"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 591,
      "proteinG": 65.6,
      "carbohydratesG": 0,
      "fatG": 36.5,
      "fiberG": 0,
      "sugarG": 0,
      "sodiumMg": 472
    },
    "sourceFoodId": "F242",
    "sourceDescription": "Pork crackling, skin",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3949"
  }),
  philfctRecord({
    "id": "cooked-chicken-instant-noodles",
    "name": "Cooked Chicken Instant Noodles",
    "aliases": [
      "chicken instant noodles",
      "cooked chicken noodles"
    ],
    "preparation": "cooked",
    "nutritionPerReference": {
      "caloriesKcal": 48,
      "proteinG": 1.3,
      "carbohydratesG": 6,
      "fatG": 2.1,
      "fiberG": 0,
      "sugarG": 0.8,
      "sodiumMg": 320
    },
    "sourceFoodId": "A205",
    "sourceDescription": "Instant noodles, chicken flvr, ckd",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3167"
  }),
  philfctRecord({
    "id": "halo-halo-with-ice",
    "name": "Halo-Halo with Ice",
    "aliases": [
      "halo halo",
      "haluhalo"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 82,
      "proteinG": 1,
      "carbohydratesG": 18.7,
      "fatG": 0.3,
      "fiberG": null,
      "sugarG": null,
      "sodiumMg": null
    },
    "sourceFoodId": "R019",
    "sourceDescription": "Halu-halo, w/ ice",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/4439",
    "limitations": [
      "Source-unavailable nutrients remain null, not zero."
    ]
  }),
  philfctRecord({
    "id": "taho-with-syrup-and-sago",
    "name": "Taho with Syrup and Sago",
    "aliases": [
      "taho",
      "taho with arnibal"
    ],
    "preparation": "prepared",
    "nutritionPerReference": {
      "caloriesKcal": 62,
      "proteinG": 2.2,
      "carbohydratesG": 13.1,
      "fatG": 0.1,
      "fiberG": 0.1,
      "sugarG": 6.2,
      "sodiumMg": 23
    },
    "sourceFoodId": "C066",
    "sourceDescription": "Soybean pudding/Geerlig's cheese w/ syrup & tapioca starch ball",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3276"
  }),
  philfctRecord({
    "id": "turon",
    "name": "Turon",
    "aliases": [
      "banana turon",
      "lumpiang saging"
    ],
    "preparation": "fried",
    "nutritionPerReference": {
      "caloriesKcal": 259,
      "proteinG": 2.4,
      "carbohydratesG": 48,
      "fatG": 6.4,
      "fiberG": 1.6,
      "sugarG": 28.8,
      "sodiumMg": 89
    },
    "sourceFoodId": "E102",
    "sourceDescription": "Banana, saba, w/ sugar, wrapped, fried",
    "sourceUrl": "https://i.fnri.dost.gov.ph/fct/library/report/3684",
    "limitations": [
      "Sweetened, wrapped, fried Saba dish; not plain fried banana or banana cue."
    ]
  }),
]);
