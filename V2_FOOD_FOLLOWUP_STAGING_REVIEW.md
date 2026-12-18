# Food follow-up - implementation and staging review

**Date:** 2026-12-18 (Asia/Manila).
**Status:** LOCAL CANDIDATE VERIFIED; staging publication is approved for source-backed records; unsourced recipes remain deferred. No production approval.
**Branch:** feature/food-followup-munggo.
**Authority:** Owner approved the bounded food/source/matching follow-up through staging review. Confirmation UX, dark mode, meal categories and direct past-date logging remain separate; F8 is NOT STARTED.

## Candidate scope

80 records = all previous 76, plus four source-backed reference records. Dataset v2-filipino-demo-2026-12-18. The earlier 76-food facts, aliases, serving metadata and provenance are fingerprint-protected, excluding only the active catalog datasetVersion tag. Existing saved snapshots are never rewritten.

| New identity / source | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Boiled green mung beans / [C028](https://i.fnri.dost.gov.ph/fct/library/report/3238) | 155 | 11 | 27.1 | 0.3 | 11.1 | 2.9 | 3 |
| Boiled okra / [D140](https://i.fnri.dost.gov.ph/fct/library/report/3419) | 30 | 1 | 6.1 | 0.2 | 2.6 | 2.5 | 6 |
| Boiled suwahe shrimp / [G120](https://i.fnri.dost.gov.ph/fct/library/report/4100) | 84 | 18.2 | 1.9 | 0.4 | null | null | null |
| Kalabasa squash, preparation unspecified / [D225](https://i.fnri.dost.gov.ph/fct/library/report/3504) | 68 | 1.2 | 15.3 | 0.2 | 1.6 | 5.1 | 8 |

Every value is per 100 g edible portion. All four accept grams only. G120's fiber/sugar/sodium were not verified in the accessible extract and remain unavailable, not zero; no claim is made that the original table itself omits them. D225's description does not establish a cooking method, so neither raw nor cooked is asserted. The app labels that limitation in its food name and rejects boiled/fried kalabasa requests. Do not use shell-on shrimp weight or infer pieces/cups.

Official indexed/cached report text was read on 2026-12-18; successful live-origin access is not asserted. Earlier December-16 evidence/citations remain unchanged. Full new transcription is in [source evidence](tests/fixtures/followup-source-evidence.json); original release records are protected by [fingerprints](tests/fixtures/catalog-2026-12-16-baseline.json). FNRI's existing non-commercial attribution scope remains.

## Matching and honest availability

- Mungo/munggo/monggo/mongo ask for a supported dish/bean choice. Ginisang/soup queries show only the shrimp-containing reference soup and still require explicit choice; no universal munggo calories.
- Qualified shrimp-dish spellings and hipon aliases use the existing R077 record. Extra pumpkin, okra, pork, tinapa, meat-free or other unsupported recipe terms are never discarded to force a match.
- Bare okra, shrimp/hipon and pumpkin/kalabasa require explicit preparation/species/reference selection. Explicit boiled okra or boiled green beans can match their exact sourced record. Generic boiled shrimp still requires species confirmation.
- Shanghai remains unavailable because ordinary fried Shanghai nutrition is not verified. The existing food-request action remains available. R064 is uncooked and R103 contains yacon; neither is silently substituted.
- The specific pumpkin/shrimp/okra munggo recipe and other mixed variants remain source-review candidates. Recipe pages establish identity only; there is no recipe engine, assumed cooking yield, frying-oil estimate or guessed calorie profile.
- Only five historical F4 NOT_FOUND expectations change to explicit family choices. The historical matrix stays intact; scoped [overrides](tests/fixtures/followup-matching-overrides.json) identify each reviewed difference. All other preparation/legacy/null protections remain.

## Verification

- Full local check: 537 tests passed, zero failed/skipped; 80-food validation; 130-module build; dependency audit zero vulnerabilities; credential-pattern scan passed.
- The initial run found an old partial-record count assumption (5). The corrected assertion explicitly names the prior five plus G120 and retains all unavailable/partial summary checks; no nulls are converted to zero.
- Chrome 159.0.8154.110 at 320/390/768/1280: real calculator/controller, keyboard family selection, quantity retention, spelling aliases, explicit single-choice confirmation, unavailable fields, unspecified squash label, unsupported recipe requests and unsupported cups passed. No page overflow, automated axe violations, page errors or external requests. Synthetic app visibility; no hosted Auth/account acceptance is inferred.
- Docker/local Supabase only: create/reload/retry/edit/delete passed for all 80 foods. Synthetic logs preserve 11 V1 snapshots, 65 earlier catalog-version snapshots and four new-version snapshots. Six partial records retained nulls; target history and catalog objects unchanged; disposable local account/logs cleaned up.
- Docker initially was stopped. After starting it, CLI status synthesized port 55321 while the existing healthy local container actually mapped 56321. The first persistence attempt failed before creating an account. Only the ignored test URL was aligned with the actual loopback port; root configuration and hosted projects were not changed. The corrected run passed.
- Whitespace/link checks and exact-head PR/Preview checks must pass before staging handoff. Raw diagnostics and local credentials stay ignored under .vercel/; no PDFs or third-party screenshots are included.

## Publication and review gate

The owner approved proceeding through staging review after the source-backed plan explicitly separated verified records from unsourced recipes. Proceed on that existing authority. An optional subset-vs-hold question remains available for steering; no unsubmitted choice is treated as approval or as permission to invent nutrition.

Under that staging approval: commit the planning/release-acceptance notes separately from the food/matching implementation, push this branch only, open a draft PR, verify all checks and an exact-source Preview, and update only the established stable staging alias. Keep main/production at 945cbdc. No migration, SMTP/DNS, hostnames or production deployment is required. No F8 work.

### Owner staging checklist

1. At the stable Preview, submit 150g mungo. Verify two choices, then choose plain boiled green beans and confirm the entered quantity is retained.
2. Submit 100g ginisang monggo. Verify the choice is clearly the shrimp-containing source recipe; selecting it is explicit even if only one dish is available.
3. Submit 100g ginisang mungo with shrimp and 100g boiled okra. Verify exact supported results.
4. Submit 100g shrimp. Choose the named boiled suwahe record; verify fiber/sugar/sodium are unavailable rather than zero. Use edible flesh weight only.
5. Submit 100g kalabasa. Verify Preparation Unspecified is visible; do not use it as a boiled-squash estimate.
6. Shanghai, boiled kalabasa and the exact pumpkin/shrimp/okra munggo request must remain unavailable/requestable. Confirm there is no guessed recipe or cooking substitution.
7. Save a controlled supported entry, verify Today/Week and Edit, then remove only that test entry. Confirm earlier history remains readable. Preview shares the existing hosted backend; use your own account and avoid destructive or load tests.
8. Check the phone layout and ordinary login. Report acceptance or specific issues. Production merge/release needs separate approval.
