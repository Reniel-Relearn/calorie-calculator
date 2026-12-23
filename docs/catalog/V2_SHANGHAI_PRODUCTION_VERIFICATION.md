# Shanghai estimates — production verification

**Date:** 2026-12-19 (Asia/Manila).
**Status:** PRODUCTION RELEASE DONE / OWNER-ACCEPTED — 2026-12-19.
**PR:** [#53](https://github.com/Reniel-Relearn/calorie-calculator/pull/53), merged normally without bypass.
**Release head:** `b8c06338c5df2c0a3e4d0d05247a2913a093da13`.
**Merge/main source:** `9a38cc1ecfeda56fe37f569635ce48a1293e2bf2`.
**READY Production:** `dpl_3gNFCc6uxMe4vGJJTp7DzfYioczP`, target production, branch main.
**Catalog:** 84 foods, dataset `v2-recipe-demo-2026-12-19`.

```text
https://caloriecheck.vercel.app/
```

## Release gates and actual results

- Owner explicitly approved acceptance-document commit/push, marking PR ready, conditional merge after all gates, production verification and main synchronization, then stopping before F8.
- Acceptance/authority commit `b8c0633` was pushed and PR #53 marked ready. All five exact-head checks passed: verify, Analyze JavaScript and TypeScript, CodeQL, Vercel and Vercel Preview Comments.
- Branch/review rules passed, the branch was current with main, merge state was clean, there were zero unresolved review threads, and the 42-file scope excluded reference uploads/backups/credentials. Only the five accepted documentation files changed after the owner-accepted `f4f866f` runtime.
- Read-only backend checks confirmed exactly nine expected migrations, unchanged reviewed count RPC bodies/privileges/search paths, intact RLS/policies/constraints, and compatible legacy/count log snapshots. No additional migration, provider change or hosted test write occurred.
- The normal SHA-locked merge completed at `9a38cc1`; its tree exactly matches the approved head. Both public aliases resolve to the exact-source READY Production deployment. Local main was fast-forwarded to the same origin/main source; untracked research uploads were preserved.
- Actual public artifact checks found 84 foods, exact pork/chicken/RecipeTin nutrient references, unique R077, corrected G120, unchanged unspecified D225 and separate MEXT squash. Count recipe preparation is assigned by the reviewed shared factory. Runtime matches the owner-accepted Preview beyond declared build metadata and the two pre-existing native-GitHub-form environment selections.
- Canonical public HTML/assets, eight security headers, unchanged logo and public Supabase/Turnstile configuration passed. Old-domain roots redirect with query preservation; old/canonical confirmation and recovery entry pages remain available, and callback JS/CSS stay on the expected origin. These are synthetic entry-page checks, not live confirmation/reset exchanges.
- Anonymous Auth health returned 200. The stable Preview still serves the owner-accepted `f4f866f` deployment and retains Vercel access protection.
- Post-merge Security CI `50444139402` passed: **555 tests passed, 0 failed/skipped**, production build, zero dependency vulnerabilities and credential scan. Post-merge CodeQL `50444139337` passed at the same main source.

Ignored detailed evidence: `.vercel/shanghai/publication/release-gates.json`, `backend-release-verification.json`, `production-verification.json`, `main-ci-summary.json` and main CI logs.

## Limits and closeout

No agent-run signed-in production, live email, real-token, real-user log mutation or physical-device acceptance is claimed. Owner staging acceptance is already recorded; final public smoke remains owner-controlled. The applied migration's backup/recovery exclusions remain in [hosted evidence](V2_SHANGHAI_HOSTED_PREFLIGHT.md).

These post-release verification/closeout notes are local and uncommitted, awaiting the next reviewed documentation closeout; no direct main push was made after synchronization. The earlier acceptance docs are published through PR #53. No tag, F8 or unrelated feature work was started.

## Exact next human actions

1. Open the public URL above and use your existing account.
2. Search **shanghai**; confirm the Filipino/related groups. Check **2 pork pieces = 261 kcal**, **1 chicken recipe serving = 241 kcal**, and **1 RecipeTin piece = 176 kcal**.
3. Add one controlled entry, verify Today/Week, edit/delete only that test entry, and confirm older history remains readable. Check unavailable nutrients stay unavailable/partial. No new signup/email/provider setup is needed for this smoke check.
4. Report **Shanghai production checks passed**, or the exact issue. Then review/publish closeout documentation before deciding whether to approve F8. No additional migration is required.

## Final owner acceptance - 2026-12-19

The owner reported **“Shanghai production checks passed”** after the public checklist handoff for released source `9a38cc1ecfeda56fe37f569635ce48a1293e2bf2`. This completes the final human production gate within that checklist. Results are owner-reported; no additional device/browser or individual test outcome is inferred.

The bounded 84-food release is DONE / OWNER-ACCEPTED. Post-release verification/acceptance notes remain local and uncommitted for reviewed documentation publication. The newly requested Today hero/header improvement is recorded as a separate pending UX review in the shared plan/status backlog; no UI implementation, commit, push, deployment or F8 work was requested by this acceptance.
