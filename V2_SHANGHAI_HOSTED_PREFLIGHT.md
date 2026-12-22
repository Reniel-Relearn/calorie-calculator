# Shanghai count references — hosted preflight and dry run

**Date:** 2026-12-19 (Asia/Manila).
**Status:** REVIEWED HOSTED MIGRATION APPLIED / VERIFIED; staging published and owner-accepted 2026-12-19. Production frontend released at 9a38cc1 and owner-accepted 2026-12-19.
**Branch:** `feature/shanghai-recipe-estimates`; base `4665abc`.

The owner approved proceeding after local/migration review. This gate executed aggregate-only hosted compatibility queries and a Supabase CLI migration dry run. No migration, account/email test, commit, push, merge or deployment was performed.

## Verified

- Linked project matches the existing shared CalorieCheck backend. Preview and production still share it.
- All eight earlier migration files match released main. The hosted ledger contains those same eight versions, with no partially applied count helper.
- Existing profile, target and food-log rows have zero violations in the bounded compatibility checks. No private row values, addresses, tokens or snapshots were exported.
- Existing public RPC definitions/grants, table grants and RLS policies match the prior verified hosted baseline. RLS remains enabled on all three private tables.
- All existing food-log constraints are validated; the 64 KiB snapshot ceiling remains present.
- `db push --linked --dry-run --skip-vault` reports **only** `20261219090000_add_recipe_count_references.sql`. The dry run explicitly states that migrations are not pushed.
- Reviewed migration SHA-256 after CRLF-to-LF normalization: `6ee4a92527c5d7c59467595df94ff3ee99852bb529bbb4c0ad5b8ec99ac0b04f`.

The preflight script initially used an incorrect name for the existing snapshot-size constraint. Repository/hosted inspection established its actual name, `food_logs_calculation_snapshot_check`; the script was corrected and the complete preflight/dry run then passed. This was a preflight assertion typo, not a hosted schema failure or modification.

Detailed aggregate evidence and command logs are ignored under `.vercel/shanghai/hosted/`. The CLI dry run proves the pending migration set, not execution of that SQL against hosted data. Actual SQL replay, RPC authorization and all-84 save/retry/edit behavior were verified separately in disposable local PostgreSQL; see [local verification](V2_SHANGHAI_LOCAL_VERIFICATION.md).

## Remaining approval and execution order

1. Explicitly authorize application of **only** the reviewed `20261219090000` migration to the shared hosted backend. Confirm protected backup/rollback readiness, recheck source hash and compatibility, and stop if conditions changed.
2. After application, read back the nine-version ledger, validator/RPC definitions/grants, constraints and compatibility. Verify earlier RLS/policies/grants remain intact. Do not modify real users' logs to test this migration.
3. Explicitly authorize separate reviewed phase commits/push and staging-only publication, excluding unsafe/unapproved research assets. Verify the exact-source PR/Preview gates, then provide the established copy-paste Preview URL and phone/desktop review checklist.
4. Stop for owner staging review. Production application merge/release remains separately gated; the public frontend stays at 81 foods until that approval.

The next implementation phase is not F8. It is the bounded count-migration application and staging-publication gate. No further provider configuration is currently required by the passed preflight.

## Authorized application and read-back - 2026-12-19

The owner explicitly authorized applying only `20261219090000` after backup and compatibility checks, then reviewed commits/push for staging only. No production frontend merge/release is authorized.

- The prior owner-encrypted 7-Zip backup remains present. A fresh bounded backup of the public application schema/data and eight prior migration sources was created outside Git in the previously approved backup folder. It is protected with Windows DPAPI CurrentUser; decrypt/re-encrypt byte fidelity and a disposable local restore of all three application tables passed, including every restored row's hash. No private rows or plaintext backup were written into the repository.
- This fresh DPAPI backup requires the same Windows user/profile; it does not replace the earlier owner-confirmed portable encrypted off-device archive. Auth identities/passwords, provider settings and Storage bytes are outside this bounded application-table backup. The local restore used synthetic/empty Auth schema and does not prove cloned-Auth login or hosted disaster recovery.
- Compatibility preflight/dry run was repeated immediately before application. Only the reviewed SQL was pending; normalized source hash remained `6ee4a92527c5d7c59467595df94ff3ee99852bb529bbb4c0ad5b8ec99ac0b04f`.
- The approved migration command completed. Hosted ledger now contains exactly nine expected versions. Count helper and both replaced RPC bodies match reviewed source; anonymous/authenticated/service-role execute privileges and fixed search paths were verified.
- Existing RLS/policies/table grants and earlier constraints remain unchanged. The new count constraint and expanded units are validated. Aggregate profile/target/log counts are unchanged; counts alone are not a byte-for-byte audit of live rows. No real-user log was edited/deleted or created for testing.
- Auth/SMTP/Turnstile, Edge Function deployment, public frontend aliases and main were not changed by this application. Preview shares this now-updated backend with production; the public 81-food frontend remains compatible.

Ignored safe summaries: `.vercel/shanghai/hosted/backup-readiness.json` and `application-verification.json`. No additional migration is authorized. Next is the already-authorized staging-only publication and exact-source verification, then owner review.

## Staging publication checkpoint

The reviewed closeout and implementation were committed separately as `ddc5687` and `65df441`, pushed only to the feature branch, and draft PR #53 opened. All five implementation-head checks and exact-source protected stable Preview verification passed. Owner acceptance is pending; see [the staging checklist](V2_SHANGHAI_STAGING_REVIEW.md). The final documentation-only handoff head is rechecked separately before review delivery. No main merge or production frontend release occurred.

## Shanghai 84-food production technical verification - 2026-12-19

Acceptance/authority commit b8c0633 passed all five exact-head PR #53 checks, branch/review rules, zero unresolved threads, accepted-runtime/file-scope checks and READY exact-source Preview verification. The authorized normal SHA-locked merge completed as 9a38cc1ecfeda56fe37f569635ce48a1293e2bf2. READY Production dpl_3gNFCc6uxMe4vGJJTp7DzfYioczP serves that source at https://caloriecheck.vercel.app/ and the retained old alias, with 84 foods and dataset v2-recipe-demo-2026-12-19.

Exact public source/nutrient values, recipe metadata, runtime equality beyond declared build/native-form flags, old-root query-preserving redirects, callback entry pages/assets, eight headers, unchanged logo/public service configuration, anonymous Auth health and retained Preview protection passed bounded read-only verification. The nine-migration backend and reviewed RPC/RLS/constraint contracts passed read-back. No additional migration, provider change, live email, real-token exchange or hosted test write occurred. No signed-in/physical-device public acceptance is claimed.

Post-merge Security CI 50444139402 passed 555 tests with zero failures/skips, build, zero dependency vulnerabilities and credential scan; CodeQL 50444139337 also passed at that source. Local main was fast-forwarded to origin/main; merged tree equals the approved head and research uploads remain excluded/preserved. See [production evidence](V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

Technical release is VERIFIED; final owner public smoke is PENDING. Post-release closeout notes are local/uncommitted; no new direct main push. Stop before F8 and unrelated work. Owner should perform the short public recipe/log/history checklist and report Shanghai production checks passed or exact issues.
