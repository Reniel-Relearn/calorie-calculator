# V2-F6 production release and final acceptance

**Date:** 2026-12-17 (Asia/Manila).

**Status:** DONE / OWNER-ACCEPTED 2026-12-17. Production verification and final owner acceptance passed. Documentation-only PR #49 closeout merge and main synchronization are explicitly authorized after fresh gates. F7 is NOT STARTED.

## Authorization and checked release

The owner accepted F6 staging at `ca3ade3`, then explicitly approved acceptance-document commit/push, PR #48 ready state, every current-head gate, conditional merge, live redirect/callback verification, main synchronization and a stop before F7.

- Acceptance/release authorization commit: `0da5a0f38acdefbc30b3385bf4b88c7f908f2b61` — `Record F6 staging acceptance and release approval`.
- [PR #48](https://github.com/Reniel-Relearn/calorie-calculator/pull/48) merged at `2026-12-17T05:44:18Z` (13:44:18 Asia/Manila).
- Merge/production source: `84da452f73e2bde925981a317006b2115890b4e7` on main.
- All five exact-head checks passed: verify, Analyze JavaScript and TypeScript, CodeQL, Vercel, Vercel Preview Comments.
- Active branch rules, current mergeability and all review threads were checked; no unresolved conversations or additional thread page remained. Required reviewer count was zero. Merge was locked to the verified head, without bypass, force push or protection changes.
- Post-merge [Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49986084026) and [CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49986083944) completed successfully at the exact merge source.
- Main CI: **502 tests passed, zero failed/skipped**, build passed, dependency audit zero vulnerabilities, credential-pattern scan passed for 249 tracked/build paths. Earlier local 251-path evidence includes a different inventory and is not relabeled as this CI run.
- Local main was fast-forwarded to origin/main at the merge source. The existing maintenance branch carries the separate documentation-only follow-up; no F7 implementation follows automatically.

## Actual production verification

Read-only checks passed at `2026-12-17T05:44:30Z` against READY Production `dpl_xsr8ZpNrHcKs9bxGPW8fsMuYEKv6`. Both public aliases point to this exact main source/project; no domain-level provider redirect or key/settings change was made.

| Check | Actual result |
| --- | --- |
| Old bare root | 307 to fixed `https://caloriecheck.vercel.app/`; canonical returns 200, no loop |
| Old root with ordinary query | 307; `view` and encoded text values retained; canonical returns 200 |
| Caller-supplied next URL | Still redirects only to the canonical origin; next remains a query value |
| Old callback-query exceptions | Sixteen bounded requests passed: confirm/recovery intents plus code, flow ID, token, type/expiry and provider-error keys; all returned 200 on old origin, without Location |
| Canonical confirm/recovery entry routes | Both HTTP 200; tokenless route checks, not real token exchange |
| Old JavaScript/CSS assets | HTTP 200 on old origin, no redirect; old module bytes equal canonical module |
| Canonical metadata | One public canonical root; no query or fragment |
| Logo/favicon | Both origins return the unchanged original PNG bytes |
| Security headers | All eight global configured header values matched on canonical, old served callbacks and checked modules |
| Runtime/catalog | 76 food IDs and dataset `v2-filipino-demo-2026-12-16`; entire runtime equal to accepted Preview after bounded public build/environment normalization |
| Public service configuration | Existing Supabase URL, publishable key and Turnstile site key exactly equal accepted Preview; no values published here |
| Auth health | Anonymous read returned 200; no login/signup/recovery request submitted |
| Stable Preview | Still points to owner-reviewed `dpl_HS649C7N6sxHyZgZGoSsJmwSFm4d`; existing Vercel login protection retained |

Published application module: `/assets/app-DzmO5Xn1.js`.

SHA-256: `8375b94f46f1aa11c3d54b5bac5b04d21cd4c96f5ae5f918bb7096966d873cb4`.

The comparison requires identical metadata key sets and exact service configuration, allowing only declared public deployment/commit/branch/URL/PR fields plus the expected staging-to-production app environment. All other runtime bytes must match. Actual edge query behavior now supplements the earlier seven synthetic loopback Chrome fragment/callback checks. No production fragment containing a real token was obtained or tested by the agent.

These are bounded edge, artifact and anonymous health checks. The owner subsequently accepted the supplied real-account/recovery checklist below; these remain owner-reported results rather than agent-run real-token or physical-device evidence. No hosted account write, email, database migration, function redeployment, SMTP/widget change or session-transfer mechanism was performed. Pattern scans are not exhaustive security guarantees.

## Final public checklist - OWNER ACCEPTED 2026-12-17

The owner reported "F6 production checks passed" on 2026-12-17 for the supplied public checklist: existing-account profile/goal/history, old bare-root redirection and controlled old-origin recovery/new-password login. This is owner-reported acceptance, not an agent-run login, real-email/token or physical-device test; no additional device/browser details are inferred. The owner explicitly approved PR #49 closeout merge after fresh gates, main synchronization and a stop before F7. This documents completed acceptance and that conditional publication authorization; it does not assert a merge before execution. Runtime, catalog, provider settings and hosted data are unchanged by this documentation-only closeout.

The accepted checklist is retained for traceability; it is not a request to repeat these checks:

1. Open the canonical site and log in with an existing account. Confirm profile, current goal and earlier logs remain available:

   https://caloriecheck.vercel.app/

2. Open the old bare address. Confirm it moves to the short address and the same existing account can be used; a separate origin may require login again:

   https://calorie-calculator-gamma-ten.vercel.app/

3. Use a controlled account for an old-origin recovery check. Open the callback entry below in a private/signed-out window. With no valid reset token, an unavailable/invalid-link message is expected; choose **Request a New Reset Link**. Enter your controlled account email, complete Turnstile and send the request. Open the fresh email link, set a new password and verify login. The password belongs to the same backend account on both addresses. Do not delete/recreate an account or share reset links/passwords.

   https://calorie-calculator-gamma-ten.vercel.app/?auth=recovery

4. Report **F6 production checks passed**, or describe the failing step and expected/actual result. No new signup or provider configuration is needed.

## Closeout authorization and next boundary

The owner granted:

> F6 production checks passed. Approve PR #49 closeout merge after rechecking all gates, synchronize main, and stop before F7.

[PR #49](https://github.com/Reniel-Relearn/calorie-calculator/pull/49) carries this documentation-only completion record. Recheck the updated exact head, review threads, required branch rules and every check; merge only when they pass. GitHub and ignored closeout evidence record execution without inventing a future merge SHA in this pre-merge acceptance record.

No human F6 check remains pending. F7 requires separate approval: Request this food, editable email-draft/copy fallback, GitHub food-request/bug forms, privacy/spam guidance and verification. Stop before implementing it.

## Evidence and retained scope

- [F6 preparation/staging runbook](V2_F6_DOMAIN_REVIEW.md), [current tracker](../planning/V2_STATUS.md), [overall plan](../planning/V2_PLAN.md).
- Ignored raw/sanitized evidence: `.vercel/f6-review/release-gates.json`, `release-merge.json`, `production-verification.json`, compiled artifact and existing protocol/Preview reports.
- Both pre-existing untracked research PDFs and ignored screenshots/credentials remain excluded. Safety backups retained; no tag or branch deletion.
- Rollback plan remains in the F6 runbook. A temporary 307 is retained; a permanent 308 is not approved by this release.
