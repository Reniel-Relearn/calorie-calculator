# CalorieCheck - Complete Local Food Catalog

**Status:** 84 foods in the locally verified candidate; 81 foods released through PR #52 at 4665abc; technical verification and owner production acceptance passed on 2026-12-19.
**Dataset:** production v2-filipino-demo-2026-12-18-r2; earlier captured log snapshots retain their original versions and nutrient values.
**Authoritative export:** [data/foods.js](data/foods.js). Category records: [data/foods/](data/foods/).

## How to read this list

The 65 initial additions and five later ingredient/reference additions are per **100 g edible portion** and accept **grams only**; the separate local recipe candidate below uses source-specific count units. Weigh edible food, excluding peel/bones; edible-portion percentages are not piece weights. The two original liquid references use 100 mL. Null means unavailable, never zero. Examples below have been checked through the deterministic calculator; they are single-food inputs, not recipe or brand estimates.

The original generic Banana now requires variety selection. Use 100g regular banana for its unchanged USDA record, or submit 100g banana and select generic/unspecified, Saba or Lakatan. Only these three raw family choices are supported. Turon is a separate sweetened wrapped dish; it cannot stand in for plain fried banana.

## Sources and use

The 65 additions were transcribed from indexed official PhilFCT report/category text rechecked on 2026-12-16. Source release: 1 December 2019. Direct origin/PDF retrieval was not successful; this is a curated local demo subset, not a live or exhaustive database. FNRI's owner-supplied reply allows non-commercial use with citation and attribution, not blanket commercial redistribution.

Department of Science and Technology–Food and Nutrition Research Institute (DOST-FNRI). 2026. *Philippine Food Composition Table (PhilFCT) Online Database.* iFNRI Website. Retrieved December-16-2026, from http://i.fnri.dost.gov.ph/fct/library.

Full evidence: [F1 source review](V2_F1_SOURCE_REVALIDATION.md), [numeric transcription evidence](tests/fixtures/filipino-source-evidence.json), [accepted F3 evidence/limits](V2_F3_CATALOG_REVIEW.md), [current F4 verification](V2_F4_MATCHING_SERVING_VERIFICATION.md). Original source attributions are retained with each original record. User recipes, brands and cooking yields may differ.

## Original 11 - unchanged

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Grilled Chicken Breast / [171534](https://fdc.nal.usda.gov/fdc-app.html#/food-details/171534/nutrients) | `100g Grilled Chicken Breast` | 151 | 30.54 | 0 | 3.17 | 0 | 0 | 52 |
| Fried Chicken / [171448](https://fdc.nal.usda.gov/fdc-app.html#/food-details/171448/nutrients) | `100g Fried Chicken` | 289 | 22.54 | 9.42 | 17.35 | 0.3 | 0 | 292 |
| Roasted Chicken Thigh / [173625](https://fdc.nal.usda.gov/fdc-app.html#/food-details/173625/nutrients) | `100g Roasted Chicken Thigh` | 232 | 23.26 | 0 | 14.71 | 0 | 0 | 102 |
| Fried Egg / [173423](https://fdc.nal.usda.gov/fdc-app.html#/food-details/173423/nutrients) | `100g Fried Egg` | 196 | 13.61 | 0.83 | 14.84 | 0 | 0.4 | 207 |
| Boiled Egg / [H004](https://i.fnri.dost.gov.ph/fct/library/report/4216) | `100g Boiled Egg` | 166 | 14 | 0.6 | 12 | 0 | 0.4 | 136 |
| Cooked White Rice / [A020](https://i.fnri.dost.gov.ph/fct/library/report/2982) | `100g Cooked White Rice` | 129 | 2.1 | 29.7 | 0.2 | 0.4 | 0.1 | 3 |
| Banana / [173944](https://fdc.nal.usda.gov/fdc-app.html#/food-details/173944/nutrients) | `100g regular banana` | 89 | 1.09 | 22.84 | 0.33 | 2.6 | 12.23 | 1 |
| Saba Banana / [E014](https://i.fnri.dost.gov.ph/fct/library/report/3596) | `100g Saba Banana` | 110 | 1.1 | 25.5 | 0.4 | 2.9 | 13.6 | 2 |
| Cheeseburger / [R003](https://i.fnri.dost.gov.ph/fct/library/report/4423) | `100g Cheeseburger` | 250 | 11.2 | 30 | 9.5 | 1.7 | 4.2 | 441 |
| Whole Milk / [172217](https://fdc.nal.usda.gov/fdc-app.html#/food-details/172217/nutrients) | `100ml Whole Milk` | 62.02 | 3.2 | 4.86 | 3.32 | 0 | 5.13 | 43.72 |
| Orange Juice / [169098](https://fdc.nal.usda.gov/fdc-app.html#/food-details/169098/nutrients) | `100ml Orange Juice` | 46.5 | 0.72 | 10.75 | 0.21 | 0.21 | 8.68 | 1.03 |

## Staples - 12 additions

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Fried Rice / [A021](https://i.fnri.dost.gov.ph/fct/library/report/2983) | `100g Fried Rice` | 187 | 2.6 | 35.2 | 4 | 0.5 | 0.1 | 4 |
| Boiled Purple Glutinous Rice / [A016](https://i.fnri.dost.gov.ph/fct/library/report/2978) | `100g Boiled Purple Glutinous Rice` | 124 | 2.4 | 27.8 | 0.4 | 1.3 | 0.1 | 7 |
| Boiled Yellow Corn / [A005](https://i.fnri.dost.gov.ph/fct/library/report/2967) | `100g Boiled Yellow Corn` | 167 | 3.3 | 35.7 | 1.2 | 3.7 | 7 | 1 |
| Pandesal / [A042](https://i.fnri.dost.gov.ph/fct/library/report/3004) | `100g Pandesal` | 330 | 10.1 | 62.9 | 4.2 | 2.5 | 7.6 | 596 |
| Ensaymada / [A045](https://i.fnri.dost.gov.ph/fct/library/report/3007) | `100g Ensaymada` | 326 | 8.6 | 61.6 | 5 | 1.3 | 8.8 | 383 |
| Pan de Coco / [A038](https://i.fnri.dost.gov.ph/fct/library/report/3000) | `100g Pan de Coco` | 349 | 9.2 | 60.9 | 7.6 | 6.6 | 16.7 | 262 |
| Boiled Sotanghon Noodles / [A135](https://i.fnri.dost.gov.ph/fct/library/report/3097) | `100g Boiled Sotanghon Noodles` | 78 | 0 | 19.3 | 0.1 | 0.1 | 0 | 2 |
| Boiled Bihon Noodles / [A138](https://i.fnri.dost.gov.ph/fct/library/report/3100) | `100g Boiled Bihon Noodles` | 115 | 0.5 | 26.9 | 0.6 | 1.1 | 0 | 4 |
| Boiled Misua Noodles / [A145](https://i.fnri.dost.gov.ph/fct/library/report/3107) | `100g Boiled Misua Noodles` | 100 | 0.9 | 23.8 | 0.1 | 1.2 | 1.4 | 395 |
| Boiled Miki Noodles / [A147](https://i.fnri.dost.gov.ph/fct/library/report/3109) | `100g Boiled Miki Noodles` | 110 | 1.7 | 19.2 | 2.9 | 0.9 | 0.3 | 4 |
| Boiled Spaghetti Noodles / [A154](https://i.fnri.dost.gov.ph/fct/library/report/3116) | `100g Boiled Spaghetti Noodles` | 156 | 5.5 | 33.3 | 0.1 | 1.9 | 0.6 | 1 |
| Plain Lugaw / [A183](https://i.fnri.dost.gov.ph/fct/library/report/3145) | `100g Plain Lugaw` | 71 | 1.4 | 13.9 | 1.1 | 0.1 | 0.1 | 1 |

## Proteins - 13 additions

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Boiled Lean Beef Chuck / [F007](https://i.fnri.dost.gov.ph/fct/library/report/3714) | `100g Boiled Lean Beef Chuck` | 109 | 11.4 | 10.4 | 2.4 | 0 | 0 | 42 |
| Grilled Lean Beef / [F017](https://i.fnri.dost.gov.ph/fct/library/report/3724) | `100g Grilled Lean Beef` | 149 | 30.4 | 0 | 3 | 0 | 0 | 67 |
| Fried Lean Beef / [F018](https://i.fnri.dost.gov.ph/fct/library/report/3725) | `100g Fried Lean Beef` | 183 | 30.2 | 0 | 6.9 | 0 | 0 | 55 |
| Grilled Pork Belly / [F148](https://i.fnri.dost.gov.ph/fct/library/report/3855) | `100g Grilled Pork Belly` | 213 | 14 | 0 | 17.4 | 0 | 0 | 56 |
| Fried Pork Belly / [F149](https://i.fnri.dost.gov.ph/fct/library/report/3856) | `100g Fried Pork Belly` | 245 | 12.3 | 0 | 21.8 | 0 | 0 | 61 |
| Boiled Chicken White Meat / [F111](https://i.fnri.dost.gov.ph/fct/library/report/3818) | `100g Boiled Chicken White Meat` | 173 | 32.9 | 0 | 4.6 | 0 | 0 | 81 |
| Fried Chicken White Meat / [F112](https://i.fnri.dost.gov.ph/fct/library/report/3819) | `100g Fried Chicken White Meat` | 226 | 40.3 | 0 | 7.2 | 0.1 | 0 | 104 |
| Grilled Milkfish / [G075](https://i.fnri.dost.gov.ph/fct/library/report/4055) | `100g Grilled Milkfish` | 137 | 23.4 | 0 | 4.8 | 0 | 0 | 82 |
| Fried Milkfish / [G076](https://i.fnri.dost.gov.ph/fct/library/report/4056) | `100g Fried Milkfish` | 188 | 23.6 | 0 | 10.4 | 0 | 0 | 106 |
| Fried Hasa-Hasa / [G071](https://i.fnri.dost.gov.ph/fct/library/report/4051) | `100g Fried Hasa-Hasa` | 221 | 21.6 | 0 | 14.9 | 0 | 0 | 117 |
| Smoked Galunggong / [G208](https://i.fnri.dost.gov.ph/fct/library/report/4188) | `100g Smoked Galunggong` | 158 | 31.6 | 0 | 3.5 | 0 | 0 | 1478 |
| Boiled Quail Egg / [H011](https://i.fnri.dost.gov.ph/fct/library/report/4223) | `100g Boiled Quail Egg` | 150 | 11.8 | 2.2 | 10.4 | 0 | 0.4 | 105 |
| Firm Tofu / [C064](https://i.fnri.dost.gov.ph/fct/library/report/3274) | `100g Firm Tofu` | 123 | 12.9 | 2 | 7 | 0.5 | 0.8 | 114 |

## Prepared foods - 16 additions

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mung Bean Siopao / [R004](https://i.fnri.dost.gov.ph/fct/library/report/4424) | `100g Mung Bean Siopao` | 279 | 6.7 | 56.4 | 2.9 | null | null | null |
| Pork Siopao / [R005](https://i.fnri.dost.gov.ph/fct/library/report/4425) | `100g Pork Siopao` | 294 | 9.2 | 39 | 11.2 | null | null | null |
| Meat Empanada / [R009](https://i.fnri.dost.gov.ph/fct/library/report/4429) | `100g Meat Empanada` | 435 | 11.9 | 41.1 | 24.8 | 2.5 | 2.3 | 555 |
| Arroz Caldo / [R011](https://i.fnri.dost.gov.ph/fct/library/report/4431) | `100g Arroz Caldo` | 63 | 2 | 12.8 | 0.4 | 0.5 | 0.7 | 453 |
| Goto / [R013](https://i.fnri.dost.gov.ph/fct/library/report/4433) | `100g Goto` | 53 | 2 | 8.3 | 1.3 | 0.1 | 0.2 | 179 |
| Mung Bean Soup with Shrimp / [R077](https://i.fnri.dost.gov.ph/fct/library/report/4497) | `100g Mung Bean Soup with Shrimp` | 50 | 3.1 | 8.3 | 0.5 | 2.8 | 1.4 | 180 |
| Pork Siomai / [R108](https://i.fnri.dost.gov.ph/fct/library/report/4528) | `100g Pork Siomai` | 298 | 10.5 | 26.4 | 16.7 | 0.6 | 1.2 | 291 |
| Lechon Manok / [F265](https://i.fnri.dost.gov.ph/fct/library/report/3972) | `100g Lechon Manok` | 226 | 24.8 | 4.7 | 12 | 0 | 1.5 | 716 |
| Pork Barbecue / [F267](https://i.fnri.dost.gov.ph/fct/library/report/3974) | `100g Pork Barbecue` | 408 | 21.5 | 13.5 | 29.8 | 0 | null | 340 |
| Fried Fish Ball / [G162](https://i.fnri.dost.gov.ph/fct/library/report/4142) | `100g Fried Fish Ball` | 266 | 10.3 | 33.3 | 10.2 | 0 | 0.8 | 1723 |
| Kikiam / [G163](https://i.fnri.dost.gov.ph/fct/library/report/4143) | `100g Kikiam` | 129 | 4.2 | 23.4 | 2.1 | null | null | null |
| Pork Chicharon / [F242](https://i.fnri.dost.gov.ph/fct/library/report/3949) | `100g Pork Chicharon` | 591 | 65.6 | 0 | 36.5 | 0 | 0 | 472 |
| Cooked Chicken Instant Noodles / [A205](https://i.fnri.dost.gov.ph/fct/library/report/3167) | `100g Cooked Chicken Instant Noodles` | 48 | 1.3 | 6 | 2.1 | 0 | 0.8 | 320 |
| Halo-Halo with Ice / [R019](https://i.fnri.dost.gov.ph/fct/library/report/4439) | `100g Halo-Halo with Ice` | 82 | 1 | 18.7 | 0.3 | null | null | null |
| Taho with Syrup and Sago / [C066](https://i.fnri.dost.gov.ph/fct/library/report/3276) | `100g Taho with Syrup and Sago` | 62 | 2.2 | 13.1 | 0.1 | 0.1 | 6.2 | 23 |
| Turon / [E102](https://i.fnri.dost.gov.ph/fct/library/report/3684) | `100g Turon` | 259 | 2.4 | 48 | 6.4 | 1.6 | 28.8 | 89 |

## Produce - 13 additions

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ripe Carabao Mango / [E051](https://i.fnri.dost.gov.ph/fct/library/report/3633) | `100g Ripe Carabao Mango` | 70 | 0.6 | 16.4 | 0.2 | 1.7 | 13.8 | 4 |
| Ripe Papaya / [E069](https://i.fnri.dost.gov.ph/fct/library/report/3651) | `100g Ripe Papaya` | 53 | 0.5 | 12.1 | 0.3 | 1.9 | 8.8 | 3 |
| Pineapple / [E073](https://i.fnri.dost.gov.ph/fct/library/report/3655) | `100g Pineapple` | 55 | 0.4 | 13 | 0.2 | 1.4 | 9.9 | 2 |
| Red Guava / [E031](https://i.fnri.dost.gov.ph/fct/library/report/3613) | `100g Red Guava` | 102 | 0.9 | 23.8 | 0.4 | 7.2 | 11.9 | 5 |
| Guyabano / [E083](https://i.fnri.dost.gov.ph/fct/library/report/3665) | `100g Guyabano` | 70 | 1.1 | 16.2 | 0.1 | 3.2 | 12.9 | 4 |
| Chico / [E079](https://i.fnri.dost.gov.ph/fct/library/report/3661) | `100g Chico` | 108 | 0.5 | 24.5 | 0.9 | 6.3 | 16.3 | 5 |
| Atis / [E089](https://i.fnri.dost.gov.ph/fct/library/food_content/E) | `100g Atis` | 104 | 1.3 | 23.7 | 0.4 | 4.3 | 17.7 | 4 |
| Watermelon / [E064](https://i.fnri.dost.gov.ph/fct/library/report/3646) | `100g Watermelon` | 31 | 0.1 | 7.2 | 0.2 | 0.4 | 5.6 | 1 |
| Calamansi / [E023](https://i.fnri.dost.gov.ph/fct/library/report/3605) | `100g Calamansi` | 44 | 0.4 | 8.3 | 1 | 2.4 | 1.5 | 3 |
| Boiled Ampalaya / [D019](https://i.fnri.dost.gov.ph/fct/library/report/3298) | `100g Boiled Ampalaya` | 19 | 0.4 | 3.8 | 0.2 | 1.6 | 1.5 | 1 |
| Boiled Pechay Leaves / [D161](https://i.fnri.dost.gov.ph/fct/library/report/3440) | `100g Boiled Pechay Leaves` | 21 | 1.7 | 2.4 | 0.5 | 1.1 | 0.8 | 12 |
| Boiled Kangkong Leaves / [D243](https://i.fnri.dost.gov.ph/fct/library/report/3522) | `100g Boiled Kangkong Leaves` | 28 | 1.5 | 4.7 | 0.4 | 2.6 | 0.4 | 78 |
| Banana Lakatan / [E011](https://i.fnri.dost.gov.ph/fct/library/food_content/E) | `100g Banana Lakatan` | 126 | 1.4 | 29.6 | 0.2 | 3.3 | 15.6 | 2 |

## Snacks and desserts - 11 additions

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bibingkang Malagkit / [A167](https://i.fnri.dost.gov.ph/fct/library/report/3129) | `100g Bibingkang Malagkit` | 256 | 2.8 | 59 | 1 | 2.1 | 18.2 | 69 |
| Biko / [A168](https://i.fnri.dost.gov.ph/fct/library/report/3130) | `100g Biko` | 252 | 2.2 | 58.7 | 0.9 | 2 | 22.4 | 94 |
| Bibingka / [A173](https://i.fnri.dost.gov.ph/fct/library/report/3135) | `100g Bibingka` | 234 | 3.6 | 52.9 | 0.9 | 0.8 | 10 | 139 |
| Puto Bumbong / [A175](https://i.fnri.dost.gov.ph/fct/library/report/3137) | `100g Puto Bumbong` | 252 | 3.5 | 56.5 | 1.3 | 1.7 | 16.2 | 71 |
| Puto / [A177](https://i.fnri.dost.gov.ph/fct/library/report/3139) | `100g Puto` | 214 | 2.8 | 49.9 | 0.3 | 1.5 | 19.2 | 225 |
| Kutsinta / [A179](https://i.fnri.dost.gov.ph/fct/library/report/3141) | `100g Kutsinta` | 166 | 1.4 | 38.4 | 0.8 | 0.7 | 18 | 86 |
| Palitaw / [A188](https://i.fnri.dost.gov.ph/fct/library/report/3150) | `100g Palitaw` | 206 | 2.6 | 42.5 | 2.8 | 1.4 | 0.1 | 4 |
| Suman sa Ibos / [A191](https://i.fnri.dost.gov.ph/fct/library/report/3153) | `100g Suman sa Ibos` | 171 | 3.1 | 38 | 0.7 | 2.2 | 1.5 | 367 |
| Cassava Cake / [B026](https://i.fnri.dost.gov.ph/fct/library/report/3193) | `100g Cassava Cake` | 181 | 0.4 | 44.1 | 0.3 | 1.6 | 23.9 | 26 |
| Yema / [M004](https://i.fnri.dost.gov.ph/fct/library/report/4275) | `100g Yema` | 381 | 4.1 | 87.6 | 1.6 | 0 | 69.3 | 159 |
| Polvoron / [M040](https://i.fnri.dost.gov.ph/fct/library/report/4311) | `100g Polvoron` | 469 | 6.8 | 73.6 | 16.4 | 1.2 | 46.2 | 194 |

## Deferred, not silently replaced

Boiled Squid, Boiled Eggplant, Beef Jerky/Tapa, Pork Tocino and Pork Longganisa remain deferred for the F1 evidence/preparation reasons. Branded cans, restaurant chicken, unspecified munggo/pork broths, garlic-specific rice, Pinakbet, unsupported banana cultivars/preparations and new household measures are not added by this phase. See the preserved [candidate/client matrix](V2_FOOD_SOURCE_MATRIX.md).

## F4 search clarification

Search remains exact-first for named Bibingka and Lugaw. The existing boiled-white-rice alias now works under its source-specific A020 allowance. New Advanced Input choices are Baked, Steamed, Smoked and Barbecued. Unspecified munggo/bean soup and bare shrimp are not substitutes for R077; name both the munggo/mung bean preparation and shrimp. No source values or servings changed. See [F4 findings](V2_F4_MATCHING_SERVING_VERIFICATION.md).

## Follow-up candidate - four additions, 2026-12-18

The preceding 76 rows are preserved. The local candidate appends Boiled Green Mung Beans (C028), Boiled Okra (D140), Boiled Suwahe Shrimp (G120; reconciled fiber 0 g, sugar 0 g and sodium 94 mg) and Kalabasa Squash (D225; preparation explicitly unspecified). All use sourced 100 g edible-portion references and grams only. See the [new food table, source limits and staging checklist](V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

Mungo spellings and related ingredient names now open explicit supported choices rather than guessing a dish. This supersedes only the generic-query availability portion of the historical F4 note above. The R077 shrimp-soup identity remains unchanged. Ordinary fried Shanghai and the pumpkin/shrimp/okra munggo recipe remain unsupported; no raw/yacon/other recipe substitution is made. Source-backed household measures remain unchanged.

## Reconciled fifth addition - separate MEXT reference

| Food / source | Verified example | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Boiled Winter Squash (Japan Reference) / [MEXT 06049](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06049_7) | `100g boiled winter squash japan reference` | 80 | 1.6 | 21.3 | 0.3 | 4.1 | null | 1 |

Per 100 g boiled/drained edible portion, grams only. This Japanese Cucurbita maxima reference is separate from D225 and does not represent every local kalabasa. MEXT Japan, Standard Tables of Food Composition (8th edition), Supplement 2023; 出典：日本食品標準成分表（八訂）増補2023年. Accessed December-18-2026. [Preparation notes](https://fooddb.mext.go.jp/details/foodInfo.pl?ITEM_NO=6_06049_7) and [permitted data reuse with acknowledgement](https://www.mext.go.jp/a_menu/syokuhinseibun/). No verified total sugars or cup/piece conversion. Earlier G120 snapshots retain their captured nulls. Generic kalabasa offers both distinct references; boiled requests require selection of the Japan Reference.

## Approved local recipe estimates - 84-food candidate, not released

Production remains the accepted 81-food dataset above. Local dataset `v2-recipe-demo-2026-12-19` appends these three publisher estimates; they accept source-specific pieces and servings, not grams, cups or mL. Generic Shanghai/spring-roll searches require selection from grouped Filipino/related choices. No automatic dish substitution.

| Food/source | Nutrition reference | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Fried pork Shanghai / Ajinomoto](https://www.cookmunitybyajinomoto.com/recipes/lumpiang-shanghai/) | 2 recipe pieces = 1 recipe serving | 261 | 2.3 | 3.6 | 26.4 | 0.9 | null | 458.5 |
| [Fried chicken Shanghai / Panlasang Pinoy](https://panlasangpinoy.com/chicken-lumpia/) | 1 recipe serving, approximately 5 rolls | 241 | 18 | 7 | 16 | 1 | 2 | 108 |
| [Pork/vegetable spring roll / RecipeTin](https://www.recipetineats.com/spring-rolls/) | 1 larger Chinese-style roll = 1 recipe serving | 176 | null | null | null | null | null | null |

These are labeled publisher estimates. Source-specific size, ingredients, seasoning and frying assumptions differ. RecipeTin is a related alternative, not a universal Shanghai value. Only its calories were verified for this record; unknowns are not zero. Full evidence/limitations and local checks: [Shanghai review](V2_SHANGHAI_LOCAL_VERIFICATION.md).
