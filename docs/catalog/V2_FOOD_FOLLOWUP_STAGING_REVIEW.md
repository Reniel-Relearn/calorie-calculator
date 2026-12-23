# Food follow-up - implementation and staging review

**Date:** 2026-12-18 (Asia/Manila).
**Status:** 81-food release DONE / OWNER-ACCEPTED 2026-12-19 at 4665abc. Local verification/acceptance notes await reviewed documentation closeout.
**Branch:** feature/food-followup-munggo.
**Authority:** Owner approved the bounded food/source/matching follow-up through staging review. Confirmation UX, dark mode, meal categories and direct past-date logging remain separate; F8 is NOT STARTED.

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

### Final owner public checklist

At https://caloriecheck.vercel.app/:

1. With your existing account, analyze 100g munggo and confirm supported choices. Check 100g shrimp (suwahe: fiber 0 g, sugar 0 g, sodium 94 mg) and 100g boiled kalabasa (explicit Japan Reference: 80 kcal, sugar unavailable).
2. Save one controlled supported entry; check Today/Week, edit/remove only that test entry and confirm prior history remains readable. No new signup or email test is required by this data-only release.
3. Report **81-food production checks passed**, or the exact issue. Shanghai remains deferred until its separate contract/estimate review; no Shanghai calculation is expected in this release.

## 81-food final owner production acceptance - 2026-12-19

The owner reported "81-food production checks passed" after the public handoff for released source 4665abcf5a1f69eacf395937fa7c56819cd4de37 at https://caloriecheck.vercel.app/. This completes the human production-acceptance gate within the supplied catalog/log/history checklist. Results are owner-reported; no additional individual test, device/browser coverage or agent-run signed-in testing is inferred. Technical production verification, 543 passing main tests, CodeQL and main synchronization remain recorded above.

The bounded 81-food release is DONE / OWNER-ACCEPTED. Local verification/acceptance notes still await separately approved documentation closeout publication. The owner asks whether generic spring-roll data could represent all Shanghai; that is analysis only, not approval of a universal recipe substitution, a new food record or serving/piece architecture. Shanghai implementation, Supabase changes and F8 remain NOT STARTED.

## Current approved reconciliation - supersedes the 80-food hold below

Owner approved the immediate data-only audit findings and separate MEXT 06049 addition on 2026-12-18. This unblocks the bounded 81-food staging candidate; the former all-recipes hold is historical. Production remains 76 foods at main 945cbdc. Dataset: `v2-filipino-demo-2026-12-18-r2`. No Supabase, migration, SMTP, routing or production changes are included.

### Reconciled source facts (per 100 g edible portion, grams only)

| Record | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| C028 boiled green mung beans | 155 | 11 | 27.1 | 0.3 | 11.1 | 2.9 | 3 |
| D140 boiled okra | 30 | 1 | 6.1 | 0.2 | 2.6 | 2.5 | 6 |
| G120 boiled suwahe flesh (corrected) | 84 | 18.2 | 1.9 | 0.4 | **0** | **0** | **94** |
| D225 kalabasa fruit, preparation unspecified | 68 | 1.2 | 15.3 | 0.2 | 1.6 | 5.1 | 8 |
| MEXT 06049 boiled winter squash, Japan reference | 80 | 1.6 | 21.3 | 0.3 | 4.1 | **null** | 1 |

The G120 audit establishes explicit source zeros, not inferred replacements for missing values. Earlier G120 log snapshots retain their original nulls even on quantity edits. D225 is unchanged and never called raw or boiled. MEXT is an additional, clearly labeled Japanese Cucurbita maxima reference, not a preparation correction or universal local squash estimate. Its total carbohydrate is 21.3 g; total sugars are not established by the individual estimated sugar values. Seed cavity, seeds and ends are excluded; do not infer peeled-only food or apply edible-portion percentages twice.

MEXT's [general table](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06049_7), [carbohydrate table](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06049_7&MODE=7), [preparation/estimate notes](https://fooddb.mext.go.jp/details/foodInfo.pl?ITEM_NO=6_06049_7) and [reuse acknowledgement](https://www.mext.go.jp/a_menu/syokuhinseibun/) were independently checked. Attribution is retained in the record: MEXT Japan, 8th edition, Supplement 2023; 出典：日本食品標準成分表（八訂）増補2023年. PhilFCT values use the preceding independent audit's indexed official evidence and existing FNRI non-commercial attribution permission; fresh live-origin access to G120/R077 failed in this execution and is not claimed.

### Narrow matching safeguards

- R077 remains exactly one original `mung-bean-soup-with-shrimp` record: cooked, 50 kcal/100 g. No duplicate, new sauteed identity or pumpkin/okra claim.
- Mungo/munggo/monggo/mongo offer the existing shrimp soup and plain boiled beans. Ginisang queries, including qualified shrimp/hipon spellings, require explicit choice of the related cooked soup; the choice explains that sauteing, kalabasa and okra are not verified. Plain exact soup queries retain their specific match.
- Kalabasa/pumpkin offers D225 and MEXT as distinct references. Boiled kalabasa/pumpkin shows only the labeled Japanese reference and still requires selection. Unsupported fried/raw squash and extra ingredient/exclusion qualifiers do not lose those qualifiers to force a match.
- Shanghai remains unavailable with the existing Request this food action. The owner explicitly confirmed that the serving/piece contract and published pork/chicken Shanghai estimates are the **next review**, not this candidate's implementation. A family name alone cannot supply invented calories.

### Local verification and limits

Implementation commit: `22bfa0a` (`Reconcile food evidence and add separate MEXT squash reference`). The applicable planning/verification documentation is committed separately. Exact final-head publication evidence belongs in the draft PR and ignored publication report; owner staging acceptance remains pending.

Full `npm.cmd run check` passed: 543 tests, zero failed/skipped; 81-food validation, 131-module build, zero dependency vulnerabilities and credential-pattern scan. Chrome 159 at 320/390/768/1280 passed the real calculator/controller checks, explicit related-reference choices, source display, quantity retention, unknown sugar and unsupported queries. Two result-state axe scans per width found zero violations; no page overflow, page errors or external requests. These are local synthetic-visibility checks, not physical-device or hosted Auth results. Regression coverage protects all 76 earlier record fingerprints, all seven new-record source fields, quantity scaling, explicit source zeros, null handling in daily/weekly summaries, source distinction, exactly one R077 and immutable pre-correction G120 snapshots.

No database suite is run in this reconciliation: the owner explicitly prohibited modifying Supabase. The historical 80-food localhost persistence result below is not relabeled as an 81-food database test. Pure log-command/snapshot/edit/summary tests validate current contract compatibility without remote or local database writes. Physical-device, hosted Auth and signed-in log acceptance belong to the owner checklist.

### Current staging checklist

Use the established stable Preview (protection retained):

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

1. Analyze `150g munggo` (also mongo/monggo/mungo). Choose plain boiled beans; confirm 150 g and about 233 kcal.
2. Analyze `100g ginisang munggo with shrimp`. Confirm an explicit related-soup choice and the unverified-sauteing/kalabasa/okra wording before selection; selected R077 is 50 kcal.
3. Analyze `100g shrimp`; select Boiled Suwahe Shrimp. Confirm 84 kcal, fiber 0 g, sugar 0 g and sodium 94 mg. Use edible flesh weight.
4. Analyze `100g pumpkin` or `100g kalabasa`. Confirm two distinct choices. D225 must remain Preparation Unspecified (68 kcal).
5. Analyze `100g boiled kalabasa`. Choose the Japan Reference explicitly; confirm 80 kcal, MEXT source and unavailable sugar. Cups/pieces must not receive invented conversions.
6. Try `100g munggo with kalabasa hipon and okra`, `100g munggo without shrimp`, `100g fried kalabasa` and `100g shanghai`. No unrelated calculated match; the request action remains available. Shanghai estimates are next for separate review.
7. With your own account, optionally save/edit/remove a controlled supported entry and check Today/Week and earlier history. Preview shares the live backend; agent verification has not written to it.
8. Review on phone and desktop; report issues or **81-food reconciliation staging passed**. Do not infer production release approval from staging acceptance.

### Separately reviewed next phases

1. Review the smallest count-based nutrition/provenance/snapshot contract: native serving/piece bases, supported units, input/controls, partial nutrient totals, captured history and database/RPC validation. No universal gram conversion.
2. Review identified published pork and chicken Shanghai estimates separately, including exact serving/piece denominators, oil/recipe limitations and source/reuse basis. Proposed total would be 83 only if both pass approval. Implement no Shanghai record before this gate.
3. The exact pumpkin/shrimp/okra munggo remains blocked by incomplete recipe-energy inputs (including oil and other ingredients). A complete serving-energy basis can suffice without cooked grams; the owner need not provide laboratory analysis. R077 is already usable only as its own soup.
4. Review staged work; production release requires separate explicit authorization and fresh PR/deployment gates. F8/community and all unrelated UX remain NOT STARTED.

## Historical 80-food checkpoint (superseded where corrected above)

80 records = all previous 76, plus four source-backed reference records. Dataset v2-filipino-demo-2026-12-18. The earlier 76-food facts, aliases, serving metadata and provenance are fingerprint-protected, excluding only the active catalog datasetVersion tag. Existing saved snapshots are never rewritten.

| New identity / source | kcal | Protein g | Carbs g | Fat g | Fiber g | Sugar g | Sodium mg |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Boiled green mung beans / [C028](https://i.fnri.dost.gov.ph/fct/library/report/3238) | 155 | 11 | 27.1 | 0.3 | 11.1 | 2.9 | 3 |
| Boiled okra / [D140](https://i.fnri.dost.gov.ph/fct/library/report/3419) | 30 | 1 | 6.1 | 0.2 | 2.6 | 2.5 | 6 |
| Boiled suwahe shrimp / [G120](https://i.fnri.dost.gov.ph/fct/library/report/4100) | 84 | 18.2 | 1.9 | 0.4 | null | null | null |
| Kalabasa squash, preparation unspecified / [D225](https://i.fnri.dost.gov.ph/fct/library/report/3504) | 68 | 1.2 | 15.3 | 0.2 | 1.6 | 5.1 | 8 |

Every value is per 100 g edible portion. All four accept grams only. G120's fiber/sugar/sodium were not verified in the accessible extract and remain unavailable, not zero; no claim is made that the original table itself omits them. D225's description does not establish a cooking method, so neither raw nor cooked is asserted. The app labels that limitation in its food name and rejects boiled/fried kalabasa requests. Do not use shell-on shrimp weight or infer pieces/cups.

Official indexed/cached report text was read on 2026-12-18; successful live-origin access is not asserted. Earlier December-16 evidence/citations remain unchanged. Full new transcription is in [source evidence](../../tests/fixtures/followup-source-evidence.json); original release records are protected by [fingerprints](../../tests/fixtures/catalog-2026-12-16-baseline.json). FNRI's existing non-commercial attribution scope remains.

## Matching and honest availability

- Mungo/munggo/monggo/mongo ask for a supported dish/bean choice. Ginisang/soup queries show only the shrimp-containing reference soup and still require explicit choice; no universal munggo calories.
- Qualified shrimp-dish spellings and hipon aliases use the existing R077 record. Extra pumpkin, okra, pork, tinapa, meat-free or other unsupported recipe terms are never discarded to force a match.
- Bare okra, shrimp/hipon and pumpkin/kalabasa require explicit preparation/species/reference selection. Explicit boiled okra or boiled green beans can match their exact sourced record. Generic boiled shrimp still requires species confirmation.
- Shanghai remains unavailable because ordinary fried Shanghai nutrition is not verified. The existing food-request action remains available. R064 is uncooked and R103 contains yacon; neither is silently substituted.
- The specific pumpkin/shrimp/okra munggo recipe and other mixed variants remain source-review candidates. Recipe pages establish identity only; there is no recipe engine, assumed cooking yield, frying-oil estimate or guessed calorie profile.
- Only five historical F4 NOT_FOUND expectations change to explicit family choices. The historical matrix stays intact; scoped [overrides](../../tests/fixtures/followup-matching-overrides.json) identify each reviewed difference. All other preparation/legacy/null protections remain.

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

## Latest authority and recipe-estimate evidence audit

The owner's subsequent answer explicitly requests staging all foods with assumptions based on internet data. Documented estimates are now an authorized direction for investigation; the earlier subset-only handoff above is superseded. Planning cf58bd0 and implementation b8dea71 are pushed, but no draft food PR, stable-alias update or completed staging handoff is claimed. The earlier checklist is a historical subset checklist, not the final all-food acceptance gate.

### Sources checked for the remaining dishes

- [PhilFCT R064](https://i.fnri.dost.gov.ph/fct/library/report/4484) explicitly describes uncooked Shanghai. Its per-100-g values cannot be copied into a fried record.
- [PhilFCT R103](https://i.fnri.dost.gov.ph/fct/library/report/4523) names a yacon-containing pork roll. It does not establish ordinary fried Shanghai or an interchangeable filling.
- [Mama Sita's own Shanghai recipe](https://mamasitas.com/recipes/lumpiang-shanghai) gives ingredient quantities, deep-frying and a yield count, but no finished cooked batch/portion mass or retained oil weight. Frying-medium volume is not consumed oil.
- [Foxy Folksy's own recipe](https://www.foxyfolksy.com/lumpiang-shanghai-filipino-spring-rolls/) supplies a piece count and nutrition widget but not a cooked gram weight. Piece-based figures cannot be silently normalized to grams.
- [Author's squash munggo recipe](https://panlasangpinoy.com/ginisang-monggo-with-kalabasa/) and [vegetable munggo recipe](https://panlasangpinoy.com/monggo-pinakbet/) describe related ingredient combinations; neither establishes the client's exact pumpkin/fresh-shrimp/okra recipe and cooked portion basis. Existing R077 remains its specific shrimp soup.

These sources establish recipe identity or limitations; they do not verify a new grams-based estimate. No nutrition widget, arbitrary finished yield, assumed frying retention, generic egg-roll substitution or third-party calorie-site number was inserted. No claim is made that a suitable source cannot exist.

### Exact input needed to finish

For each remaining recipe, provide a reproducible ingredient list with quantities and the finished edible cooked batch weight in grams, or a matching nutrition label/report giving the cooked reference weight. Include Shanghai filling and an explicit added/retained-oil basis. For munggo include water/broth, oil and seasonings as well as beans, squash, edible shrimp and okra. Household quantities may be used only when their food-specific mass is supported; do not guess weights.

Then map ingredients to identified source entries, calculate a documented reference estimate, retain unknown nutrients as unknown, label the recipe and assumptions visibly, test serving scaling/snapshots/matching, and complete the already-authorized staging publication. Estimated nutrition is not a measured universal profile or clinical guarantee. The current 80-food tests remain valid for that candidate only and must not be represented as evidence for unimplemented recipes.
