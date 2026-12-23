# CalorieCheck security audit — 2026-12-15

## A. Executive summary

**Verdict: PASS — security release criteria verified within the audited scope.** Approved hosted remediation and owner-reported logo/keyboard and post-migration normal-write acceptance were followed by the authorized PR #43 closeout on 2026-12-16. All five checks passed at `75dd52f`; merge `2832ba4` is served by READY Production `dpl_9m9P1nFuzmUBVNpc3rZu7gdgBy5v` on both public aliases. Main Security CI/CodeQL and read-only production checks pass. See [closeout evidence](V2_P13_CLOSEOUT.md). P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN is recorded in [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md). This verdict does not remove the category-specific verification limits below.

The earlier P13 audit supplied substantial evidence, but the expanded checklist found two additional server-side validation weaknesses. PostgreSQL special numeric/date values could bypass ordinary positive-value checks, and target JSON metadata had no aggregate size limit. Local rollback probes reproduced both. Additive constraints now reject these cases without changing formulas, normal serving limits, grants, ownership or missing-nutrient semantics. Fresh clean replay passes eight migrations and twelve suites / 234 pgTAP checks.

No cross-user access, privileged credential exposure or privilege escalation was established in the bounded tests. This is not a claim that every possible attack was tested or that the application is unhackable. Existing owner-reported production email/CAPTCHA acceptance is retained as human evidence, not relabeled as an automated penetration test.

## Scope, architecture and methodology

- Static Vite 8.3.4 application: semantic HTML, custom CSS, modular JavaScript, Node 24; no custom application server, payment system, upload feature, administrative UI or runtime LLM.
- Browser → Vercel static assets; browser → Supabase Auth/Data API/PostgreSQL; browser → Cloudflare Turnstile; protected deletion → Supabase Edge Function → managed Auth administration. GitHub/provider dashboards are separate administrative boundaries.
- Assets: credentials, sessions, private profile/target/log history, deletion privilege, deployment integrity and finite free-tier capacity. The browser and its metadata are untrusted. PostgreSQL grants/RLS/RPCs and managed Auth enforce authorization; a frontend route guard is not the data boundary.
- Preview and Production intentionally share the live backend under ADR-037. All adversarial, test-user and concurrency suites used local Docker. On 2026-12-16, the separately approved additive constraint migration was applied to the shared hosted database. No hosted malicious payload, user-row write, brute force, email sending, production load test, credential rotation or Git history rewrite occurred.
- Inspected application services/views/routes, all eight candidate migrations, grants/policies/triggers, deletion handler/adapter, public configuration, response headers, dependency lockfile, CI actions and existing security suites. Read current P10/P12/P13 evidence and operations/threat model. Re-ran the baseline, direct API tests, isolated replay, rollback suites, bounded concurrency tests and reachable-history scan. Six anonymous GETs checked sensitive paths on the owned public site.

Framework references checked against official pages on the audit date: [OWASP Top 10:2025](https://top10.owasp.org/2025/), [API Top 10:2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/), [ASVS 5.0.0](https://asvs.owasp.org/), [WSTG stable 4.2](https://owasp.org/projects/web-security-testing-guide), [LLM risks 2025](https://genai.owasp.org/llm-top-10/) (not applicable to this runtime), [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html) and [CVSS 4.0](https://www.first.org/cvss/v4.0/specification-document). These guide coverage; no ASVS level, framework compliance or exhaustive WSTG certification is claimed. Severity below is qualitative; no unsupported CVSS vector is assigned.

## B. Vulnerability summary

| ID | Vulnerability | Severity | Affected component | Initial status | Final status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| S13-01 | Non-finite numeric/date input accepted despite ordinary positive/date checks | Medium, authenticated data integrity | Profile/target/log database boundaries | Reproduced locally against the seven-migration baseline | FIXED — local regressions pass; approved hosted constraints validated 2026-12-16 | Owner onboarding accepted NaN energy; date probes accepted negative-infinite birth date and matching infinite log timestamp/date. New constraint suite rejects these; hosted definitions/read-back match the reviewed rules. |
| S13-02 | Unbounded persisted target metadata | Medium, authenticated storage/availability abuse | `calorie_targets` input snapshot, assumptions, warnings | Oversized valid-shaped metadata accepted locally | FIXED — local regressions pass; approved hosted constraint validated 2026-12-16 | Oversized onboarding tests changed from accepted to SQLSTATE 23514; hosted aggregate serialized JSON limit is 65,536 bytes. |

Root causes: PostgreSQL `numeric` supports NaN and infinity; NaN sorts above finite numbers, so `> 0` alone is insufficient. PostgreSQL dates/timestamps also support infinities. Target JSON checks previously validated types/selected fields without a byte budget.

Remediation: [20261215090000_bound_private_numeric_payloads.sql](../../supabase/migrations/20261215090000_bound_private_numeric_payloads.sql) adds finite measurement/energy/nutrient and birth/consumption-date constraints plus the target metadata budget. Existing lower bounds continue to reject negative infinity; upper comparisons reject positive infinity and NaN. Nullable target/nutrients remain nullable. Validated constraints intentionally fail if existing hosted rows violate them; no historical data is rewritten or clamped automatically.

## C. Mandatory 14-point checklist

These labels apply only to the stated evidence and component. A category marked SECURE is tested within that scope, not universally certified. S13-01/02 technical remediation is complete; hostile payloads were not sent to production to demonstrate it again.

| # | Category | Status | Evidence / boundary |
| --- | --- | --- | --- |
| 1 | Unauthorized administrative access | SECURE — tested and verified | No app admin route or role exists. Anonymous private-table reads and non-admin Auth management/RPC access are denied. A static HTML shell is public by design. |
| 2 | IDOR / BOLA | SECURE — tested and verified | Two-user direct REST/RPC allow/deny tests for all three tables; cross-owner mutation/deletion/request-ID collision denied, own operations succeed. |
| 3 | Exposed API keys/secrets | SECURE — tested and verified | Bounded source/build patterns plus 847 reachable text blobs: no matches; six public sensitive-path GETs all 404. Public Supabase/Turnstile identifiers are intentionally public. Unknown formats, ignored/private logs, binaries and provider-held secrets are not certified absent. |
| 4 | Price/transaction manipulation | NOT APPLICABLE | No prices, orders, checkout or financial totals. Nutrition/target integrity is assessed under input validation. |
| 5 | Invalid quantities/input | FIXED — vulnerability confirmed, remediated, and verified | S13-01/02 local before/after tests pass; approved hosted migration now has six validated constraints and eight matching ledger entries. Existing negative/malformed/oversized-log/date checks pass. The owner reported post-migration normal-write PASS on 2026-12-16. |
| 6 | Fake payment verification | NOT APPLICABLE | No payment gateway, webhook or payment status exists. |
| 7 | Repeated operations / races | SECURE — tested and verified | Eight concurrent identical logs yield one insert/seven idempotent replies; onboarding and Settings preserve atomic history; twelve simultaneous throttle calls allow exactly five. No vouchers/rewards exist. This does not prove unlimited traffic can be absorbed. |
| 8 | Registration/update privilege escalation | SECURE — tested and verified | User-controlled `role`/`is_admin` metadata does not grant service RPC or Auth-admin access; server identity comes from verified Auth, not metadata. |
| 9 | Brute force / Auth abuse | NEEDS VERIFICATION | Local CAPTCHA-token/handler/JWT/session/429 tests and owner-reported P12 hosted acceptance exist. No live credential-stuffing, quota exhaustion or independent current dashboard CAPTCHA/rate-limit inspection was performed. Provider controls and limitations remain explicit. |
| 10 | AI prompt injection | NOT APPLICABLE | AI helped development; the shipped application has no runtime agent, LLM or privileged AI tool. |
| 11 | Stored/reflected/DOM XSS | SECURE — tested and verified | Text-node rendering, forbidden-sink tests, fixed script origins/CSP and earlier escaped-content browser fixtures. No blanket absence claim for future renderers or provider frames. |
| 12 | Malicious uploads | NOT APPLICABLE | No user file upload, avatar upload or application Storage feature. The owner-supplied logo is a repository asset, not an untrusted upload endpoint. |
| 13 | Environment/Git exposure | SECURE — tested and verified | `.env*` ignored, placeholder-only example, no committed env file found in reachable refs, masked history/build scan and public sensitive-path denials. Unreachable objects/binary documents/provider logs remain out of scope. |
| 14 | SQL/query injection | SECURE — tested and verified | Fixed SDK RPC calls and parameterized filters; no user-concatenated SQL in runtime. Definers derive `auth.uid()`, fix search paths and restrict EXECUTE; local role/RLS/invalid-field tests pass. Migration-only fixed DDL is not an exposed query endpoint. |

## D. Additional findings and retained risks

- **Confirmed non-security UX defect:** successful save resets Analyze and explicitly focuses its editable search field. The owner observed the keyboard reopen on Realme C12 / Bing Android. The authorized fix keeps reset and moves focus to the visible View today's log button. The owner reported "Logo and keyboard staging passed" on 2026-12-16. This closes the requested human review; it is not an agent-run phone test.
- **Authorized visual change:** supplied PNG moved to `assets/brand/caloriecheck-logo.png`, beside the existing wordmark. It is used unchanged, with decorative empty alt beside the accessible brand text. A responsive test caught enlarged-text overflow; CSS was corrected. No broader profile/logout redesign is inferred.
- Client-supplied private nutrition snapshots are constrained for ownership/shape/consistency, not cryptographically attested against a server-hosted nutrition catalog. Clients are not trusted for a clinically authoritative target. The application does not control another user's records or make payments from these values.
- Authenticated clients can still create many distinct legitimate own log/target rows. Pagination is bounded in the app, but is not a server-side per-user write quota. CAPTCHA and deletion throttling do not bound all Data API traffic. No capacity, sustained malicious-user traffic or maximum-storage guarantee is claimed; monitoring/incident containment and future reviewed quota policy remain necessary.
- Bearer sessions persist in browser storage under the accepted SPA architecture. They are not HttpOnly cookies. XSS/session theft remains a residual risk; local logout is not global revocation. Deleting an account does not promise instant invalidation of every issued JWT, though owner rows cascade and stale-owner reads were tested.
- CORS is a browser control, not authentication. Direct clients can forge Origin; deletion still requires a verified user, current password, CAPTCHA and durable throttle. Exact-origin checks and streamed body limits remain tested.
- No runtime arbitrary outbound URL, shell command, filesystem path, webhook or cross-origin message receiver was identified; SSRF/command/path/webhook attack surfaces are absent from the custom app. Provider internals are outside this audit.
- No service worker/offline cache is present. Home-screen shortcut and future PWA work do not authorize caching tokens, Auth responses or private data. No offline queue is added.
- CI uses SHA-pinned actions, restricted permissions, locked npm installs, vulnerability checks and CodeQL. No blind dependency upgrade or new package was introduced. No dedicated TypeScript/lint command exists for the plain-JS app; executed test/build/static checks are listed, not invented typecheck results.
- Shared hosted backend, free-tier capacity/Gmail delivery, provider administration, backup limitations and unavailable physical iPhone coverage remain as recorded in [P13](V2_P13_FINAL_AUDIT.md) and [operations](V2_SECURITY_OPERATIONS.md). No new backup detour or provider reconfiguration is required by this local fix.

## E. Files modified

- New additive migration and [finite-input pgTAP suite](../../supabase/tests/database/finite_payloads.test.sql): database validation and atomic rollback regressions.
- [Local supplemental API suite](../../tests/integration/security-supplement-local.mjs): concurrent onboarding/log/settings/throttle and forged-metadata privilege tests; explicit localhost guard and disposable cleanup.
- [History scanner](../../scripts/security-history-scan.mjs) and `package.json`: reproducible masked read-only reachable-history audit and local test commands; no dependency changes.
- `SECURITY.md`, this report, [test report](SECURITY_TEST_REPORT.md), `TESTING.md`, `V2_DATA_CONTRACTS.md`, operational trackers and prior P13 report: scope/evidence/release/limitations reconciled.
- `index.html`, `css/main.css`, `js/ui.js`, existing local browser assertion and the supplied brand asset: separately authorized UI fixes, not represented as security remediation.
- Earlier P13 documentation is preserved as dated evidence. Unsafe reference PDFs and ignored credentials/captures remain excluded. The owner authorized branch/Preview publication, application of only `20261215090000`, and then PR #43 production closeout; each completed within its approved scope. P14 was subsequently approved and completed as a documentation-only freeze; see `V2_P14_FREEZE.md`.

## F. Test results

Detailed cases and counts: [SECURITY_TEST_REPORT.md](SECURITY_TEST_REPORT.md). The initial 165-test baseline/build/audit/scan passed after a sandbox process-spawn restriction was resolved by the approved execution path. The first constraint suite deliberately failed 17/20 on the original schema, demonstrating the gaps. Three added infinite-date cases also reproduced before their constraints; two downstream checks then failed because invalid onboarding had been accepted. These are retained negative-baseline results, not hidden failures.

Clean replay and preserved local suites now pass 234/234 in twelve files. Existing direct API suite passes twelve grouped checks; new supplemental API suite passes seven. History scan examined 847 text blobs / 851 total reachable blobs, no findings. Six public sensitive paths returned 404. The earlier four-engine P13 run is historical baseline evidence; UI follow-up results and limitations are recorded separately in the test report.

## G. Remaining risks and exact human actions

1. **Preview publication COMPLETE:** `02e2a38` security and `449c6f5` UI commits were pushed to the existing branch. All five exact-head PR checks passed. Stable Preview is READY at `449c6f5`; the owner reported logo/keyboard staging PASS on 2026-12-16.
2. **Hosted migration COMPLETE, 2026-12-16:** the owner explicitly approved preflight, dry run and application of only `20261215090000`. Zero compatibility violations; dry run listed only that file; source equality/hash guard passed. Applied using `db push --linked --skip-vault --yes` without roles/seeds/config changes. No data repair, clamp or history rewrite occurred.
3. **Technical verification COMPLETE:** eight ledger pairs match; all six constraint names/definitions are present and validated; aggregate row counts and RLS/grant/policy/RPC fingerprints are unchanged. `delete-account` stays ACTIVE v5 with JWT enabled and its reviewed archive unchanged. Public root/module and anonymous Auth health returned 200. This is not a signed-in user journey or byte-for-byte row-content comparison.
4. **Owner normal-write smoke COMPLETE, human-reported 2026-12-16:** the owner replied "Post-migration staging passed" to the requested stable-preview checklist: add an ordinary test food, use View today's log, edit only that new entry, delete it and confirm refreshed totals. This accepts the bounded normal-write journey; it is not an agent-run authenticated test or an adversarial hosted test. No credentials were collected.
5. **PR/production closeout COMPLETE, 2026-12-16:** the owner explicitly approved documentation publication, all exact-head PR checks, conditional merge, production verification and main synchronization. PR #43 merged without admin bypass after all five gates passed and no unresolved review threads remained. Main checks and exact-source public deployment checks passed. Final evidence is recorded in [V2_P13_CLOSEOUT.md](V2_P13_CLOSEOUT.md); P14 freeze, food expansion and PWA remain separate scopes.

### Hosted application evidence — 2026-12-16

Sanitized ignored evidence: `hosted-security-before.json`, `hosted-security-dry-run.log`, `hosted-security-application.log`, `hosted-security-verification.json`, `hosted-security-health.json` and `hosted-security-lint-retry.log` under `.vercel/p13-review/`. Constraint/ledger read-back was at `2026-12-16T07:30:44Z` (15:30:44 Asia/Manila). Only aggregate counts and schema fingerprints were read; no personal row values were exported. A Windows UTF-16 log-decoding guard initially stopped before any apply command; it was corrected without weakening checks. Initial concurrent CLI lint failed temporary-role authentication (28P01); one sequential retry passed with **No schema errors found** in extensions/private/public. No new password was collected or provider setting changed; the exact cause of the first temporary-login failure is not independently proven.

Count-only hosted preflight (for an approved management connection, never the public browser):

```sql
select 'profiles' as category, count(*) as violations from public.profiles
where not isfinite(date_of_birth)
   or not (height_cm < 'Infinity'::numeric and weight_kg < 'Infinity'::numeric)
union all
select 'targets', count(*) from public.calorie_targets
where not (maintenance_kcal < 'Infinity'::numeric)
   or (target_kcal is not null and not (target_kcal < 'Infinity'::numeric))
   or octet_length(input_snapshot::text) + octet_length(assumptions::text)
      + octet_length(warnings::text) > 65536
union all
select 'food_logs', count(*) from public.food_logs
where not isfinite(consumed_at) or not isfinite(local_date)
   or 'NaN'::numeric = any(array[entered_quantity,normalized_amount,calories_kcal,
       protein_g,carbohydrates_g,fat_g,fiber_g,sugar_g,sodium_mg]);
```

No credential rotation is currently indicated by a confirmed exposure in this audit. A future confirmed confidential-key leak requires provider rotation; deletion from Git alone is insufficient. Do not paste tokens, passwords or raw user data into reports.

## H. Production readiness verdict

**PASS — security release criteria verified within the audited scope.** S13-01/02 are remediated on the shared hosted schema. Human logo/keyboard and post-migration normal-write review passed; approved PR #43 merge, main checks and production verification completed. No confirmed cross-user access or critical/high finding was established in this scope. Finite free-plan capacity, incomplete provider-internal visibility and bounded automated coverage remain explicit limitations. The NEEDS VERIFICATION category labels retain those specific limits; no hostile production test or exhaustive certification is implied.
