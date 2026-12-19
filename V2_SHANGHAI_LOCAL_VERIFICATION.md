# Shanghai recipe estimates — local implementation review

**Date:** 2026-12-19 (Asia/Manila).
**Status:** LOCAL IMPLEMENTATION VERIFIED / HUMAN REVIEW REQUIRED. No hosted migration, commit, push or deployment.
**Branch:** `feature/shanghai-recipe-estimates`, created from `main` at `4665abcf5a1f69eacf395937fa7c56819cd4de37`.
**Authority:** Owner approved pork, chicken and the related RecipeTin estimate using source-specific pieces/servings, branch creation, local implementation and verification. Existing uncommitted closeout/planning notes and reference uploads were preserved.
**Counts:** Production remains 81. Local candidate is **84**, dataset `v2-recipe-demo-2026-12-19`. Frozen V2 scope and target calculations are unchanged.

## Implemented

| Reference | Nutrition basis | Supported relation | Energy |
| --- | --- | --- | --- |
| [Ajinomoto pork Shanghai](https://www.cookmunitybyajinomoto.com/recipes/lumpiang-shanghai/) | 2 source-specific pieces | 1 recipe serving = 2 pieces | 261 kcal/serving; 130.5 kcal/piece |
| [Panlasang Pinoy chicken lumpia](https://panlasangpinoy.com/chicken-lumpia/) | 1 recipe serving | Approximately 5 rolls/serving | 241 kcal/serving; approximately 48.2 kcal/piece |
| [RecipeTin pork/vegetable spring roll](https://www.recipetineats.com/spring-rolls/) | 1 larger Chinese-style roll | 1 recipe serving = 1 source-specific roll | 176 kcal/roll; calories only |

Values are publisher estimates accepted by the owner, not independent laboratory measurements or a universal Shanghai profile. The pork panel's high fat value is preserved and explicitly disclosed. Pork sugars and all six unverified RecipeTin nutrients remain null. RecipeTin's absorbed-oil assumption is attributed to that publisher and is not transferred to Shanghai. Full numeric evidence is in [the source fixture](tests/fixtures/shanghai-source-evidence.json) and [approved source review](V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md).

- Generic Shanghai/spring-roll searches show ordered **Filipino Shanghai** and **related spring-roll** groups. Explicit choice remains required even for a single filling-specific option. Word order may vary without discarding any token. Unknown ingredients, exclusions and preparations remain unsupported.
- Amount/unit survive selection. Count foods accept fractional pieces and servings; serving steppers use quarters. Existing whole-piece controller behavior for legacy foods is preserved. Count foods reject grams, cups, mL and invented size descriptors.
- Source, serving definitions, approximate chicken portions and estimate labels are visible. Detailed limitations remain in the nutrition-source disclosure. No raw R064, yacon R103 or Japanese placeholder is inserted.
- New count snapshots use `1.1.0`; existing mass/volume snapshots remain `1.0.0`. Evidence, reference values and conversion metadata are captured and immutable during edits. History never looks up current food facts.
- Daily entries show an estimate note; daily/weekly calorie totals include known energy while unavailable nutrients remain unavailable or partial. No rice or sauce is logged automatically.

## Database candidate — review before any hosted action

[20261219090000_add_recipe_count_references.sql](supabase/migrations/20261219090000_add_recipe_count_references.sql) is an additive migration candidate. It expands entered/normalized unit checks, validates native count references and snapshot arithmetic, and replaces the existing create/update RPC bodies without changing signatures, ownership, grants or idempotency. Existing payload ceilings, finite constraints and RLS remain in force. Count evidence is included in the immutable food snapshot; snapshot-version downgrades on edit are rejected. A private validator is not executable by anonymous/authenticated clients.

The migration was applied **only in disposable databases inside local Docker**, then those databases were removed. No developer database reset, real-user row export, hosted access or provider change occurred. The browser build must not be published as a fully working count-logging feature before the separately approved backend compatibility/application gate. Preview currently shares the hosted backend with production; a hosted migration would affect that shared database and requires explicit approval.

## Verification

| Check | Actual result |
| --- | --- |
| Catalog validation | 84 valid records; original 81 facts protected by an independent pre-change fixture (only active dataset tag excluded) |
| Node regression suite | 555 passed; 0 failed/skipped |
| Full local application-schema replay | 9 migrations; 13 pgTAP suites; 279 checks passed, including 45 new count/snapshot checks |
| Catalog persistence against disposable PostgreSQL | All 84 saved, retried idempotently and edited from captured snapshots; all seven scalars/nulls checked; historical dates preserved; target history unchanged |
| Real calculator browser/controller | Chrome 159.0.8154.110; 320/390/768/1280 widths; grouped choices, keyboard selection, amount retention, fractions, quarter-serving controls, incompatible units, Edit Search and null nutrition |
| Accessibility/overflow | No axe violations in tested calculator states; no page horizontal overflow at those widths |
| Existing ingredient UI regression | Munggo, G120 zeros/sodium, D225, separate MEXT reference and unsupported mixed-recipe paths passed at all four widths |
| Full `npm.cmd run check` | Passed: catalog, 555 tests, production build, 0 dependency vulnerabilities and credential scan (284 source/build files, including untracked text files) |
| Hosted/physical-device acceptance | NOT RUN; not authorized by this local phase |

Browser runs block external requests and use synthetic visibility, not hosted Auth. Database tests use synthetic local identities. Neither proves phone, screen-reader, email or deployed acceptance. Ignored detailed outputs/screenshots are under `.vercel/shanghai/` and `.vercel/shanghai-*.txt`.

## Changed-file manifest

- Catalog: `data/foods.js`, `catalog-schema.js`, `catalog-validator.js`, `search-rules.js`; new `recipe-estimates.js`, `shanghai-discovery.js` under `data/foods/`.
- Engine/controller: new `js/count-reference.js`; `js/food-search.js`, `serving-converter.js`, `nutrition-calculator.js`, `app.js`.
- Rendering/history: `js/ui.js`, `js/dashboard/daily-view.js`, `js/logs/food-log-mapper.js`, `food-log-editor.js`, `css/primary-flows.css`. Existing log-service/dashboard queries already carry the required strings and JSON; no API parameter change.
- Persistence: one new additive migration and `supabase/tests/database/recipe_count_snapshots.test.sql`; no old migration edited.
- Tests: new `tests/shanghai-estimates.test.js`, independent pre-Shanghai 81-record and recipe-source fixtures, `tests/integration/shanghai-browser.mjs`, `recipe-catalog-persistence.mjs`; existing catalog/follow-up tests and browser/persistence/replay harnesses updated for the explicitly approved new scope. Historical matching matrices and 76-record fingerprints are preserved.
- Documentation: this report, source/contract review, `V2_DATA_CONTRACTS.md`, `V2_DECISIONS.md`, `V2_FOOD_CATALOG_PLAN.md`, `V2_FOOD_SOURCE_MATRIX.md`, `V2_PLAN.md`, `V2_STATUS.md`, `FOOD_CATALOG.md`, `README.md`, `TESTING.md`. Existing `V2_FOOD_FOLLOWUP_STAGING_REVIEW.md` closeout edits are preserved.
- Untracked research reports/PDFs remain untouched and unpublished.

## Human review and next gates

1. Review the three portion definitions, estimate/unknown wording and grouped choices. Local screenshots: [choices](.vercel/shanghai/browser/choices-390.png), [pork](.vercel/shanghai/browser/pork-390.png), [related recipe](.vercel/shanghai/browser/related-390.png).
2. Review the additive migration and the local verification evidence above. Current staged/public websites still serve the earlier code.
3. After approval, authorize a hosted compatibility preflight/dry run separately; apply only the reviewed migration if those gates pass. Back up/preserve existing data and stop on incompatible deployed schema. No hosted action has been performed in this phase.
4. Separately authorize reviewed phase commits/push and staging-only publication; verify exact-source PR/Preview checks and owner phone/desktop logging/history acceptance.
5. Production release and final production smoke require another explicit approval. Then continue the separately planned F8–F10 community work.

No automatic continuation. Edit-food/Back, custom calorie target, dark mode, meal categories, unsupported mixed munggo and community contributions remain separate pending scopes.

Recommended eventual commit message: `feat: add source-specific Shanghai recipe estimates`. No commit was created.

## Subsequent owner review and hosted read-only gate

The owner approved proceeding after this local handoff. Hosted compatibility preflight and migration dry run subsequently passed; see [the exact results and remaining application/publication approval](V2_SHANGHAI_HOSTED_PREFLIGHT.md). The nine-migration/all-84 local evidence above remains local evidence. Hosted schema application, commit/push and deployment have not occurred.

The owner subsequently explicitly authorized the reviewed migration and staging-only publication. The fresh protected application backup/local restore, repeated compatibility checks, application of only `20261219090000` and hosted read-back passed. This supersedes the earlier not-applied checkpoint above. Staging publication/owner acceptance remain separate from any production frontend release; see [current hosted results](V2_SHANGHAI_HOSTED_PREFLIGHT.md).
