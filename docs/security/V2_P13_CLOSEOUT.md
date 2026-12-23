# V2-P13 production closeout

**Date:** 2026-12-16 (Asia/Manila).  
**Status at P13 closeout:** DONE / READY FOR FREEZE. P14 subsequently completed on 2026-12-16; the current Version 2 COMPLETE / FROZEN baseline is [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md).
**Security verdict:** PASS within the audited scope and recorded verification limits.

## Authorization and release

The owner approved documentation commit/push, every exact-head PR #43 check, merge only if all gates pass, production verification and synchronization of main, with an explicit stop before P14. This superseded the earlier migration-only instruction to leave PR #43 unmerged.

- Acceptance documentation commit: `75dd52fb7829baa1cfa8f1d8a00c8dd7d283cfe5` — `Record P13 hosted security verification and staging acceptance`.
- [PR #43](https://github.com/Reniel-Relearn/calorie-calculator/pull/43) merged at `2026-12-16T08:01:01Z` (16:01:01 Asia/Manila).
- Merge/source: `2832ba460034d8d66fcb5b477e69fb9e85abcc8b` on `main`.
- All five exact-head checks passed: Security CI `verify`, CodeQL `Analyze JavaScript and TypeScript`, `CodeQL`, `Vercel`, and `Vercel Preview Comments`.
- Review threads: none unresolved; all returned threads inspected, no additional page. Effective rules require a PR, resolved review threads and the two required CI jobs. No approving review is required by those rules.
- PR was marked ready and merged using the exact checked head; no admin bypass, force push, branch deletion or protection change.
- Post-merge [Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49749071786) and [CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49749071693) completed successfully at the merge SHA.
- GitHub reported no open code-scanning alerts at the pre-merge check. This is not a guarantee that every possible vulnerability is absent.

## Production verification

READY Production deployment `dpl_9m9P1nFuzmUBVNpc3rZu7gdgBy5v` reports target `production`, branch `main`, and exact source `2832ba4`. Read-only verification at `2026-12-16T08:01:44Z` passed:

| Check | Result |
| --- | --- |
| Canonical `https://caloriecheck.vercel.app/` | HTTP 200; points to the verified deployment |
| Retained `https://calorie-calculator-gamma-ten.vercel.app/` | HTTP 200; same deployment and app module |
| Module `/assets/app-CqAL_xnF.js` | HTTP 200; compiled environment `production` |
| Logo `/assets/caloriecheck-logo-DDHKIhgE.png` | HTTP 200; PNG response; referenced by brand markup |
| Post-save focus | Published module focuses View today's log with `preventScroll`, preserving the keyboard fix |
| Public configuration | Existing Supabase backend retained; public client-key shape and configured Turnstile present; no matched privileged `sb_secret_` key pattern |
| Security headers | CSP without unsafe-inline/unsafe-eval, HSTS, nosniff and frame DENY present on both roots |
| Confirmation/recovery query entry routes | HTTP 200, without a Vercel login redirect |
| Anonymous Supabase Auth health | HTTP 200; no Auth submission or email sent |

These are artifact/configuration/availability checks, not fresh signed-in, email, CAPTCHA, private-data or physical-device tests. They supplement the owner's accepted staging journeys and earlier P12 public acceptance. No provider configuration, SQL, account deletion or private-data mutation was performed during this release closeout.

## Hosted schema and owner acceptance

Earlier on 2026-12-16, the explicitly approved `20261215090000` migration passed zero-violation compatibility preflight and an exact single-file dry run, then was applied with Vault, roles and seeds excluded. Read-back verified eight matching migration pairs, all six validated constraints, unchanged aggregate counts and access/RPC fingerprints, and unchanged delete-account v5/JWT/source. Linked schema lint passed on sequential retry. Counts are not byte-for-byte row-content proof. No migration was reapplied during this closeout.

The owner separately reported:

- `Logo and keyboard staging passed` — requested mobile feedback review accepted.
- `Post-migration staging passed` — requested normal test-food add/edit/delete and refreshed-tracking checklist accepted.

These are human-reported passes. No credentials were collected. Previously identified device/browser: Realme C12 / Bing Android; no exact browser version or independent physical-device execution is inferred.

## Regression evidence and limits

The candidate code is unchanged since the accepted `449c6f5` UI commit; its subsequent commit contains documentation only. PR CI reran unit/security tests, build, dependency audit and tracked/build secret patterns successfully. Detailed prior evidence remains in [SECURITY_TEST_REPORT.md](SECURITY_TEST_REPORT.md): 165 Node tests, 234 pgTAP assertions in 12 local suites, 12 existing and 7 supplemental direct-API groups, and final Chrome UI/accessibility checks. Earlier four-engine results remain historical baseline, not a retest of later logo/focus edits.

No new critical/high release blocker was established. Retained limitations include:

- Preview and Production share live data under ADR-037; adversarial/destructive suites remain local. Separate hosted staging remains pending.
- Distinct authenticated own writes have no per-user quota. Capacity, provider-internal behavior and unlimited malicious traffic are not certified.
- Live credential stuffing/quota exhaustion was not performed. Category-specific NEEDS VERIFICATION labels in [SECURITY_AUDIT.md](SECURITY_AUDIT.md) retain their documented boundaries.
- Physical iPhone/Safari acceptance and professional methodology review remain outstanding; no such pass or endorsement is claimed.
- The catalog remains the curated demo subset. Food expansion, home-screen shortcut/PWA and additional features are outside this closeout.

## Documentation and next action

Local `main` was fast-forwarded to `origin/main` at the verified merge. Final evidence followed the release in documentation-only PR #44, subsequently approved and merged as `e18bb35`. Its production verification and later P14 freeze are recorded in `V2_P14_FREEZE.md`. The two pre-existing untracked research PDFs and ignored captures/credentials remain excluded.

The owner subsequently approved that documentation PR (#44) and P14. PR #44 merged as `e18bb35`; the documentation-only freeze is recorded in `V2_P14_FREEZE.md`. No tag, new feature, catalog branch switch or provider setup follows automatically.

Sanitized raw evidence remains ignored under `.vercel/p13-review/`: `pr43-merge.json`, `pr43-production.json`, `preview-publication.json` and earlier hosted-security read-back. Public documentation contains no credential values or private user rows.
