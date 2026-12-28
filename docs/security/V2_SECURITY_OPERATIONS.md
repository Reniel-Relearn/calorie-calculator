# CalorieCheck V2 Security Operations

**Status:** S0 implemented and verified 2026-10-21; P11 owner-accepted 2026-12-12 with iPhone unavailable. P12 is **DONE** following the owner's 2026-12-15 report that all five final production checks passed. PR #14 is merged and the reviewed V2 artifact is public. Final authenticated/email/CAPTCHA/core/deletion acceptance is human-reported; agent checks retain their recorded limits. P13 is DONE / READY FOR FREEZE after the approved 2026-12-16 PR #43 production closeout; P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN. See `docs/releases/V2_P14_FREEZE.md`.

**Reviewed:** 2026-10-19; P12 operational state reconciled 2026-12-15 against `docs/releases/V2_P12_RELEASE_VERIFICATION.md` and `docs/planning/V2_STATUS.md`.

**Cost constraint:** Supabase Free, Vercel Hobby, GitHub Free features, and Cloudflare Turnstile Free only

## Configuration contract

### Browser and Vercel

- `VITE_APP_ENV` must be `production` for Vercel Production and `staging` for Preview; `local` is reserved for local development. A production build mode does not replace this application setting.
- `VITE_SUPABASE_URL` is the public Supabase project URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY` is the public browser key.
- `VITE_TURNSTILE_SITE_KEY` is the public Cloudflare Turnstile site key.
- No secret, service-role key, database password, SMTP credential, Turnstile secret, Vercel token, or provider management token may use a `VITE_*` name.

Authentication fails closed on staging and production when the Turnstile site key is absent. Local development without a key uses a local-only adapter because local Supabase CAPTCHA is disabled.

### Edge Function

`delete-account` permits these exact origins by default:

- `https://calorie-calculator-gamma-ten.vercel.app`
- `http://127.0.0.1:5173`
- `http://localhost:5173`

An `ALLOWED_ORIGINS` Edge Function secret may replace this comma-separated list when another stable origin is approved. Never use `*`. The managed Supabase URL and server credentials stay in the Edge Function environment.

The deployed P12 override was updated on 2026-12-15 to retain all three defaults and add the final hostname and stable branch preview:

- `https://calorie-calculator-gamma-ten.vercel.app`
- `http://127.0.0.1:5173`
- `http://localhost:5173`
- `https://caloriecheck.vercel.app`
- `https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app`

All five exact-origin `OPTIONS` checks passed; an unrelated origin returned 403. These preflight checks do not exercise authenticated deletion. Fresh H5 readback found the function ACTIVE v5 with JWT verification enabled, with an update timestamp of 2026-12-11. Read-only download confirmed `index.ts` and `handler.js` are byte-equal to reviewed main source. This supersedes earlier v4 notes for the current deployed state; no function source change or redeployment accompanied the H4 origin update or H5 release.

## Historical S0 provider setup

The H1-H6 instructions below record the original S0 rollout, including its then-current CLI access, SMTP and staging assumptions. They are not the P12 blocker list or authorization to reapply settings. Use the current P12 checkpoint below and `docs/releases/V2_P12_RELEASE_VERIFICATION.md` for active actions.

## Human blocker H1: Cloudflare Turnstile Free

1. Sign in to a free Cloudflare account.
2. Open **Turnstile** and select **Add widget**.
3. Name it `CalorieCheck staging`.
4. Add the exact hostname `calorie-calculator-gamma-ten.vercel.app`. Do not add `vercel.app` broadly.
5. Choose **Managed** mode and create the widget. Pre-clearance is not required.
6. Copy the **sitekey** into Vercel project **Settings > Environment Variables** as `VITE_TURNSTILE_SITE_KEY` for the environment used by staging. The sitekey is public.
7. In Supabase, open the linked staging project, then **Authentication > Settings > Bot and Abuse Protection**. Enable CAPTCHA, select **Cloudflare Turnstile**, and paste the **secret key** there.
8. Never paste the Turnstile secret into chat, Git, `.env.local`, Vercel, or any `VITE_*` variable.

Success means signup, login, password-reset, and account-deletion forms show a usable challenge, an incomplete challenge is rejected safely, and a completed challenge permits the normal Auth request.

## Human blocker H2: Supabase Free settings review

In the linked staging project:

1. Enable MFA on the Supabase administrator account and remove unknown organization members or access tokens.
2. Confirm email signup and email confirmation are enabled; anonymous signup, phone signup, social providers, and unused providers remain disabled.
3. Confirm minimum password length is at least 8. Enable secure password change if the dashboard makes it available without breaking the tested recovery flow. Leaked-password protection is not required when unavailable on Free.
4. Confirm Site URL is `https://calorie-calculator-gamma-ten.vercel.app/`.
5. Keep only the exact deployed confirmation/recovery origin and required local development origins in Redirect URLs. Do not add an under-maintenance page or broad unrelated domain.
6. Open **Authentication > Rate Limits**. Record the current units before editing. Use this conservative starting policy when the labels match the current Supabase documentation:
   - signup, recovery, and resend request bucket: retain 30 per 5 minutes per IP;
   - verification requests: 20 per 5 minutes per IP;
   - token refresh/token endpoint: retain 150 per 5 minutes per IP;
   - anonymous sign-ins: disabled;
   - built-in email provider: accept its provider-enforced two emails per hour project limit until a future SMTP decision.
7. Do not repeatedly test email sending. Use one disposable account and bounded requests.
8. Review **Security Advisor**, **Performance Advisor**, Auth logs, API logs, and Function logs. Save non-secret finding titles and resolutions only.
9. Confirm no public Storage bucket exists and no application table is added to Realtime.
10. Confirm SSL enforcement and direct database network restrictions available on the current plan. Do not enable a restriction that blocks the CLI before a tested management path exists.

Success means normal authentication still works, deliberate bounded abuse returns safe 429 responses, and no dashboard warning identifies an unresolved high-impact access-control issue.

## Human blocker H3: Vercel Hobby controls

1. Open the CalorieCheck Vercel project.
2. Under **Settings > Deployment Protection**, enable **Vercel Authentication with Standard Protection** for preview/deployment URLs. The stable production domain remains public on Hobby.
3. Open **Firewall** and review recent traffic before adding a rule.
4. Create no more than the Hobby allowance. Start a candidate rule in **Log** mode and observe legitimate mobile, desktop, callback, and accessibility traffic.
5. Change a rule to Challenge or Deny only when the match represents proven malicious or impossible application traffic.
6. Keep Attack Challenge Mode off during normal operation. Enable it temporarily during an active traffic incident.
7. Review Usage and available alerts. Do not claim advanced managed WAF or rate limiting that Hobby does not provide.

Success means previews require Vercel authentication, the public domain remains usable, and no rule blocks normal or assistive access.

## Human blocker H4: GitHub Free repository controls

The local GitHub CLI credential is currently invalid. Reauthenticate with `gh auth login -h github.com` before asking Codex to push the branch or open the pull request. Never paste a GitHub token into chat or a project file.

After the branch is pushed and Security CI has produced check names:

1. Open **Settings > Rules > Rulesets** and create an active branch ruleset targeting `main`.
2. Require a pull request before merging, require resolved conversations, block force pushes, and block branch deletion.
3. Require the `Security CI / verify` and CodeQL checks after they have run at least once.
4. Under **Settings > Code security and analysis**, enable Dependabot alerts, Dependabot security updates, secret scanning, push protection, and private vulnerability reporting where the repository/account offers them for free.
5. Confirm CodeQL uploads results. If GitHub offers default setup instead, use only one CodeQL setup to avoid duplicate analysis.

Success means direct changes to `main` are rejected and a pull request cannot merge while a required security check fails.

## Human blocker H6: Reviewed remote application

After reviewing the SQL migration and function changes, approve these remote operations separately:

1. Apply `20261019090000_harden_account_deletion.sql` to linked staging.
2. Deploy the `delete-account` Edge Function with JWT verification enabled.
3. Deploy the Vercel branch with `VITE_TURNSTILE_SITE_KEY` configured.
4. Run the bounded staging matrix in the V2-S0 plan with synthetic accounts only.

Do not send keys or passwords in chat. Report only pass/fail outcomes and sanitized provider error codes.

## Monitoring routine

Current P13 supplemental gate COMPLETE, 2026-12-16: only approved migration `20261215090000` was applied after zero-violation preflight and a single-file dry run. Eight migration pairs, six validated constraints, unchanged aggregate counts/access/RPC fingerprints and linked schema lint passed. Owner logo/keyboard and post-migration normal-write acceptance passed. PR #43 merged as `2832ba4` after five exact-head checks; main CI and both public aliases passed exact-source production verification. Main now contains all eight migrations; no ledger repair/reset or function redeployment is required. Local adversarial suites remain local. See [closeout evidence](V2_P13_CLOSEOUT.md), [security audit](SECURITY_AUDIT.md) and [test report](SECURITY_TEST_REPORT.md). P14 freeze subsequently completed on 2026-12-16; see `docs/releases/V2_P14_FREEZE.md`.

Check weekly during public testing and immediately after an alert:

- Vercel Usage and Firewall traffic;
- Supabase Auth, API, Postgres, and Edge Function logs;
- Supabase Security and Performance Advisors;
- GitHub Dependabot, secret-scanning, and CodeQL alerts;
- Cloudflare Turnstile analytics for unusual solve/failure patterns.

Investigate elevated 401/403/429 responses, recovery-email spikes, deletion-function spikes, unexpected database traffic, quota warnings, and sudden Vercel traffic changes. Never copy raw tokens, passwords, email bodies, or personal food logs into issues.

## Incident actions

1. Preserve only non-secret timestamps, request categories, status counts, deployment identifiers, and provider event IDs.
2. If traffic is active, enable Vercel Attack Challenge Mode temporarily and disable new Supabase signups if account creation is the abused path.
3. If a credential may be exposed, rotate it in the owning provider, remove it from every environment, invalidate affected sessions where supported, and redeploy. Git history cleanup alone does not rotate a secret.
4. If a deployment introduced the problem, use Vercel to promote the last verified deployment or revert the change through Git and redeploy.
5. If Supabase is unavailable or a free quota is exhausted, show the existing recoverable error state and pause public testing. Do not loop retries.
6. Record the cause, containment, recovery, and any control change without storing personal data.

## Free-tier limitations and upgrade trigger

The current setup has no promised uptime, point-in-time recovery, managed OWASP coverage, advanced WAF rate limiting, extended log retention, or guaranteed email delivery. Synthetic fixtures and destructive/security/database suites run only against local Docker. The retained hosted backend contains real accounts and is shared by Preview and Production; controlled disposable-account smoke is separately bounded.

Reconsider a paid plan only after separate approval if public traffic becomes sustained, real personal data is planned, reliable recovery/backups become mandatory, free quotas repeatedly interrupt testing, or a required security control has no adequate free alternative. No trial or billing change is authorized by V2-S0.


## P10 revalidation - 2026-12-11

Earlier H1-H6 instructions above describe the original S0 rollout. P10 review/application/provider evidence is in `docs/security/V2_P10_SECURITY_VERIFICATION.md`. D6 staging passed. After explicit user approval, the additive default-privilege migration was applied to staging and the pinned delete-account SDK deployed as ACTIVE version 4 with JWT verification enabled. Seven migration ledgers matched, linked lint was clean and the Ready preview/PR checks passed. Existing provider settings were reconfirmed by the user; hosted P10 browser acceptance was reported passed on 2026-12-11 for `a6a5bb5`. Subsequent Turnstile/Today UI chores passed staging per user confirmation on 2026-12-11 (`be1522d`), and P11 passed per user confirmation on 2026-12-12 with iPhone unavailable. This historical checkpoint did not include a production rollout or merge; the later H5 outcome is recorded below. The migration's global routine default applies to future postgres-created functions, which require explicit EXECUTE grants; existing RPC grants remain intact.

Application rows remain until user deletion; no automatic profile/log expiry is implemented. Hard deletion cascades active rows but does not promise provider-log/backup erasure or instant revocation of already-issued JWTs. The P12 H2 protected export and isolated restore passed within the limits recorded below; local schema replay alone is not a data-recovery test. Existing no-SLA/free-email/availability limitations remain.


## Initial V2 release exception - ADR-037 (2026-12-12)

The owner approved reuse of existing Supabase `refqjrqxtgwfgxdbbcgw` and Vercel `calorie-calculator` for the V2 release. Treat the backend as production, preserve all four user-reported accounts/records, and use exact existing-backend CSP/public configuration. Branch previews share live data, functions, schema and Auth/email quotas; do not certify environment isolation. Synthetic fixtures and destructive/security/database suites run only against local Docker. Hosted smoke uses controlled disposable accounts and cleans only those accounts after approval.

Separate Supabase/Vercel staging remains a pending follow-up after the completed V2 integration to main; revisit before further high-impact remote experiments. This supersedes earlier instructions to provision a second backend before this release. The current owner/agent action list is `docs/releases/V2_P12_RELEASE_VERIFICATION.md`; older S0/P10 dashboard instructions are historical and must not overwrite current URL/provider settings blindly.

## P12 checkpoint - 2026-12-15

- **H2 complete, 2026-12-14:** The agent performed a protected read-only export outside the repository and an isolated local restore. All 40 exported tables matched, and 11 suites / 211 pgTAP checks passed. Hosted records and the existing local application database were not modified. The owner confirmed actual archive encryption, a successful archive test and an encrypted off-device copy; encryption and retention are owner-confirmed, not agent-tested. SQL recovery does not clone provider Auth/SMTP/CAPTCHA settings, signing keys, function secrets or Storage bytes; cloned Auth login was not tested. No scheduled backup automation is claimed.
- **H3 owner-accepted, 2026-12-15:** The dedicated Gmail sender/App Password were owner-prepared, SMTP was entered privately by the owner, and confirmation and password recovery were reported working. The agent received no credential and performed no hosted email/login journey or SMTP mutation. A protected preview may confirm email at Supabase before Vercel intercepts the app redirect; recovery still needs the callback session and password-update form. Final public-origin behavior, sender/body presentation and non-team-recipient checks were subsequently accepted by the owner under H5 below.
- **Historical H4 environment checkpoint, 2026-12-15, before H5:** Vercel was split into `VITE_APP_ENV=production` for Production and `VITE_APP_ENV=staging` for Preview; other variable metadata was preserved. The staged Production candidate at source `8de95ad` compiled `production`, and its matching Preview compiled `staging`, both on Node 24. At that checkpoint the old artifact still served the public aliases; the later H5 release below supersedes that deployment state.
- **H4 extra domain and function origins applied, 2026-12-15:** `caloriecheck.vercel.app` was attached and verified on the existing Vercel project while preserving the old public alias and stable preview. Domain assignment alone left the earlier Production artifact in place until H5. The deployed five-origin function override and bounded preflight evidence are recorded above. No SQL migration or function source/redeployment was required.
- **H4 Auth URLs applied, 2026-12-15:** A sparse two-field Supabase CLI update set Site URL to `https://caloriecheck.vercel.app/` and expanded the redirect list from ten to thirteen entries, preserving all ten earlier entries and adding the exact new root, `/?auth=confirm` and `/?auth=recovery` URLs; zero entries were removed. Sparse verification reports zero pending fields. The update left 21 unrelated remote-only Auth fields undeclared, including SMTP/CAPTCHA fields. Their before/after value equality was not verified because the baseline was unavailable; omission from this update is the evidence boundary. Final-origin email/CAPTCHA/session behavior was accepted by the owner under H5.
- **H4 Turnstile hostname owner-confirmed, 2026-12-15:** The owner reported `caloriecheck.vercel.app` was added to the correct existing widget. The agent did not inspect that widget; the connected account exposed an unrelated widget, which was not changed. Final-origin CAPTCHA behavior was subsequently included in the owner's H5 acceptance.
- **Historical H4 candidate verification, 2026-12-15, before H5:** Source `8de95adca5280ee111c521e6eeedd984c76bd70f` had all five PR checks SUCCESS and MERGEABLE/CLEAN status. The clean source upload contained 191 tracked files and zero unsafe files. Staged Production `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6` was READY on Node 24 with compiled `production`; matching Preview `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ` was READY with compiled `staging`. Root/module HTTP 200, navigation/private shell, retained backend, public-key shape, configured sitekey and CSP/HSTS checks passed for both. Ignored evidence: `.vercel/p12-review/candidate-verification-20261215.json`. Both public aliases then targeted `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`; H5 below records the subsequent replacement.
- **H5 merge and public deployment, 2026-12-15:** After final owner approval, PR #14 merged at 07:42:41 UTC as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`. Main Security CI and CodeQL succeeded. READY Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` now serves canonical `https://caloriecheck.vercel.app/` and the retained old public alias. Local `main` was fast-forwarded to `origin/main`. Node 24, compiled `production`, the exact retained backend and expected security headers were verified; public root and confirmation/recovery query entries returned HTTP 200 without Vercel login. Seven migrations match, Auth retains all thirteen callbacks with no pending URL changes, and the fresh function v5/JWT/source comparison above passed without redeployment. Static entry/configuration checks do not verify actual email/session/deletion behavior.
- **H5 anonymous UI smoke, 2026-12-15:** Sixteen Chrome checks passed across landing/login/signup/recovery at 320/390/768/1280px, with no page overflow, usable labels/targets/focus and twelve unclipped challenge-frame checks. No forms were submitted or Supabase requests made. Auxiliary Cloudflare DNS failures occurred in the runner; challenge completion and clean third-party networking are not claimed. Sanitized results and sixteen screenshots are ignored under `.vercel/p12-review/public-anonymous-ui-20261215/`; representative phone/desktop captures were inspected.
- **H5 final owner acceptance - DONE, 2026-12-15:** The owner answered **"All final production checks passed"**, accepting the five final checks: existing-account/original-password data preservation; controlled external-recipient signup, CAPTCHA and confirmation with expected sender/links and no Vercel login; onboarding and signed-in calculator/log/Today/Week/Settings/history/edit-delete flows; password recovery and new-password login; and deletion of only the disposable account with former credentials rejected. This closes H5 and P12 through human-reported acceptance, not an agent-run hosted authenticated journey. P11 physical iPhone review remains unavailable. P13 is DONE / READY FOR FREEZE after the approved 2026-12-16 PR #43 production closeout; P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN. See `docs/releases/V2_P14_FREEZE.md`. Separate hosted staging remains the deferred operational follow-up, and P12 documentation closeout merged through PR #42 as `63c0d41`.

## Shared release operations, 2026-12-24

Follow [ADR 053](../engineering/V2_DECISIONS.md#v2-adr-053---shared-project-release-isolation) and the [review and recovery runbook](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging). Preview shares the live project. Enforce [migration safeguards](../../AGENTS.md) before any hosted SQL. Keep publisher credentials in separate protected environments. Check role privileges and tester assignments before publication. Revoke affected access on suspected exposure. Require separate staging infrastructure before F10.
