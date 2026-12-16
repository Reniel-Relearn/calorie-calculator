# V2-P13 - Final Version 2 Audit

**Date:** 2026-12-15 (Asia/Manila).
**Status:** IN PROGRESS - AUTHORIZED PR / PRODUCTION CLOSEOUT. The initial baseline below passed, but the subsequently supplied comprehensive security checklist reproduced additional finite-input/metadata-bound gaps. Local constraints and authorized logo/focus revisions pass their recorded checks; the owner reported logo/keyboard staging PASS on 2026-12-16. Approved hosted migration application and technical verification passed later that day; the owner reported post-migration normal-write PASS on 2026-12-16; PR/production closeout remains pending. Current evidence/verdict: [SECURITY_AUDIT.md](SECURITY_AUDIT.md) and [SECURITY_TEST_REPORT.md](SECURITY_TEST_REPORT.md). P14 is NOT STARTED; Version 2 is not frozen.
**Authorization:** Owner explicitly approved PR #42 merge and V2-P13. P14 is not authorized or started.
**Audited source:** `63c0d413df4adc3f410d8ac72abd166ac5277bb1`, the guarded PR #42 merge. Five checks passed on its exact approved head `2242f6e8bb998d15714275a03121adfabe1d83b9`. Local main and the existing feature branch were fast-forwarded to the merge; no direct main push or new branch.

## 1. Release identity and scope

The sections below preserve the initial `63c0d41` audit as dated baseline evidence. Its earlier no-blocker/readiness conclusions are superseded by this reopened status. DoD 20/23/24/26/27 require the supplemental candidate/hosted/phone gates to close; the four-engine baseline is not a four-engine retest of later UI changes. The candidate now includes a new migration, tests, scanner, supplied logo and focus change, so earlier documentation-only statements describe the initial audit only.

- Public canonical URL: https://caloriecheck.vercel.app/
- Preserved old address: https://calorie-calculator-gamma-ten.vercel.app/
- Fresh read-only Vercel verification at `2026-12-15T14:10:45Z`: Ready Production `dpl_GcQtmZoPTWivqpEgr9DYhjCRt9Df`, source main/`63c0d41`, Node 24.x; both aliases point to it.
- Public root, tokenless confirmation/recovery entry routes and old root return HTTP 200 without Vercel login. Redesigned shell/navigation, CSP/HSTS/nosniff/frame denial, exact retained backend, compiled `production`, public-key shape/configured Turnstile key and no privileged-key prefix passed. Actual module: `/assets/app-DVIGXMNx.js`.
- Main [Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49558707094) and [CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49558706969) passed on that exact merge.
- `a04f601` to `63c0d41` changes exactly ten Markdown files. Application source, dependencies, migrations, function source and nutrient values are unchanged from the owner-accepted P12 application. Asset names are recorded per observed build; no byte-identity claim is inferred from source equality.
- P12 final hosted signup/confirmation/CAPTCHA/login/recovery/private-data/core/deletion acceptance is the owner's `All final production checks passed` report. No fresh hosted credential/mailbox/challenge journey was performed by the agent in P13.
- Fresh anonymous public UI/network/console audit: sixteen landing/login/signup/recovery states at 320/390/768/1280px passed, with twelve visible/unclipped challenge-frame checks, zero attempted Supabase requests, zero first-party asset failures, zero page errors and zero application CSP violations. Twelve other console errors occurred; recorded request failures were Cloudflare auxiliary DNS failures and aborted challenge requests. Challenge completion is not claimed. Evidence: ignored `.vercel/p13-review/public-anonymous-ui/checks.json`; representative local phone/desktop app captures were also visually inspected.
- One anonymous read-only Auth health request returned HTTP 200 at `2026-12-15T14:24:12Z`, using public configuration in memory and exposing no key. This does not verify every database operation or a real login/email flow. Evidence: ignored `public-auth-health.json`.

Ignored sanitized evidence: `.vercel/p13-review/production.json`; the P12 report retains the original release/candidate/backup/owner evidence. Tokenless entry checks prove routing, not real Auth callback completion.

## 2. Verification executed

| Check | Result and evidence |
| --- | --- |
| Clean locked install | PASS: `npm.cmd ci --no-fund --no-audit`, 36 packages; `.vercel/p13-review/install.log`. Lockfile/dependency versions unchanged. |
| Application/V1/controller tests | PASS: 165 tests, zero failures/skips; `npm.cmd run check`, `.vercel/p13-review/check.log`. |
| Production build | PASS: Vite 8.3.4, 113 transformed modules; part of the same check. Local verification uses local configuration, not a claimed hosted Production artifact. |
| Dependency audit and credential-pattern scan | PASS: audit zero vulnerabilities at execution; initial scan 204 tracked/build paths and final documentation-inclusive scan 205 paths. These bounded tools are not a proof that all possible vulnerabilities/secrets are absent. |
| GitHub security alerts | PASS: read-only current open code-scanning alerts `[]` and Dependabot alerts `[]`; sanitized ignored `code-scanning-open.json` and `dependabot-open.json`. This is a time-specific finding, not future immunity. |
| Clean migration replay | PASS: seven migrations, eleven suites / 211 pgTAP checks in a random disposable local database, removed afterwards. Schema-only local Auth/extensions baseline; no user-row copy, developer reset or hosted restore. `.vercel/p13-review/migration-replay.log`. |
| Preserved local database suite | PASS: eleven rollback-only suites / 211 checks; `.vercel/p13-review/db-tests.json`. |
| Local schema lint | PASS: no schema errors in extensions/private/public, using the observed alternate-port local stack. |
| Direct REST/RPC security | PASS: twelve grouped checks with two disposable local users, including anonymous/owner/other-user behavior, forbidden direct writes/owner spoofing, malformed input, replay, service-only throttle and cascade; users cleaned. `.vercel/p13-review/rest-security.log`. |
| D2 component foundations | PASS: sixteen grouped checks; `.vercel/p13-review/foundations.log` and ignored `.vercel/design-review/`. |
| Auth/UI/browser matrix | PASS: Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 162.0, WebKit 27.2. Each: 60 screen checkpoints, 1,080 layout checks, 18 keyboard groups and 72 axe scans with zero violations. Totals: 240 / 4,320 / 72 / 288. `.vercel/p13-review/browser-matrix.log`, `browser-summary.json` and `browsers/`. |
| Current hosted migration/function/Auth configuration | PASS after maintenance recovery: all seven ledger pairs match, function ACTIVE v5/JWT/archive identity matches, sparse Auth URL fields have zero pending changes and preserve thirteen redirects. Fresh function handler bytes match; entrypoint is type-erased/format-equivalent. See section 5. |
| Documentation/scope/whitespace | PASS: 41 Markdown documents / 108 local links, zero missing targets; `git diff --check`; seventeen modified Markdown files plus this new report, no application-source delta. |

### Local infrastructure finding and correction

Docker was stopped at audit start. It was started without resetting its application database. The first Chrome run reached account deletion, but the local endpoint returned 503 because the local function service was not running. The exact reviewed index/handler were copied into the ignored alternate-port local workdir and served with JWT verification retained. No tracked code/provider configuration changed. Local endpoint readiness was then 204; its observed development preflight CORS was `*`, which is not counted as proof of the handler's production CORS policy. Exact-origin handler denial/allow behavior remains covered by unit tests and historical hosted P12 checks.

The initial failure is retained in ignored `initial-missing-function.log`. Its one leftover account was removed only after matching the exact synthetic prefix and both creation/email-timestamp bounds for that run on localhost. Sanitized cleanup evidence: `initial-user-cleanup.json`. All four successful journeys deleted their own accounts; a final read-only check found zero remaining synthetic accounts in this audit window (`final-user-cleanup.json`). No real or hosted account was a fixture.

## 3. Definition of Done traceability

This maps all 27 items in `V2_MASTER_SPEC.md`, section 23. PASS denotes the stated bounded evidence, not clinical/accessibility/security certification. All four fresh browser engines passed. Item 27 distinguishes completed audit acceptance from the formal freeze reserved for P14 by the accepted phase plan.

| # | Requirement | Evidence / audit disposition |
| --- | --- | --- |
| 1 | V1 calculator behavior | PASS: `v1-regression.test.js` and 165-test run. Parser/matcher/converter/calculator sources are unchanged against pre-V2 reference `1d4373a`; food-record diff adds only the dataset-version export, not nutrient/serving values. |
| 2 | Signup and verification | PASS P12 owner acceptance and fresh local four-engine signup/confirmation. Hosted SMTP/CAPTCHA is not simulated as a fresh live pass. |
| 3 | Login/logout/session/recovery | PASS Auth service/controller/routes tests, P12 owner acceptance and fresh local four-engine journeys. |
| 4 | Signed-out/private isolation | PASS unit/controller/RLS/REST checks and fresh private lifecycle/browser guards in all four engines. |
| 5 | Atomic profile/maintenance estimate | PASS profile/target/RPC/rollback checks and fresh progressive onboarding/review in all four engines. |
| 6 | Eligibility, units and limitations | PASS canonical validation, EER vectors, age/life-stage/sex/activity boundary tests and database tests. No professional endorsement claimed. |
| 7 | Supported Maintain/Lose/Gain | PASS `energy-target.test.js`, directional UI tests, G1-G3 evidence and current RPC checks. Approved SEPV method/safeguards unchanged. |
| 8 | Profile-name greeting | PASS profile/controller tests and fresh browser greeting/safe-text rendering in all four engines. |
| 9 | Analyze and explicit logging | PASS frozen calculation/mapper/controller/service tests and fresh real local serving/log/View action journeys in all four engines. |
| 10 | No automatic/duplicate log | PASS explicit-action/controller and request-id replay tests; local REST replay returns the existing row. |
| 11 | Immutable provenance/null semantics | PASS mapper/editor/snapshot tests and SQL constraints. Demo dataset remains `v1-demo-2026-09-25`, eleven foods; missing nutrients are not zero. |
| 12 | Owner-only edit/delete | PASS table RLS tests, direct REST owner/other denial, captured-snapshot editor tests and fresh four-engine dialog/correction regression. |
| 13 | Daily totals and neutral comparison | PASS `daily-summary`, controller/service/historical-target tests and fresh four-engine real-data refresh. |
| 14 | Monday-Sunday/timezone boundaries | PASS `weekly-summary`, daily date helpers, service/controller tests and textual seven-day presentation contracts. |
| 15 | Effective target history | PASS onboarding/settings RPC tests, name-only preservation, append/rollback and historical-target tests. |
| 16 | Stable log dates after timezone changes | PASS mapper/editor/date/RPC tests: entry timezone/local date remain captured; no automatic historical reassignment. |
| 17 | Protected account deletion | PASS handler malformed/JWT/password/origin/throttle tests, REST cascade and fresh real local deletion in all four engines. P12 hosted deletion owner-accepted. |
| 18 | Reproducible schema/grants/constraints | PASS seven-migration isolated replay, eleven pgTAP suites/local lint and recovered fresh hosted ledger match. |
| 19 | Anonymous/cross-user denial | PASS all three private application-table RLS suites, private throttle/default-grant checks and direct REST deny tests. Environment isolation is not inferred. |
| 20 | Credential/log/error hygiene | PASS tracked/build pattern scan and frontend/handler security tests; safe errors/text rendering inspected. Ignored local credentials/private test captures remain excluded. |
| 21 | Approved design baseline | PASS D0 approval/references/wireframes and traceability records; original code-native assets. Supplied unsafe PDFs remain untracked/excluded. |
| 22 | G0-G3 and D1-D6 gates | PASS documented owner methodology authorization, local/database/staging evidence and accepted D6 follow-up before P10. No forecasting/goal-weight/date fields added. |
| 23 | Responsive and keyboard flows | PASS fresh four-engine matrix; prior P11 owner acceptance retained within the recorded iPhone limitation. |
| 24 | Complete state/accessibility/browser checks | PASS fresh four-engine matrix and conditional fixtures of real renderers without persistence; native device/assistive limitations remain explicit. |
| 25 | Local tests/shared-backend exception | PASS ADR-037: destructive/database/security suites only local, hosted previews deliberately share the live backend; separate staging deferred, not falsely marked isolated. |
| 26 | Production/provider/recovery alignment | PASS current artifact/configuration/headers/main CI at `63c0d41`, recovered fresh ledger/function/Auth read-back and P12 recovery/email/owner gates within their limits. |
| 27 | No unresolved audit blocker/consistent freeze | PASS audit: no unresolved release blocker; documentation consistently says READY FOR FREEZE. Formal freeze is not applicable at P13 and remains P14's separately authorized acceptance task under `V2_PLAN.md`. No full V2 freeze is claimed. |

### Scientific and data inspection

Inspected `eer-equations.js`, `energy-target.js`, `bmi.js`, independent reference vectors, data contracts, food-log mapper, daily/weekly historical-target/date selection and the server deletion boundary. Maintain remains NASEM EER 1.0.0 from age 18. Directional methodology `nasem-dri-energy-2023-directional-sepv` 1.0.0 uses 1.96 times adult SEPV (342 male / 241 female), age 19+, non-persistent safety confirmation, BMI safeguards and the fail-closed 1,200 Lose policy boundary. Display rounding is separate from calculation precision. BMI is screening context, not the calorie formula. This audit checks conformity to the already approved method; it adds no scientific claim, method or clinical validation.

## 4. Documentation findings

- `DESIGN.md` still presented the resolved D0 mockup gate as a current blocker; corrected to historical/resolved, preserving the original requirements.
- `ARCHITECTURE.md` still called deferred external nutrition search the future V2 architecture; corrected its version-unassigned heading and added the implemented V2 boundary, without rewriting frozen V1 architecture.
- Product/current handoffs omitted later P12 acceptance and P13 authorization or still asked to publish/merge PR #42. Reconciled current handoffs; dated phase evidence remains historical.
- Two imported research artifacts linked conversation-only `sandbox:/mnt/data/` downloads as if they were repository deliverables. Preserved the exact original identifiers as text and added explicit import notes instead of fabricating replacement downloads or changing scientific claims. Those export links are not independently reproducible evidence; the approved method remains traced through R-029/ADR-032, primary-source references and independent test vectors.
- Repository Markdown link audit passed after those corrections: 41 documents and 108 local links, zero missing targets. This checks local target existence, not every external citation's scientific validity.
- No application, target formula, nutrition value, SQL or function source change was required by these findings. P13 documentation remains uncommitted for review; reference PDFs/private evidence stay excluded.

## 5. Transient provider gap - RESOLVED during this audit

Fresh hosted `migration list --linked`, function metadata and sparse Auth URL diff requests returned Supabase's scheduled-maintenance response. The migration response stated estimated completion **2026-12-15 15:00 UTC = 11:00 PM Asia/Manila**. This is an estimate, not a recovery guarantee. No repeated login/reset/email requests, service restart or hosted write was attempted.

P12 earlier verified seven matching migration pairs, ACTIVE v5/JWT/source equality and thirteen Auth redirects including the new canonical root/callbacks. That evidence is preserved, not relabeled a successful P13 refresh. The current static frontend remains healthy; a Management/CLI failure alone does not establish that all user-facing backend requests fail.

The bounded retry recovered at `2026-12-15T14:28:14Z`, before the estimate. Fresh finalized read-back at `14:30:21Z` passed: seven local/remote migration pairs through `20261211090000`; ACTIVE v5/JWT function with the same reviewed source-archive hash; declared Auth URL differences zero, canonical Site URL and all thirteen expected redirects matched by sparse config equality. Twenty-one unrelated remote-only properties remain undeclared; no SMTP/CAPTCHA value-equality claim. Sanitized evidence: ignored `backend-metadata-initial.json`, `backend-metadata.json` and `remote-ledger-final.log`. The CLI ledger actually emitted a table despite the JSON flag; the verifier was corrected to parse its explicit dated rows and reject unmatched pairs. No SQL/configuration was applied.

The live function was freshly downloaded into ignored `.vercel/p13-live-function`. `handler.js` is byte-identical to reviewed source. Extracted `index.ts` is 245 bytes versus the local 267: it has the same pinned SDK/factory/environment adapter with type annotation erased and formatting/punctuation normalized. It was inspected and compared under those exact transformations; raw entrypoint byte equality is **not** claimed. Source details/hashes are in `live-function-source.json`. No function redeployment occurred.

The maintenance verification gap is closed. The owner has no remaining P13 provider action. Review this audit and authorize documentation publication/P14 separately; no credential, database, SMTP or CAPTCHA reconfiguration is needed.

## 6. Retained limitations and phase boundary

- Eleven-food curated demo catalog, not complete nutrition search; Filipino expansion follows audit/freeze and source gates.
- Shared live backend/quotas for Preview and Production under ADR-037. Revisit separate staging before high-impact remote experiments.
- Informational starting estimates, approximate activity selection, population uncertainty, limited eligibility and outstanding professional review; no forecasting or clinical endorsement.
- Gmail low-volume sending, finite free-tier capacity, no availability/delivery guarantee. Provider maintenance temporarily blocked verification here; the gap was resolved before audit closure.
- Physical iPhone/Safari unavailable at P11; managed WebKit is not an iPhone. Axe/keyboard/reflow checks and owner reviews are bounded; no full WCAG or exhaustive screen-reader/native-zoom certification.
- Protected logical backup/local recovery is documented in P12 with exclusions: no PITR, scheduled automation, cloned Auth login, provider secret/config clone or Storage-byte recovery claim.
- Keep the old address/preview and reviewed rollback procedure. A frontend rollback does not revert database changes, provider secrets, SMTP or Auth URL configuration; none was changed by P13.

## 7. Initial changed files and handoff — superseded by supplemental audit

Documentation only:

- New `V2_P13_FINAL_AUDIT.md`; phase controls `V2_STATUS.md`, `V2_PLAN.md`.
- `PROJECT.md`, `README.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DESIGN.md`, `TESTING.md`, `V2_MASTER_SPEC.md`.
- `V2_RESEARCH.md`, `V2_P12_RELEASE_VERIFICATION.md`, `V2_SECURITY_OPERATIONS.md`, `V2_SECURITY_THREAT_MODEL.md`, `V2_DESIGN_TRACEABILITY.md`, `V2_LOSE_GAIN_TARGET_PLAN.md`.
- Import notes in `assets/reference/v2-goal-methodology/CALORIECHECK_WEIGHT_CHANGE_METHOD_RESEARCH.md` and `CALORIECHECK_DIRECTIONAL_TARGET_SAFETY_RESEARCH.md`.

No P13 commit/push/tag or new PR was created. Two pre-existing untracked PDFs and ignored credentials/evidence remain excluded. PR #42 is the already-approved P12 closeout merged at audit start. Suggested P13 commit after review: `Complete CalorieCheck V2 final audit`.

**Current handoff:** Phone logo/keyboard staging acceptance was received 2026-12-16. Approved hosted migration application/technical verification also passed on 2026-12-16. The owner reported post-migration normal-write PASS on 2026-12-16. Finish the separately authorized PR/production closeout before closing P13. P14 freeze then requires its own approval. No catalog expansion, PWA or separate staging provisioning is part of this closeout.
