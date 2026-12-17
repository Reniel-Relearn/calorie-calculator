# V2-F1 Post-Freeze Source Revalidation and Review

**Date:** 2026-12-16 (Asia/Manila).
**Status:** OWNER-APPROVED 2026-12-16: 76-total first pool, five deferrals, Lakatan and indexed-evidence limits. This preserves F1 evidence; F2 is accepted and F3 now implements the 65 additions locally. See [F3 implementation/review](V2_F3_CATALOG_REVIEW.md).
**Baseline:** frozen main f6292f1; current catalog branch has its merge prepared with no merge commit or push.

## 1. What was completed

- Fetched origin/main and prepared its merge into the existing catalog branch. Resolved nine documentation conflicts using the released specifications, then restored/reconciled the catalog plans and current tracker. No unresolved merge entries remain. Runtime, migrations, tests and configuration match frozen main.
- Preserved all 69 original additions, the blocked-food list and all 12 client-priority rows as historical inventory. Nothing was silently deleted or added to application data.
- Reconciled the supplied FNRI reply: non-commercial use with citation/attribution; acknowledgement already sent. This is not a commercial-use or blanket open-data grant.
- Recovered indexed text for 66 official food reports, plus the Atis and Lakatan identity/nutrient sections on the official fruit category page. Boiled Eggplant has a named nutrient section but its ID linkage was not freshly recovered; Boiled Squid evidence was not recovered. These results are separated below.
- Audited serving basis, partial nutrients, preparation claims, existing matching precedence and snapshot compatibility. No generic recipe or branded-item substitution is approved.

## 2. Evidence access and attribution

Live origin reads of the official library, category A and individual reports failed in this environment. A permitted direct Python read also returned a DNS-resolution failure. This is an access limitation, not proof that the website is unavailable for everyone. Source review used search-indexed extracts hosted under official i.fnri.dost.gov.ph URLs; report extracts identify the PhilFCT release as 1 December 2019. Search retrieval on 2026-12-16 does not establish that the origin database was freshly updated. No complete PDF was downloaded or verified by hash, and no source photographs were copied.

The table records factual nutrient observations from those extracts for review, not executable food data or a live API response. Before an F3 batch, verify its transcription against the cited evidence; if the evidence cannot be reproduced, defer that row rather than guessing. No third-party food-site transcription was used as an authoritative fallback.

Citation using FNRI's supplied format:

> Department of Science and Technology–Food and Nutrition Research Institute (DOST-FNRI). 2026. *Philippine Food Composition Table (PhilFCT) Online Database.* iFNRI Website. Retrieved December-16-2026, from http://i.fnri.dost.gov.ph/fct/library.

Access qualification: retrieved through indexed official report/category text; direct origin access was not successful. Keep the per-food URL, source ID/description, access mode/date and missing fields with its eventual provenance. Keep this non-commercial attribution boundary visible in catalog documentation; do not present these data as CC0 or claim FNRI endorsement.

## 3. Proposed first implementation pool - decision required

**Recommendation: 76 total records = original 11 + 64 eligible original candidates + Banana Lakatan.** This stays within the approved 60-100 total range. It changes the exact first-release inventory from the old target of 80; approval is required. The 80-record historical inventory remains intact in the source matrix.

Defer five original candidates without deleting them: Boiled Squid (G132), Boiled Eggplant (D074), Beef Jerky/Tapa (F215), Pork Tocino (F245) and Pork Longganisa (F257). The first two have evidence gaps; the latter three need supported preparation/cooking-state wording and review. Do not convert them into fried/cooked foods or invent cooking-loss factors. Lakatan is already a client request, has an exact official E011 identity and seven reported nutrient fields, and does not expand branded scope.

The proposed 65 additions contain 60 complete seven-field entries and five partial entries: R004, R005, G163 and R019 lack fiber/sugar/sodium; F267 lacks sugar. All missing fields stay null. Reported zeros stay zero. Previously approved F257 remains in the historical six-partial list but is deferred from this proposed first release.

If the owner prefers retaining exactly the original inventory, F2 can still establish structure, but affected F3 records remain blocked until their evidence/preparation questions are resolved. No automatic replacement or count change is authorized by this report.

## 4. Per-candidate evidence table

All quantities below are **per 100 g edible portion**. Energy is kcal; protein/carbohydrate/fat/fiber/sugar are g; sodium is mg. All new serving paths are grams only. Edible-portion percentages are not piece weights and must not be applied a second time to an already weighed edible portion.

Evidence access: report links mean indexed official report text; category/search links mean indexed official page sections. No row claims successful direct-origin access. `null` means a source dash/unavailable value; an em dash means no revalidated numeric observation.

| Original # | Candidate | PhilFCT source / exact description | kcal | Protein | Carbs | Fat | Fiber | Sugar | Sodium | Review disposition |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 12 | `fried-rice` | [A021](https://i.fnri.dost.gov.ph/fct/library/report/2983) - Rice, well-milled, fried | 187 | 2.6 | 35.2 | 4 | 0.5 | 0.1 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 13 | `cooked-purple-glutinous-rice` | [A016](https://i.fnri.dost.gov.ph/fct/library/report/2978) - Rice, undermilled, glutinous, purple, boiled | 124 | 2.4 | 27.8 | 0.4 | 1.3 | 0.1 | 7 | ELIGIBLE FOR REVIEW; no record added |
| 14 | `boiled-yellow-corn` | [A005](https://i.fnri.dost.gov.ph/fct/library/report/2967) - Corn on cob, yellow, boiled | 167 | 3.3 | 35.7 | 1.2 | 3.7 | 7 | 1 | ELIGIBLE FOR REVIEW; no record added |
| 15 | `pandesal` | [A042](https://i.fnri.dost.gov.ph/fct/library/report/3004) - Bread, pan de sal | 330 | 10.1 | 62.9 | 4.2 | 2.5 | 7.6 | 596 | ELIGIBLE FOR REVIEW; no record added |
| 16 | `ensaymada` | [A045](https://i.fnri.dost.gov.ph/fct/library/report/3007) - Bread, sweet roll | 326 | 8.6 | 61.6 | 5 | 1.3 | 8.8 | 383 | ELIGIBLE FOR REVIEW; no record added |
| 17 | `pan-de-coco` | [A038](https://i.fnri.dost.gov.ph/fct/library/report/3000) - Bread, pan de coco | 349 | 9.2 | 60.9 | 7.6 | 6.6 | 16.7 | 262 | ELIGIBLE FOR REVIEW; no record added |
| 18 | `cooked-sotanghon-noodles` | [A135](https://i.fnri.dost.gov.ph/fct/library/report/3097) - Noodles, mung bean starch, boiled | 78 | 0 | 19.3 | 0.1 | 0.1 | 0 | 2 | ELIGIBLE FOR REVIEW; no record added |
| 19 | `cooked-bihon-noodles` | [A138](https://i.fnri.dost.gov.ph/fct/library/report/3100) - Noodles, rice, boiled | 115 | 0.5 | 26.9 | 0.6 | 1.1 | 0 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 20 | `cooked-misua-noodles` | [A145](https://i.fnri.dost.gov.ph/fct/library/report/3107) - Noodles, wheat, thin, boiled | 100 | 0.9 | 23.8 | 0.1 | 1.2 | 1.4 | 395 | ELIGIBLE FOR REVIEW; no record added |
| 21 | `cooked-miki-noodles` | [A147](https://i.fnri.dost.gov.ph/fct/library/report/3109) - Noodles, wheat, miki, dry, boiled | 110 | 1.7 | 19.2 | 2.9 | 0.9 | 0.3 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 22 | `cooked-spaghetti-noodles` | [A154](https://i.fnri.dost.gov.ph/fct/library/report/3116) - Pasta, spaghetti, boiled | 156 | 5.5 | 33.3 | 0.1 | 1.9 | 0.6 | 1 | ELIGIBLE FOR REVIEW; no record added |
| 23 | `plain-lugaw` | [A183](https://i.fnri.dost.gov.ph/fct/library/report/3145) - Rice gruel, thin | 71 | 1.4 | 13.9 | 1.1 | 0.1 | 0.1 | 1 | ELIGIBLE FOR REVIEW; no record added |
| 24 | `boiled-lean-beef-chuck` | [F007](https://i.fnri.dost.gov.ph/fct/library/report/3714) - Beef chuck, lean, boiled | 109 | 11.4 | 10.4 | 2.4 | 0 | 0 | 42 | ELIGIBLE FOR REVIEW; no record added |
| 25 | `grilled-lean-beef` | [F017](https://i.fnri.dost.gov.ph/fct/library/report/3724) - Beef lean meat, broiled | 149 | 30.4 | 0 | 3 | 0 | 0 | 67 | ELIGIBLE FOR REVIEW; no record added |
| 26 | `fried-lean-beef` | [F018](https://i.fnri.dost.gov.ph/fct/library/report/3725) - Beef lean meat, fried | 183 | 30.2 | 0 | 6.9 | 0 | 0 | 55 | ELIGIBLE FOR REVIEW; no record added |
| 27 | `grilled-pork-belly` | [F148](https://i.fnri.dost.gov.ph/fct/library/report/3855) - Pork belly, broiled | 213 | 14 | 0 | 17.4 | 0 | 0 | 56 | ELIGIBLE FOR REVIEW; no record added |
| 28 | `fried-pork-belly` | [F149](https://i.fnri.dost.gov.ph/fct/library/report/3856) - Pork belly, fried | 245 | 12.3 | 0 | 21.8 | 0 | 0 | 61 | ELIGIBLE FOR REVIEW; no record added |
| 29 | `boiled-chicken-white-meat` | [F111](https://i.fnri.dost.gov.ph/fct/library/report/3818) - Chicken, white meat, boiled | 173 | 32.9 | 0 | 4.6 | 0 | 0 | 81 | ELIGIBLE FOR REVIEW; no record added |
| 30 | `fried-chicken-white-meat` | [F112](https://i.fnri.dost.gov.ph/fct/library/report/3819) - Chicken, white meat, fried | 226 | 40.3 | 0 | 7.2 | 0.1 | 0 | 104 | ELIGIBLE FOR REVIEW; no record added |
| 31 | `grilled-milkfish` | [G075](https://i.fnri.dost.gov.ph/fct/library/report/4055) - Milkfish, broiled | 137 | 23.4 | 0 | 4.8 | 0 | 0 | 82 | ELIGIBLE FOR REVIEW; no record added |
| 32 | `fried-milkfish` | [G076](https://i.fnri.dost.gov.ph/fct/library/report/4056) - Milkfish, fried | 188 | 23.6 | 0 | 10.4 | 0 | 0 | 106 | ELIGIBLE FOR REVIEW; no record added |
| 33 | `fried-hasa-hasa` | [G071](https://i.fnri.dost.gov.ph/fct/library/report/4051) - Mackerel, short-bodied, fried | 221 | 21.6 | 0 | 14.9 | 0 | 0 | 117 | ELIGIBLE FOR REVIEW; no record added |
| 34 | `smoked-galunggong` | [G208](https://i.fnri.dost.gov.ph/fct/library/report/4188) - Scad, round, smoked | 158 | 31.6 | 0 | 3.5 | 0 | 0 | 1478 | ELIGIBLE FOR REVIEW; no record added |
| 35 | `boiled-squid` | G132 (not recovered) - Squid, boiled | — | — | — | — | — | — | — | DEFER: exact boiled-squid evidence not recovered |
| 36 | `boiled-quail-egg` | [H011](https://i.fnri.dost.gov.ph/fct/library/report/4223) - Egg, quail, boiled | 150 | 11.8 | 2.2 | 10.4 | 0 | 0.4 | 105 | ELIGIBLE FOR REVIEW; no record added |
| 37 | `firm-tofu` | [C064](https://i.fnri.dost.gov.ph/fct/library/report/3274) - Soybean cheese, hard curd | 123 | 12.9 | 2 | 7 | 0.5 | 0.8 | 114 | ELIGIBLE FOR REVIEW; no record added |
| 38 | `mung-bean-siopao` | [R004](https://i.fnri.dost.gov.ph/fct/library/report/4424) - Steamed bun, mung bean filling | 279 | 6.7 | 56.4 | 2.9 | null | null | null | ELIGIBLE FOR REVIEW; no record added |
| 39 | `pork-siopao` | [R005](https://i.fnri.dost.gov.ph/fct/library/report/4425) - Steamed bun, pork filling | 294 | 9.2 | 39 | 11.2 | null | null | null | ELIGIBLE FOR REVIEW; no record added |
| 40 | `meat-empanada` | [R009](https://i.fnri.dost.gov.ph/fct/library/report/4429) - Meat pie | 435 | 11.9 | 41.1 | 24.8 | 2.5 | 2.3 | 555 | ELIGIBLE FOR REVIEW; no record added |
| 41 | `arroz-caldo` | [R011](https://i.fnri.dost.gov.ph/fct/library/report/4431) - Rice gruel w/ chicken | 63 | 2 | 12.8 | 0.4 | 0.5 | 0.7 | 453 | ELIGIBLE FOR REVIEW; no record added |
| 42 | `goto` | [R013](https://i.fnri.dost.gov.ph/fct/library/report/4433) - Rice gruel w/ tripe | 53 | 2 | 8.3 | 1.3 | 0.1 | 0.2 | 179 | ELIGIBLE FOR REVIEW; no record added |
| 43 | `mung-bean-soup-with-shrimp` | [R077](https://i.fnri.dost.gov.ph/fct/library/report/4497) - Soup, mungbean w/ shrimp, ckd | 50 | 3.1 | 8.3 | 0.5 | 2.8 | 1.4 | 180 | ELIGIBLE FOR REVIEW; no record added |
| 44 | `pork-siomai` | [R108](https://i.fnri.dost.gov.ph/fct/library/report/4528) - Pork ball, wrapped | 298 | 10.5 | 26.4 | 16.7 | 0.6 | 1.2 | 291 | ELIGIBLE FOR REVIEW; no record added |
| 45 | `lechon-manok` | [F265](https://i.fnri.dost.gov.ph/fct/library/report/3972) - Chicken, whole, seasoned, roasted | 226 | 24.8 | 4.7 | 12 | 0 | 1.5 | 716 | ELIGIBLE FOR REVIEW; no record added |
| 46 | `pork-barbecue` | [F267](https://i.fnri.dost.gov.ph/fct/library/report/3974) - Pork, bbq | 408 | 21.5 | 13.5 | 29.8 | 0 | null | 340 | ELIGIBLE FOR REVIEW; no record added |
| 47 | `fried-fish-ball` | [G162](https://i.fnri.dost.gov.ph/fct/library/report/4142) - Fish ball, fried | 266 | 10.3 | 33.3 | 10.2 | 0 | 0.8 | 1723 | ELIGIBLE FOR REVIEW; no record added |
| 48 | `kikiam` | [G163](https://i.fnri.dost.gov.ph/fct/library/report/4143) - Fish preparation, quekiam | 129 | 4.2 | 23.4 | 2.1 | null | null | null | ELIGIBLE FOR REVIEW; no record added |
| 49 | `beef-jerky-tapa` | [F215](https://i.fnri.dost.gov.ph/fct/library/report/3922) - Beef jerky | 102 | 13.8 | 3.7 | 3.6 | 0 | 1.2 | 694 | DEFER: original dried preparation not established by report |
| 50 | `pork-tocino` | [F245](https://i.fnri.dost.gov.ph/fct/library/report/3952) - Pork, sweet cured | 206 | 11.2 | 25.9 | 6.4 | 0 | 20.2 | 1037 | DEFER: cured, cooking state unspecified; not cooked tocino |
| 51 | `pork-longganisa` | [F257](https://i.fnri.dost.gov.ph/fct/library/report/3964) - Sausage, pork | 315 | 11.8 | 15.8 | 22.7 | 0.9 | null | 714 | DEFER: cooking state unspecified; not cooked longganisa |
| 52 | `pork-chicharon` | [F242](https://i.fnri.dost.gov.ph/fct/library/report/3949) - Pork crackling, skin | 591 | 65.6 | 0 | 36.5 | 0 | 0 | 472 | ELIGIBLE FOR REVIEW; no record added |
| 53 | `cooked-chicken-instant-noodles` | [A205](https://i.fnri.dost.gov.ph/fct/library/report/3167) - Instant noodles, chicken flvr, ckd | 48 | 1.3 | 6 | 2.1 | 0 | 0.8 | 320 | ELIGIBLE FOR REVIEW; no record added |
| 54 | `halo-halo-with-ice` | [R019](https://i.fnri.dost.gov.ph/fct/library/report/4439) - Halu-halo, w/ ice | 82 | 1 | 18.7 | 0.3 | null | null | null | ELIGIBLE FOR REVIEW; no record added |
| 55 | `taho-with-syrup-and-sago` | [C066](https://i.fnri.dost.gov.ph/fct/library/report/3276) - Soybean pudding/Geerlig's cheese w/ syrup & tapioca starch ball | 62 | 2.2 | 13.1 | 0.1 | 0.1 | 6.2 | 23 | ELIGIBLE FOR REVIEW; no record added |
| 56 | `turon` | [E102](https://i.fnri.dost.gov.ph/fct/library/report/3684) - Banana, saba, w/ sugar, wrapped, fried | 259 | 2.4 | 48 | 6.4 | 1.6 | 28.8 | 89 | ELIGIBLE FOR REVIEW; no record added |
| 57 | `ripe-carabao-mango` | [E051](https://i.fnri.dost.gov.ph/fct/library/report/3633) - Mango, Manila super, ripe | 70 | 0.6 | 16.4 | 0.2 | 1.7 | 13.8 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 58 | `ripe-papaya` | [E069](https://i.fnri.dost.gov.ph/fct/library/report/3651) - Papaya fruit, ripe | 53 | 0.5 | 12.1 | 0.3 | 1.9 | 8.8 | 3 | ELIGIBLE FOR REVIEW; no record added |
| 59 | `pineapple` | [E073](https://i.fnri.dost.gov.ph/fct/library/report/3655) - Pineapple | 55 | 0.4 | 13 | 0.2 | 1.4 | 9.9 | 2 | ELIGIBLE FOR REVIEW; no record added |
| 60 | `red-guava` | [E031](https://i.fnri.dost.gov.ph/fct/library/report/3613) - Guava, red | 102 | 0.9 | 23.8 | 0.4 | 7.2 | 11.9 | 5 | ELIGIBLE FOR REVIEW; no record added |
| 61 | `guyabano` | [E083](https://i.fnri.dost.gov.ph/fct/library/report/3665) - Soursop | 70 | 1.1 | 16.2 | 0.1 | 3.2 | 12.9 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 62 | `chico` | [E079](https://i.fnri.dost.gov.ph/fct/library/report/3661) - Sapodilla | 108 | 0.5 | 24.5 | 0.9 | 6.3 | 16.3 | 5 | ELIGIBLE FOR REVIEW; no record added |
| 63 | `atis` | [E089](https://i.fnri.dost.gov.ph/fct/library/food_content/E) - Sugar apple/Sweetsop | 104 | 1.3 | 23.7 | 0.4 | 4.3 | 17.7 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 64 | `watermelon` | [E064](https://i.fnri.dost.gov.ph/fct/library/report/3646) - Melon, watermelon | 31 | 0.1 | 7.2 | 0.2 | 0.4 | 5.6 | 1 | ELIGIBLE FOR REVIEW; no record added |
| 65 | `calamansi` | [E023](https://i.fnri.dost.gov.ph/fct/library/report/3605) - Calamansi/Philippine lemon | 44 | 0.4 | 8.3 | 1 | 2.4 | 1.5 | 3 | ELIGIBLE FOR REVIEW; no record added |
| 66 | `boiled-ampalaya` | [D019](https://i.fnri.dost.gov.ph/fct/library/report/3298) - Bitter melon/gourd fruit, boiled | 19 | 0.4 | 3.8 | 0.2 | 1.6 | 1.5 | 1 | ELIGIBLE FOR REVIEW; no record added |
| 67 | `boiled-eggplant` | [D074](https://i.fnri.dost.gov.ph/fct/library/search_item) - Eggplant, boiled | 25 | 1 | 4.9 | 0.1 | 1.5 | 2 | 1 | DEFER: named nutrient section recovered; source ID not freshly linked |
| 68 | `boiled-pechay-leaves` | [D161](https://i.fnri.dost.gov.ph/fct/library/report/3440) - Pechay lvs, boiled | 21 | 1.7 | 2.4 | 0.5 | 1.1 | 0.8 | 12 | ELIGIBLE FOR REVIEW; no record added |
| 69 | `boiled-kangkong-leaves` | [D243](https://i.fnri.dost.gov.ph/fct/library/report/3522) - Swamp cabbage lvs, boiled | 28 | 1.5 | 4.7 | 0.4 | 2.6 | 0.4 | 78 | ELIGIBLE FOR REVIEW; no record added |
| 70 | `bibingkang-malagkit` | [A167](https://i.fnri.dost.gov.ph/fct/library/report/3129) - Rice cake (glutinous), bibingka | 256 | 2.8 | 59 | 1 | 2.1 | 18.2 | 69 | ELIGIBLE FOR REVIEW; no record added |
| 71 | `biko` | [A168](https://i.fnri.dost.gov.ph/fct/library/report/3130) - Rice cake (glutinous), biko | 252 | 2.2 | 58.7 | 0.9 | 2 | 22.4 | 94 | ELIGIBLE FOR REVIEW; no record added |
| 72 | `bibingka` | [A173](https://i.fnri.dost.gov.ph/fct/library/report/3135) - Rice cake, bibingka | 234 | 3.6 | 52.9 | 0.9 | 0.8 | 10 | 139 | ELIGIBLE FOR REVIEW; no record added |
| 73 | `puto-bumbong` | [A175](https://i.fnri.dost.gov.ph/fct/library/report/3137) - Rice cake, puto bumbong, purple | 252 | 3.5 | 56.5 | 1.3 | 1.7 | 16.2 | 71 | ELIGIBLE FOR REVIEW; no record added |
| 74 | `puto` | [A177](https://i.fnri.dost.gov.ph/fct/library/report/3139) - Rice cake, puto, white | 214 | 2.8 | 49.9 | 0.3 | 1.5 | 19.2 | 225 | ELIGIBLE FOR REVIEW; no record added |
| 75 | `kutsinta` | [A179](https://i.fnri.dost.gov.ph/fct/library/report/3141) - Rice cake, cuchinta | 166 | 1.4 | 38.4 | 0.8 | 0.7 | 18 | 86 | ELIGIBLE FOR REVIEW; no record added |
| 76 | `palitaw` | [A188](https://i.fnri.dost.gov.ph/fct/library/report/3150) - Rice prep (glutinous), palitaw | 206 | 2.6 | 42.5 | 2.8 | 1.4 | 0.1 | 4 | ELIGIBLE FOR REVIEW; no record added |
| 77 | `suman-sa-ibos` | [A191](https://i.fnri.dost.gov.ph/fct/library/report/3153) - Rice prep (glutinous), suman sa ibos | 171 | 3.1 | 38 | 0.7 | 2.2 | 1.5 | 367 | ELIGIBLE FOR REVIEW; no record added |
| 78 | `cassava-cake` | [B026](https://i.fnri.dost.gov.ph/fct/library/report/3193) - Cassava cake, bibingka | 181 | 0.4 | 44.1 | 0.3 | 1.6 | 23.9 | 26 | ELIGIBLE FOR REVIEW; no record added |
| 79 | `yema` | [M004](https://i.fnri.dost.gov.ph/fct/library/report/4275) - Candy, custard | 381 | 4.1 | 87.6 | 1.6 | 0 | 69.3 | 159 | ELIGIBLE FOR REVIEW; no record added |
| 80 | `polvoron` | [M040](https://i.fnri.dost.gov.ph/fct/library/report/4311) - Polvoron | 469 | 6.8 | 73.6 | 16.4 | 1.2 | 46.2 | 194 | ELIGIBLE FOR REVIEW; no record added |
| Client | `banana-lakatan` | [E011](https://i.fnri.dost.gov.ph/fct/library/food_content/E) - Banana, lacatan | 126 | 1.4 | 29.6 | 0.2 | 3.3 | 15.6 | 2 | PROPOSE: client-priority addition; count approval required |

## 5. Matching, preparation and serving decisions at F1 acceptance

The first bullet below preserves the earlier F1 matching contract. It was explicitly superseded for broad banana queries by the owner's F3 approval and ADR-040; the original food objects remain unchanged. Current implementation and review: [V2_F3_CATALOG_REVIEW.md](V2_F3_CATALOG_REVIEW.md).

- Retain the existing deterministic exact-before-token behavior. The original generic Banana record intentionally matches `banana` exactly; its existing regression test must remain valid when Lakatan is added. `lakatan` and `saging lakatan` must select only E011. Do not promise every broad term becomes ambiguous: exact supported matches retain precedence.
- Multi-preparation inputs such as beef, pork, chicken, bangus, noodles and rice must be checked against the actual expanded pool. Intentional ambiguous exact aliases require a reviewed allowlist; accidental normalized collisions fail validation. Reuse the matcher's normalization rules rather than inventing a different collision model.
- Preserve all original 11 records byte-for-byte during F2/F3 unless a separate source correction is reviewed. No schema/RPC/migration or target-engine change is required. Existing logs retain captured names, values, sources, conversions and dataset versions.
- R077 is specifically mung bean soup with shrimp; do not alias unspecified mongo soup to it. A021 is generic fried rice; no claim of a garlic-specific nutrient profile. A183 is thin rice gruel. A147 uses the source's dry-miki-then-boiled identity, not every fresh miki.
- F017/F148 say broiled. Preserve that exact description in provenance and make the broiled/grilled display convention explicit at review; do not imply that all cooking methods are interchangeable. R108 is the source's wrapped pork ball/siomai, not fried siomai.
- F215 does not substantiate the old matrix's dried-preparation claim; F245/F257 do not establish a cooked/fried state. Their aliases and preparation labels need review before inclusion. Their listed observed values must never be altered to simulate cooking.
- All new solids, including soup, taho and halo-halo from mass-based reports, use grams of the exact edible preparation. No mL/density inference, cup/bowl conversion, fish-tail fraction, piece, stick or large/small portion is added. Original sourced cups/pieces and the original two mL liquids remain supported.

## 6. All client requests retained

| Request | Current action |
| --- | --- |
| Mongo bean soup | Keep generic request blocked; shrimp-specific R077 can be reviewed only under its exact name |
| Fried milkfish quarter/tail | G076 is in eligible pool; weigh cooked edible grams; no quarter/tail conversion |
| Garlic fried rice | Keep distinct garlic request blocked; A021 remains generic fried rice |
| Fried egg | Already in original catalog; unchanged |
| Pork broth | Clarify strained broth/stock/bouillon and obtain direct evidence in a later reviewed batch |
| Jollibee breast plus small gravy | Remains outside branded/restaurant scope; exact Philippine composite evidence required |
| Pinakbet | Remains blocked; no guessed recipe |
| Banana Lakatan | Propose E011 for first release; exact cultivar, grams only, approval required |
| Boiled egg | Already in original catalog; unchanged |
| Century Tuna | Later branded-scope approval, exact variant/size/market and authoritative label required |
| San Marino Corned Tuna | Same branded/variant/label gate; no averaging flavors |
| Argentina Corned Beef | Same branded/formulation/label gate; no reseller substitution |

## 7. Historical F1 handoff, now advanced through local F3

Current gate: F3 human review before F4/F5; no Git publication. The following records the original sequence.

1. Approve the proposed 76-record pool, five deferrals, grams-only scope, five partial entries, indexed-evidence limits and matching contract.
2. Separately authorize committing the prepared synchronization/reconciliation when ready; do not run another merge while this prepared merge is pending. No push/PR update/deployment has occurred.
3. V2-F2 only: split existing catalog behind the same data/foods.js export; define versioned provenance and invariant/collision validation; still only 11 application records; run tests/build/security checks and stop for review. No new dependency is expected.
4. After F2 approval, V2-F3 adds approved foods in verified category batches, with transcription checks and separate approved commits. F4/F5 matching, servings, snapshots and phone/staging review precede any catalog release.
5. Domain correction, request intake, contribution instructions and community testers remain later reviewed work in the overall tracker.

## 8. Verification and Git state

- Existing Node suite: 165 tests passed; zero failed/skipped. Initial sandbox run could not spawn workers (EPERM); the permitted rerun passed without test edits.
- Production build: PASS, 113 modules. Local build only; no deployment.
- npm dependency audit: zero vulnerabilities. No package upgrade/install performed.
- Credential-pattern scan: PASS, 217 tracked/build files at the baseline check before this report. Initial sandbox scan could not spawn Git; permitted rerun passed. Final rerun passed for 218 tracked/build files including this report; documentation checks are recorded in V2_STATUS.md.
- Non-Markdown runtime/configuration/test/migration diff against origin/main: empty. No database, hosted provider, auth email, real user, domain or frontend behavior was changed.
- Merge of origin/main is prepared, all conflicts resolved, but uncommitted. The index contains imported main files; many staged changes relative to old HEAD are expected. HEAD and branch ancestry do not yet include main. A named safety stash and local temporary copies preserve the pre-sync documents; do not pop that stash over this reconciliation.
- Third-party reference screenshots remain ignored and PDFs remain untracked; none is staged. Final checks passed: seven intended Markdown files versus main, 48 local links/zero missing, all 125 original matrix table rows preserved, matching tracker footers and scoped whitespace checks. No conflict markers or unmerged entries. A whitespace check versus old HEAD identifies one inherited P13 Markdown hard-line-break marker from main, left unchanged.

**Review outcome:** Ready for the food-expansion source/implementation-scope review. This does not mark F2-F5 complete, approve a new nutrient record or certify current live PhilFCT access.
