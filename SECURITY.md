# Security Policy

## Supported release

CalorieCheck Version 2 is publicly deployed. Security fixes apply to the current `main` branch and reviewed release candidates. Preview and Production share a live backend under ADR-037; neither is an isolated penetration-test environment. P13 passed within its documented scope on 2026-12-16 after approved hosted remediation, owner-reported staging acceptance, PR #43 merge and exact-source production verification. Version 2 COMPLETE / FROZEN on 2026-12-16; see [freeze record](docs/releases/V2_P14_FREEZE.md) and [P13 closeout](docs/security/V2_P13_CLOSEOUT.md).

## Architecture and authorization

Vercel serves a static Vite/HTML/CSS/JavaScript app. Supabase manages Auth, PostgreSQL/RLS and the protected account-deletion Edge Function; Cloudflare Turnstile backs hosted authentication. Private profiles, targets and food logs use owner-only grants/RLS. Mutation RPCs derive ownership from `auth.uid()`; clients cannot select an owner or grant themselves privileges through user metadata. Deletion requires verified identity, current password, CAPTCHA and a durable server-only throttle.

The browser is untrusted. Route guards, hidden controls and CORS do not replace server authorization. Sessions persist in browser storage; they are not HttpOnly cookies. No runtime AI, payment system, user upload feature or offline service worker is implemented.

## Secrets and secure development

- Every `VITE_*` value is public. Only the Supabase URL/publishable key, public Turnstile site key and application-environment label belong there. Provider admin keys, database passwords, SMTP credentials and CAPTCHA secrets remain in the owning provider or ignored local test setup.
- Keep `.env*`, `.vercel/`, private exports/logs and raw test captures out of Git/deployment uploads. `.env.example` contains placeholders. Review staged files explicitly; do not use blanket staging for reference assets or backups.
- Use text-node rendering, parameterized SDK calls, fixed RPC signatures, fixed definer search paths and explicit grants. Validate at database/server boundaries as well as in the UI. Test anonymous, owner and other-user cases.
- Run `npm.cmd run check` and review CodeQL/Dependabot findings. `npm.cmd run security:history` scans selected credential patterns in reachable text Git history without printing values; it requires a non-shallow checkout and is not a complete forensic secret audit.
- Adversarial, concurrency and destructive tests run only on local Docker with synthetic users. The supplemental suite is `npm.cmd run test:security:supplement:local`, with `SECURITY_TEST_CONFIG` pointing to an ignored localhost-only credentials file. Never point it at hosted data.
- A confirmed leaked confidential credential requires provider rotation and appropriate session containment. Removing a file or rewriting Git does not revoke it. Rotate credentials or rewrite history only after explicit authorization; report finding categories without values.

## Deployment and maintenance

Review the exact PR head/checks, dependencies, public bundle, CSP/headers, redirect/origin allowlists, RLS/RPC grants and migrations before release. Do not disable CAPTCHA/JWT/RLS/preview protection to pass a test. Apply only reviewed migrations after explicit approval; run count-only compatibility checks, retain protected recovery evidence, and stop if existing rows violate a proposed constraint. Do not silently rewrite history or delete records.

After deployment, verify the released artifact/ledger and bounded owner-controlled core flows. A frontend rollback does not roll back SQL/provider configuration. Keep provider accounts/MFA recovery secured and follow the monitoring/incident actions in [V2_SECURITY_OPERATIONS.md](docs/security/V2_SECURITY_OPERATIONS.md). Review Auth/API/Function/Firewall usage and GitHub alerts regularly; free plans do not guarantee availability or prevent every quota-exhaustion attack.

Current findings, evidence limits and pending human actions: [SECURITY_AUDIT.md](docs/security/SECURITY_AUDIT.md) and [SECURITY_TEST_REPORT.md](docs/security/SECURITY_TEST_REPORT.md). These reports do not claim formal compliance, clinical certification or complete penetration-test coverage.

## Report a vulnerability privately

Do not open a public issue with exploit details, credentials, private user data, or reproduction tokens.

Use GitHub's private vulnerability reporting page:

https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new

Include the affected URL or component, a concise impact description, safe reproduction steps, and whether any credential or personal data may have been exposed. Replace real personal information with synthetic examples and revoke any token that was copied into a report.

## Food-request and public-issue intake

The F7 candidate uses fixed-destination email/GitHub draft links and explicit user review, with copy/manual fallback. It has no request-submission endpoint, automatic email sender, mailbox auto-reply or nutrition-publication path. Draft construction reads only the allowlisted food fields; it does not attach sessions, profile/history, browser identifiers, raw callback URLs or failed-search telemetry. Draft fields are held in the page, invalidated when edited and cleared on calculator/session reset. Clipboard results from an earlier reset cannot repopulate feedback.

Browser validation bounds fields, rejects control/header-injection characters, checks optional source URLs and percent-encodes draft values. These are client safeguards, not a trusted spam or authorization boundary. Public email remains reachable by spammers; use mailbox spam filters, blocking and duplicate triage. GitHub reporting uses its account/moderation controls; disabling the blank-issue chooser is guidance, not access control. Do not auto-fetch submitted source URLs or import submitted nutrient values. Verify source permissions, food/preparation identity, units and maintainer approval before any later catalog update.

A future direct request backend requires separate approval, server validation, verified Turnstile, rate limits, duplicate controls and privacy/retention design. No SMTP credentials or private keys belong in this frontend. Private security reporting remains separate from public food requests/bugs. Preview still shares the live backend; tests use isolated synthetic DOM/service fixtures and do not send real emails/issues.

## Response expectations

The maintainer will acknowledge a usable report when account access permits, assess severity, contain active exposure, prepare a fix on a review branch, and publish details only after remediation. This free-tier demo does not promise a service-level response time or a bug bounty.
