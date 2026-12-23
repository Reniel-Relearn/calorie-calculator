# V2-F5 - Integrated Catalog Verification and Staging Review

**Date:** 2026-12-17 (Asia/Manila).
**Status:** DONE / OWNER STAGING ACCEPTED 2026-12-17. The owner reported "F5 staging passed" for the published review candidate. The separately approved catalog production release passed; see [closeout](V2_F5_CLOSEOUT.md).
**Authority:** Owner accepted F4/F5, approved staged publication, then explicitly approved conditional PR #12 merge, production verification and main synchronization on 2026-12-17. Catalog release passed. No hosted database/provider change or domain correction is authorized by this closeout. Earlier staging-only instructions below are historical.
**Candidate:** 76 foods = 11 unchanged original records + 65 approved additions; dataset `v2-filipino-demo-2026-12-16`. [Complete catalog](FOOD_CATALOG.md), [accepted F4 evidence](V2_F4_MATCHING_SERVING_VERIFICATION.md), [plan](V2_FOOD_CATALOG_PLAN.md).

## Owner staging acceptance - 2026-12-17

The owner reported **F5 staging passed** after the review handoff at 5642a264c7a6c8a35c2de9fb3061289e6ae7ac15 / Ready Preview dpl_689jeq7B3jf6iHFNoAZpSH8ebuXk. This is owner-reported acceptance of the supplied checklist, not an agent-run physical-device test. Specific device/browser versions, physical iPhone/Safari coverage and additional journeys were not separately supplied and are not inferred. A fresh read-only PR check confirms the same head is OPEN/draft with all five checks passing.

The accepted scope is 76 foods, five retained deferrals, grams-only additions, five partial records and the documented indexed/non-commercial source limits. No production merge, deployment, database migration or new provider change follows automatically. Next: approve acceptance-document publication and catalog production release; recheck all gates before changing main.

## Local verification

| Gate | Actual result |
| --- | --- |
| Project check | 499 Node tests passed; zero failed/skipped; 76-food catalog validation passed |
| Production build | Vite 8.3.7; 126 modules; main application JS 389.56 kB / 102.68 kB gzip |
| Dependency / credential checks | Zero dependency vulnerabilities; credential-pattern scan passed for 247 source/build paths; Git history scan covered 995 text blobs in a non-shallow checkout, zero masked-pattern findings; neither scan guarantees exhaustive secret detection |
| Fresh migration replay | Eight migrations, 12 pgTAP suites, 234 assertions passed in a disposable local database; database removed afterward |
| Preserved local database | Same 12 suites / 234 assertions passed inside rollback-only test transactions; developer database not reset |
| Direct API authorization | 12 grouped checks passed using two disposable local users, including anonymous/owner/other-user access, spoofing, direct writes, invalid JWT, server-only throttle, payload rejection, replay and cascade |
| Supplemental API/security | Seven grouped checks passed, including concurrent onboarding/log/settings/throttle, cross-owner request-ID collision, untrusted metadata and non-finite/oversized payload rejection |
| Full catalog persistence | All 76 foods passed authenticated create, reload, idempotent replay, captured-snapshot quantity edit and delete; five partial records retained missing nutrients; target history and source catalog unchanged |
| Authenticated browsers | Chrome, Edge, Firefox and WebKit passed the full local journey including the added catalog flow; 63 checkpoints / 1,134 layouts / 18 keyboard checks per engine |
| Final hygiene | 16 current documents / 172 local links / zero missing; final PLAN/STATUS checklists identical; all 76 food fingerprints and 125 historical source-matrix lines preserved; excluded PDFs unchanged; no unresolved merge entries; whitespace clean against origin/main |

Database/API tests targeted only loopback Docker infrastructure. They did not touch the hosted shared backend or real accounts. The all-food round trip used one disposable account, 11 synthetic legacy-version snapshots and 65 current-version snapshots. This establishes version preservation in controlled fixtures; it does not claim to have inspected or rewritten existing hosted history. Test users are deleted in cleanup.

### Dependency repair required by the current check

The first F5 check found the newly published critical Vite advisory [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7). The installed 8.3.4 release was affected. Updated the exact development dependency to patched **8.3.7**, with its locked build-tool dependencies, and reran the project check. No force-fix or framework change was used. The advisory concerns network-exposed development servers; local review servers bind to `127.0.0.1`. This finding alone does not establish compromise of the static production deployment.

### Reproducible integration additions

- [All-food local persistence test](../../tests/integration/catalog-persistence-local.mjs): actual profile/log services and RPCs, local-only URL guard, explicit captured-version assertions, source/null preservation, owner cleanup and target-history comparison.
- [Authenticated catalog journey](../../tests/integration/catalog-authenticated-journey.mjs), enabled in [existing Auth harness](../../tests/integration/auth-local.mjs) only with `AUTH_TEST_CATALOG_AUDIT=1`: Pork Siopao missing-nutrient result, save, 150 g correction, Today/Week update and delete; Banana family selection, retained 100 g, Lakatan save and delete. Ordinary Auth flows remain in the same run.
- Ignored evidence: `.vercel/catalog-f5-review/`; terminal logs are temporary. Credentials, synthetic account details, screenshots and raw local reports are not publication artifacts.

Initial browser attempts failed before catalog interaction because the preserved stack runs on port 56321 while `.env.local` referenced 55321; an intermediate launch also supplied a legacy anonymous key where this application requires its publishable key. The final server uses the running local stack's API URL and publishable key through process environment overrides. No environment file, hosted provider setting or application security control was changed to bypass the failures.

### Authenticated browser evidence

| Engine | Actual version | Result |
| --- | --- | --- |
| Chrome | 159.0.8154.60 | PASS |
| Edge | 159.0.4402.55 | PASS |
| Firefox | 162.0 | PASS |
| WebKit | 27.2 | PASS |

Each engine passed 63 screen checkpoints, 1,134 responsive/reflow layout checks and 18 keyboard checks. The run includes ordinary signup/local confirmation, login/session restoration, five-stage atomic onboarding, Maintain/Lose/Gain settings, target-history/retry behavior, seven calculator states, explicit logging, Today/Week refresh, captured correction/deletion, navigation/Back/Forward/refresh, recovery, invalid links and protected account deletion, followed by controlled presentation-state fixtures. The added catalog journey uses actual services, not those presentation fixtures.

Each engine recorded 75 axe scans with zero reported violations. Color-contrast checks include incomplete results; native browser zoom, real screen-reader listening, phone keyboard/rotation, hosted Turnstile and real SMTP delivery are not certified by these runs. WebKit on Windows is not physical iPhone/Safari acceptance. Local CAPTCHA uses the application's existing explicit local-development mode, not a production bypass.

## Files changed during F5

| Files | Purpose |
| --- | --- |
| `tests/integration/catalog-persistence-local.mjs` | All-food local RPC and captured-version/null/history verification |
| `tests/integration/catalog-authenticated-journey.mjs`, `tests/integration/auth-local.mjs` | Opt-in new-food journey inside the existing authenticated browser suite |
| `package.json`, `package-lock.json` | Exact patched Vite pin and locked build dependencies |
| `V2_F5_STAGING_VERIFICATION.md` | Results, limitations, publication gate and human staging checklist |
| `V2_F4_MATCHING_SERVING_VERIFICATION.md`, `V2_FOOD_CATALOG_PLAN.md`, `V2_FOOD_SOURCE_MATRIX.md`, `V2_PLAN.md`, `V2_STATUS.md` | Record F4 acceptance and the actual F5 handoff; preserve source rows and final tracker checklists |
| `V2_MASTER_SPEC.md`, `V2_RESEARCH.md`, `TESTING.md`, `README.md` | Current scope, advisory evidence, reproducible integration commands and truthful unpublished-candidate status |

The large synchronization diff imports the pre-existing frozen-main release. F2-F4 and the dependency repair were committed separately before this F5 integration/documentation commit. It is not a new F5 redesign. A redundant trailing blank line in js/search-normalization.js was removed during publication hygiene; no runtime behavior changed. No food record, production calculation, target module, migration or function changed during F5.

## Publication gate

Frozen-main synchronization is committed as 3327915; separate F2, three F3 batch, F4 and Vite repair commits follow. Their exact staged trees passed checks before each commit. F5 implementation/evidence was pushed as dfc0187 after publication approval. Preserve the safety stash and backups; exclude ignored reference screenshots and both untracked research PDFs. Compare the intended change against `origin/main`, not the old catalog branch HEAD.

All local gates passed, and the owner explicitly approved the planned phase commits and catalog-branch push for **Preview only** on 2026-12-17. Keep draft PR #12 open/draft and inspect every check plus the exact Preview source. Do not merge, change production aliases, apply migrations or modify provider keys. No catalog database migration is required.

The existing stable design-review alias was deliberately reassigned to the verified catalog Preview for this F5 review, after announcing the reuse. It now contains the expanded foods. The previously configured Auth/Turnstile hostname is reused; no provider key or allowlist change was made. Future design-branch pushes may reassign their generated alias, so verify the actual target at each future publication. The Preview shares the production backend: use only your controlled account and test logs. Read-only preflight confirmed PR #12 remains OPEN/draft on the expected catalog branch, and hosted main still matches the prepared f6292f1 baseline. All five checks passed at the pushed dfc0187 implementation head. The documentation-only handoff is subsequently verified at its exact PR head; old-head CI results are not used as a pass for a newer head.

## Human staging checklist - after approved publication

1. Open https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/ on your Realme C12 / Bing browser and a desktop browser. If Vercel asks, sign into your Vercel account first: this existing Preview protection was preserved. It is separate from your CalorieCheck login. Log in with an existing account; confirm prior profile, target and historical logs remain intact. Do not recreate an account merely because the website origin changed.
2. Analyze `100g banana`: choose among generic/unspecified, Saba and Lakatan. Choose Lakatan; retain 100 g and expect 126 kcal. Confirm variety/preparation wording is clear. Unsupported varieties or fried/dried banana must not silently substitute.
3. Analyze `100g pork siopao`: expect 294 kcal and unavailable fiber, sugar and sodium. Change to 150 g: expect 441 kcal. Missing values must remain unavailable, not zero.
4. Save explicitly, use View today's log, verify Today and Week, edit the saved quantity, refresh and verify persistence. Delete only the test entry. Check that the phone keyboard does not reopen after saving and the query resets ready for another explicit analysis.
5. Try `100g noodles`, inspect and keyboard/touch-select a preparation-specific choice; retain the amount. Try `1 cup fried rice`: reject the unsourced cup. Try `1 cup boiled white rice`: use the existing sourced 158 g conversion. Try `100g mung bean soup`: no shrimp-containing substitute; search explicitly for the supported shrimp/munggo dish instead.
6. Check small-screen choice scrolling, source details and missing-value text with no page-level horizontal overflow; confirm desktop remains usable. Report device/browser coverage honestly; unavailable iPhone/Safari is not a pass.
7. Confirm ordinary login/logout still works. If testing confirmation/recovery, use your controlled email account and the verified Preview URL; do not run local security/reset scripts against the hosted project.
8. Report **F5 staging passed**, or list the failing query, expected/actual result and device/browser. Share no password, token, email link or unredacted request payload.

The owner completed this acceptance on 2026-12-17. F5 is DONE. Catalog production release, domain presentation, request intake and community contribution work remain separate approved steps in the overall tracker.

## Approved publication checkpoint - 2026-12-17

Owner approved phase commits and staging-only push. Synchronization: 3327915; F2: ae0dafd; staples/proteins: 7b68057; prepared foods/produce: 56cc1ef; snacks/banana choices: 4d7ebc7; F4: d1ddcbf; Vite repair: a44d878. Exact staged-tree replays passed 208 tests at the foundation/36-food/65-food checkpoints, 282 at complete F3, and 499 at F4/Vite. The historical F2 report retains its original 207-test run; the reconstructed checkpoint includes the later source-reference validation case.

Implementation publication: dfc01877e6cb04fda57d151db038f9c8e888f521. All five checks passed: verify, Analyze JavaScript and TypeScript, CodeQL, Vercel and Vercel Preview Comments. Ready Preview dpl_4ySN6YYjxGQb4sYJbSHwEa6ac5bq matched that exact SHA/project/feature branch, and the existing stable review alias was assigned/read back to it. PR #12 remains OPEN/draft; no ready/merge/tag action occurred.

Review URL: https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

The authenticated CLI fetched protected static HTML/JS without changing Preview protection. The shipped JS contains all 76 approved food IDs and the current dataset version, uses the expected hosted backend, and has no detected privileged-key/JWT pattern; this is bounded artifact evidence, not an exhaustive security guarantee. Application artifact SHA-256: 8d60dd695657b14f25f8e22051c958a68debf04df12a1deff6d0979ab1853389. Both public aliases remained on their pre-publication production dpl_7JTXSMpszDKBHH1jpYT3Rd4xbvnZ / f6292f1. Existing review-origin delete-account OPTIONS returned 204 with the exact allowed origin; no authenticated hosted request, account write or email was sent.

Vercel login protection remains enabled; anonymous requests redirect to Vercel login, not an application failure. The owner must sign into Vercel to perform this private staging review. Use only controlled test entries because the backend is shared with production. The final documentation-only handoff is checked against the PR current head and identical runtime code/data after excluding generated public Vercel build metadata; raw metadata, credential-bearing headers and authenticated CLI diagnostics remain ignored.

Pre-push publication check passed again: 499 tests, zero failed/skipped; 76-food validation; 126-module build with unchanged application artifact; zero dependency findings; credential-pattern scan 247 paths.

### Build metadata comparison

The raw JS equality check between implementation dfc0187 and documentation head 05ac5c1 initially failed. Investigation established exactly four differing public Vercel fields: VITE_VERCEL_DEPLOYMENT_ID, VITE_VERCEL_GIT_COMMIT_MESSAGE, VITE_VERCEL_GIT_COMMIT_SHA and VITE_VERCEL_URL. These fields are injected into import.meta.env by the build. The application reads its explicit public configuration fields, not these metadata fields. All other bytes, including runtime code, food values and application configuration, are identical.

Verification requires the same metadata key set, allows only generated deployment/commit/URL metadata differences, then compares the entire normalized artifact byte-for-byte; it does not merely skip the hash assertion. Normalized runtime SHA-256: 1b197fd0cbc887d2d983e789de77f1970e831d7b6e27a19ea5014b782e504aa7. The implementation raw hash above remains evidence for its specific deployment, not a promised byte hash for later deployments. The ignored artifact comparison report retains both raw hashes and differing key names without credentials. The final documentation head is verified with this same bounded comparison and all PR checks.

## Catalog production closeout authorization - 2026-12-17

Owner explicitly approved F5 closeout and catalog production release on 2026-12-17: commit/push acceptance documents, mark PR #12 ready, verify every gate, merge only if they pass, verify production and synchronize main. Stop before domain correction. No tag, migration, provider-key change or later phase is authorized. Execution and production verification remain pending; this authorization does not claim release success. This supersedes earlier staging-only publication restrictions for this release only.

## Production closeout COMPLETE - 2026-12-17

Catalog production closeout passed on 2026-12-17. Acceptance commit 6c95dd7 passed all five exact-head checks; PR #12 merged without bypass as 359f0b06674e313fdcda61541752997b8eed21e9. READY Production dpl_3NxwaY8nwWmXWhMPm4oTpDHb1i4i serves both public aliases with all 76 foods, unchanged backend/public service configuration and eight exact security headers. Main Security CI (499 tests, zero failures, dependency audit zero findings, credential scan 245 paths) and CodeQL passed. Local main was synchronized. Read-only artifact verification is not a new signed-in, email, CAPTCHA or physical-device test. Owner public smoke passed by human report on 2026-12-17. Domain correction and later intake/contribution/testing phases are NOT STARTED. See [catalog production closeout](V2_F5_CLOSEOUT.md).
