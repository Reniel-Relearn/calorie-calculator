# V2-F2 - Catalog Architecture and Validation Foundation

**Date:** 2026-12-16 (Asia/Manila).
**Status:** OWNER-APPROVED 2026-12-16. This report preserves F2's 11-food checkpoint; later F3 implementation/review is in [V2_F3_CATALOG_REVIEW.md](V2_F3_CATALOG_REVIEW.md).
**F1 acceptance:** The owner approved the reconciled source review before this phase: 76 total foods, five original candidates deferred, Banana Lakatan included, grams-only additions, five partial-nutrient entries and indexed-source limitations.
**Historical F2 boundary:** At that checkpoint the application contained the original **11 records**, dataset `v1-demo-2026-09-25`. No new nutrient record, migration, provider configuration, UI or production release is included.

## 1. Implemented structure

| File | Responsibility |
| --- | --- |
| [data/foods.js](../../data/foods.js) | Stable facade exporting `foods`, `NUTRIENT_FIELDS`, `NUTRITION_DATASET_VERSION` and `validateFoodDataset` |
| [data/foods/legacy-v1.js](../../data/foods/legacy-v1.js) | All original record blocks, unchanged and in their original order |
| [data/foods/freeze-catalog.js](../../data/foods/freeze-catalog.js) | Recursive immutability for catalog-owned objects, aliases, nutrients and conversions |
| [data/foods/catalog-schema.js](../../data/foods/catalog-schema.js) | Nutrient fields, current/legacy dataset versions, provenance schema version, legacy IDs and explicit collision allowlist |
| [data/foods/catalog-validator.js](../../data/foods/catalog-validator.js) | Non-mutating structural/provenance/serving/version/collision validation |
| [js/search-normalization.js](../../js/search-normalization.js) | Existing matcher normalization extracted unchanged and shared with validation |
| [js/food-search.js](../../js/food-search.js) | Imports shared normalization; retains matching precedence, filters and result ordering |
| [scripts/validate-food-catalog.mjs](../../scripts/validate-food-catalog.mjs) | Failing CLI gate for invalid catalog data |
| [tests/food-catalog.test.js](../../tests/food-catalog.test.js) | Frozen-record, calculator-compatibility, immutability and malformed-data regressions |
| [tests/fixtures/catalog-v1-baseline.json](../../tests/fixtures/catalog-v1-baseline.json) | Pre-refactor SHA-256 fingerprints from frozen main: 11 records and eight calculator outcomes |

Category modules will be created with their actual reviewed records during F3. No empty modules or substitute foods were created. The facade will append those modules after the unchanged legacy records, preserving their order. Expected category paths remain `staples.js`, `proteins.js`, `prepared-foods.js`, `produce.js` and `snacks.js` under `data/foods/`.

## 2. Validation contract

- Unique stable lowercase hyphenated IDs; non-empty searchable names/aliases and explicit preparation.
- Compatible solid/mass/g or liquid/volume/ml references; positive finite amounts; consistent legacy reference weights.
- Exactly seven nutrient keys with finite non-negative values or explicit `null`; calories must be present because logging requires them. No coercion of strings/missing values, no arbitrary serving ceiling and no missing-to-zero conversion.
- Canonical, unique supported units. Required direct grams/mL path; additional mass units need a food-specific conversion or descriptor. No generic density or unsupported liquid conversion.
- Positive finite conversion/descriptor amounts, supported descriptor units and source references. Preserve existing milk/juice derivation and measurement-provenance checks.
- Demo source type, source organization/reference/ID/description and HTTPS source URL without embedded credentials.
- New IDs require a new dataset version plus provenance schema `1.0.0`; original records retain their existing fields exactly. Structural validation does not prove scientific accuracy, source authenticity, permission or actual source access.

### New-record provenance for F3

Each new record requires `catalogProvenance` with:

| Field | Requirement |
| --- | --- |
| `schemaVersion` | `1.0.0` |
| `datasetVersion` | Exact current facade dataset version; F3 changes it before adding records |
| `accessedOn` | Real calendar date, `YYYY-MM-DD` |
| `accessMethod` | `direct-source` or `indexed-official-text`; never relabel indexed evidence as a direct download |
| `sourceVersion` | Actual report/database edition, distinct from the application dataset version |
| `referenceBasis` | Exact source basis, including edible-portion/prepared-state limits |
| `citation` | Full source attribution |
| `usageScope` | Actual reuse boundary; FNRI remains the supplied non-commercial attributed scope |
| `limitations` | Non-empty list describing evidence, preparation and serving limitations |

Keep existing flat source fields too: application views and stored snapshots already use them. In F3, `sourceReference` must include the source ID/basis and citation/access qualifications needed in the existing snapshot; the nested catalog metadata is not automatically persisted by the current mapper. No snapshot schema or database change was made in F2.

### Exact-phrase collisions

Collision checks use the same NFKC/case/punctuation/plural normalization as matching. Accidental cross-record exact collisions fail. An intentional collision requires an exact normalized `phrase`, the exact participating `foodIds`, and a non-empty review `reason` in `INTENTIONAL_ALIAS_COLLISIONS`. Missing, stale, mismatched or duplicate allowances fail. The current allowlist is empty.

This checks normalized full names/aliases; token ambiguity and preparation-stripped matching still require F3/F4 behavioral checks. The generic Banana exact match remains valid; cultivar-qualified Lakatan must remain distinct. Validation does not silently select a preparation or change search precedence.

## 3. Verification

Run:

```powershell
npm.cmd run catalog:validate
npm.cmd run check
```

The existing GitHub Security CI runs `npm test`, which includes the actual catalog-validity/fingerprint tests, followed by build and credential scan. The local `check` command also runs the explicit catalog CLI first. No dependency, lockfile or workflow change is needed for this gate.

Results before documentation closeout:

- Catalog CLI: PASS, **11 records**, unchanged dataset version.
- Node suite: **207 passed**, zero failed/skipped; includes **42 new catalog tests** alongside the existing 165 tests.
- Original record values/order: all **11 fingerprints match**. The original source record block was moved without editing its contents.
- Original calculator behavior: **eight fingerprints match** against the original 11-food subset, including grams, cups, mL, descriptors and ambiguous chicken. Future added choices are tested separately; these baseline fingerprints are not silently regenerated to accommodate regressions.
- Build: PASS, **118 modules**. Main app module 362.20 kB / 96.38 kB gzip versus 361.83 kB / 96.30 kB gzip at F1; roughly 0.08 kB gzip growth. These are build output sizes, not phone performance measurements.
- Dependency audit: zero vulnerabilities. No install or upgrade.
- Credential-pattern scan: PASS, **226 tracked/build files** before the review documents; final scan passed for **227 files**. Documentation checks passed for **12 documents / 99 local links / zero missing**, all **125 source-matrix table rows preserved**, matching tracker footers, unchanged original record block and scoped whitespace checks. No unresolved merge entries. See `V2_STATUS.md`.

No hosted signup/email/CAPTCHA test, database reset, hosted mutation, fresh source retrieval, physical-phone review or new deployment was performed. The unchanged screenshot/PDF exclusions and pending prepared-merge state remain in effect. F2 application edits are additional uncommitted changes relative to that prepared merge; the whole working tree no longer equals main because this phase implements the catalog foundation.

## 4. Historical F2 review handoff - now accepted

The owner completed this approval and authorized F3. The sequence below records that checkpoint; F3/F4 were subsequently accepted and local F5 passed. Current staging-only publication authorization and remaining human acceptance are tracked in [F5](V2_F5_STAGING_VERIFICATION.md).

1. Review this report, facade/schema/validator and regression evidence. There is no new visual layout or expanded food list to test on a phone yet.
2. If accepted, say **Approve F2. Proceed with V2-F3 reviewed food batches.** This approves the foundation and permits the 65 accepted additions in three tested batches: 25 staples/proteins, 29 prepared foods/produce (including Lakatan), and 11 breakfast/snack/dessert foods. Stop for F3 review before F4.
3. Separately authorize commit/push when ready. The earlier synchronization merge is still prepared and uncommitted; do not pop its safety stash or start another merge. Recommend separate synchronization/F1 and F2 commits when publication is authorized, preserving the phase boundaries. No commit/push/merge-to-main or deployment is inferred from F2 approval.
4. After F3 acceptance: F4 matching/servings, then F5 integrated/local database/phone-preview review. Required PR checks and explicit release approval precede catalog publication.
5. Domain correction, request/bug intake, contributor guidance and community testers follow the catalog release in the overall checklist.

**Recommended F2 commit message:** `Modularize and validate the demo food catalog`
