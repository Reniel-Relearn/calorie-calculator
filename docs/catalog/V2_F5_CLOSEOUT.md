# Filipino catalog production closeout

**Date:** 2026-12-17 (Asia/Manila).
**Status:** APPROVED RELEASE COMPLETE / TECHNICAL PRODUCTION VERIFICATION PASSED. Owner public-site smoke passed by human report on 2026-12-17. Stop before domain correction.

## Authorization and release

The owner accepted F5 staging, then explicitly approved acceptance-document commit/push, every PR #12 gate, conditional merge, production verification and main synchronization. No tag, new migration, provider change or later phase was approved.

- Acceptance commit: `6c95dd7a91589f2f0798f42123e21ae82d7ac502` — `Record F5 staging acceptance`.
- [PR #12](https://github.com/Reniel-Relearn/calorie-calculator/pull/12) marked ready, then merged at `2026-12-17T03:52:26Z` (11:52:26 Asia/Manila).
- Merge/source: `359f0b06674e313fdcda61541752997b8eed21e9`, branch `main`.
- Five exact-head checks passed: Security CI `verify`, `Analyze JavaScript and TypeScript`, `CodeQL`, `Vercel`, `Vercel Preview Comments`.
- Active repository rules required up-to-date CI, a PR and resolved conversations; required reviewer count was zero. No review threads remained unresolved; no pagination was outstanding. PR was mergeable/CLEAN.
- Merge locked to the checked head; no admin bypass, force push, branch deletion or rules change.
- [Main Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49971147519) and [main CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49971147529) completed successfully at the merge SHA.
- Main CI recorded 499 Node tests, 499 passed, zero failed; build passed, dependency audit zero findings, credential-pattern scan passed across 245 CI tracked/build paths. Earlier local 247-path evidence has a different scan inventory and is not relabeled as this run.
- GitHub reported zero open code-scanning alerts before merge. After merge, Dependabot reported zero open alerts. The two preceding critical alerts were the same Vite advisory represented in package.json and package-lock.json; this release includes patched Vite 8.3.7. These results are bounded scanner evidence, not proof of universal security.

## Production verification

At `2026-12-17T03:53:23Z`, read-only verification passed for READY Production `dpl_3NxwaY8nwWmXWhMPm4oTpDHb1i4i`, target `production`, exact project and main merge source above.

| Check | Result |
| --- | --- |
| `https://caloriecheck.vercel.app/` | HTTP 200; verified deployment |
| `https://calorie-calculator-gamma-ten.vercel.app/` | HTTP 200; same deployment and application module; no redirect introduced |
| `/assets/app-BNQOHFs9.js` | HTTP 200; compiled `production` environment |
| Catalog | All 76 approved IDs and dataset `v2-filipino-demo-2026-12-16` present |
| Runtime/catalog comparison | Entire compiled runtime matches the accepted Preview after bounded normalization of declared public build/environment fields |
| Public service configuration | Existing Supabase URL, publishable client key and Turnstile site key equal accepted Preview; no values published in this report |
| Security headers | All eight global vercel.json header values matched exactly on both roots |
| Tokenless confirmation/recovery entry URLs | HTTP 200; no Vercel-login redirect; not a completed email-token journey |
| Anonymous Auth health | HTTP 200; no login/signup/reset/email submitted |
| Brand PNG | HTTP 200, image/png |
| Privileged credential patterns | No matched secret-key/private-key pattern or decoded service-role JWT in the shipped module; bounded inspection |

Application artifact SHA-256: `cf7e65f42814251d7d49a22f69956e7ea16ff221136f7bf5e2699cce68ccc9b9`.

Preview-to-production comparison permits only generated deployment/commit/branch/URL/PR metadata and the expected staging-to-production environment transition. It requires the same metadata key set, validates production SHA/ref/environment and preserves exact public service configuration; every byte outside the declared fields must match. The first comparison rejected two additional generated fields, branch URL and pull-request ID. They were examined and added to the bounded metadata validation before the full comparison passed. No runtime or food-data difference was ignored.

No hosted SQL, account record, target history, SMTP configuration, Turnstile settings or function deployment was changed. Static verification does not independently prove private hosted history is byte-for-byte unchanged. Existing local all-food service/RPC and owner staging acceptance evidence remains in [F5 verification](V2_F5_STAGING_VERIFICATION.md); no additional physical-device coverage is inferred.

## Released scope and retained limits

The catalog is **76 total foods: 11 original + 65 reviewed additions**. Original facts/IDs, snapshot versions, deterministic calculation and existing accounts remain compatible. All additions use sourced edible portions and grams only; five partial foods retain missing nutrients as unavailable, and five deferred identities remain absent. Generic banana/saging offers supported raw generic, Saba and Lakatan choices. No unsupported recipe, preparation, brand, density or serving weight is invented.

PhilFCT-derived information remains subject to the recorded non-commercial attribution permission and indexed-evidence/direct-origin access limitations. This release is a curated local demo subset, not a complete or live nutrition database. See [complete catalog](FOOD_CATALOG.md), [source matrix](V2_FOOD_SOURCE_MATRIX.md) and [source revalidation](V2_F1_SOURCE_REVALIDATION.md).

## Synchronization and publication record

Local main was fast-forwarded to the verified `origin/main` merge source. The two pre-existing untracked research PDFs, ignored screenshots, credentials and raw provider evidence remain excluded. Safety stash/backups were retained. Final release evidence and current handoff corrections follow in a documentation-only review PR using the existing catalog branch; that follow-up is not a new catalog release or authorization to merge another PR. Return to synchronized main after publishing it.

Ignored evidence: `.vercel/catalog-publication/release-gates.json`, `release-merge.json`, `catalog-production-verification.json`, production artifact and metadata comparison. Raw provider/configuration material is not a public report.

## Exact owner action

1. Open `https://caloriecheck.vercel.app/` on the phone; refresh once if it was already open.
2. Log in with an existing account and confirm its profile, goal and prior logs are visible. Do not recreate an account merely because a hostname changed.
3. Analyze `100g banana`; confirm the supported choice list. Analyze `100g pork siopao`; expect 294 kcal and unavailable fiber, sugar and sodium.
4. Save only a controlled test entry, view Today, edit to 150 g (441 kcal), refresh, verify persistence, then delete that test entry. Confirm the keyboard stays closed after saving.
5. Report **Catalog production smoke passed**, or provide the failing query and expected/actual result without credentials, tokens or private records.

Review the documentation-only closeout PR. Domain correction is the next planned phase, **NOT STARTED and awaiting separate approval**. Request intake, contribution rules and community testing follow later. No unrestricted penetration testing against the shared live backend is authorized.

## Owner public acceptance and closeout publication - 2026-12-17

Owner reported "Catalog production smoke passed" on 2026-12-17. This accepts the supplied existing-account/history, banana/Siopao, controlled save/edit/refresh/delete and keyboard checklist by human report; device/browser versions and extra email journeys are not inferred. The owner also explicitly approved PR #46 closeout merge after current-head gates pass, followed by domain correction preparation for review. Favicon PR #47 is already released at f31ed29; its unchanged logo asset was verified at both public addresses. PR #46 was brought up to date with that release without changing the favicon. GitHub Website read-back already points to https://caloriecheck.vercel.app/. No domain correction is published by this documentation merge.

## PR #46 completion / F6 handoff - 2026-12-17

PR #46 closeout merged as 97deb1acc39d01891b88adc52ce2439f9b0f6632 after all five exact-head checks and effective review rules passed at fd2802f. Main Security CI/CodeQL and exact-source READY Production dpl_5qVyb8VeWHLqSF9T85kQikooKRpL passed; both aliases retain released favicon/catalog behavior. Local main synchronized. Owner public smoke is accepted. F6 was subsequently authorized for local preparation only: 502 tests/build/security and seven synthetic Chrome 307 protocol cases passed; deployment/edge and human acceptance remain open. See [F6 review and exact remaining actions](V2_F6_DOMAIN_REVIEW.md). This completion record supersedes the preceding pending-publication handoff. F6 is not released and F7 is not authorized.
