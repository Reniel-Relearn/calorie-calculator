# CalorieCheck V2 Filipino-First Food Catalog Expansion Plan

**Current controlling amendment:** 81-food release DONE / OWNER-ACCEPTED 2026-12-19 at 4665abc. Documentation closeout pending; Shanghai reference/contract review remains separate, with no implementation authorized.

**Next review prepared:** [Shanghai/reference count-contract proposal](V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md), 2026-12-19. The owner approved one grouped list with Shanghai matches and related spring rolls. Exact published recipe sources, native piece/serving and historical/server contracts, and an optional third related recipe remain review decisions. Current catalog stays 81; no implementation/publication occurred in this review.

**Status:** F1-F7 DONE / OWNER-ACCEPTED 2026-12-17; F7 documentation closeout published through PR #51; F8 NOT STARTED

**Created:** 2026-11-02

**Planning update:** 2026-12-16 — food expansion first, followed by domain correction before community sharing, request intake, and documented community contributions

**Release baseline:** Original frozen Version 2 baseline f6292f1 had 11 foods. Its reviewed import is committed as 3327915; separate phase commits preserve the approved catalog work. PR #12 released 76 foods at main 359f0b0 on 2026-12-17; [production verification](V2_F5_CLOSEOUT.md) passed.

**Planning authorization:** Approved 2026-11-02

**V2-F1 research authorization:** Approved 2026-11-02

**Current authorization:** Owner accepted F4 and authorized F5 integrated verification through staging-review preparation on 2026-12-17. Catalog unchanged at 76. Owner approved phase publication and then conditional production closeout on 2026-12-17; release passed with no provider-key or database change. Owner subsequently accepted public smoke, approved PR #46 merge and authorized F6 domain preparation for review; that closeout passed. The owner subsequently approved F6 production release; checked PR #48 merge, actual edge verification and main synchronization passed. F6 final owner public acceptance passed; PR #49 checked closeout merge/main synchronization are authorized. Owner approved F7 implementation and staging-only publication, then reported "F7 staging passed" for revised candidate 06f4beb. The owner subsequently approved release and completed PR #50 merge as 624a60c; exact-source production checks/main CI/CodeQL and main synchronization passed. The owner subsequently reported "F7 production checks passed" for the final public/native-form checklist. F7 is DONE / OWNER-ACCEPTED; documentation closeout was published through PR #51 on 2026-12-18. See [F6 review](V2_F6_DOMAIN_REVIEW.md).

**Catalog F0-F5 branch:** `feature/v2-filipino-catalog-expansion` (PR #12 and closeout #46 merged); F6 publication branch is `maintenance/v2-f6-domain`. Approved release PR #48 merged; this branch now carries documentation-only release evidence for review. Final owner public acceptance passed; checked documentation closeout publication is authorized in PR #49.

**Delivery model:** F0-F5 used one catalog branch and reviewed phase commits, followed by release-documentation closeout. F6 onward use separate bounded review/publication gates; no automatic release.

## 1. Objective

Expand the local CalorieCheck catalog from 11 records to a Filipino-first catalog containing:

- **minimum:** 60 total records;
- **target:** 80 total records;
- **maximum:** 100 total records.

The historical target was 80; the owner approved the revised first pool of 76 (11 existing + 65 additions) on 2026-12-16. Five original candidates are deferred and client-requested Lakatan is included locally; no inventory table is deleted. See the F1 report.

These totals include the existing 11 records. The expansion is intended to make the released calculator useful for a wider set of common Filipino food searches. The existing inventory proposes 69 additions for 80 total foods; it is a candidate inventory, not 69 new production records. Grow toward 100 only with verified sources and reviewed inventory changes. Expansion beyond 100 requires a separately reviewed scope.

The expanded catalog remains a manually curated local subset and must continue to be identified in the interface as:

> Demo nutrition dataset

This program does not claim comprehensive food coverage, medical-grade precision, or live provider data.

## 2. Why This Is a Separate V2 Program

The frozen Version 1 catalog and original Version 2 roadmap retained 11 records and deferred production nutrition search. The user authorized a bounded Filipino-first catalog plan on 2026-11-02. Its initial placement before the design revision was subsequently superseded by the accepted release sequence: complete V2-P14 freeze, then resume the catalog program.

Version 2 design, Lose/Gain integration and release/freeze are complete on main. Do not restart those phases or restore their former blockers when this older branch is synchronized. Catalog changes must preserve the released UI, target methodology, authentication/security behavior and immutable historical snapshots.

Production-scale search remains deferred. It still requires separate provider, backend, caching, credential, rate-limit, licensing, and normalization decisions.

## 3. Proposed Defaults for Final Review

- Nationwide common Filipino foods receive priority over regional specialties.
- DOST-FNRI Philippine Food Composition Table is the preferred source for directly matching foods.
- USDA FoodData Central is the fallback for standard foods without a suitable PhilFCT match.
- Another authoritative source requires a documented reason and review.
- Branded products, restaurant-chain items, custom recipes, barcode lookup, and live API search are excluded.
- Composite Filipino dishes are included only when an authoritative source provides a directly usable prepared-food entry.
- Nutrition is never generated, inferred, or averaged by AI.
- Household conversions are added only when the exact food has a reliable source-backed conversion.
- Grams remain the required path for mass-based solids; milliliters remain the required path for volume-based liquids.
- Missing source nutrients remain `null`; reported zero remains numeric zero.
- Existing food-log snapshots remain immutable and continue using their captured dataset version and nutrition reference.

## 4. Catalog Allocation

The exact inventory is determined in V2-F1 after source verification. The target allocation is:

| Category | Target range | Examples for source investigation only |
|---|---:|---|
| Staples, rice, bread, and noodles | 10-15 | rice preparations, pandesal, bread, lugaw, common noodles |
| Proteins, fish, seafood, eggs, and tofu | 15-20 | chicken, pork, beef, bangus, tilapia, galunggong, tuna, tofu |
| Prepared Filipino dishes, soups, and stews | 20-25 | adobo, sinigang, tinola, nilaga, menudo, afritada, munggo, pancit |
| Fruits and vegetables | 10-15 | mango, papaya, pineapple, calamansi, kangkong, squash, eggplant |
| Breakfast foods, snacks, desserts, and drinks | 10-15 | champorado, taho, puto, turon, bibingka, coffee, common beverages |

The examples are candidate search areas, not approved records. A candidate is removed when its identity, preparation, nutrition basis, licensing, or source traceability cannot be established safely.

## 5. Source and Provenance Policy

Every included record must identify enough information to reproduce its curation decision:

- source organization and database;
- source food ID or stable reference;
- exact source description;
- reference amount and unit;
- edible-portion or prepared-state basis where applicable;
- access date;
- relevant serving-conversion source when a conversion is included;
- missing nutrient fields;
- any material limitation in how the source maps to the display food.

Source hierarchy:

1. DOST-FNRI PhilFCT direct match;
2. USDA FoodData Central direct match;
3. another government, academic, or standards-based authoritative source after review.

Not accepted:

- blogs, recipe sites, fitness sites, random calorie pages, or crowdsourced values;
- AI-created nutrition values;
- nutrition copied from a similar food when the exact preparation differs;
- recipe calculations assembled from undocumented ingredient assumptions;
- a conversion such as one piece, cup, bowl, slice, or serving without food-specific evidence;
- treating an unavailable nutrient as zero.

V2-F1 must record blocked candidates rather than filling source gaps with estimates.

### FNRI correspondence reconciliation — 2026-12-16

The owner supplied the PhilFCT Team's reply dated 2026-11-04 and confirmed sending an acknowledgement. It allows information available on the PhilFCT website for **non-commercial purposes with proper citation and attribution**. The reply also reported website downtime and stated that FNRI could not enter licensing agreements at that time.

The old blanket status “permission not received” is superseded for that confirmed non-commercial, attributed use. This is not a commercial-use permission, a blanket open-data license or proof that every candidate's nutrient values are available and verified. No repeat acknowledgement email is required. Record the supplied correspondence as owner-provided evidence; keep private email headers and personal information out of the repository.

Use FNRI's recommended citation, filling the actual retrieval date rather than inventing one:

> Department of Science and Technology–Food and Nutrition Research Institute (DOST-FNRI). 2026. *Philippine Food Composition Table (PhilFCT) Online Database.* iFNRI Website. Retrieved MONTH-DAY-YEAR, from http://i.fnri.dost.gov.ph/fct/library.

F1 must still verify actual source access, exact preparation/identity, reference basis, nutrient fields, missing values and provenance before records are eligible for implementation. The F1 follow-up rechecked indexed official evidence; direct origin access failed. See the F1 report for exact access limits, candidate observations and deferrals. Any use outside the confirmed scope needs separate review.

## 6. Record Acceptance Contract

Each new food must satisfy the existing catalog schema and validation rules, including:

- stable unique `id` independent of UI wording;
- clear display `name`;
- concise Filipino and English aliases that are actually used;
- explicit preparation and food type;
- mass or volume measurement basis;
- positive finite reference amount;
- matching reference and normalized units;
- required nutrient keys using finite non-negative numbers or `null` where unavailable;
- food-specific supported units and conversions;
- complete source metadata;
- no mutation of existing records during parsing, matching, conversion, calculation, or logging.

Aliases must not create an undocumented exact collision. When common language legitimately maps to several foods, the search result must remain ambiguous and let the user choose.

## 7. Planned Data Architecture

The existing import contract remains stable: application modules continue importing catalog exports from `data/foods.js`. F2 now stores the original 11 unchanged records in `data/foods/legacy-v1.js`, with separate schema, validator and recursive-freeze helpers. Shared exact-phrase normalization lives in `js/search-normalization.js`. F3 category modules now contain their real approved records; no empty scaffolding. See [F2 foundation](V2_F2_CATALOG_FOUNDATION.md).

F2 retains the facade; F3 now appends reviewed records from these category modules:

```text
data/
|- foods.js
`- foods/
   |- staples.js
   |- proteins.js
   |- prepared-foods.js
   |- produce.js
   `- snacks.js
```

The facade remains responsible for the authoritative combined export, nutrient-field constants, dataset version, and public validation entry point. Shared schema helpers may be extracted only when they reduce duplication without changing runtime behavior.

The expanded catalog receives a new dataset version. Previously saved food logs retain their captured food name, source, reference nutrition, conversion metadata, and earlier dataset version. No database migration or historical rewrite is planned.

## 8. Phase Sequence

### V2-F0 - Scope and Catalog Plan

**Status:** DONE — APPROVED 2026-11-02

Deliver this plan, synchronize the V2 roadmap documents, push the planning commit, and open one draft pull request. Add no food records.

Acceptance requires explicit user approval of the total-count interpretation, source policy, category allocation, architecture direction, phase sequence, and exclusions.

### V2-F1 - Candidate Inventory and Source Verification

**Current status:** DONE - OWNER-APPROVED 2026-12-16; revised first pool is 76 total with five deferrals and indexed-evidence limits. See [V2_F1_SOURCE_REVALIDATION.md](V2_F1_SOURCE_REVALIDATION.md).

Build the exact proposed food inventory and a source matrix. Research current authoritative sources and usage terms. Record exact IDs, descriptions, reference bases, nutrient availability, preparation matches, conversion evidence, and blocked candidates.

The proposed 80-record inventory, nutrient-availability results, serving limitations, alias risks, blocked foods, supplemental client-priority requests, and source-use finding are recorded in `V2_FOOD_SOURCE_MATRIX.md`. The user approved the updated matrix for planning on 2026-11-02. Supplemental branded and restaurant requests remain review-only and do not authorize a scope amendment or application records.

No candidate becomes application data until its source row passes review. Preserve the approved November inventory and all client-priority requests, reconcile FNRI's reply, and verify current source evidence after branch synchronization. Stop for review of the reconciled source matrix before V2-F2 or adding records. Branded/restaurant requests, generic recipe gaps and unsupported household servings remain unresolved where documented; the email does not resolve those separate questions.

### V2-F2 - Catalog Architecture and Validation Foundation

**Current status:** DONE / OWNER-APPROVED 2026-12-16. [F2 checkpoint evidence](V2_F2_CATALOG_FOUNDATION.md); F3 now supplies the separately authorized records.

Modularize the catalog while preserving `data/foods.js` exports and existing behavior. Strengthen invariant checks for unique IDs, aliases, measurement bases, references, nutrients, units, conversions, source metadata, and dataset versioning.

The catalog must still contain only the original 11 records at the start of this phase's behavioral comparison. Existing V1 and V2 tests must pass before new records are introduced.

### V2-F3 - Curated Food Batches

**Current status:** DONE / OWNER-APPROVED 2026-12-16. [F3 checkpoint](V2_F3_CATALOG_REVIEW.md); [complete 76-food list](FOOD_CATALOG.md).

Added only the 65 V2-F1-approved records in reviewable category batches:

1. staples and proteins: 25 additions, 36 cumulative;
2. prepared dishes and produce including Lakatan: 29 additions, 65 cumulative;
3. snacks and desserts: 11 additions, 76 cumulative.

Every batch requires dataset, calculation, conversion, matching, nonmutation and source traceability gates. Source transcriptions and catalog validation were checked at batch insertion; final regression replays all three cumulative catalogs and each new display-name calculation. No later-phase acceptance is inferred. The owner explicitly added the narrow banana-family choice exception to F3 (ADR-040); F4 is owner-approved; F5 integrated/staging acceptance and the separately approved catalog production release subsequently passed. Full recommended citation remains in catalog/docs; existing saved logs retain an attributed compact reference within their unchanged 240-character limit.

### V2-F4 - Matching, Ambiguity, and Serving Verification

**Current status:** DONE / OWNER-APPROVED 2026-12-17. [F4 matching/serving verification](V2_F4_MATCHING_SERVING_VERIFICATION.md). All 76 records unchanged; source-specific preparation/context fixes, 254 name/alias checks, 55 query expectations, serving/null/snapshot checks and bounded local Chrome controls verified. F5 was subsequently completed and owner staging acceptance passed on 2026-12-17.

Verify Filipino and English aliases, preparation-specific matches, legitimate ambiguous queries, unsupported descriptors, grams/milliliters, and sourced household conversions. Add no AI parsing, multiple-food parsing, fuzzy production search, meal building, or automatic logging.

### V2-F5 - Integrated Verification and Staging Approval

**Current status:** DONE / OWNER STAGING ACCEPTED 2026-12-17. Local regression/build/security, database/API, all-food persistence and all four authenticated browser engines passed. Exact-source Ready Preview/stable-alias verification and all five checks passed at final review head 5642a26. The owner reported "F5 staging passed"; no additional physical-device coverage is inferred. The separately approved production release subsequently passed; see [closeout](V2_F5_CLOSEOUT.md). See [F5 report](V2_F5_STAGING_VERIFICATION.md).

Run the full regression suite, database authorization suite, authenticated browser flow, production build, security checks, responsive smoke tests, and representative staging searches. Verify that logged snapshots preserve the new dataset version without changing older history.

Update the catalog documentation only after the final included records and count are verified. Obtain explicit user staging approval before merging the draft pull request.

### V2-F6 - Canonical domain correction

**Status:** DONE / OWNER-ACCEPTED 2026-12-17. Final public acceptance passed; PR #49 checked closeout publication authorized. Owner authorized preparation and then staging-only commit/push on 2026-12-17. [F6 implementation, evidence and release runbook](V2_F6_DOMAIN_REVIEW.md) is executable: one canonical root, exact old-root temporary redirect with callback/asset exceptions, retained Preview/provider/account contracts, actual edge and owner acceptance before DONE.

### V2-F7 - Food request and issue intake

**Status:** DONE / OWNER-ACCEPTED 2026-12-17. Owner reported "F7 production checks passed" for the final public/native-form checklist at released main 624a60c. F7 closeout documentation was published through PR #51 on 2026-12-18. Owner reported "F7 staging passed" for revised candidate 06f4beb on 2026-12-17. Owner approved branch/implementation/verification and commit/push for staging only on 2026-12-17. Editable Request this food, explicit privacy review, email/GitHub draft and copy/manual fallback, Settings bug action, native form files and privacy/spam/private-security guidance are implemented. No submission backend, automatic email or food insertion. Native GitHub forms activate after separately approved default-branch publication; Preview uses an ordinary prefilled draft. See [F7 exact scope, evidence and owner checklist](V2_F7_REQUEST_INTAKE_REVIEW.md).

F7 copy-button follow-up: the owner reported initial functionality worked at 0d0266c and approved matching outlined copy controls with per-button Copying…/Copied feedback, repeat timer renewal, truthful failure fallback and edit/cancel/reset cleanup. Implementation/verification and commit/push are authorized for staging only. Owner accepted the revised staging candidate 06f4beb on 2026-12-17. The approved release is now live through PR #50 at 624a60c and technical checks passed; the owner accepted the final public/native-form checklist by reporting "F7 production checks passed". This human acceptance closes F7; no additional device coverage or real issue/email submission is inferred. See V2_F7_REQUEST_INTAKE_REVIEW.md.

### V2-F8 - Community contribution instructions

**Status:** DONE / PUBLICATION VERIFIED 2026-12-22. Owner staging accepted, then approved publication. Acceptance docs 94914c8 passed all five exact-head/review gates; normal PR #60 merge bd98b8f published CONTRIBUTING.md and the sole native PR template. Exact-source READY production/default-branch byte verification, unchanged 84-food runtime/config/header/redirect checks, main 555-test Security CI/CodeQL and main synchronization passed. No real new PR form was submitted; no backend/provider/data change. See [F8 evidence and verification limits](V2_F8_CONTRIBUTION_REVIEW.md). Post-merge verification notes remain local/uncommitted for reviewed publication. Stop before F9.

### V2-F9 - Public tester guide

**Status:** OWNER STAGING ACCEPTED / PUBLICATION APPROVED - 2026-12-22. Owner approved acceptance docs, fresh-gated PR #61 merge, production/default-branch verification and main synchronization; execution pending. Draft PR #61 contains separate 6e6a0d0/b3dab03 commits; five implementation-head checks and READY protected Preview/84-food/config/header verification passed. Main/production unchanged at bd98b8f. Owner approved local preparation/verification only. README tester quick start describes canonical URL, current 84 foods/limits, phone/desktop flows, ten verified examples and private/sanitized reporting. Catalog validation and 263 focused tests passed; no new hosted acceptance claimed. See V2_F9_TESTER_GUIDE_REVIEW.md. Owner subsequently approved maintenance-branch creation and separate F8 closeout/F9 commits and staging-only push. Stop for owner staging review; no merge, production release, sharing or redesign. F9 main publication remains separately gated; guide must be refreshed after the separately approved redesign before broad F10 sharing.

### V2-F10 - Owner-approved community sharing and triage

**Status:** NOT STARTED. Owner approves audience/scope and shares canonical link; maintainers triage/reproduce functional feedback, remove private information and review fixes or source-backed next batches. Active penetration testing remains a separate isolated-environment/authorization gate.

## 9. Required Verification

At minimum, the completed program must prove:

1. The final catalog contains 60-100 total records and reports its exact count.
2. Every ID is unique and stable.
3. Every record has a display name, aliases, preparation, measurement basis, positive reference amount, supported units, and source metadata.
4. Every nutrition field is a finite non-negative number or explicit `null`.
5. Missing values never become zero.
6. Mass and volume references remain separate.
7. Cups, pieces, servings, and descriptors are food-specific and sourced.
8. No generic conversion leaks between foods.
9. Filipino and English aliases do not silently select the wrong preparation.
10. Broad terms produce ambiguity where appropriate.
11. Unsupported foods and servings fail safely without fabricated output.
12. Existing 11 foods preserve their tested behavior unless an objective source correction is separately reviewed.
13. Existing logged snapshots remain reproducible after the dataset-version change.
14. The catalog and calculation source objects remain immutable.
15. Node tests, build, dependency audit, secret scan, database tests, and local authenticated browser integration pass.
16. Representative phone and desktop staging searches pass without page-level overflow or inaccessible match controls.

## 10. Git and Pull Request Strategy

Use one branch and one draft pull request for the complete program:

```text
feature/v2-filipino-catalog-expansion -> main
```

Planned commits:

1. `Plan V2 Filipino-first food catalog expansion`
2. `Record verified Filipino food source matrix`
3. `Modularize and validate the demo food catalog`
4. `Add Filipino staples and protein foods`
5. `Add Filipino dishes and produce`
6. `Add Filipino breakfast snacks and drinks`
7. `Expand food matching and catalog regression coverage`
8. `Record Filipino catalog staging verification`

The existing draft catalog PR is #12. Preserve it and the completed F0/F1 documentation commits. Synchronize the existing branch with frozen main only after authorization, preserving both catalog documents and all released safeguards. Stop on conflicting or untracked assets; never stage reference screenshots/PDFs through a blanket add.

Use separate reviewable commits for synchronization/planning reconciliation, F2, each F3 category batch, F4, and F5. F5 also requires a separate security-maintenance commit for the fresh Vite advisory repair (exact 8.3.7 pin and lockfile); the full local regression must pass before publication. Do not combine the program into one “add more food” commit. Each commit/push/merge requires explicit authorization. PR #12 remains draft until F5 and owner staging acceptance pass; merge only after all required checks and release approval. The domain, request-intake and community-contribution work below uses separate reviewed changes after the catalog release.

## 11. Explicit Non-Goals

- live nutrition API integration;
- protected provider backend or API proxy;
- branded grocery products or restaurant-chain menus;
- barcode scanning, image recognition, or custom-food creation;
- multiple foods in one sentence or meal construction;
- recipe editor or ingredient-level recipe calculation;
- changing calorie-target methodology;
- changing authentication, RLS, account deletion, or provider configuration;
- redesign implementation from V2-D1 through V2-D6;
- claiming comprehensive Philippine, global, or medical nutrition coverage.

## 12. Stop Conditions

Stop and return for user review when:

- fewer than 60 total records can be sourced safely;
- an essential source has unclear access or reuse terms;
- a candidate requires guessed nutrients, preparation equivalence, or serving weights;
- alias collisions would silently choose the wrong food;
- the existing parser or UI cannot present the approved catalog safely without a larger product change;
- bundle size or mobile performance materially regresses;
- historical log reproduction changes;
- a new backend, secret, paid provider, or live API becomes necessary;
- any security, privacy, accessibility, database, or frozen V1 regression fails.

## 13. Plan Review Checklist

The V2-F0 checklist below was approved on 2026-11-02:

- 60-100 means total records, including the existing 11;
- target count is 80;
- nationwide common Filipino foods come before regional specialties;
- branded and restaurant items remain excluded;
- composite dishes require direct authoritative prepared-food entries;
- the application continues to say **Demo nutrition dataset**;
- one branch, one draft PR, and the eight planned commits are acceptable;
- source verification happens before any new food record is written.

Current human gate after verified staging publication:

> Owner reported **F5 staging passed** on 2026-12-17. The owner subsequently approved release. PR #12 is merged and production verification passed; owner public smoke subsequently passed on 2026-12-17. Stop before domain correction.

The current review decisions and remaining source/identity questions are maintained in [V2_FOOD_SOURCE_MATRIX.md](V2_FOOD_SOURCE_MATRIX.md). Current authorization and progress are in [V2_STATUS.md](V2_STATUS.md).

## 14. Ordered Post-Freeze Follow-up Flow

This is an execution plan, not approval to implement the later features. Version 2 remains frozen; these are separately reviewed changes to the released application, not an automatic Version 3. Food expansion is the first product priority.

| Order | Work | Current status | Completion / review gate |
| --- | --- | --- | --- |
| 0 | Synchronize the existing catalog branch with frozen main | SYNCHRONIZED IN 3327915; STAGING-ONLY PUSH APPROVED | Preserve catalog plans/client requests, retain all released behavior, resolve documentation conflicts and check asset hygiene; no auto commit |
| 1 | F1 reconciliation and source revalidation | DONE; OWNER-APPROVED 76-TOTAL POOL | Non-commercial FNRI permission recorded; actual source/nutrient/preparation evidence rechecked and matrix reviewed |
| 2 | F2 structure, F3 verified batches, F4 matching/servings, F5 integrated/staging review | F1-F5 DONE / OWNER STAGING ACCEPTED; PRODUCTION RELEASE VERIFIED | Approved first release is 76 total foods; no invented values; snapshots and regression checks pass; owner accepts before release |
| 3 | V2-F6: Correct the public domain presentation before community sharing | DONE / OWNER-ACCEPTED; PR #49 CHECKED CLOSEOUT AUTHORIZED | GitHub Website link uses the short address; reviewed old-domain redirect and canonical metadata; current and previously issued Auth links tested |
| 4 | Request button, support email draft and GitHub issue forms | DONE / OWNER-ACCEPTED; DOCUMENTATION CLOSEOUT PUBLICATION PENDING | Accessible flow and intake/privacy rules approved; no automatic food insertion or false delivery confirmation |
| 5 | Documented community PR contributions | PROPOSED; IMPLEMENTATION NOT STARTED | Stable catalog schema, contribution instructions, source evidence and validation/review gates; no direct repository write access required |

### Domain correction - V2-F6

Historical inspection on 2026-12-16 found the old Website field. Fresh F6 inspection on 2026-12-17 confirms GitHub Website already uses `https://caloriecheck.vercel.app/`; no edit needed. Both domains remain verified and have no provider-level redirect. Approved PR #48 now publishes canonical metadata plus a temporary old-root-only rule with callback-query exceptions and unchanged asset paths. Actual edge checks and owner final public acceptance passed. PR #49 checked documentation closeout publication is authorized. [F6 review/runbook](V2_F6_DOMAIN_REVIEW.md) controls acceptance and rollback.

After the food release and before community sharing, re-read settings, correct the GitHub Website field, and review a host-specific old-to-short-domain redirect. Keep the old hostname and test paths, query parameters, session re-entry, confirmation/recovery and previously issued links before permanent redirect behavior. Do not redirect the stable Preview globally, remove legacy callbacks prematurely, create new accounts, or migrate the database merely to change the website address. Existing accounts/data stay authoritative; sessions on different browser origins may require login again.

### Proposed request intake

- Keep Edit Search and add Request this food to the existing Food not found state after the expanded catalog is released. Do not automatically collect every failed search.
- Let the user review/edit the food name, preparation and optional brand/variant/market/source information. A food request does not require the user to supply nutrient values.
- Proposed initial delivery: open an explicitly labelled email draft to `support.caloriecheck@gmail.com`, with a GitHub food-request form as the technical-user alternative. A mail draft needs a mail app and is not a confirmed submission; GitHub submission needs a GitHub account.
- Maintain one public issue per food request or bug; group duplicates and use statuses such as needs-source, needs-details, verified, planned and released. Keep private contact details, profile/history data, tokens and security exploit details out of public issues. Private security reporting remains separate.
- Public email can receive spam: retain mailbox filtering/blocking and avoid automatic replies initially. A later direct in-app submission endpoint requires a separate approved backend design with server-side Turnstile validation, rate limits, bounded input and duplicate controls. Never put SMTP/App Passwords in frontend code. No such backend is part of the initial draft-link proposal.
- Requested or contributed nutrition is untrusted until provenance, exact identity and units are reviewed. No automatic catalog publication, recipe assumptions or serving conversions.

### Proposed community contributions

Contributors fork the public repository and propose a PR; the maintainer does not open a shared editable PR or grant direct write access. Standard PRs do not restrict a fork to one editable file. Document permitted data paths, require source/citation and preparation evidence, validate schema and protected original-food behavior, inspect unrelated changes and require maintainer approval before merge. Final submission format and any additional CI gate are reviewed after F2 establishes the catalog schema. Do not introduce unsafe CI execution with production secrets or auto-merge external nutrition.

### File manifest - F2 accepted, F3 implemented locally, later features planned

These paths identify the edit surface. F2/F3 files are listed in their reports; intake/contribution paths remain proposals. Each phase confirms its actual diff before implementation. Changes to matching/calculation modules require a demonstrated catalog issue, not an automatic refactor.

| Work | Existing files / provider settings | Proposed new files |
| --- | --- | --- |
| Planning and F1 | `V2_FOOD_CATALOG_PLAN.md`, `V2_FOOD_SOURCE_MATRIX.md`, `V2_PLAN.md`, `V2_STATUS.md`, `V2_RESEARCH.md`, `V2_MASTER_SPEC.md`; release/scope handoffs reconciled during branch synchronization | `V2_F1_SOURCE_REVALIDATION.md` (research/review only) |
| F2/F3 catalog | Implemented `data/foods.js`, `data/foods/legacy-v1.js`, `data/foods/catalog-schema.js`, `data/foods/catalog-validator.js`, `data/foods/freeze-catalog.js`, shared `js/search-normalization.js`; original 11 food objects preserved; generic-banana selection explicitly revised by ADR-040 | `data/foods/staples.js`, `data/foods/proteins.js`, `data/foods/prepared-foods.js`, `data/foods/produce.js`, `data/foods/snacks.js`; implemented shared philfct-record.js provenance helper and food-families.js sidecar |
| F4/F5 verification | `js/food-search.js` only if needed; `tests/v1-regression.test.js`, `tests/food-log-mapper.test.js`, `tests/food-log-editor.test.js`, `tests/integration/auth-local.mjs`, `TESTING.md`, `README.md`, current catalog/phase documents | Catalog/alias/serving regression suites, with exact filenames finalized in F2 |
| Domain | GitHub Website field; existing Vercel domain redirect; `index.html` for reviewed canonical metadata; `vercel.json` only if a repository rule is chosen; Auth/origin settings verified rather than blindly reset | None required |
| Request UI and issue forms | `index.html`, `js/ui.js`, `js/app.js`, existing CSS as needed, `README.md`, `SECURITY.md` | Implemented `js/food-requests/request-links.js`, `request-view.js`, `css/food-requests.css`, `tests/food-requests.test.js`, `tests/integration/food-requests-browser.mjs`, `.github/ISSUE_TEMPLATE/food_request.yml`, `bug_report.yml`, `config.yml` and `V2_F7_REQUEST_INTAKE_REVIEW.md` |
| Community PR instructions | Catalog validation/tests and existing CI only where an additional check is required; `README.md` | `CONTRIBUTING.md`, `.github/pull_request_template.md`; final declarative submission format/path reviewed separately |

### Scope boundaries and owner actions

Review [F5 integrated verification and staging gate](V2_F5_STAGING_VERIFICATION.md); publication and technical Preview checks passed on 2026-12-17; the owner reported F5 staging passed; catalog production release subsequently passed and owner public smoke subsequently passed on 2026-12-17. The complete food list is unchanged. The 76-total F1 pool and five deferrals are owner-approved. The original 80-row proposal remains preserved. Branch synchronization and phase commits are approved; 65 food records were added, with verified staging and subsequently approved production publication. Existing email acknowledgement is complete. Only unresolved product identities, unavailable source evidence, branded-scope changes and phase acceptance require further owner decisions. No new provider account, password, paid service, public attack campaign or unrestricted production testing is needed for the catalog plan.

## F3 scope amendment - owner-approved 2026-12-16

F2 is accepted. Implement the 65 approved additions (76 total) and the narrowly scoped banana-family choice flow, then stop for F3 review before F4/F5. No commit, push or deployment is authorized. Banana is the parent family; Saba/Lakatan are supported varieties; raw/boiled/fried/dried are preparations, not varieties. Family metadata stays separate from the unchanged legacy records. Generic banana/saging searches offer only supported raw generic/unspecified, Saba and Lakatan records, preserving the entered quantity. Qualified searches retain exact-match behavior. Unsupported varieties/preparations stay unavailable; Turon is not a substitute for plain fried banana. Use the existing accessible choice list and show variety/preparation detail.

This explicitly supersedes the earlier generic-banana exact-match exception: unqualified banana now requires selection. Preserve all 11 original food objects/nutrient values and saved snapshots. Amend regression expectations only for this approved generic query change; retain frozen-record fingerprints and the old baseline evidence. Source/data/transcription checks run after each of the three batches. F3 and F4 were subsequently owner-approved; F5 local verification passed; Preview verified and owner staging accepted on 2026-12-17; approved production release passed; see [closeout](V2_F5_CLOSEOUT.md). See V2_F4_MATCHING_SERVING_VERIFICATION.md.

## Follow-up user batch - local candidate, 2026-12-18

The owner clarified separate foods plus recipe variants and authorized web research. Every new request is preserved in [source matrix section 12](V2_FOOD_SOURCE_MATRIX.md#12-follow-up-user-food-requests-and-family-discovery---2026-12-18): munggo-family discovery, the pumpkin/shrimp/okra variation, other common munggo preparations, fried lumpiang Shanghai, and standalone squash, boiled beans, shrimp and okra. This is a proposed bounded follow-up batch, not a reopening of completed F1-F7 or approval to invent prepared-food nutrition. Plain boiled beans/okra and named shrimp have PhilFCT source candidates; ordinary fried Shanghai and several mixed recipes still need exact nutrition evidence. Recipe-author pages support identity, not approved calorie values. Review the candidate matrix and matching contract before selecting records/implementing; no new total, household conversion, recipe engine or publication is approved. Existing 76-food release is unchanged. Confirmation UX, dark mode, meal grouping and direct past-date/unit UX remain separate proposals awaiting a bounded implementation plan.

### Follow-up implementation checkpoint

Owner approved proceeding until staging review. The source-backed local candidate adds four records (80 total): plain boiled green mung beans, boiled okra, named boiled suwahe shrimp with three unverified nutrient fields retained as null, and kalabasa squash with preparation explicitly unspecified. Deterministic family discovery/aliases are implemented without guessed recipe matches. Source, legacy, snapshot, browser and localhost persistence verification passed; see [candidate review](V2_FOOD_FOLLOWUP_STAGING_REVIEW.md). The approved source-backed scope allows this candidate to be staged while ordinary fried Shanghai and the exact mixed recipe remain deferred. Earlier research-only/no-implementation notes above are historical and superseded only by this approved bounded checkpoint; production release and other UX work remain unapproved.

### Historical recipe-estimate hold - superseded by the approved reconciliation below

The owner now requests all foods in staging with estimates based on internet data. This supersedes the earlier subset-only handoff, while preserving the source facts and all historical requests. The four-record/80-total candidate is already committed and pushed (cf58bd0, b8dea71); final staging handoff is held. BLOCKED - USER ACTION REQUIRED: the exact mixed munggo recipe and ordinary fried Shanghai lack a verified cooked serving/yield denominator and quantified recipe/oil basis. Estimates are authorized, but those inputs are still needed to calculate them. See [source audit and exact inputs](V2_FOOD_FOLLOWUP_STAGING_REVIEW.md#latest-authority-and-recipe-estimate-evidence-audit). No new estimate records, arbitrary gram conversions or production change are claimed.

## Approved evidence reconciliation - 2026-12-18

The owner approved immediate data-only reconciliation and a separate MEXT 06049 addition, with commit/push for staging review only. This supersedes the earlier all-recipes hold; it does not claim all requested dishes are implemented. The 81-food candidate uses dataset v2-filipino-demo-2026-12-18-r2: G120 fiber 0 g, total sugars 0 g and sodium 94 mg are explicit source values; D225 remains preparation unspecified; R077 remains the single unchanged cooked shrimp-soup record. MEXT boiled winter squash is a separate Japanese reference with total sugars unavailable and no household conversion. All 76 original records retain their fingerprint except the active dataset-version tag.

Munggo spellings offer explicit supported choices. Ginisang-with-shrimp/hipon queries now require related-soup selection and explain that sauteing, kalabasa and okra are unverified. Pumpkin/kalabasa choices distinguish D225 from MEXT; boiled requests require explicit selection of the Japanese reference. Extra recipe ingredients/exclusions cannot be discarded to force a match. Shanghai remains requestable without guessed calories.

Local verification: 543 tests passed, zero failures/skips; 81-food validation, 131-module build, zero dependency vulnerabilities and credential-pattern scan passed. Chrome 159 at 320/390/768/1280 passed controller/keyboard/quantity/source/matching checks, two result-state axe scans per width, no overflow/page errors/external requests. No Supabase command or mutation ran; the earlier 80-food localhost persistence run is historical, not an 81-food database result. Pure log/snapshot/edit/daily/weekly tests cover current compatibility and preservation of older G120 nulls. Owner staging acceptance is PENDING.

Publication gate: commit the reconciliation and applicable documentation on feature/food-followup-munggo, push only that branch, retain a draft PR, verify exact-head CI/CodeQL/Preview and only retarget the established protected stable Preview. Preserve main 945cbdc, both production aliases and all provider settings. Do not merge or deploy production. Review evidence and the exact user checklist are in [V2_FOOD_FOLLOWUP_STAGING_REVIEW.md](V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

Next separate reviews: (1) native serving/piece and estimate-provenance/snapshot/database contracts, (2) identified published pork/chicken Shanghai estimates and filling-specific family choices, potentially 83 foods only after approval, (3) complete energy inputs for the exact mixed munggo. The owner explicitly confirmed Shanghai contract/estimates as the next review after this candidate. Neither generic oil-absorption/yield factors nor incomplete ingredient subtotals are approved nutrition. F8/community and unrelated product features remain NOT STARTED.

### Executable bounded follow-up sequence

| Step | Work and files | Count / gate |
| --- | --- | --- |
| A-B: current reconciliation | `data/foods/followup-foods.js`, separate `mext-foods.js`, facade/schema/family metadata, source fixture, matching/snapshot/browser tests and applicable trackers | 81 candidate; local verification passed; staging-only commit/push authorized; owner review pending. No Supabase change. |
| C: next contract review | Propose the smallest changes to catalog validation, parser/converter/calculator, UI/amount controls, log mapper/editor, captured source provenance, daily/weekly availability and server/RPC constraints. Review the contract before editing runtime or migrations. | Remains 81; native serving/piece energy must not imply grams. Any migration/application needs its own approval. |
| D: separate Shanghai estimate review | Identify pork/chicken independently; inspect published denominators, nutrient availability, recipe/oil assumptions and reuse. Candidate sources: [Ajinomoto pork Shanghai](https://www.cookmunitybyajinomoto.com/recipes/lumpiang-shanghai/) and [Panlasang Pinoy chicken lumpia](https://panlasangpinoy.com/chicken-lumpia/). Use explicit estimate labels and filling-specific choices, not raw/yacon substitution. | Potential 83 after evidence and contract approval; no Shanghai record implemented in A-B. |
| E: staged integration/release | Verify source-specific scaling, unknown nutrients, count controls, immutable earlier snapshots, log contracts and owner phone/desktop acceptance. Recheck exact-head PR/Preview gates. | Staging acceptance and production release are separate approvals. No automatic merge. |
| Later mixed munggo | Complete all ingredient-energy inputs for the identified pumpkin/shrimp/okra recipe, including additional pork/vegetables, oil, paste and stock if present. A complete batch energy and equal-serving count can suffice; cooked grams are required only for a gram-based reference. | No count promised until evidence/recipe scope passes review. R077 remains its own existing soup. |

## 81-food reconciliation owner staging acceptance - 2026-12-19

The owner reported "81-food reconciliation staging passed" for the supplied review handoff: branch feature/food-followup-munggo, PR #52, head 25e9773bb796db949eb4f3b124b124af1f0e355d and READY Preview dpl_HwjmGD6bwDNB7MYc2AfsKBCXDdzV at the established stable alias. The preceding technical verification recorded all five PR checks passing, 81 compiled food records, corrected G120, separate MEXT reference, unique R077, eight security headers, retained Preview protection and unchanged production/main. This is owner-reported staging acceptance; no additional device/browser, individual test result or new agent-run hosted test is inferred.

The bounded 81-food reconciliation is STAGING OWNER-ACCEPTED. Acceptance documentation is local and uncommitted. Production release remains NOT AUTHORIZED; main/production retain the recorded 76-food baseline until a separately approved release passes fresh gates. Do not merge PR #52, modify Supabase or start Shanghai implementation on this acceptance alone.

Recommended next action: separately approve the 81-food production release (acceptance-document commit/push, mark PR #52 ready, recheck exact-head gates, merge only if they pass, verify production and synchronize main). Then review the serving/piece and published pork/chicken Shanghai estimate contracts as already prioritized; implementation/migrations require their own approval. F8 remains NOT STARTED.

## 81-food production release authorization - 2026-12-19

The owner explicitly approved the 81-food production release: commit/push acceptance documentation, mark PR #52 ready, recheck all exact-head checks, review/branch rules and the accepted runtime, merge only if every gate passes, verify the actual production artifact and synchronize main. This supersedes staging-only limits for this bounded release. Execution is pending at this entry; no successful merge or production acceptance is inferred. No Supabase modification, Shanghai implementation or F8 work is authorized. Keep reference uploads excluded and existing history/provider settings intact.

## 81-food production release verification - 2026-12-19

Acceptance/release-authority commit 8a561e3 passed all five exact-head PR #52 checks, branch/review rules, zero unresolved review threads, accepted-runtime/file-scope checks and a READY exact-source Preview. The owner-approved normal SHA-locked merge completed without bypass as 4665abcf5a1f69eacf395937fa7c56819cd4de37. READY Production dpl_CnGR2ButwHTxjEBwPvTdybznz5dD serves that exact main source at https://caloriecheck.vercel.app/ and the retained old address. All 81 compiled references, reconciled G120, unique R077, unchanged D225 preparation and separate MEXT reference passed artifact verification. Production runtime matches the owner-accepted Preview beyond declared build metadata and the two existing native-GitHub-form environment flags.

Canonical/old-domain root redirects with query preservation, four confirmation/recovery entry pages, callback assets, eight security headers, unchanged logo/public service settings, anonymous Auth health and retained stable Preview/protection passed bounded read-only checks. No email, account, real-token exchange, database write, migration, SMTP/DNS or provider-setting change occurred. No physical-device or signed-in production acceptance is inferred.

Post-merge Security CI 50435006204 and CodeQL 50435006231 passed at the same source: 543 tests passed, zero failures/skips; build, zero-vulnerability dependency audit and credential scan passed. The merged tree exactly matches the approved head. Local main was fast-forwarded to the same origin/main source; existing untracked research uploads/PDFs remain untouched and excluded. Ignored detailed evidence is in .vercel/food-followup/publication/production-verification.json and main-ci-summary.json.

Technical production release is VERIFIED; final owner public smoke is PENDING. These release-verification notes are local/uncommitted for the subsequent reviewed documentation closeout, not a direct main push. Stop before Shanghai implementation and all Supabase changes. The next human check is the short public catalog/log/history checklist in V2_FOOD_FOLLOWUP_STAGING_REVIEW.md. After that, review the separately prioritized Shanghai serving/piece and published-estimate contracts; F8 remains NOT STARTED.

## 81-food final owner production acceptance - 2026-12-19

The owner reported "81-food production checks passed" after the public handoff for released source 4665abcf5a1f69eacf395937fa7c56819cd4de37 at https://caloriecheck.vercel.app/. This completes the human production-acceptance gate within the supplied catalog/log/history checklist. Results are owner-reported; no additional individual test, device/browser coverage or agent-run signed-in testing is inferred. Technical production verification, 543 passing main tests, CodeQL and main synchronization remain recorded above.

The bounded 81-food release is DONE / OWNER-ACCEPTED. Local verification/acceptance notes still await separately approved documentation closeout publication. The owner asks whether generic spring-roll data could represent all Shanghai; that is analysis only, not approval of a universal recipe substitution, a new food record or serving/piece architecture. Shanghai implementation, Supabase changes and F8 remain NOT STARTED.

## Approved Shanghai implementation C/D - local review 2026-12-19

The owner explicitly approved pork, chicken and the related RecipeTin estimate using source-specific pieces/servings, branch creation and local implementation/verification. This resolves the earlier optional third-record decision: the approved local target is **84**, not 83. Branch `feature/shanghai-recipe-estimates` preserves existing uncommitted closeout notes and reference uploads. Production stays 81.

C/D local gates pass: catalog/engine/grouped choices/count UI; immutable evidence and `1.1.0` count snapshots; compatible `1.0.0` history; additive migration tested only in disposable local databases; daily/weekly partial totals and scoped regression evidence. See [local verification](V2_SHANGHAI_LOCAL_VERIFICATION.md).

Remaining E gates, in order: owner local/migration review -> explicit hosted preflight/dry-run/application approval for the shared backend -> separately authorized phase commits/push and exact-source staging checks -> owner phone/desktop staging acceptance -> separately approved production release/public smoke -> F8?F10. Do not publish a count-logging UI before backend compatibility is established. No hosted migration, commit, push, deployment, F8 or unrelated backlog work is authorized by this local phase.

## Shanghai E staging publication checkpoint - 2026-12-19

The owner subsequently explicitly authorized only migration 20261219090000 after backup/checks, followed by reviewed staging-only commits/push. Fresh protected application backup/restore, repeated compatibility/dry run, reviewed migration application/read-back, separate commits ddc5687/65df441, five PR #53 checks and exact-source protected Preview verification passed. Main/public frontend aliases remain at the 81-food release; shared backend supports both legacy and count snapshots. See [the owner staging checklist](V2_SHANGHAI_STAGING_REVIEW.md).

E is now at OWNER STAGING REVIEW. Final handoff documentation receives fresh exact-head checks before delivery. Do not merge/release production until a separate owner approval after staging acceptance. No additional migration or F8 work is authorized.

## Shanghai owner staging acceptance - 2026-12-19

Owner reported "Shanghai staging passed" for the verified f4f866f handoff in draft PR #53. E's human staging gate is complete; release is not yet authorized. The migration is already applied/verified, so no additional SQL is required. Next: separate approval for acceptance-document commit/push, mark PR ready, fresh exact-head/review gates, conditional merge, 84-food production verification and main synchronization, then owner public smoke before F8. Acceptance notes remain local/uncommitted. See [accepted staging record](V2_SHANGHAI_STAGING_REVIEW.md).

## Shanghai production release authorization - 2026-12-19

The owner explicitly approved committing/pushing the staging acceptance documentation, marking PR #53 ready, rechecking every exact-head/review/Preview gate, merging only if all pass, verifying the 84-food production release and synchronizing main, then stopping before F8. This supersedes staging-only publication limits for this bounded release. Execution is pending at this entry; no successful merge or public acceptance is inferred. The existing count migration is already applied/verified; no further SQL, provider change or unrelated work is authorized.

## Shanghai 84-food production technical verification - 2026-12-19

Acceptance/authority commit b8c0633 passed all five exact-head PR #53 checks, branch/review rules, zero unresolved threads, accepted-runtime/file-scope checks and READY exact-source Preview verification. The authorized normal SHA-locked merge completed as 9a38cc1ecfeda56fe37f569635ce48a1293e2bf2. READY Production dpl_3gNFCc6uxMe4vGJJTp7DzfYioczP serves that source at https://caloriecheck.vercel.app/ and the retained old alias, with 84 foods and dataset v2-recipe-demo-2026-12-19.

Exact public source/nutrient values, recipe metadata, runtime equality beyond declared build/native-form flags, old-root query-preserving redirects, callback entry pages/assets, eight headers, unchanged logo/public service configuration, anonymous Auth health and retained Preview protection passed bounded read-only verification. The nine-migration backend and reviewed RPC/RLS/constraint contracts passed read-back. No additional migration, provider change, live email, real-token exchange or hosted test write occurred. No signed-in/physical-device public acceptance is claimed.

Post-merge Security CI 50444139402 passed 555 tests with zero failures/skips, build, zero dependency vulnerabilities and credential scan; CodeQL 50444139337 also passed at that source. Local main was fast-forwarded to origin/main; merged tree equals the approved head and research uploads remain excluded/preserved. See [production evidence](V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

Technical release is VERIFIED; final owner public smoke is PENDING. Post-release closeout notes are local/uncommitted; no new direct main push. Stop before F8 and unrelated work. Owner should perform the short public recipe/log/history checklist and report Shanghai production checks passed or exact issues.

## Shanghai final owner production acceptance - 2026-12-19

Owner reported "Shanghai production checks passed" at released source 9a38cc1. The 84-food release is DONE / OWNER-ACCEPTED; local closeout notes await separately approved documentation publication. F8 remains NOT STARTED. The requested Today hero/header improvement is a separate pending UX review in the synchronized V2_PLAN.md / V2_STATUS.md backlog, not catalog implementation authority. See [final acceptance](V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

## F8 owner staging acceptance and publication authority - 2026-12-22

Owner accepted final 4bf8898 staging and explicitly approved acceptance-document publication, fresh-gated PR #60 merge, production/default-branch documents/template verification and main synchronization. This supersedes the earlier staging-only restrictions for F8. Execution/verification pending at this entry; stop before F9. No runtime/backend/provider or redesign changes. See V2_F8_CONTRIBUTION_REVIEW.md.

## F9 owner staging acceptance - 2026-12-22

Owner reported F9 staging passed for final handoff e06373756cda594e1112a9fbd28cb900e9dd057b and READY protected Preview dpl_C4zApFAQKzoNmpXhQbcpGHwStQVe in draft PR #61. All five exact-head checks and stable-alias/content/configuration verification had passed before handoff. This records owner acceptance of the supplied guide/unchanged-app checklist; no additional device, individual result or new agent-run hosted test is inferred.

F9 is OWNER STAGING ACCEPTED, not DONE or main-published. Acceptance notes remain local/uncommitted. Production publication requires separate explicit approval, fresh gates and post-merge/default-branch verification. No commit/push, merge, deployment, redesign or F10 action is authorized by this acceptance. See V2_F9_TESTER_GUIDE_REVIEW.md.

## F9 publication approval - 2026-12-22

Owner explicitly approved acceptance-document commit/push, marking PR #61 ready, fresh exact-head/review/Preview gates, conditional normal merge, production/default-branch README verification and main synchronization, then stopping before the redesign. This supersedes the earlier staging-only restrictions for the bounded F9 publication. Execution/verification pending at this entry; no successful release inferred. No runtime/backend/provider/data/redesign/F10 action authorized. See V2_F9_TESTER_GUIDE_REVIEW.md.
