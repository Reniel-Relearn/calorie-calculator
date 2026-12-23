# V2-P10 Security, Privacy, Data Integrity and RLS Verification

**Date:** 2026-12-11 (Asia/Manila)
**Status:** DONE - user reported the P10 staging checklist passed on 2026-12-11 for `a6a5bb5`. Hosted acceptance and provider settings are human-reported; technical local/staging checks are agent-run as described below. No production rollout in this P10 closeout. Subsequent Turnstile-layout/Today-navigation chores separately passed staging per user confirmation on 2026-12-11 for `be1522d`. Current phase progress is tracked in `V2_STATUS.md`.
**Prerequisite:** User confirmed D6 staging passed at `6610cee` and authorized P10 on 2026-12-11. D6 hosted acceptance is human-reported.

## Trust model and data flows

1. Vercel serves static HTML/CSS/JS. The browser's publishable key is public configuration, not authorization. Private data is fetched directly from Supabase with the user's bearer token.
2. Supabase validates tokens; database grants and owner-based RLS protect profiles, targets and food logs. Application RPCs derive the owner from `auth.uid()`; the browser cannot reassign ownership. Client-hidden controls are not security boundaries.
3. The existing deterministic calculator and captured log snapshots remain authoritative application inputs. Constraints/RPCs reject malformed, non-finite, oversized or inconsistent data. This is a self-reported demo log, not independent proof that a user ate a particular food or that source data is clinically verified.
4. Account deletion validates the JWT through Auth, exact allowed origin, bounded JSON/password/CAPTCHA input, server-side per-user throttle and password reauthentication before service-only hard deletion. The service key remains server-side. CORS is browser policy, not authentication: a non-browser caller can spoof Origin but must still pass token, password, CAPTCHA and throttle checks.
5. Auth is a bearer-token browser flow, not an application cookie-authenticated mutation endpoint. Third-party sites do not receive the user's bearer token automatically. Origin/CSP/redirect constraints supplement RLS; they do not replace it. XSS/token theft remains a relevant residual risk.

## Findings and changes

### P10-01: stale private responses after session reset

Pending Settings/profile/log mutation completions could repopulate old UI or invoke refresh/deletion callbacks after an owner reset. Added generation/lifecycle guards to Auth operations, onboarding completion, Settings save/deletion and log edit/deletion. Old finalizers cannot unlock controls belonging to a replacement lifecycle. Reset explicitly restores control availability.

Private profile summary and edit/delete dialog text/form values are cleared during reset, rather than only hidden. Browser regression asserts those residual fields are blank after logout. Six added tests cover pending Auth completion, same-user onboarding reactivation, Settings save/deletion and log edit/deletion after reset. Existing D6 late food-save tests remain in force.

### P10-02: future-object browser grants

The read-only staging schema showed residual default table permissions including TRUNCATE for `anon` and `authenticated`. **The three existing private tables had already revoked these browser grants.** This finding concerns future tables, not demonstrated access to current private rows.

Prepared [20261211090000_harden_browser_role_defaults.sql](../../supabase/migrations/20261211090000_harden_browser_role_defaults.sql):

- Remove browser/PUBLIC defaults on future public tables and sequences.
- Remove per-schema function defaults and PostgreSQL's implicit global PUBLIC EXECUTE for **future postgres-created routines**. Per-schema revocation alone cannot override that global default.
- Revoke browser/public CREATE on the public schema and non-row-scoped administrative table privileges for browser roles; MAINTAIN is conditional on PostgreSQL 17+.
- Preserve existing SELECT, food DELETE and explicitly granted application RPC access. No data, table shape, target formula or source change.

**Review implication:** future routines created by `postgres`, including outside public, now need deliberate EXECUTE grants. Existing routines and defaults for other creator roles are unchanged. Future provider/custom migrations must be reviewed for explicit grants; do not blindly restore permissive defaults as a rollback. The migration is applied locally. Applied successfully to staging on 2026-12-11 after explicit approval; linked ledger and schema-only grant review passed.

The new 22-check pgTAP file creates disposable future tables/functions/sequences without manual revocation and proves browser denial. Existing role-switching SQL test helpers now receive explicit temporary-schema grants; production permissions are not relaxed for tests.

### P10-03: reproducibility and privacy communication

- Pin the deletion function SDK import to `2.117.2`, matching the audited frontend dependency, instead of floating on major version 2. Hosted deployment completed as ACTIVE version 4 with JWT verification enabled; no claim of a Deno transitive lockfile or complete supply-chain certification.
- Add a public, functioning Privacy and data disclosure: providers, session-token storage, no added analytics/advertising, no automatic data expiry, user deletion controls and provider-log/backup limitations.
- No privileged credential finding, applicable npm audit advisory, current cross-user access or active-table anonymous grant was found in the completed checks. Pattern scans and finite tests are not proof of absence of every vulnerability.

## Verification and evidence

| Boundary | Result |
| --- | --- |
| Unit/controller/V1 regressions, build, audit, secret scan | 162 tests; 113-module build; npm audit 0 vulnerabilities; repository/build pattern scan passed |
| Preserved local database | 11 transactional pgTAP files / 211 checks passed after local migration |
| Clean application migration replay | 7 migrations, 11 files / 211 checks passed in a disposable database, subsequently removed; schema-only local Auth/extension baseline, no user rows copied |
| Direct REST/RPC bypass | 12 grouped checks passed using two disposable local users; cleanup completed |
| Real local browser | Signup/confirmation/login/recovery, onboarding, goals, Settings/history, food save/retry, correction, deletion, session restoration/expiry, logout and private-field clearing passed |
| Edge handler | Existing tests cover exact CORS/method/content type, invalid JWT, bounded/malformed input, spoofed owner field, unavailable throttle, wrong password/CAPTCHA path, 429/Retry-After and hard-delete behavior |
| XSS/redirect/log handling | Frontend sink and console scans, safe text rendering/history fixture tests, fixed same-origin callbacks, token URL cleanup and sanitized errors passed |
| Read-only staging ledger/lint | All seven migrations match after application; no schema lint errors |
| Read-only staging schema | RLS enabled on all three application tables and private throttle; owner policies and explicit RPC grants inspected; future-default gap recorded above |
| Staging frontend baseline | `dpl_7MEvkVeb2vWeaAEkXLAK3xD2eyQF` Ready; HTTP 200; CSP, HSTS, frame denial, MIME sniffing denial, referrer policy and expected application HTML inspected. This is D6 `6610cee`, not the unpushed P10 code |

REST coverage includes anonymous/owner/other-user reads; spoofed inserts and ownership updates; cross-user deletion; valid owner onboarding/logging/deletion; invalid token; denied client throttle RPC; no owner RPC argument; malformed snapshot, negative quantity, oversized food name and inconsistent local date; idempotent replay; account cascade and deleted-owner token isolation. Current-table allow/deny and constraints are additionally covered in pgTAP. No load test or hostile traffic was sent to staging.

The replay is **not a hosted backup/restore drill** or a full Supabase platform reset. It tests application migrations against the installed local Auth/extension schema. Free-tier database recovery, provider logs, email quotas and live CAPTCHA cannot be certified by local tests. Logout is local-device signout; already issued JWTs may remain valid until expiry. RLS remains mandatory; deleted-account application rows are removed by cascade. Account deletion does not erase provider security logs or backups on demand.

## Reproduce safely

With Docker and the preserved alternate-port local stack running:

```powershell
npm.cmd run check
npm.cmd run test:migrations:local
npx.cmd supabase test db C:/Users/galan/Projects/calorie-calculator/supabase/tests/database --workdir .vercel/d4-local-stack
npm.cmd run test:security:local
$env:AUTH_TEST_MAILPIT_URL = 'http://127.0.0.1:56324'
npm.cmd run test:auth:local
```

The REST suite reads `.vercel/p10-local-credentials.json` (or `SECURITY_TEST_CONFIG`), produced from local `supabase status -o json`. It explicitly rejects hosted URLs; never supply staging credentials. Generate/parse that local status privately with an agent or local terminal; do not paste its values in chat. Ignored credential/status files used for this run were removed afterward. Never commit status output, database dumps, browser tokens or captures.

The replay uses only `supabase_db_calorie-calculator`, a random disposable database, schema-only Auth/extension definitions and shared local database roles. It never resets the developer's database. It cleans up its own database in `finally`. The REST suite cleans up its two synthetic accounts.

## Completed closure checklist (retained for repeat verification)

### 1. Reviewed staging application completed

On 2026-12-11 the user approved commit/push, the reviewed migration and pinned deletion-function deployment and reconfirmed existing provider settings (human-reported, not dashboard inspection by the agent).

- P10 implementation committed/pushed as `b9bc5b2` (`Harden V2 security privacy and data integrity`).
- Fresh dry run proposed only `20261211090000_harden_browser_role_defaults.sql`; applied successfully to linked staging `refqjrqxtgwfgxdbbcgw`. All seven ledger entries match; linked lint reports no schema errors.
- Schema-only inspection confirms RLS on profiles/targets/logs/private throttle, retained authenticated SELECT/food DELETE/explicit application RPC grants, and removal of browser defaults on future public objects.
- Full schema-only dump also confirms the global postgres default PUBLIC function EXECUTE revoke. One unauthenticated POST to the hosted function returned HTTP 401; this checks the gateway only, not authenticated deletion/CAPTCHA.
- `delete-account` deployment is ACTIVE version 4, `verify_jwt: true`, bundle SHA-256 `6807ab09ea01e082311e6be625b639f06b21965801264f58c256a63bd6e88ea1`. SDK import pinned to `2.117.2`.
- Preview `dpl_7stDgKgUje2jf5W583UUGm6jv9wc` reached Ready for the implementation; authenticated preview smoke returned HTTP 200, expected CSP/HSTS/frame/MIME/referrer headers and the privacy disclosure.
- All five PR #14 checks passed for the implementation commit. No merge or production frontend deployment.
- Post-deployment human browser acceptance below was reported passed on 2026-12-11. Provider-setting confirmation does not substitute for this new build's hosted acceptance.

### 2. Confirm provider-only settings; do not send secrets

1. Open the linked Supabase staging project `refqjrqxtgwfgxdbbcgw`.
2. Authentication > Sign In / Providers > Email: confirm email confirmation remains enabled, password minimum is at least the application's 8 characters, and unused anonymous/SMS/Web3/OAuth providers remain disabled. Paid leaked-password controls are not required on the approved free plan.
3. Authentication > Attack Protection: confirm Turnstile remains enabled. Do not copy its secret. Authentication > Rate Limits: confirm existing approved limits have not been raised/disabled; report only non-secret values or pass/fail. No attack flood is needed.
4. Authentication > URL Configuration: confirm the intended Site URL and exact production/stable-preview callback URLs; remove obsolete/broad preview wildcards if present after checking current needs. Keep only local origins actually used for development.
5. Database security settings: confirm SSL enforcement remains enabled. Storage: confirm no public upload buckets have been added; this app implements no uploads. Review Auth users/table contents yourself and confirm staging uses test-only accounts/records. Do not export personal rows or email screenshots into the repository/chat.
6. Edge Functions > delete-account: confirm JWT verification remains enabled and `ALLOWED_ORIGINS` includes the exact stable preview and public application origins, not `*`. Secret keys must remain function-only; browser configuration contains only publishable values.
7. Vercel project > Settings > Deployment Protection and Firewall: confirm the previously approved free controls remain active. Vercel WAF does not throttle direct requests to Supabase Auth/REST; do not replace CAPTCHA/RLS with frontend firewall rules.

### 3. Verify after authorized staged application

The agent rechecks migration ledger/lint/default grants, function deployment, PR checks and Ready preview. On phone and desktop: login/CAPTCHA, profile load, Analyze/save, Today/Week, Settings change and logout. Confirm the privacy disclosure is readable. Use a disposable account for wrong-password deletion, bounded throttle and successful deletion; never repeatedly delete/test a real account. Confirm a signed-out refresh cannot restore private data. Report sanitized pass/fail only.

Stable preview:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

### 4. Confirm free-tier operating boundary

Keep staging synthetic. No reliable hosted backup recovery, PITR, SLA, uninterrupted email delivery or paid WAF/password features are claimed. Before accepting real user data in a production launch, P12 must establish the approved environment, backup/export handling and recovery procedure. A schema replay alone does not meet that requirement. No paid upgrade is authorized here.

Review/application/settings and staged acceptance gates passed; P10 closed after user confirmation on 2026-12-11. At that closeout P11 was not started; subsequent phase progress is tracked in `V2_STATUS.md`. Suggested commit: `Harden V2 security privacy and data integrity`.

## Changed files

- Session/privacy implementation: `js/auth/auth-controller.js`, `js/profile/profile-controller.js`, `js/profile/profile-view.js`, `js/settings/settings-controller.js`, `js/logs/log-management-controller.js`, `js/logs/log-management-view.js`, `index.html`.
- Database/function: new migration and `browser_role_defaults.test.sql`; explicit temporary-helper grants in eight existing SQL test files; pinned `supabase/functions/delete-account/index.ts`.
- Verification: two new local integration scripts, `package.json`, Auth/profile/settings/log-management unit tests and existing browser integration harness.
- Documentation: this report, D6 closeout, current status/plan, research/decision records, README/roadmap/testing/operations updates.

Commit/push and the reviewed staging migration/function deployment were explicitly authorized on 2026-12-11. No branch creation, merge or production deployment is authorized. Existing untracked research PDFs remain untouched/excluded.
