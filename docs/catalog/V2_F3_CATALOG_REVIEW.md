# V2-F3 - Reviewed Filipino Food Additions and Banana Choices

**Date:** 2026-12-16 (Asia/Manila).
**Status:** OWNER-APPROVED 2026-12-16. This report preserves F3 evidence; F4 results/review are in [V2_F4_MATCHING_SERVING_VERIFICATION.md](V2_F4_MATCHING_SERVING_VERIFICATION.md). F4 is now owner-approved and F5 local verification passed; current publication/acceptance is tracked in [F5](V2_F5_STAGING_VERIFICATION.md).
**Authority:** Owner approved F2, all 65 additions and the revised F3 banana-family scope; no commit, push or deployment.

## 1. What changed

The authoritative [catalog facade](../../data/foods.js) now exports **76 records: 11 unchanged originals + 65 additions**, version `v2-filipino-demo-2026-12-16`.

| Batch | New records | Cumulative total | Files |
| --- | ---: | ---: | --- |
| Staples / proteins | 25 | 36 | [staples](../../data/foods/staples.js), [proteins](../../data/foods/proteins.js) |
| Prepared foods / produce, including Lakatan | 29 | 65 | [prepared foods](../../data/foods/prepared-foods.js), [produce](../../data/foods/produce.js) |
| Snacks / desserts | 11 | 76 | [snacks](../../data/foods/snacks.js) |

**Full readable list, all nutrient values and exercised search examples:** [FOOD_CATALOG.md](FOOD_CATALOG.md).

Each addition is a direct approved source record, per 100 g edible portion, supporting grams only. No cup, piece, bowl, plate, stick, density or size conversion was invented. Five partial entries retain unavailable fields as null; reported zeros remain numeric zero. All 11 original object fingerprints, values, aliases, conversions and ordering remain unchanged. No recipe, branded/restaurant food, remote search, database migration, account or target change.

Six new labels use **Boiled** rather than the candidate inventory's **Cooked**: purple glutinous rice and sotanghon/bihon/misua/miki/spaghetti noodles. This states their sourced preparation and makes their displayed names work with the existing strict preparation filter. The historical matrix rows and stable IDs are retained. No generalized cooked-to-boiled inference was added.

## 2. Source transcription and attribution

All 65 source observations were reproduced from indexed official FNRI report/category text during F3 and compared field by field with the approved [F1 source table](V2_F1_SOURCE_REVALIDATION.md). Numeric facts, exact source IDs/descriptions and URLs are retained in [transcription evidence](../../tests/fixtures/filipino-source-evidence.json); tests compare all seven fields against both that evidence and the F1 table. Category E supplies the exact E011 Lakatan and E089 Atis identity/nutrient sections. No source image or complete PDF is included.

Access date: 2026-12-16. Report edition: PhilFCT Release 1 December 2019. This remains indexed evidence; direct origin/PDF retrieval was not successful and freshness beyond that edition is not established. The owner accepted this limitation. FNRI's supplied reply permits non-commercial use with citation/attribution; commercial reuse, endorsement and an unrestricted open-data license are not inferred.

The shared [record helper](../../data/foods/philfct-record.js) retains FNRI's full recommended citation, access method/date, source edition, reference basis and record limitations in catalog provenance. Existing hosted logs constrain source_reference to 240 characters. Therefore the unchanged log mapper captures a compact attributed citation with source ID, 100 g basis, grams-only path, source edition, indexed access date, non-commercial scope and library URL; the exact report URL/description remain in the existing source snapshot. The full citation stays in catalog metadata, the source review and FOOD_CATALOG. No snapshot-schema/database change or historical-log rewrite was needed. Validation rejects references over that existing limit.

Five deferrals remain: G132 Boiled Squid, D074 Boiled Eggplant, F215 Beef Jerky/Tapa, F245 Pork Tocino, F257 Pork Longganisa. All 125 original source-matrix table rows and the 12 client requests remain preserved. Generic munggo is not replaced with the shrimp dish; generic fried rice is not claimed to be a garlic-specific recipe. Source-reported unusual values, including F007 carbohydrate, are transcribed rather than silently corrected or recalculated.

## 3. Approved banana matching exception

[ADR-040](../engineering/V2_DECISIONS.md) supersedes automatic generic Banana selection only within the approved scope.

- `banana`, plural bananas and `saging`, with or without grams, offer the supported raw generic/unspecified, Saba and Lakatan records.
- The existing accessible choice buttons show variety plus preparation. Family metadata lives separately in [food-families.js](../../data/foods/food-families.js), preserving original food objects.
- Explicit `regular banana`, `generic banana`, `saba banana`, `banana saba`, `lakatan`, `lacatan` and equivalent supported family aliases resolve exactly.
- Selection keeps entered quantity/unit/descriptor. Without an amount it asks for one. Unsupported Saba/Lakatan piece/size conversions remain invalid; the original generic medium descriptor still works after explicit selection.
- Unsupported Latundan, Senorita, dried/boiled/plain fried banana are not fabricated. **Turon remains a separate sweetened wrapped dish**, never a replacement for plain fried banana.
- Existing controller explicit-save behavior remains; choosing/calculating a food does not automatically log it. No tree navigation, autocomplete, fuzzy matching or broad matcher refactor.

Legacy test fixtures remain intact. Seven captured calculator outcomes still match; the eighth, unqualified medium Banana, intentionally becomes a choice under ADR-040. Tests explicitly assert that exception instead of regenerating old fingerprints. Tests of unrelated log operations now request regular banana to retain their original explicit-food intent. Integration scripts were adjusted for that query but are not claimed as executed in F3.

## 4. Verification

- Catalog validation passed at cumulative totals **36, 65 and 76**. Final regression cases replay each batch subset and calculate every new display name at 100 g.
- Final `npm.cmd run check`: **282 Node tests passed**, zero failed/skipped. This includes 74 new F3 cases plus the added source-reference limit case, over F2's 207-test checkpoint. Initial 278-test check also passed before the final batch-replay/reference-limit cases.
- Per-addition tests cover exact source/F1 transcription, null/zero preservation, 25/100/150/10,000 g scaling, rejected cups/pieces/mL, existing log-command mapping, dataset attribution and nonmutation. This is local mapper compatibility, not hosted RPC acceptance.
- Original 11 record hashes match the frozen fixture. Current catalog and nested metadata are immutable; exact normalized alias validation reports no unreviewed full-phrase collisions.
- Chrome 159.0.8154.60 local presentation/controller check: widths 320/390/768/1280, three labeled choices, initial choice focus, keyboard selection of Lakatan, retained 150 g, no horizontal overflow, partial nutrient message and unsupported fried-banana state. Zero external requests or page errors. Synthetic shell bypasses Auth for rendering only; it does not test protected access. [Reproducible smoke script](../../tests/integration/catalog-f3-review.mjs); ignored captures/report under .vercel/catalog-f3-review/.
- Final production build passed: **125 modules**, main JS **388.71 kB / 102.40 kB gzip**. About 6.02 kB gzip above F2; no new dependencies. npm audit: **zero vulnerabilities**. Final credential-pattern scan: **PASS, 239 source/build paths**.
- Documentation/hygiene: **14 current documents, 140 local links, zero missing**; matching operational end checklists; **125 historical source-matrix table rows unchanged**; whitespace clean against origin/main, no unresolved merge entries. The two reference PDF hashes remain unchanged and neither PDF nor third-party screenshot is staged.
- Initial sandbox test attempt could not spawn workers (EPERM). Permitted rerun executed actual tests. Four initially incomplete evidence-description fields were corrected from fresh official indexed reports; test expectations were not weakened. The first isolated browser harness kept an ancestor hidden; exposing only its synthetic shell fixed that test setup.

No local database/pgTAP run, authenticated integration, remote write, hosted email/CAPTCHA, staging/production deployment, physical-phone or cross-browser pass is claimed. Those gates remain in F4/F5. Source validation does not guarantee medical accuracy, exhaustive coverage or commercial rights.

## 5. Files and Git boundary

F3 adds five data categories, source/provenance helper, family metadata, source-evidence fixture, source/scaling/family tests, bounded UI smoke, this report and the full readable catalog. It updates the facade/version, source-reference length gate, matcher/choice descriptions, explicitly affected generic-banana tests, and current architecture/testing/plan/status/research documentation. F2 foundation files and prepared frozen-main synchronization remain in the same uncommitted working tree.

The merge from origin/main remains prepared and uncommitted; HEAD remains 9b4d37a. Many staged files are the frozen-main import relative to the old branch HEAD. Review intended changes against origin/main. No new staging, commit, push, PR update, merge or deployment was performed. The existing safety stash is retained; do not pop it or start another merge. Ignored third-party screenshots and the two untracked reference PDFs remain excluded and unchanged.

## 6. Historical F3 review handoff - now accepted

The owner completed F3 acceptance and authorized F4. The sequence below records that checkpoint; current next action is F4 review before F5. No Git publication is authorized.

1. Review [the complete 76-food list](FOOD_CATALOG.md), especially foods/preparations, grams-only examples, null values, five deferrals and indexed/non-commercial source limits.
2. Review banana behavior above: broad query asks for a choice; varieties/preparations stay distinct; no unsupported conversion or Turon substitution.
3. If accepted, say **Approve F3. Proceed with V2-F4 matching and serving verification. Do not commit, push or deploy yet.** F4 then verifies the wider Filipino/English alias, ambiguity, preparation and serving matrix, reports gaps and stops for its own review. F5 follows only after its approval.
4. Publication is separate. This checkpoint has no new deployed review URL. Commit/push requires explicit authorization; catalog release waits for F4/F5 and controlled phone/desktop acceptance. Domain correction, request intake, community contributions and tester sharing remain later steps.

Recommended future F3 commit subject: **Add sourced Filipino foods and banana-family choices**. Preserve the separate synchronization/F2/batch history when an explicit Git-publication instruction is given.
