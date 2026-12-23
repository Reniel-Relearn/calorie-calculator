# Shanghai and related spring-roll choices - source and contract review

**Date:** 2026-12-19 (Asia/Manila).
**Status:** OWNER-APPROVED 2026-12-19 for all three listed publisher estimates and source-specific count units. Local implementation verified; hosted migration/publication still require review. See [local Shanghai implementation and verification](V2_SHANGHAI_LOCAL_VERIFICATION.md).
**Baseline:** 81-food production release at `4665abc`, owner-accepted. Existing local closeout notes and untracked reference uploads are preserved on `feature/shanghai-recipe-estimates`. Production/main remain unchanged.
**Authority:** The owner explicitly approved pork, chicken and the related RecipeTin estimate using source-specific pieces/servings, creation of the implementation branch and local implementation/verification. Stop before hosted migrations, commits, pushes or deployment. The original proposal alternatives below are retained as decision history; all three records and the count/snapshot contract are now accepted.

## 1. Approved discovery interaction

Submit `shanghai` -> one accessible choice screen, with supported Shanghai references first and related spring-roll references second. Both groups can appear together; they do not share nutrition merely because they are related.

Working layout (only accepted, implemented records appear):

```text
Which food did you mean?

Shanghai matches
  Fried pork Lumpiang Shanghai - recipe estimate
  Fried chicken Lumpiang Shanghai - recipe estimate

Related spring rolls
  Pork and vegetable spring roll - recipe estimate

Edit Search
```

The related recipe above is a proposed candidate, not an implemented choice. A Japanese-style reference is NOT currently verified/implemented; do not display an enabled Japanese option or relabel a Chinese-style recipe as Japanese. Show neither an empty heading nor unavailable placeholder food buttons. Exact source/recipe names and supported units must be available before selection. Nationality alone does not establish filling, preparation or portion.

### Query and ranking contract

- `shanghai`, `lumpiang shanghai`, `lumpia shanghai`, `spring roll`, `spring rolls`: explicit deterministic discovery metadata; one choice screen, no automatic selection even if only one supported record remains.
- Primary tier: accepted Filipino Shanghai references. Related tier: accepted, explicitly labeled cooked spring-roll alternatives. Stable order within each tier is declared metadata, never arbitrary fuzzy similarity.
- Qualified queries preserve filling/preparation: `pork shanghai` excludes chicken; `chicken shanghai` excludes pork; `fried shanghai` excludes uncooked, fresh and baked records. A related candidate must satisfy the same explicit qualifiers before it is shown.
- Additional ingredient/exclusion/species/brand terms must never disappear to force a match. Unknown modifiers remain unsupported/requestable. `vegetarian shanghai`, `shanghai without pork`, raw/fresh variants and unrelated near-words must not return a contradictory calculated result.
- R064 uncooked Shanghai is not a fried option. R103 yacon-specific Shanghai is not ordinary pork Shanghai. Existing munggo/banana/ingredient rules remain unchanged.
- Keep entered amount/unit while choosing; selecting a food does not calculate with an assumed amount or save a log. If its units are incompatible, explain the supported units and let the user edit the amount/search.
- The selected food's own source, reference nutrition, preparation and conversion metadata are authoritative. Related alternatives require explicit selection; they cannot become a hidden fallback result.

## 2. Published references for owner source-policy review

These are observations from original publishers, rechecked on 2026-12-19. They are not laboratory measurements or independently reconstructed ingredient sums. Do not copy recipe text/images into the repository. Source acknowledgement, exact reference basis, interpretation and limitations must accompany any accepted record.

| Candidate | Published reference basis | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg | Readiness |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Fried pork Shanghai, Ajinomoto reference | 2 pieces, published serving weight 60 g | 261 | 2.3 | 3.6 | 26.4 | 0.9 | null | 458.5 | PUBLISHED ESTIMATE CANDIDATE; source-policy/consistency review required |
| Fried chicken lumpia, Panlasang Pinoy reference | Recipe nutrition serving; recipe describes about 30 rolls / 6 servings, about 5 rolls per serving | 241 | 18 | 7 | 16 | 1 | 2 | 108 | PUBLISHED ESTIMATE CANDIDATE; preserve approximate count and source interpretation |
| Pork and vegetable spring roll, RecipeTin reference | Nutrition per roll; published serving 75 g | 176 | null | null | null | null | null | null | OPTIONAL RELATED CANDIDATE; calories-only from inspected text, not a claim other fields are absent everywhere |

Sources:

- [Ajinomoto pork Shanghai](https://www.cookmunitybyajinomoto.com/recipes/lumpiang-shanghai/): ground pork, thin wrapped fried food, ten recipe servings, source-specific seasoning. Nutrition's oil-uptake calculation and pork fat grade are undisclosed; the panel is fat-heavy and is not independently reproduced by the ingredient list. Arithmetic `4*2.3 + 4*3.6 + 9*26.4 = 261.2` is a consistency check only, not recipe validation. Optional sauce inclusion is not clearly quantified. Do not label it a universal household Shanghai profile or silently add sauce/rice.
- [Panlasang Pinoy chicken lumpia](https://panlasangpinoy.com/chicken-lumpia/): fried chicken filling, explicit approximate five-roll serving context, no finished gram denominator established here. The oil-calculation method is undisclosed. Published nutrition and the current recipe/seasoning version must be captured consistently at insertion; do not repair rounded panel values by inventing nutrient changes.
- [RecipeTin spring rolls](https://www.recipetineats.com/spring-rolls/): Chinese-style pork/vegetable/mushroom recipe, precooked filling, thin wheat wrappers, larger rolls. The publisher expressly assumes one teaspoon of absorbed oil per roll and excludes sauce. That is a published assumption, not measured uptake or a new coefficient for Filipino Shanghai. Other nutrients are unverified in this inspection and remain null if this calorie-only candidate is accepted.

### Reproducible arithmetic, not new food facts

- Pork reference: 261 / 2 = 130.5 kcal per average source-reference piece; two recipe servings = 522 kcal. Source-specific 60 g / 2 = 30 g per reference piece is not a universal piece weight. Grams may be enabled only if the finished-serving interpretation is accepted and its conversion captured explicitly.
- Chicken reference: 241 kcal per publisher recipe serving; if the documented approximate five-roll equivalence is accepted, 241 / 5 = 48.2 kcal per average reference piece. This is not a measured individual roll or a gram conversion.
- Related recipe: 176 kcal per published roll; 2 rolls = 352 kcal. No copying its oil assumption or roll mass to Shanghai.

Recommend publishing only an explicitly labeled source-specific estimate after this policy review. A complete retained-oil/ingredient ledger is an alternative route, not a prerequisite to reuse a clearly identified published estimate under the owner's accepted estimate policy. Do not combine generic Hamada uptake and FSANZ weight-change factors as if a matched Shanghai experiment existed.

## 3. Smallest compatible architecture proposal

### Current findings

The parser already recognizes `pieces` and `servings`. The converter and calculator only support `mass/g` and `volume/ml`. Catalog validation requires a positive direct gram/mL reference; piece support currently requires a sourced mass conversion. `createFoodLogCommand` only permits entered grams/cups/mL/pieces and normalized g/mL. Database constraints have the same restrictions. Create/update RPCs and the historical editor explicitly require snapshot schema `1.0.0`. Therefore a true serving-only food cannot be enabled by adding an alias or changing a dropdown.

Daily/weekly arithmetic already sums captured calories and preserves complete/partial/unavailable nutrients; those functions need compatible input tests, not a new target algorithm. Result normalized-serving formatting currently treats a non-mL amount as grams. Daily row formatting already prints the normalized unit generically, but must recognize direct native counts to avoid redundant or confusing entered/normalized displays. No historical row may be backfilled from new source values.

### Proposed native count support (names are proposed, not existing contracts)

1. Keep all existing mass/volume records and conversions unchanged.
2. Add one `count` measurement basis. Each count-based reference declares one native reference unit: `piece` or `serving`; `referenceAmount` remains a positive finite number. Never mix these with grams/mL implicitly.
3. A piece-native source can declare a reference of 2 pieces and 261 kcal. A serving-native source can declare 1 recipe serving and 241 kcal. Calculate with the existing ratio: reference nutrient * normalized amount / reference amount.
4. A piece-to-serving relation is food-specific, sourced and captured. Example: 2 reference pieces per pork recipe serving; an approximate five-piece relation for the chicken source only if accepted explicitly. Missing relations disable that unit rather than assuming it.
5. Initially enable pieces/servings for accepted count records. Native-count to gram conversion is a separate explicit per-record capability, not a requirement. No guessed weight, cup, size descriptor or default amount. Review whether to include the pork source's stated 60 g mapping now or defer it; the count-only path works without it.
6. Keep `sourceType: demo` as the deployment/curation distinction. Add separate evidence metadata (proposed `nutritionEvidence`): `kind` (direct reference / published recipe estimate / ingredient-sum estimate / product label), reference/version/access date, native serving definition, calculation/assumption notes, citation and known limitations. Do not turn evidence kinds into user/authentication roles or invent absent ingredient ledgers.
7. New estimate/count logs use proposed snapshot schema `1.1.0`; capture the exact evidence metadata, reference nutrition, count conversion and any approved mass relationship. Existing `1.0.0` logs stay byte-for-byte unchanged. Both readers/editors remain supported, and quantity edits use only the captured historical reference, never current catalog values.

### Proposed server changes - approval required before implementation/application

- Add `servings` to allowed entered units and `piece`/`serving` to allowed normalized units; retain existing values and positive/finite/precision bounds.
- Review matching source/measurement/reference-unit relationships in both create and update RPC validation. Explicitly support legacy `1.0.0` and proposed `1.1.0`; reject unsupported schema/unit combinations, malformed provenance/conversions and modified historical source/reference metadata on edit.
- Keep existing RPC signatures if the current JSON snapshot plus scalar fields can carry the additive contract. No new user/profile/target columns or nutrition evidence table is required by this proposal.
- Preserve authenticated ownership, RLS/grants, idempotency/conflict behavior, local dates/timezones, payload size limits, deletion and prior-row editing. No direct client-write grant or public nutrition-edit API.
- A new additive migration is necessary for native count persistence. Do not edit old migrations, rewrite stored snapshots or apply anything to the shared hosted backend during this review. Later implementation must test locally, then obtain separate hosted compatibility/dry-run/application approval before enabling native count saves remotely.

## 4. UI and nutrition integrity

- One submitted deterministic search -> grouped, semantic choice list. Show `Shanghai matches` before `Related spring rolls`, and hide empty groups. Use real headings/lists, text labels and keyboard/touch buttons; no chart, image or new framework/package.
- Each row identifies filling, fried preparation, estimate status and useful source/portion context. After selection, show `Published recipe estimate` and `Your recipe, roll size and oil absorption may differ.`
- Amount entry and Advanced Input must expose the same per-food units. Direct entry supports positive fractions; proposed increments: 1 piece or 0.25 recipe serving, with lower-bound validation and reduced-motion/focus behavior retained.
- Results, Today rows and the editor display count units accurately; do not append `g` to a native piece/serving amount. No automatic calculation with an assumed serving, automatic save, food replacement, rice or sauce entry.
- A calorie-only record contributes its known calories; unavailable nutrients remain null. Existing partial/unavailable daily and weekly total semantics remain authoritative, with visible partial-total wording. Never imply a complete protein/macro total after an unknown entry.
- The requested `Edit food`/Back control beside Calculate Nutrition remains a separately recorded pending UX change. This source/contract review does not silently bundle its implementation, dark mode, meal categories or custom calorie targets.

## 5. Implementation manifest after approval

| Area | Existing files to review/edit | New files only if needed |
| --- | --- | --- |
| Catalog/evidence/choices | `data/foods.js`, `data/foods/catalog-schema.js`, `catalog-validator.js`, `food-families.js`, `search-rules.js` | `data/foods/recipe-estimates.js`, independent recipe-source fixture |
| Matching/parser/calculation | `js/food-search.js`, `js/input-parser.js`, `js/serving-converter.js`, `js/nutrition-calculator.js`, `js/app.js` | Small shared count/format helper if it eliminates duplicated rules |
| Choice/amount/result UI | `index.html`, `js/ui.js`, applicable existing CSS | No framework/icon/image dependency |
| Persistence/history | `js/logs/food-log-mapper.js`, `food-log-editor.js`, existing log service and daily view/summary/weekly summary paths | One additive reviewed migration for native-count/snapshot compatibility |
| Regression/evidence | Catalog/family/parser/converter/calculator/log/editor/daily/weekly tests; local browser and database/RPC suites | Scoped grouped-choice and count/snapshot fixtures/browser scenarios |
| Documentation | This review, `V2_DATA_CONTRACTS.md`, `V2_DECISIONS.md` only upon acceptance, `TESTING.md`, `FOOD_CATALOG.md`, `README.md`, catalog plan/matrix and shared plan/status | Release/staging review report for the implemented phase |

## 6. Required regression gates

1. All 81 existing IDs, food facts, source attribution, matching exceptions and sourced household conversions remain protected; no duplicate R077, source-zero/null regression or changed target calculations.
2. Grouped primary/related ordering and explicit choice for generic queries; qualified filling/preparation/exclusions preserved, no raw/yacon fallback, no unavailable buttons or duplicate food IDs across groups. Deterministic repeated results.
3. Amount/unit retention through selection, missing amount, incompatible unit, Edit Search and invalid input; no calculation/save until valid input and explicit action. Test 320/390/768/1280, keyboard focus, touch targets, overflow, source wrapping and axe.
4. Known calories with null nutrient scaling, lower bounds, fractions, count increments, unsupported cross-basis conversions, non-finite/oversized payload rejection and source-specific serving equivalences.
5. Mixed `1.0.0` and `1.1.0` snapshot read/edit/retry behavior, immutable source/conversion/reference metadata, idempotency, database unit/schema constraints, anonymous/two-owner denial and unchanged target history. Never use real-user hosted data as fixtures.
6. Daily/weekly calorie totals and partial nutrient labels with count-only/calorie-only entries; timezone/date boundaries and historical target selection remain unchanged.
7. Exact-head check/build/security gates, source/compiled Preview verification and owner phone/desktop staging acceptance. Hosted schema application and production release require explicit separate approvals.

## 7. Original review alternatives and decision history (superseded by approval above)

Review verification: six existing local suites passed 263 tests, zero failures/skips (food follow-up, catalog matching/servings, log mapper, historical editor, daily and weekly summaries). An in-memory synthetic probe confirmed that the parser recognizes pieces/servings while the current catalog validator, converter and calculator reject native count references; the 81-food catalog remained unchanged. This is baseline/compatibility evidence, not verification of the unimplemented proposal. No Supabase access or mutation occurred.

| Step | Scope | Count / exit gate |
| --- | --- | --- |
| Closeout | Preserve/publish accepted 81-food release notes through a separately approved documentation PR workflow | 81; local notes ready, no new commit/push/branch authorized by this review |
| Review C (this document) | Combined discovery approved; review source policy, native count/snapshot/server contract and candidate scope | 81 unchanged; human decision required before runtime/migration implementation |
| Implement C | Approved count/evidence/history compatibility plus grouped choice machinery, tested locally without exposing research-only rows | 81 until separately approved records are inserted; stop at reviewed migration/staging gates |
| Implement D | Source-accepted pork/chicken published estimates with explicit family choices; optionally one separately accepted related recipe | 82 with pork alone; 83 with pork+chicken; 84 only if the additional related recipe passes review. Japanese references have no promised count. |
| Review/release | Reviewed migration compatibility/dry run, explicit hosted application if needed, exact-source Preview, owner staging review and separately approved production release | No automatic release; retain rollback and existing data |

Decisions for this review:

1. Accept or reject publisher-reported recipe nutrition with disclosed unknown oil methodology as a labeled reference estimate. This is distinct from validating an independent ingredient-sum model. The existing audit permitted investigating this route, but these exact record choices remain candidates.
2. Accept the pork and chicken sources/serving definitions above, or request a replacement/clarification. Specify whether the documented approximate chicken five-roll equivalence is acceptable; otherwise use recipe servings only. Do not request a household laboratory test.
3. Approve the proposed native count + versioned evidence/snapshot/server contract before implementation. For a smaller pork-only mass-based first step, explicitly accept the published cooked 60 g interpretation; that is a different, narrower scope and does not enable serving-only chicken.
4. Decide whether the additional RecipeTin related reference is in the first implementation batch. It is an explicit expansion beyond the earlier two-Shanghai/83-food proposal. Japanese options require their own verified source rather than a renamed substitute.

**Recommended next approval wording after reviewing these choices:**

> Approve the Shanghai source and count-contract proposal with the listed [accepted sources and unit choices]. Proceed with local implementation and regression verification, preserving the 81-food baseline and legacy snapshots. Do not apply hosted migrations, commit, push or deploy until the local changes and migration are reviewed.

Do not treat bracketed choices as preapproved or a missing answer as approval. No implementation or hosted action occurred in this phase.

## Approved implementation outcome - 2026-12-19

All three estimates and the count/evidence/snapshot contract were explicitly approved. Implement C/D are locally verified at 84 foods; the existing 81 remain unchanged apart from the active dataset-version tag. No mass conversion is enabled for the recipe records. See [the current review report](V2_SHANGHAI_LOCAL_VERIFICATION.md) for tests, changed files and the remaining migration/publication/owner-staging gates. The original next-approval wording above is historical, not the current instruction.
