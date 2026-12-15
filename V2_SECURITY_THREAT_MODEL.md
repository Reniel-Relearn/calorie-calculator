# CalorieCheck V2 Security Threat Model

**Status:** S0 completed; P10 technical verification and user-reported hosted acceptance completed 2026-12-11. P11 was owner-accepted 2026-12-12 with iPhone unavailable. P12 H2 recovery and H3 owner-reported email acceptance are complete within their evidence limits. H4 saved environments, extra domain, function origins and exact Auth URLs are applied; the Turnstile hostname addition is owner-confirmed on 2026-12-15 without agent inspection. H4 is technically ready at source `8de95ad`: all five PR checks passed with MERGEABLE/CLEAN status, and READY Node 24 Production/Preview candidates passed bounded artifact checks. Final H5 approval/public journeys and later documentation-only head checks remain.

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
| High | Repeated password guesses against account deletion | Edge Function | JWT and `getUser`, Turnstile token, five attempts per 15-minute window, atomic database counter, `429` and `Retry-After` | Migration applied; function ACTIVE v4/JWT enabled; local throttle tests and human-reported hosted P10 acceptance passed |
| High | Privileged key enters client or Git | Build and repository | Only publishable values use `VITE_*`; tracked/build secret scan; ignored local env; managed Edge Function secret | Source/build scans passed; provider settings reconfirmed by user; no absolute secret-absence guarantee |
| High | Cross-user private data access | Data API and PostgreSQL | Least-privilege grants, owner RLS, owner-derived functions, allow/deny pgTAP matrix | P10 pgTAP 211 checks, local two-user REST/RPC isolation and migration replay passed; staging schema/grants inspected |
| Medium | Malicious site invokes account deletion from a browser | Edge Function | Exact origin allow list, narrow preflight, no wildcard CORS, password reauthentication | Unit tested; P12 five exact-origin preflights passed and an unrelated origin returned 403 after the deployed allow-list update; authenticated final-origin deletion remains pending |
| Medium | Oversized or malformed deletion request consumes resources | Edge Function | JSON content type, exact field set, 4 KiB streamed limit, bounded strings | Unit tested |
| Medium | Stored/reflected content executes as code | Browser UI | `textContent` rendering, no executable HTML sinks or dynamic code, enforced CSP | Static/browser regressions and deployed P10 CSP smoke passed; XSS remains an ongoing risk |
| Medium | Site is framed or browser capabilities are abused | Vercel response | `frame-ancestors 'none'`, `X-Frame-Options: DENY`, Permissions Policy, nosniff, referrer policy | Configuration tests and deployed CSP/HSTS/frame/MIME/referrer header smoke passed |
| Medium | Dependency or workflow compromise | npm and GitHub Actions | Locked npm install, high-severity audit gate, Dependabot, Security CI, CodeQL, restricted workflow permissions | S0 GitHub protection setup completed; all five chore PR checks passed at be1522d; ongoing dependency review required |
| Medium | One dashboard view retrieves excessive rows | Data API | Date/owner filters, 1,000-row pages, five-page maximum | Unit tested |
| Medium | Public traffic exhausts free-tier capacity | Vercel/Supabase | Provider DDoS controls, CAPTCHA, hosted limits, narrow WAF after observation, monitoring and incident runbook | Existing free controls reconfirmed by user; finite capacity, quota exhaustion and availability risk remain |
| Low | Source maps reveal readable application source | Vite build | Production source maps explicitly disabled | Build/configuration/security checks passed; clean release verification remains P12 |

## Residual risks

- A public application can still receive malicious traffic; free plans do not provide service-level availability guarantees.
- Vercel controls do not protect direct Supabase endpoints.
- Supabase Free does not provide every advanced password, backup, recovery, log-retention, or network-control feature.
- CAPTCHA creates user and accessibility friction and must pass real mobile and keyboard testing.
- A stolen valid session plus the current password can authorize account deletion. The endpoint therefore validates both, throttles attempts, and returns generic errors.
- Provider configuration can drift outside Git. `V2_SECURITY_OPERATIONS.md` is the required review record.
- The saved Vercel application environment has been split into Production=`production` and Preview=`staging`, with other variable metadata unchanged. The staged Production candidate at source `8de95ad` is READY on Node 24 and compiles `production`; the matching Preview compiles `staging`, with bounded artifact checks passed. Both public aliases still serve the earlier artifact; no candidate promotion occurred. A production build mode alone does not set the application environment.
- The new `caloriecheck.vercel.app` hostname is attached and verified on the retained Vercel project, and both new and old public aliases return HTTP 200 for the earlier Production artifact. Domain assignment does not establish acceptance or promotion of the V2 candidate. A sparse two-field Supabase CLI update applied the final Auth Site URL and three exact new redirects, retaining all ten earlier entries (13 total). The owner confirmed the new hostname was added to the correct Turnstile widget on 2026-12-15. The agent did not inspect that widget; no unrelated connected widget was changed. Final-origin CAPTCHA behavior remains unverified.
- Protected previews can intercept the app redirect after Supabase confirms an email. Successful manual login alone does not verify automatic callback sign-in or recovery. H3 confirmation/recovery passed by owner report; final public-origin flows and non-team-recipient/sender evidence remain H5 checks.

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

P10 local and technical staging evidence is in [V2_P10_SECURITY_VERIFICATION.md](V2_P10_SECURITY_VERIFICATION.md). User-reported acceptance covers `a6a5bb5`, with separate Turnstile/Today acceptance at `be1522d`. Those provider confirmations are human-reported. These are bounded checks, not a penetration test, load test, compliance certification, guaranteed recovery or immunity from attacks. P11 local responsive/accessibility/browser QA passed and hosted acceptance was owner-reported on 2026-12-12, with physical iPhone review unavailable; its acceptance documentation is committed as `2a05312`. P12 includes the applied H4 provider changes below; V2 candidate promotion and main merge remain unperformed.


## P12 shared-backend exception - user-approved 2026-12-12

ADR-037 retains the existing backend for the initial V2 release and defers separate hosted staging until after integration to main. Hosted branch previews share production users/schema/functions/quotas: a preview mutation or schema error can affect real users despite a separate frontend URL. Accepted residual risk is reduced by Docker-only synthetic fixtures and destructive/database/security suites, controlled disposable-account hosted smoke, protected backup/recovery, reviewed compatible migrations, exact origins/provider controls and explicit merge/cutover approval. RLS user isolation is not environment isolation. Four pre-existing accounts are owner-reported; no record is disposable merely because use is limited.

P12 H2 passed on 2026-12-14: a protected read-only export outside the repository restored into an isolated local database, all 40 exported tables matched, and 11 suites / 211 pgTAP checks passed. Hosted records and the existing local application database were unchanged. Actual archive encryption/test and encrypted off-device retention are owner-confirmed. This logical recovery drill does not provide PITR, scheduled backup automation, tested cloned Auth login or a complete clone of provider settings, keys, functions and Storage bytes.

P12 H3 confirmation and password recovery were owner-accepted on 2026-12-15 after private SMTP entry and account tests. The agent received no credentials, ran no hosted email/login journey and made no SMTP mutation. Final-domain confirmation/recovery remains a release gate.

Applied H4 changes on 2026-12-15: the Vercel application environment was split as recorded above; the preferred extra domain was attached while preserving the old public alias and stable preview; and the deployed `delete-account` `ALLOWED_ORIGINS` override now preserves the three source defaults and adds the new hostname and stable preview. All five exact-origin `OPTIONS` requests passed, while an unrelated origin returned 403. JWT verification remains enabled on ACTIVE function v4; no function source change or redeployment was performed. CORS preflight does not prove authenticated deletion, session handling or data isolation. Exact origins are recorded in `V2_SECURITY_OPERATIONS.md`. A sparse two-field Supabase CLI update also set Site URL to `https://caloriecheck.vercel.app/` and added its exact root/confirmation/recovery URLs. All ten prior redirects remain (13 total, zero removals), and sparse verification reports zero pending fields. The 21 unrelated remote-only Auth fields, including SMTP/CAPTCHA fields, were left undeclared. Their before/after value equality was not verified because the baseline was unavailable; final-origin behavior remains a required release check.

The correct-widget Turnstile hostname addition is owner-confirmed on 2026-12-15, without agent inspection. H4 source `8de95ad` has all five PR checks SUCCESS and MERGEABLE/CLEAN status. A clean 191-tracked-file upload with zero unsafe files produced READY Node 24 Production `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6` and Preview `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ`, compiling `production` and `staging` respectively. Both passed root/module HTTP 200, navigation/private-shell, retained-backend, public-key shape/configured sitekey and CSP/HSTS checks; these do not prove authenticated public journeys. Both public aliases still target `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`. Later documentation-only head checks and final H5 approval/journeys/cleanup/merge/cutover remain pending. No future gate is closed by the saved configuration or hostname checks. Current H4/H5 gates and evidence limits are in `V2_P12_RELEASE_VERIFICATION.md`.
