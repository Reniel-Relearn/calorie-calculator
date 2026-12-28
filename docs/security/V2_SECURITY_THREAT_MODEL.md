# CalorieCheck V2 Security Threat Model

**Status:** S0 and P10 completed; P11 was owner-accepted 2026-12-12 with iPhone unavailable. P12 is **DONE** following the owner's 2026-12-15 report that all five final production checks passed. PR #14 is merged and the reviewed V2 artifact is public. Final authenticated/email/CAPTCHA/core/deletion acceptance is human-reported; agent checks retain their recorded limits. P13 is DONE / READY FOR FREEZE after the approved 2026-12-16 PR #43 production closeout; P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN. See `V2_P14_FREEZE.md`.

**Reviewed:** 2026-10-19; P12 disposition reconciled 2026-12-15 against `V2_P10_SECURITY_VERIFICATION.md`, `V2_P12_RELEASE_VERIFICATION.md` and `V2_STATUS.md`. Provider/public-artifact checks and the applied H4 changes below are bounded evidence, not a new security audit.

**Scope:** V2-S0 controls and subsequent P10-P12 release risks on the retained hosted backend.

## Assets and trust boundaries

Protected assets are authentication credentials, managed sessions, private profiles, energy-target history, food-log history, the privileged account-deletion credential, provider administration accounts, deployment settings, and free-tier capacity.

The browser is untrusted. Vercel serves static files and response headers. Browser requests then cross separate boundaries into Cloudflare Turnstile, Supabase Auth, the Supabase Data API, PostgreSQL functions and RLS, and the `delete-account` Edge Function. GitHub and provider dashboards are separate administrative boundaries. Vercel Firewall does not cover direct browser-to-Supabase traffic.

## Public endpoint inventory

| Component | Public request | Authentication and accepted data | Primary control layer |
|---|---|---|---|
| Vercel static app | `GET`/`HEAD` for HTML and assets | None | Vercel DDoS mitigation, response headers, CSP, safe caching |
| Turnstile | Cloudflare challenge script and frame | Public site key; short-lived challenge token | Exact widget hostname, Supabase server-side token validation |
| Supabase Auth | Signup, password login, recovery, verification, refresh | Email, password, CAPTCHA token, managed refresh token | CAPTCHA, hosted Auth rate limits, email confirmation, sanitized errors |
| Profiles | Authenticated Data API `SELECT` | Current session | Table grants plus owner RLS |
| Targets | Authenticated Data API `SELECT` | Current session | Table grants plus owner RLS and non-overlap constraints |
| Food logs | Authenticated `SELECT`/`DELETE` and reviewed mutation RPCs | Bounded snapshots, quantities, dates, generated request ID | Owner RLS, constraints, owner-derived RPCs, bounded pagination |
| Onboarding/settings RPCs | Authenticated `POST` through Data API | Canonical profile and target data | Fixed search path, `auth.uid()`, least-privilege execute grants |
| Account deletion | Edge Function `POST`/`OPTIONS` | Bearer token, exact confirmation, current password, CAPTCHA token | Gateway JWT check, handler identity validation, exact-origin CORS, 4 KiB body limit, durable per-user throttle, CAPTCHA-backed reauthentication, server-only admin deletion |

No custom endpoint accepts a caller-supplied owner ID for an owner-derived mutation. The deletion endpoint stores no password, token, email, request body, or IP address in its throttle table.

## Findings and disposition

| Severity | Exploit path | Component | Control and verification | Disposition |
|---|---|---|---|---|
| High | Automated signup/login/recovery traffic exhausts Auth or email quotas | Supabase Auth | Turnstile on signup, login, and recovery; single-use tokens; pending locks; hosted limits; safe 429 guidance | Configured in S0; provider settings reconfirmed and hosted P10 acceptance reported by user 2026-12-11 |
| High | Repeated password guesses against account deletion | Edge Function | JWT and `getUser`, Turnstile token, five attempts per 15-minute window, atomic database counter, `429` and `Retry-After` | Migration applied; fresh H5 readback found ACTIVE v5/JWT enabled and source byte-equal to reviewed main; local throttle tests and human-reported hosted P10 acceptance passed; final public disposable-account deletion owner-accepted 2026-12-15 |
| High | Privileged key enters client or Git | Build and repository | Only publishable values use `VITE_*`; tracked/build secret scan; ignored local env; managed Edge Function secret | Source/build scans passed; provider settings reconfirmed by user; no absolute secret-absence guarantee |
| High | Cross-user private data access | Data API and PostgreSQL | Least-privilege grants, owner RLS, owner-derived functions, allow/deny pgTAP matrix | P10 pgTAP 211 checks, local two-user REST/RPC isolation and migration replay passed; staging schema/grants inspected |
| Medium | Malicious site invokes account deletion from a browser | Edge Function | Exact origin allow list, narrow preflight, no wildcard CORS, password reauthentication | Unit tested; P12 five exact-origin preflights passed and an unrelated origin returned 403 after the deployed allow-list update; authenticated final-origin disposable-account deletion owner-accepted 2026-12-15 |
| Medium | Oversized or malformed deletion request consumes resources | Edge Function | JSON content type, exact field set, 4 KiB streamed limit, bounded strings | Unit tested |
| Medium | Stored/reflected content executes as code | Browser UI | `textContent` rendering, no executable HTML sinks or dynamic code, enforced CSP | Static/browser regressions and deployed P10 CSP smoke passed; XSS remains an ongoing risk |
| Medium | Site is framed or browser capabilities are abused | Vercel response | `frame-ancestors 'none'`, `X-Frame-Options: DENY`, Permissions Policy, nosniff, referrer policy | Configuration tests and deployed CSP/HSTS/frame/MIME/referrer header smoke passed |
| Medium | Dependency or workflow compromise | npm and GitHub Actions | Locked npm install, high-severity audit gate, Dependabot, Security CI, CodeQL, restricted workflow permissions | S0 GitHub protection setup completed; release main Security CI/CodeQL passed at a04f6011; ongoing dependency review required |
| Medium | One dashboard view retrieves excessive rows | Data API | Date/owner filters, 1,000-row pages, five-page maximum | Unit tested |
| Medium | Public traffic exhausts free-tier capacity | Vercel/Supabase | Provider DDoS controls, CAPTCHA, hosted limits, narrow WAF after observation, monitoring and incident runbook | Existing free controls reconfirmed by user; finite capacity, quota exhaustion and availability risk remain |
| Low | Source maps reveal readable application source | Vite build | Production source maps explicitly disabled | Build/configuration/security checks passed; P12 release accepted 2026-12-15 |

## Residual risks

### P13 supplemental findings — hosted remediation verified 2026-12-16

The expanded 2026-12-15 audit reproduced authenticated non-finite input persistence and unbounded target JSON metadata (S13-01/02). Additive finite numeric/date constraints and a 65,536-byte aggregate target-metadata bound pass local replay/RPC tests. After explicit approval, migration `20261215090000` was applied to the shared hosted backend on 2026-12-16 following a zero-violation compatibility check and a single-file dry run. Eight migration pairs match; six constraints are validated; aggregate row counts and RLS/grant/policy/RPC fingerprints are unchanged; linked schema lint passes. The owner accepted logo/keyboard staging. The owner reported post-migration normal-write PASS on 2026-12-16. The separately approved PR #43 merge and exact-source production verification then passed; main Security CI/CodeQL passed. P13 is DONE / READY FOR FREEZE; P14 subsequently completed; Version 2 COMPLETE / FROZEN is recorded in [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md). No adversarial production payload was sent. See [SECURITY_AUDIT.md](SECURITY_AUDIT.md) and [SECURITY_TEST_REPORT.md](SECURITY_TEST_REPORT.md) for exact evidence and limits. Existing distinct authenticated writes remain unmetered per user; UI pagination is not a server write quota.

- A public application can still receive malicious traffic; free plans do not provide service-level availability guarantees.
- Vercel controls do not protect direct Supabase endpoints.
- Supabase Free does not provide every advanced password, backup, recovery, log-retention, or network-control feature.
- CAPTCHA creates user and accessibility friction and must pass real mobile and keyboard testing.
- A stolen valid session plus the current password can authorize account deletion. The endpoint therefore validates both, throttles attempts, and returns generic errors.
- Provider configuration can drift outside Git. `V2_SECURITY_OPERATIONS.md` is the required review record.
- The saved Vercel application environments are Production=`production` and Preview=`staging`. Released main `a04f6011` is served by READY Node 24 Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY`, with compiled `production` and the exact retained backend verified. A production build mode alone does not set the application environment.
- Canonical `https://caloriecheck.vercel.app/` and the retained old public alias now serve that released deployment. A sparse two-field Supabase CLI update applied the final Auth Site URL and three exact new redirects, retaining all ten earlier entries (13 total). The owner confirmed the new hostname was added to the correct Turnstile widget on 2026-12-15. The agent did not inspect that widget; no unrelated connected widget was changed. Anonymous frame presence/layout passed; final-origin challenge completion was owner-accepted under H5. Auxiliary Cloudflare DNS requests failed in the agent's browser runner, so agent challenge completion is not claimed.
- Protected previews can intercept the app redirect after Supabase confirms an email. Successful manual login alone does not verify automatic callback sign-in or recovery. H3 confirmation/recovery and the final public-origin external-recipient/sender/callback checks passed by owner report on 2026-12-15; these do not establish guaranteed future delivery or preview isolation.

## Authoritative references

- [Supabase production checklist](https://supabase.com/docs/guides/deployment/going-into-prod)
- [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits)
- [Supabase CAPTCHA protection](https://supabase.com/docs/guides/auth/auth-captcha)
- [Supabase Edge Function CORS](https://supabase.com/docs/guides/functions/cors)
- [Cloudflare Turnstile widget management](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/)
- [Cloudflare Turnstile hostname management](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/)
- [Vercel Firewall](https://vercel.com/docs/vercel-firewall)
- [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection)
- [GitHub ruleset rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [Vite environment variables](https://vite.dev/guide/env-and-mode)


## Post-design verification evidence

P10 local and technical staging evidence is in [V2_P10_SECURITY_VERIFICATION.md](V2_P10_SECURITY_VERIFICATION.md). User-reported acceptance covers `a6a5bb5`, with separate Turnstile/Today acceptance at `be1522d`. Those provider confirmations are human-reported. These are bounded checks, not a penetration test, load test, compliance certification, guaranteed recovery or immunity from attacks. P11 local responsive/accessibility/browser QA passed and hosted acceptance was owner-reported on 2026-12-12, with physical iPhone review unavailable; its acceptance documentation is committed as `2a05312`. P12 H4 configuration, H5 merge/public deployment and final owner-reported production acceptance are recorded below.


## P12 shared-backend exception - user-approved 2026-12-12

ADR-037 retains the existing backend for the initial V2 release; separate hosted staging remains a pending follow-up after the completed integration to main. Hosted branch previews share production users/schema/functions/quotas: a preview mutation or schema error can affect real users despite a separate frontend URL. Accepted residual risk is reduced by Docker-only synthetic fixtures and destructive/database/security suites, controlled disposable-account hosted smoke, protected backup/recovery, reviewed compatible migrations, exact origins/provider controls and explicit merge/cutover approval. RLS user isolation is not environment isolation. Four pre-existing accounts are owner-reported; no record is disposable merely because use is limited.

P12 H2 passed on 2026-12-14: a protected read-only export outside the repository restored into an isolated local database, all 40 exported tables matched, and 11 suites / 211 pgTAP checks passed. Hosted records and the existing local application database were unchanged. Actual archive encryption/test and encrypted off-device retention are owner-confirmed. This logical recovery drill does not provide PITR, scheduled backup automation, tested cloned Auth login or a complete clone of provider settings, keys, functions and Storage bytes.

P12 H3 confirmation and password recovery were owner-accepted on 2026-12-15 after private SMTP entry and account tests. The agent received no credentials, ran no hosted email/login journey and made no SMTP mutation. Final-domain confirmation/recovery was subsequently included in the owner's H5 acceptance below.

Applied H4 changes on 2026-12-15: the Vercel application environment was split as recorded above; the preferred extra domain was attached while preserving the old public alias and stable preview; and the deployed `delete-account` `ALLOWED_ORIGINS` override now preserves the three source defaults and adds the new hostname and stable preview. All five exact-origin `OPTIONS` requests passed, while an unrelated origin returned 403. Fresh H5 readback found ACTIVE function v5 with JWT verification enabled and an update timestamp of 2026-12-11; read-only download confirmed `index.ts` and `handler.js` are byte-equal to reviewed main source. Earlier v4 notes are superseded for the current deployed state. No function source change or redeployment occurred in this release. CORS preflight does not prove authenticated deletion, session handling or data isolation. Exact origins are recorded in `V2_SECURITY_OPERATIONS.md`. A sparse two-field Supabase CLI update also set Site URL to `https://caloriecheck.vercel.app/` and added its exact root/confirmation/recovery URLs. All ten prior redirects remain (13 total, zero removals), and sparse verification reports zero pending fields. The 21 unrelated remote-only Auth fields, including SMTP/CAPTCHA fields, were left undeclared. Their before/after value equality was not verified because the baseline was unavailable; final-origin functional behavior was separately owner-accepted under H5.

The correct-widget Turnstile hostname addition is owner-confirmed on 2026-12-15, without agent inspection. At the historical H4 checkpoint before H5, source `8de95ad` had all five PR checks SUCCESS and MERGEABLE/CLEAN status. A clean 191-tracked-file upload with zero unsafe files produced READY Node 24 Production `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6` and Preview `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ`, compiling `production` and `staging` respectively. Both passed bounded artifact checks while public aliases still targeted `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`. Those deployment details are historical, superseded by the following H5 release.

After final owner approval, PR #14 merged at 2026-12-15 07:42:41 UTC as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`. Main Security CI and CodeQL passed, and READY Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` now serves canonical `https://caloriecheck.vercel.app/` and the retained old public alias. Local `main` was fast-forwarded to `origin/main`. Node 24, compiled `production`, the retained backend and expected security headers were verified. All seven migration entries match, and fresh Auth URL verification passed with thirteen callbacks and no pending changes. Public root/auth-query entry routes returned HTTP 200 without Vercel login; this does not verify a real email callback or authenticated session.

Sixteen anonymous Chrome checks passed for landing/login/signup/recovery at 320/390/768/1280px: no page overflow, usable labels/targets, visible focus and twelve unclipped challenge-frame checks. No forms were submitted or Supabase requests made. Auxiliary Cloudflare DNS failures in the runner remain a third-party evidence boundary; challenge completion and clean third-party networking are not claimed. Ignored evidence is under `.vercel/p12-review/public-anonymous-ui-20261215/`.

On 2026-12-15 the owner answered **"All final production checks passed"**, accepting all five final checks: existing-account preservation; controlled external-recipient signup/confirmation and CAPTCHA; signed-in onboarding/calculator/log/history/settings/edit-delete flows; password recovery and new-password login; and deletion of only the disposable account with former credentials rejected. This is human-reported acceptance, not an agent-run hosted authenticated test. H5 and P12 are **DONE**. P13 is DONE / READY FOR FREEZE after the approved 2026-12-16 PR #43 production closeout; P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN. See `V2_P14_FREEZE.md`. Separate hosted staging remains deferred, and P12 documentation closeout merged through PR #42 as `63c0d41`. The P12 report retains the complete evidence limits.

## Release notices, 2026-12-24

[ADR 053](../engineering/V2_DECISIONS.md#v2-adr-053---shared-project-release-isolation) retains a shared database until before F10. A forged browser filter or profile field must never select the staging audience. RLS resolves the signed-in UUID against a private enrollment table. Grant each protected publisher login only its fixed-target wrapper. A compromised login could still disrupt its own audience. Require live UUID verification and user-directed reload, with withdrawal and revocation in the [runbook](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging). Shared schema and quotas remain a risk.
