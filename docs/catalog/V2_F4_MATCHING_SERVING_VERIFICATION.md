# V2-F4 - Matching, Ambiguity and Serving Verification

**Date:** 2026-12-16 (Asia/Manila).
**Status:** DONE / OWNER-APPROVED 2026-12-17. F5 integrated verification is now authorized; see [F5 verification and staging gate](V2_F5_STAGING_VERIFICATION.md). The results below remain the F4 checkpoint.
**Authority:** Verify F4 and fix scoped defects; no commit, push, merge, deployment, provider changes or additional foods.
**Catalog:** 76 records, dataset `v2-filipino-demo-2026-12-16`. All 76 complete record fingerprints match the pre-F4 checkpoint; source facts, values, aliases, conversions and ordering are unchanged.

## 1. Findings and fixes

| Finding | Before F4 | Verified correction |
| --- | --- | --- |
| Listed boiled-white-rice alias conflicts with its legacy preparation label | `100g boiled white rice` returned NOT_FOUND despite the existing alias and boiled PhilFCT A020 source | A020-specific preparation allowance accepts boiled. No general cooked/boiled equivalence; original record remains unchanged |
| Generic soup/ingredient queries could substitute a different dish | `100g mung bean soup` matched the shrimp-containing R077 dish; `100g munggo` offered a bun and shrimp soup | Generic munggo/bean/soup requests stay NOT_FOUND. R077 requires both mung/munggo and shrimp context. Bare shrimp/other shrimp soup cannot substitute this dish either |
| Explicit preparation words for added foods were not parsed | Baked Pandesal and steamed Pork Siopao returned NOT_FOUND; baked/steamed/smoked/barbecued were left in food text | Parse these preparation words and filter supported records; Advanced Input exposes the four supported choices. Dried/cured are recognized to reject conflicts or unavailable preparations, with no new dried/cured foods |

Reproduced against saved pre-F4 parser/matcher code, not inferred only from failing expectations. The first focused run had four failing tests: rice lookup, generic munggo context, supported preparations and the rice alias sweep. The fixes pass those same tests without changing expected source identities. Ignored before/after evidence is under `.vercel/catalog-f4-review/` and temporary test logs.

## 2. Matching contract and scope

- Keep deterministic exact-before-token and name-before-alias ranking, stable catalog order and existing seven application states. No fuzzy/live search, AI parsing, recipe estimation, multi-food parsing, meal builder or automatic logging.
- Broad rice, bread, noodles, chicken, beef, pork, egg, bangus/milkfish and banana queries have tested ambiguity. The choice list is a supported subset, not an exhaustive food database or every alias-related record.
- **Bibingka and lugaw retain their established exact named-food matches.** Specific bibingkang malagkit, cassava bibingka, arroz caldo and goto remain separately searchable. The original November risk list did not override F1's accepted exact-first rule. Banana is the explicitly owner-approved ADR-040 family exception; F4 does not create additional parent families or silently broaden that product decision.
- Broad banana/saging still offers raw generic/unspecified, Saba and Lakatan. Unsupported banana cultivars/preparations remain unavailable; Turon stays separate. A preparation does not become a variety.
- Added preparation recognition never assumes cooked means boiled, changes cooking yields, supplies missing records, or treats broiled/grilled as universal synonyms. The F1-reviewed broiled/grilled catalog convention remains attached only to those source records.
- New [search-rules.js](../../data/foods/search-rules.js) holds the two reviewed source/identity constraints outside immutable food records. No new exact-alias collision or collision allowlist entry was introduced.

## 3. Verification coverage

### Matching

- All **254 unique per-record names/aliases across 76 foods** retain the intended record; qualified aliases resolve singly. Broad generic Banana retains the approved family choice rather than automatic selection.
- [Reviewed query matrix](../../tests/fixtures/catalog-matching-matrix.json): **55 cases** with explicit expected states and ordered food IDs, covering generic/preparation choices, exact named foods, source-specific matches, unsupported client requests and conflicting preparations. Tests check repeated deterministic results and nonmutation.
- Case, NFKC full-width input, supported hyphens and simple plurals work; a typo such as pandesel remains NOT_FOUND, without fuzzy guessing.
- Unsupported restaurant/canned foods, Pinakbet, garlic-specific rice, pork broth and the five deferred food identities are not silently replaced.

### Serving and missing values

- Every record rejects invalid/missing/non-finite/non-positive direct amounts and the incompatible mass/volume unit. Fractional gram/mL input and 10,000-unit input remain usable; numeric overflow fails rather than imposing an arbitrary calculator serving maximum.
- All 65 additions still reject cups, pieces, servings, mL and unsourced small/medium/large/slice descriptors. This includes mass-based soups, taho and halo-halo; no density, bowl, tail-quarter, stick or piece inference.
- Original sourced paths work: white-rice cup 158 g, half cup 79 g, grilled breast piece 196 g, large fried egg 46 g, generic medium Banana 118 g after explicit selection. No conversion leaks to another food.
- Actual mapped snapshots for all 76 records recalculate a corrected direct serving from 100 to 150 units, preserving source attribution, captured dataset version, null fields and original objects. This is local command/editor evidence, not an authenticated database write.
- All five partial records retain unavailable nutrients through calculation, saved-command mapping, correction and daily/weekly summary functions. Mixing missing sugar with a reported numeric zero produces **partial, value zero**, not a complete zero total.
- Controller choice selection preserves entered grams; missing amount is requested without a default. Increment/decrement/direct edits recalculate; decrement stops above zero and invalid direct entry leaves the valid result intact. Analysis, selection and adjustments never call save automatically.

### Local browser

[Reproducible F4 browser check](../../tests/integration/catalog-f4-review.mjs), Chrome **159.0.8154.60**, widths **320/390/768/1280**:

- real natural-input form submission and six-choice noodle list;
- keyboard choice selection with 125 g retained, increment to 135 g;
- unsupported fried-rice cup rejection, Change Measurement recovery, and sourced boiled-rice cup success;
- unsupported generic munggo versus explicit shrimp dish;
- conflicting preparation rejection;
- missing amount with no default, amount submission and decrement guard;
- Advanced Input steamed Pork Siopao, direct 150 g edit, all three unavailable fields retained;
- expanded source details with no page-level horizontal overflow;
- four scoped axe scans with **zero reported violations**. Contrast checks were incomplete at 320/390 px; no full WCAG conformance or manual contrast completion is claimed;
- zero page exceptions and zero external requests. Auth entry script is omitted in this isolated presentation fixture; no backend/service is available to write to.

Early browser runs exposed harness setup assumptions: axe requires an explicit browser context, and the search form is hidden until the actual Analyze Another/Edit Search/Change Measurement recovery completes. The final harness uses those real controls; no production control was changed to make tests pass. Ignored screenshots/report are in `.vercel/catalog-f4-review/`.

## 4. Final project gates

Pre-F4 baseline: **282 tests passed**, zero failed/skipped.

- Final `npm.cmd run check`: **499 tests passed**, zero failed/skipped; **217 new F4 tests** over the 282-test F3 baseline. A prior intermediate full run passed 496; the final run includes the additional unsupported-shrimp/normalization cases.
- Catalog CLI: **PASS, 76 records**. Full pre/post record fingerprints: **76/76 unchanged**, including the original 11 frozen-record fingerprints and the retained seven unaffected calculator outcomes; ADR-040's Banana exception remains explicit.
- Build: **PASS, 126 modules**; main JS **389.71 kB / 102.74 kB gzip**, about 0.34 kB gzip above F3. No source maps or dependencies were added.
- Dependency audit: **zero vulnerabilities**. Credential-pattern scan: **PASS, 244 source/build files**. This is a pattern/dependency check, not a new penetration audit.
- Documentation: **15 current documents / 158 local links / zero missing**. Current operational end checklists match; all **125 historical source-matrix table rows** remain unchanged. No unresolved merge entries; whitespace clean against origin/main. Reference-asset exclusions retained.

No dependency install/upgrade, source-data change, database/RPC/migration change or target/profile/auth change. Source edition, indexed-access/non-commercial limitations, five deferrals and the F3 count remain in force. No physical-phone, cross-browser, hosted CAPTCHA/email, authenticated database or deployed acceptance pass is inferred.

## 5. Changed files

| File | F4 change |
| --- | --- |
| [js/input-parser.js](../../js/input-parser.js) | Bounded preparation keywords; existing quantity/unit parsing retained |
| [js/food-search.js](../../js/food-search.js) | Apply source-specific preparation/context constraints before existing matching |
| [data/foods/search-rules.js](../../data/foods/search-rules.js) | Immutable reviewed rice allowance, munggo context and unsupported generic queries |
| [index.html](../../index.html) | Four supported preparation options in existing Advanced Input |
| [tests/catalog-matching-serving.test.js](../../tests/catalog-matching-serving.test.js) | Matching, servings, snapshots, missing values and controller regression cases |
| [tests/fixtures/catalog-matching-matrix.json](../../tests/fixtures/catalog-matching-matrix.json) | Explicit reviewed query/state/candidate expectations |
| [tests/integration/catalog-f4-review.mjs](../../tests/integration/catalog-f4-review.mjs) | Bounded local calculator form/keyboard/layout/accessibility check |
| Current planning/testing/architecture/readme handoffs | F3 acceptance, F4 evidence and F5 next-action reconciliation; historical release/source evidence retained |

F2/F3 and the frozen-main import remain in the pre-existing uncommitted working tree. HEAD is still 9b4d37a, prepared MERGE_HEAD f6292f1. No index staging, commit, push, PR update, merge or deployment was performed. Reference screenshots/PDFs remain excluded; do not pop the synchronization safety stash or start another merge.

## 6. F4 handoff - accepted on 2026-12-17

The owner accepted this checkpoint and authorized F5. The sequence below records the F4 handoff; current results and pending publication/acceptance are tracked in [F5 verification](V2_F5_STAGING_VERIFICATION.md).

1. Review the findings, the 55-case matrix, and retained exact matches above. The [complete 76-food list](FOOD_CATALOG.md) remains unchanged.
2. If accepted, say **Approve F4. Proceed with V2-F5 integrated verification. Do not commit, push or deploy yet.**
3. F5 starts with local regression/build/security and isolated database authorization tests, authenticated local browser flow, snapshot/history compatibility and responsive checks. Docker/local credentials may require an exact human action if unavailable; hosted data must not be reset or used for destructive testing.
4. Stop for the necessary publication approval before committing/pushing a stable-preview candidate. This F4 instruction does not authorize publication, and there is no newly deployed review URL.
5. After an authorized preview publication, the owner reviews representative searches, explicit save/edit/delete, old history/targets and new partial nutrients on phone/desktop. F5 stays open until required technical gates and human staging acceptance pass. Catalog merge/deployment needs its separate release approval.

Domain correction, request/email/issue intake, contributor guidance and community testing still follow the catalog release. No additional provider action is required for F4 review.

Recommended future F4 commit: **Verify catalog matching and food-specific servings**.
