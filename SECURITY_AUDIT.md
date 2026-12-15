# CalorieCheck security audit — 2026-12-15

## A. Executive summary

**Verdict: CONDITIONAL PASS for the locally remediated candidate; not a production security closeout.** P13 has been reopened. The released source remains `63c0d41`; branch-preview publication of the new migration source and UI changes was authorized on 2026-12-15, but they have not been applied to hosted production. P14 is not started.

The earlier P13 audit supplied substantial evidence, but the expanded checklist found two additional server-side validation weaknesses. PostgreSQL special numeric/date values could bypass ordinary positive-value checks, and target JSON metadata had no aggregate size limit. Local rollback probes reproduced both. Additive constraints now reject these cases without changing formulas, normal serving limits, grants, ownership or missing-nutrient semantics. Fresh clean replay passes eight migrations and twelve suites / 234 pgTAP checks.

No cross-user access, privileged credential exposure or privilege escalation was established in the bounded tests. This is not a claim that every possible attack was tested or that the application is unhackable. Existing owner-reported production email/CAPTCHA acceptance is retained as human evidence, not relabeled as an automated penetration test.

## Scope, architecture and methodology

- Static Vite 8.3.4 application: semantic HTML, custom CSS, modular JavaScript, Node 24; no custom application server, payment system, upload feature, administrative UI or runtime LLM.
- Browser → Vercel static assets; browser → Supabase Auth/Data API/PostgreSQL; browser → Cloudflare Turnstile; protected deletion → Supabase Edge Function → managed Auth administration. GitHub/provider dashboards are separate administrative boundaries.
- Assets: credentials, sessions, private profile/target/log history, deletion privilege, deployment integrity and finite free-tier capacity. The browser and its metadata are untrusted. PostgreSQL grants/RLS/RPCs and managed Auth enforce authorization; a frontend route guard is not the data boundary.
- Preview and Production intentionally share the live backend under ADR-037. All adversarial, database and concurrency tests here used local Docker and synthetic users. No hosted mutation, brute force, email sending, production load test, credential rotation or Git history rewrite occurred.
- Inspected application services/views/routes, all eight candidate migrations, grants/policies/triggers, deletion handler/adapter, public configuration, response headers, dependency lockfile, CI actions and existing security suites. Read current P10/P12/P13 evidence and operations/threat model. Re-ran the baseline, direct API tests, isolated replay, rollback suites, bounded concurrency tests and reachable-history scan. Six anonymous GETs checked sensitive paths on the owned public site.

Framework references checked against official pages on the audit date: [OWASP Top 10:2025](https://top10.owasp.org/2025/), [API Top 10:2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/), [ASVS 5.0.0](https://asvs.owasp.org/), [WSTG stable 4.2](https://owasp.org/projects/web-security-testing-guide), [LLM risks 2025](https://genai.owasp.org/llm-top-10/) (not applicable to this runtime), [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html) and [CVSS 4.0](https://www.first.org/cvss/v4.0/specification-document). These guide coverage; no ASVS level, framework compliance or exhaustive WSTG certification is claimed. Severity below is qualitative; no unsupported CVSS vector is assigned.

## B. Vulnerability summary

| ID | Vulnerability | Severity | Affected component | Initial status | Final status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| S13-01 | Non-finite numeric/date input accepted despite ordinary positive/date checks | Medium, authenticated data integrity | Profile/target/log database boundaries | Reproduced locally; current released migrations contain the same gap | Locally fixed; hosted fix pending approval | Owner onboarding accepted NaN energy; date probes accepted negative-infinite birth date and matching infinite log timestamp/date. New constraint suite rejects these. |
| S13-02 | Unbounded persisted target metadata | Medium, authenticated storage/availability abuse | `calorie_targets` input snapshot, assumptions, warnings | Oversized valid-shaped metadata accepted locally | Locally fixed; hosted fix pending approval | Oversized onboarding tests changed from accepted to SQLSTATE 23514; aggregate serialized JSON limit is 65,536 bytes. |

Root causes: PostgreSQL `numeric` supports NaN and infinity; NaN sorts above finite numbers, so `> 0` alone is insufficient. PostgreSQL dates/timestamps also support infinities. Target JSON checks previously validated types/selected fields without a byte budget.

Remediation: [20261215090000_bound_private_numeric_payloads.sql](supabase/migrations/20261215090000_bound_private_numeric_payloads.sql) adds finite measurement/energy/nutrient and birth/consumption-date constraints plus the target metadata budget. Existing lower bounds continue to reject negative infinity; upper comparisons reject positive infinity and NaN. Nullable target/nutrients remain nullable. Validated constraints intentionally fail if existing hosted rows violate them; no historical data is rewritten or clamped automatically.

## C. Mandatory 14-point checklist

These labels apply only to the stated evidence and component. A category marked SECURE is tested within that scope, not universally certified. S13-01/02 remain unresolved on the released hosted schema.

| # | Category | Status | Evidence / boundary |
| --- | --- | --- | --- |
| 1 | Unauthorized administrative access | SECURE — tested and verified | No app admin route or role exists. Anonymous private-table reads and non-admin Auth management/RPC access are denied. A static HTML shell is public by design. |
| 2 | IDOR / BOLA | SECURE — tested and verified | Two-user direct REST/RPC allow/deny tests for all three tables; cross-owner mutation/deletion/request-ID collision denied, own operations succeed. |
| 3 | Exposed API keys/secrets | SECURE — tested and verified | Bounded source/build patterns plus 847 reachable text blobs: no matches; six public sensitive-path GETs all 404. Public Supabase/Turnstile identifiers are intentionally public. Unknown formats, ignored/private logs, binaries and provider-held secrets are not certified absent. |
| 4 | Price/transaction manipulation | NOT APPLICABLE | No prices, orders, checkout or financial totals. Nutrition/target integrity is assessed under input validation. |
| 5 | Invalid quantities/input | VULNERABLE | S13-01/02 locally remediated and tested; hosted schema still lacks the reviewed new constraints. Existing negative/malformed/oversized-log/date checks pass. |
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

- **Confirmed non-security UX defect:** successful save resets Analyze and explicitly focuses its editable search field. The owner observed the keyboard reopen on Realme C12 / Bing Android. The authorized fix keeps reset and moves focus to the visible View today's log button. Automated focus verification is distinct from a real soft-keyboard pass.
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

- New additive migration and [finite-input pgTAP suite](supabase/tests/database/finite_payloads.test.sql): database validation and atomic rollback regressions.
- [Local supplemental API suite](tests/integration/security-supplement-local.mjs): concurrent onboarding/log/settings/throttle and forged-metadata privilege tests; explicit localhost guard and disposable cleanup.
- [History scanner](scripts/security-history-scan.mjs) and `package.json`: reproducible masked read-only reachable-history audit and local test commands; no dependency changes.
- `SECURITY.md`, this report, [test report](SECURITY_TEST_REPORT.md), `TESTING.md`, `V2_DATA_CONTRACTS.md`, operational trackers and prior P13 report: scope/evidence/pending deployment/limitations reconciled.
- `index.html`, `css/main.css`, `js/ui.js`, existing local browser assertion and the supplied brand asset: separately authorized UI fixes, not represented as security remediation.
- Earlier P13 documentation is preserved in the reviewed candidate. Unsafe reference PDFs and ignored credentials/captures remain excluded. Full working-tree list is reported at handoff; only the subsequently authorized branch commit/push and Preview publication are in scope; no production merge/deployment or hosted SQL application is authorized.

## F. Test results

Detailed cases and counts: [SECURITY_TEST_REPORT.md](SECURITY_TEST_REPORT.md). The initial 165-test baseline/build/audit/scan passed after a sandbox process-spawn restriction was resolved by the approved execution path. The first constraint suite deliberately failed 17/20 on the original schema, demonstrating the gaps. Three added infinite-date cases also reproduced before their constraints; two downstream checks then failed because invalid onboarding had been accepted. These are retained negative-baseline results, not hidden failures.

Clean replay and preserved local suites now pass 234/234 in twelve files. Existing direct API suite passes twelve grouped checks; new supplemental API suite passes seven. History scan examined 847 text blobs / 851 total reachable blobs, no findings. Six public sensitive paths returned 404. The earlier four-engine P13 run is historical baseline evidence; UI follow-up results and limitations are recorded separately in the test report.

## G. Remaining risks and exact human actions

1. **Review** this report, the additive migration, 64 KiB aggregate target-metadata contract, and UI changes. Production has not received these fixes. Do not mark P13 DONE or start P14 yet.
2. **Preview publication AUTHORIZED, 2026-12-15:** the owner requested publication to the existing staging/branch link. Commit security/UI changes separately, push the existing branch, open the review PR and verify exact-head Preview readiness before phone review. Production merge/deployment and hosted SQL application remain separate approvals. Hosted previews share live data.
3. **Hosted migration approval:** after review, explicitly authorize the agent to run the non-secret count-only preflight below, linked dry run, and only the reviewed migration on the retained backend. The agent can perform this through the authenticated CLI; you need not paste SQL or credentials into chat. The agent must verify that only `20261215090000` is pending, stop on unexpected changes/violations, and preserve the existing backup/rollback evidence.
4. If any violation count is nonzero, inspect the cause privately and propose a specific repair; do not delete rows or clamp/rewrite target history automatically. Migration rejection leaves data intact. Remote grants, RLS, formulas and the deletion function need no change for these constraints.
5. After authorized application, verify the eight-entry ledger, lint/constraint presence and a bounded legitimate flow; adversarial suites remain local. Review the actual phone keyboard and logo using the stable preview when published. No physical-device pass is inferred from browser automation.
6. Then reassess P13, retain accepted operational limits, and request the separate P14 freeze authorization. Food catalog expansion stays post-freeze. Browser shortcut/PWA is separately scoped; no service worker is part of this change.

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

**CONDITIONAL PASS — local remediation verified; hosted application and human phone review are pending.** The current production schema has not been remediated for S13-01/02, so the audit cannot close as a production PASS. No confirmed cross-user access or critical/high finding was established in this scope. Finite free-plan capacity, incomplete provider-internal visibility and bounded automated coverage remain explicit limitations.
