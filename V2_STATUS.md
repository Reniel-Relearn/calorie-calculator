# CalorieCheck Version 2 Status

**Current Version:** V2

**Current Program:** V2-P13 - Final Version 2 Audit

**Current Status:** IN PROGRESS - AUTHORIZED PR / PRODUCTION CLOSEOUT. P13 remains open. The approved eighth migration `20261215090000` was applied on 2026-12-16 after zero-violation compatibility checks and an exact single-migration dry run. All six constraints are validated, eight migration pairs match and technical read-back passes. The owner reported "Post-migration staging passed" on 2026-12-16 for the requested normal save/edit/delete checklist. The owner confirmed "Logo and keyboard staging passed" on 2026-12-16; this is human-reported acceptance of the requested preview checks, not an agent-run phone test. P14 remains NOT STARTED. See `SECURITY_AUDIT.md` and `SECURITY_TEST_REPORT.md`.
**Active Phase:** V2-P13 supplemental security and phone-feedback closeout. The public frontend remains `63c0d41`; candidate code, tests, asset and documentation are approved for separate security/UI commits and branch-preview publication on 2026-12-15. Commits `02e2a38` (security) and `449c6f5` (UI) were pushed; draft PR #43 has five passing exact-head checks. Stable Preview was verified READY at `449c6f5`. Owner staging acceptance was received 2026-12-16. Hosted application of only `20261215090000` was separately approved and completed 2026-12-16. PR #43 remains OPEN/DRAFT/unmerged at `449c6f5`; the owner approved documentation publication, exact-head PR checks, merge if all gates pass, production verification and main synchronization on 2026-12-16. P14 remains excluded.
**Next Phase:** V2-P14 - Version 2 Freeze (not started; requires explicit approval)

## Completed Baseline

- V2-P1 through V2-P9 are complete and staging-verified.
- V2-S0 public-exposure security hardening is complete and production-verified.
- V2-D0 design planning, references, wireframes, and isolated prototype were approved on 2026-11-03.
- V2-D1 through V2-D6 are DONE; final D6 staging acceptance was confirmed by the user on 2026-12-11 at `6610cee`.
- V2-G0 scientific/product methodology was authorized by the product owner on 2026-11-03.
- V2-G1 through V2-G3 are complete for staging; the user confirmed the full G3 staging checklist passed on 2026-11-23. Evidence and its attribution are in `V2_G3_STAGING_VERIFICATION.md`.

- V2-P11 DONE: user confirmed all available staging checks passed at `dc191c8` on 2026-12-12. Physical iPhone/Safari unavailable; no device pass claimed.
- V2-P12 DONE: reviewed release is live; owner confirmed all five final public-site checks passed on 2026-12-15. No physical iPhone pass or exhaustive email-client/device coverage is inferred.
- V2-P13 initial audit passed 2026-12-15, then REOPENED for the expanded security checklist and phone feedback. Historical checks remain evidence, not unconditional acceptance of the current candidate.

## V2-G0 Decision

- Maintain uses the existing 2023 NASEM EER from age 18.
- Lose uses raw `EER − 1.96 × adult SEPV` from age 19.
- Gain uses raw `EER + 1.96 × adult SEPV` from age 19.
- Adult SEPV is `342 kcal/day` for the male equation and `241 kcal/day` for the female equation.
- These are starting estimates, not rate/date/body-composition predictions.
- Goal weight, goal date, desired rate, and forecasting are excluded.
- Lose is unavailable below BMI `18.5`; both directional goals are unavailable below BMI `16` or when the non-persistent safety confirmation is not satisfied.
- Lose below the CalorieCheck `1,200 kcal/day` safety boundary is unavailable and is never clamped.
- Professional review remains recommended and outstanding. It is not a product-owner release prerequisite, and no professional endorsement or clinical validation is claimed.

The controlling records are V2-ADR-032, R-029, and `V2_LOSE_GAIN_TARGET_PLAN.md`.

## Local Implementation Evidence

Implemented:

- shared pure BMI and Maintain/Lose/Gain target engine;
- structured age, life-stage, safety-confirmation, BMI, low-intake, unsupported, and non-finite outcomes;
- versioned directional methodology and reproducibility snapshot;
- raw calculation precision with display-only rounding;
- onboarding and Settings goal selection and non-persistent safety confirmations;
- exact bottommost Settings disclaimer;
- existing profile/settings services and effective target history integration;
- additive migration `20261103090000_enable_directional_energy_targets.sql`;
- database-side goal/age/method/snapshot/SEPV/arithmetic/BMI/floor validation;
- pgTAP directional onboarding/settings cases;
- unit, controller, UI-contract, boundary, security, and regression tests.

Verified locally on 2026-11-03:

- `npm.cmd run check` — 140 tests passed; the 101-module production build passed; dependency audit reported 0 vulnerabilities; repository security scan passed.
- `npm.cmd run supabase:db:reset` — all six migrations applied cleanly, including `20261103090000_enable_directional_energy_targets.sql`.
- `npm.cmd run test:db` — 10 pgTAP files and 189 database/RPC/RLS tests passed.
- `npx.cmd supabase db lint --local --level warning` — no schema errors found.
- `npm.cmd run test:auth:local` — full browser integration passed, including real Maintain/Lose/Gain Settings target changes.

Verified on staging infrastructure on 2026-11-03:

- `20261103090000_enable_directional_energy_targets.sql` was the only pending linked migration and was applied successfully after explicit approval;
- linked local and remote migration ledgers match through `20261103090000`;
- `npx.cmd supabase db lint --linked --level warning` reported no schema errors;
- Vercel preview deployment `dpl_2BG7ntErw59QvJH4KAHBegau93UJ` reached `READY` without promoting to production;
- authenticated Vercel preview smoke returned HTTP 200 with the expected security headers and the Lose/Gain controls and Settings estimate disclaimer in the built HTML.

Verified on 2026-11-23:

- Remote migration ledger, schema lint, RLS/ownership/grants, Security Advisor findings, matching preview smoke, and five existing PR checks were inspected by the agent.
- Provider callback/hostname configuration was confirmed by the user. Login was resolved using the original account password; attempting signup with the existing email had not replaced that password.
- The full hosted browser checklist was reported passed by the user. This is human-reported acceptance, not an agent-run hosted browser test.
- Controlled production deployment remains outside this closeout and has not been performed.

## Current Blockers / Human Actions

P12 is complete; P13 is reopened. The reviewed security migration was explicitly approved and applied on 2026-12-16 after its compatibility and dry-run gates passed. No further application approval is needed for this completed operation. The owner reported "Post-migration staging passed" on 2026-12-16 for the requested legitimate signed-in save/edit/delete of only a newly added test food using the stable preview. This closes that human review gate; it is not an agent-run signed-in test. The owner approved documentation publication, exact-head checks, conditional merge, production verification and main synchronization on 2026-12-16; execution is in progress. P14 is excluded. No credentials should be shared and no production adversarial suite should be run. The owner reported logo/keyboard staging PASS on 2026-12-16, closing the requested phone-review gate (previously identified device/browser: Realme C12 / Bing Android; no exact browser version or independent device execution is inferred). No new Supabase project, SMTP/CAPTCHA reset, backup detour or delete-account redeploy is required. Completed P12 gates below remain historical evidence.

1. **H1 - Gmail sender READY:** `support.caloriecheck@gmail.com`, account/display name `Calorie Check Support`. Account readiness was owner-confirmed on 2026-12-14; actual SMTP entry and functional confirmation/recovery passed owner review on 2026-12-15 under H3. No credential was received/stored by the agent.
2. **H2 - backup/recovery DONE (2026-12-14):** C: encryption On and Windows recovery key secured per owner; Docker disk files located under C:. Restricted read-only hosted export is under `C:\Users\galan\CalorieCheckBackups\p12-2026-12-14T04-32-52-933Z`. Corrected isolated restore passed all 40 exported table comparisons and 11 suites / 211 pgTAP checks; temporary databases removed. Global default ACL supplement is required alongside scoped schema/data. Owner confirmed actual archive encrypted, archive test passed and off-device encrypted copy saved; passphrase/location not collected or independently tested by agent. Provider settings/keys and cloned Auth login are outside the SQL drill; see the report. Existing hosted/local application records were not modified.
3. **H3 - email flows DONE, OWNER ACCEPTED (2026-12-15):** Owner confirmed confirmation/recovery after private SMTP correction; H5 subsequently accepted the final public-origin email journeys. Hosted acceptance is human-reported, not an agent-run journey. Preview Vercel authentication remains enabled. No credential was received by the agent; exact deployed template-source equality and exhaustive mail-client presentation are not claimed.
4. **H4/H5 DONE - final owner acceptance received:** PR #14 merged after five checks passed at approved head `dfbae29`. Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` serves merge `a04f601` on both public addresses, Node 24/compiled `production`. Read-only backend checks passed. The owner reported all five final checks passed: existing-account data, disposable signup/confirmation, onboarding/core flows, recovery/new-password login and disposable deletion. This accepts the final checklist including CAPTCHA/public callbacks and owned test-account cleanup; no specific device/recipient identity or agent-hosted journey is inferred.
5. **Deferred staging:** Separate hosted Supabase/Vercel staging is a post-main-integration follow-up, not a P12 blocker. Current previews share the live backend; destructive/database/security suites remain Docker-only. No real-user tables as test fixtures.
6. P12 acceptance commit `2242f6e` merged through approved PR #42 as `63c0d41` on 2026-12-15 at 14:06:27 UTC. All five PR checks passed on its exact head; main Security CI/CodeQL subsequently passed. No direct main push. P13 supplemental publication is now authorized for branch-preview review; reference PDFs/private evidence remain excluded.

## V2-P12 H5 Release Evidence - 2026-12-15

- Explicit owner H5 approval received. PR #14 marked ready and merged at `2026-12-15T07:42:41Z` after all five required checks passed on exact head `dfbae290adbcb9c11f2c54f0d49eff48d461aa74`. Merge/main: `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`; no bypass or direct main push.
- Automatic Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` is source `main`/`a04f601`, Node 24.x. New canonical `https://caloriecheck.vercel.app/` and retained `https://calorie-calculator-gamma-ten.vercel.app/` both resolve to it. No duplicate manual deployment was needed. Security CI and CodeQL passed on that merge.
- Public root, tokenless confirmation/recovery URLs and old root returned HTTP 200 without Vercel login; `/assets/app-COagssGQ.js` returned 200 with compiled `production`, exact retained backend and expected public configuration. Redesigned navigation/shell, CSP/HSTS/nosniff/frame denial passed. Tokenless URL checks do not prove a real email callback.
- Anonymous Chrome 159 checks: landing/login/signup/recovery at 320/390/768/1280px, 16/16 display states and 12/12 visible/unclipped Turnstile frames passed; no overflow, first-party failures or CSP violations. No Supabase request, credential, submission or CAPTCHA solve. Cloudflare auxiliary DNS/challenge failures in the runner mean actual verification remains owner acceptance. Evidence: ignored `.vercel/p12-review/public-anonymous-ui-20261215/`.
- Fresh backend read-back: all seven migration pairs match; Auth Site URL is the new root, all ten old redirects plus three exact new callbacks remain, sparse declared pending changes zero. Twenty-one unrelated remote-only settings were undeclared; no SMTP/CAPTCHA value-equality claim.
- Baseline correction: fresh live `delete-account` is ACTIVE **v5**, JWT verification enabled; downloaded `index.ts`/`handler.js` are byte-for-byte equal to reviewed main. Provider update timestamp is `2026-12-11T12:42:32.179Z`, before H4/merge. This supersedes earlier P12 v4 labels below; no cause for the counter difference is inferred, and H5 did not redeploy it. Sanitized metadata/source comparisons: ignored `.vercel/p12-review/h5-backend-state-20261215.json`.
- Artifact/alias evidence: ignored `.vercel/p12-review/h5-public-production-20261215.json`. The owner subsequently answered `All final production checks passed` on 2026-12-15, accepting the five-check final public-site checklist and controlled cleanup. P12 is DONE based on combined agent technical evidence and human-reported journeys. No extra device coverage or exact recipient identity is inferred. P13/P14 had not started at that P12 checkpoint; later P13 results are below.

## V2-P13 Final Audit Evidence - 2026-12-15

- PR #42 approved merge `63c0d413df4adc3f410d8ac72abd166ac5277bb1`; local main and existing feature branch synchronized. The ten-file merge diff from accepted application `a04f601` is Markdown only. Main Security CI/CodeQL passed; live production artifact/configuration/aliases/headers verified read-only.
- Clean locked install; 165 application/V1/controller tests, 113-module build, audit zero vulnerabilities and initial 204-path source/build scan passed. GitHub open code-scanning and Dependabot alerts were both empty at read time.
- Seven-migration isolated replay and preserved local rollback suites each passed eleven suites / 211 pgTAP checks; schema lint clean. Twelve grouped REST/RPC/RLS checks passed with disposable local users; sixteen component-foundation groups passed.
- Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 162.0 and WebKit 27.2 each passed 60 screen checkpoints, 1,080 layouts, 18 keyboard groups and 72 axe scans with zero violations. Totals: 240 checkpoints / 4,320 layouts / 72 keyboard groups / 288 axe scans. These are not physical iPhone, native zoom or full screen-reader certification.
- Fresh anonymous public UI: sixteen states/twelve widget frames, no first-party asset failures or app CSP/page errors, zero Supabase requests attempted. Cloudflare auxiliary DNS/aborted requests occurred; successful CAPTCHA is covered by prior owner acceptance, not this display test. Anonymous Auth health returned 200.
- Missing local function service caused the initial browser deletion failure; restored the reviewed local service with JWT checks, then all four journeys passed and deleted their accounts. The one failed-run synthetic account was removed by exact prefix/timestamp match. Final local check found zero remaining audit-window synthetic accounts. No hosted user/account mutation.
- Initial hosted metadata requests returned scheduled maintenance. Recovery read-back finalized at 14:30:21 UTC: seven migration pairs match; ACTIVE v5/JWT/source archive unchanged; sparse Auth URL pending changes zero, thirteen redirects matched. Twenty-one unrelated Auth fields were undeclared, not value-compared. Fresh handler is byte-identical; downloaded thin entrypoint differs only by verified type erasure/formatting, not claimed byte-equal. No remote migration/configuration/function deployment.
- Documentation findings corrected: stale D0 blocker, incorrectly versioned future nutrition-search architecture, current/historical handoffs and two conversation-only research export links. All 27 DoD items traced in `V2_P13_FINAL_AUDIT.md`; P14 formal freeze remains separately authorized. Private evidence/credentials and two untracked reference PDFs remain excluded.

## V2-P12 Preparation Evidence - Historical H4 Checkpoints

These dated preparation/candidate observations precede the H5 release above. Earlier v4 metadata labels and old public artifact/draft PR statements are superseded by fresh H5 read-back and release evidence.

- Read-only provider inventory: retained CalorieCheck backend ACTIVE_HEALTHY; originally labeled staging, now treated as the shared production backend under ADR-037. All seven local/remote migration entries match through `20261211090000`, linked lint clean; `delete-account` ACTIVE v4/JWT enabled. No provider mutations.
- P11 preview `dc191c8` Ready at `dpl_9pMcMNuYLwPi5p4VdCDPeHAmZqBG`; all five checks and hosted HTTP/module/header smoke passed before user acceptance. Physical iPhone unavailable; exact manual device/browser/reader names not supplied.
- Release configuration aligns package/lockfile/.nvmrc/Security CI on Node 24.x after Vercel had selected 26 from the old open-ended range. Local Node 24.18.0: 165 tests, 113-module build, 0 dependency vulnerabilities, source/build scan passed for 201 files in the initial run; the final existing-project check passed for 204 files. Both prepared email templates passed source/native-placeholder and eight local Chrome layout checks; representative captures were inspected. Local checks sent no email; later hosted flow success is owner-reported under H3.
- Clean local replay: 7 migrations, 11 suites / 211 pgTAP checks passed in a random disposable database; original database preserved. Two-disposable-user local REST suite: all 12 grouped isolation/RPC/replay/cascade checks passed; users cleaned up. Not a hosted restore or production deployment.
- Local credential-file/encoding and observed Docker-port mismatches were corrected in ignored test configuration before the successful REST run. Actual API/mail ports are 56321/56324; repository CLI configuration still reports 55321. No environment keys printed or committed.
- Existing CSP already targets the retained backend; no new backend/project/CSP generator is required for this release. Prepared confirmation/recovery HTML with native ConfirmationURL placeholders; exact deployed-source equality was not inspected. H2 recovery and H3 owner-confirmed email-flow gates passed within their recorded scope; final-origin settings and release gates remain open. See the P12 report for evidence boundaries and current authoritative sources.
- 2026-12-15 refresh: H3 owner accepted; final local check passed (165 tests, 113-module build, audit 0, 204-file scan). Seven remote/local migration pairs match; delete-account ACTIVE v4/JWT enabled. PR #14 draft/open, mergeable and five existing checks passed at `dc191c8`; uncommitted P12 changes still require a reviewed push/new checks. Vercel Vite/Node 24.x and required public-variable metadata verified. Current Ready production baseline is `dpl_EirkaSeS6fxozXobKVKEscbxTNwv` / `bb863dda0597ffa4cd1da0fe15213da5d19d9b39`. No redeploy/migration required merely to repeat a checklist.
- Subsequent H4 execution on 2026-12-15: P11 acceptance commit `2a05312`; separate Production=`production` and Preview=`staging` records verified with other-variable metadata unchanged. New free project domain `caloriecheck.vercel.app` attached/verified, old public domain retained; both HTTP 200/CSP/HSTS, still the old Production artifact. Deletion origin override now preserves local/old origins plus new/preview; five allowed OPTIONS checks and one unrelated-origin rejection passed. No function source/JWT/throttle change or authenticated deletion. Correct Turnstile account is inaccessible through the current connection; owner hostname action is pending.
- H4 Auth URL application/read-back: Site URL `https://caloriecheck.vercel.app/`, 13 redirects preserving all 10 existing entries and adding only exact new root/confirmation/recovery URLs. Isolated config declared only two URL fields; pre-push guard passed and declared read-back changes are zero. Twenty-one unrelated remote-only settings were undeclared; SMTP/CAPTCHA were not included in the payload. No unrelated-value equality comparison is claimed; see the P12 evidence limitation. The full repository config was not pushed.
- Subsequent owner acceptance on 2026-12-15 closes the Turnstile hostname configuration step: `caloriecheck.vercel.app` added/saved in the correct existing widget. This is human-reported configuration, not final-origin CAPTCHA journey verification or agent dashboard inspection.
- H4 source/candidate PASS: `8de95ad` pushed; PR #14 MERGEABLE/CLEAN with five source checks SUCCESS. Clean upload: 191 tracked files, zero unsafe/untracked paths. Preview `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ` and staged Production `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6` are Ready on Node 24, compiled `staging`/`production`, with root/module 200, redesigned shell/nav, CSP/HSTS and exact retained backend/public configuration. Both public aliases remain on `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`; no V2 public promotion. Closeout after this source is documentation only and needs its own current checks before merge; full evidence boundaries are in the P12 report.

## Approved release and catalog order - 2026-12-12

1. P11 hosted/assistive acceptance DONE 2026-12-12; physical iPhone unavailable.
2. P12 DONE: domain/provider configuration, authorized merge/release and owner final public-origin acceptance completed at `https://caloriecheck.vercel.app/`; old address and preview remain. Preview shares the live backend under ADR-037.
3. P13 final audit, then P14 V2 freeze, each after review/authorization.
4. Resume `feature/v2-filipino-catalog-expansion` after freeze, synchronize with the release baseline and reconcile F1 source/permission blockers using the FNRI reply and verified source records before F2-F5. Approved target: 60-100 total foods including the existing 11. No unsourced values or automatic expansion.

The exact service checklist and catalog handoff are in `V2_PLAN.md`. The new domain is live on the reviewed V2 merge; H1-H5 passed within their recorded scope, including owner final acceptance. Food catalog implementation has not begun; source-matrix review remains a separate post-freeze handoff.

## V2-P11 Local Evidence

- Reconciliation of 38 existing Markdown documents completed before P11; stale phase-list/current handoffs corrected, no missing local link targets. The new P11 report is additional documentation.
- Full real local journey in Chrome 159.0.8154.58, Edge 158.0.4370.61, Firefox 162.0 and managed WebKit 27.2: 60 screen/state checkpoints, 1,080 responsive layout checks, 18 keyboard groups, 60 user text-spacing checks and 72 axe scans with zero violations per engine.
- Final focus guard additionally verified by keyboard fixtures in Chrome/Edge at 390/320/1280px; included in full WebKit/Firefox journeys. Compiled artifact, no source fixtures: 42 checkpoints / 672 layout checks / 18 keyboard groups and real auth-to-delete journey passed using retained CDP adapter.
- Fixed semantic group/definition-list errors, long-text and enlarged-header wrapping, WebKit fieldset layout and focused controls obscured by navigation. Existing data/science/services/provider contracts unchanged.
- Pinned test-only Playwright/axe development tooling; no app-bundle dependency/framework. Opaque-background contrast minimum 4.839:1; gradients/images and axe incomplete checks not certified. Accessibility-tree snapshots inspected but not equivalent to screen-reader listening.
- Completed test accounts deleted themselves. Nine remaining owned synthetic accounts from interrupted runs were cleaned using exact timestamp-verified identifiers on the preserved local stack; no unrelated/hosted account targeted. Compiled test complete and dev server restored.
- Final test/build/audit/scan and exact changed-file inventory are in the P11 report. No database migration/reset, hosted database/provider mutation, merge or production deployment in P11. Separate reconciliation/P11 commits and a preview push were authorized on 2026-12-12.

## Approved post-P10 chores

- Center Turnstile, use flexible sizing with at least 300px available and compact sizing below that, adapt on container resize and remove clipping. Keep verification/token enforcement unchanged; a size replacement invalidates the old token.
- An explicit Today destination tap resets to the current profile-timezone date and refreshes data, including repeated taps. History traversal, profile refresh and other destinations do not request that reset. Keep the upper Today shortcut and historical date controls.
- Verification: 165 unit/regression tests, 113-module build, npm audit (0 vulnerabilities), and 197-file source/build security scan passed. Full real local auth-to-delete browser journey passed with Today-tab date reset. Its name-only Settings retry wait now requires the completed profile reload before reopening Settings.
- Isolated real-browser layout fixture (local placeholder iframe, not Cloudflare verification): centered and unclipped at 320/390/768/1280px and a return to 320px. Compact 140px height on narrow containers; flexible 65px height where at least 300px fits. Hosted chore acceptance was subsequently reported passed by the user on 2026-12-11.
- Pushed commits: `36c8b01` (Turnstile), `5c441ef` (Today) and `be1522d` (P10 acceptance/status). All five PR checks passed; preview `dpl_ADq8XjzUNkNFxo3Fa9ucpoYB531e` Ready with HTTP 200 and both chore changes confirmed in the hosted bundle. User subsequently confirmed both chores passed staging. PR #14 was draft/open at that historical checkpoint; H5 above records the later merge/release.

## V2-P10 Local Evidence

- 162 unit/controller/V1 tests; 113-module build; npm audit 0 vulnerabilities; source/build pattern secret scan passed.
- 11 local pgTAP suites / 211 checks passed, including 22 new current/future object privilege tests. Seven application migrations replayed cleanly in a disposable local database with the same 211 checks; original local database preserved, no user rows copied.
- Two-disposable-user direct REST/RPC suite: 12 grouped isolation/bypass/malformed/replay/cascade checks passed. Accounts cleaned up. No hosted attack/load test.
- Full real local browser auth-to-delete journey passed, including private name/form clearing on logout and all existing goals/logging/settings/history flows.
- Fixed stale completions across Auth/onboarding/Settings/log mutation lifecycle resets; private hidden form/summary remnants cleared. Six new regression cases; Settings browser waits now require completed profile reload instead of stale hidden text.
- Pinned Edge SDK to the audited frontend version; added truthful provider/session/retention/deletion/privacy notice. No food or target formula change.
- Read-only staging: six existing migration ledgers match, schema lint clean, RLS/owner/RPC grants inspected, Ready D6 preview HTTP 200/security headers. Seventh migration subsequently applied after approval; ledgers match, lint and schema-only grant inspection passed. Function ACTIVE v4/JWT enabled, five PR checks and Ready P10 preview HTTP/security/privacy smoke passed. Hosted P10 acceptance subsequently passed per user confirmation on 2026-12-11 (`a6a5bb5`).
- See `V2_P10_SECURITY_VERIFICATION.md` for trust model, findings, changes, methodology, residual risks and exact human steps. No compliance/pentest/absolute-security claim.

## V2-D6 Evidence

- `npm.cmd run check`: 153 tests passed, 113-module build passed, npm audit 0 vulnerabilities and repository security scan passed (192 tracked/build files).
- Existing local database regression: 10 files / 189 pgTAP tests passed; no reset.
- D2 shared-foundations browser suite: all 16 grouped checks passed.
- Full real development journey plus conditional view fixtures: 60 checkpoints / 960 layout checks / 18 keyboard checks passed.
- Full real compiled-artifact journey without source fixtures: 42 checkpoints / 672 layout checks / 18 keyboard checks passed.
- Layouts include 320/360/390/430 phones, maintained tablet/desktop sizes, 200%/400% root text and short 640/320 reflow equivalents. No page/modal horizontal overflow in checked states. Native browser zoom remains a human staging check, not an automated claim.
- Solid-background text contrast passed across 2,519 development samples, minimum 4.839:1; gradients/images excluded from numerical certification. Semantics, reduced motion, keyboard focus and inert dialog backgrounds passed. Representative phone/desktop and error/fixture captures inspected.
- Fixed enlarged-text Today/Week/Settings overflow, amount-control width and bottom-navigation disclosure focus. Repeated native Escape exposed pending native-dialog cancellation bypass; two existing views now set explicit pending close behavior and retain an Escape fallback. No persistence, target/food algorithm, dataset, dependency or provider change.
- Local test infrastructure and ignored evidence only; no merge, remote database operation or production deployment. Commit/push was subsequently authorized for staging review. Unsafe reference PDFs remain untracked.

See `V2_DESIGN_VERIFICATION.md` for mapped artifact/state groups, accepted D1/D5 translations, exact methodology and remaining human review.

## V2-D5 Evidence

- Weekly CSS bars derive from the same semantic seven-day summary, with a common scale, non-color target mark, exact text, no future-day bars and preserved partial/missing-target/average semantics.
- Grouped Settings/current estimate, explicit read-only effective target history with owner-filtered, stable ordered, five-page bounded reads; loading/empty/error/retry/session states and stale-response invalidation. No history mutation, private IDs or input snapshots displayed.
- Required fields/confirmations gate Settings Save. Existing atomic name-only versus target-affecting save rules, failed-save input retention and bottommost estimate disclaimer remain intact.
- Existing edit/delete dialogs retain captured context, failure/retry and both-date refresh. Explicit return-focus targets and durable Today fallback handle removed/rerendered rows.
- Separate account-deletion dialog has safe initial focus/cancel, pending guards and cleared password/confirmation on exit. Exact confirmation, current password, hosted CAPTCHA, protected deletion, server throttle and signed-out completion remain authoritative.
- `npm.cmd run check`: 153 tests passed; 113-module build passed; npm audit 0 vulnerabilities; security scan passed. Five new tests cover bar semantics and bounded/owner-scoped history/error/stale-response behavior.
- Full real local browser journey passed against both development and the compiled Vite artifact, including settings/history failures and retry, name-only history preservation, edit/delete validation/pending/cancel/failure/refresh, focus return, account-dialog cancellation, simulated HTTP 429 guidance, wrong password and real disposable-account deletion.
- Development-only synthetic rendering fixtures passed for dense/partial/above-target/upcoming weeks and empty/session-required/unavailable/long escaped history. These fixtures are never persisted. Page and open-dialog content reflow passed 320/390/768/1280 widths and 200% root text scaling; ignored phone/desktop captures inspected.
- Hosted D5 acceptance passed per user confirmation on 2026-12-05. Real-device soft keyboards/notches, dedicated assistive technology, full browser certification and live throttle/load testing are not claimed. Integrated design coverage remains D6; P10/P11 retain security/browser QA.
- No food/target algorithm, nutrition data, dependency, schema/RPC/policy or remote provider change. Exact file list/review instructions: [V2_HISTORY_SETTINGS_REVISION.md](V2_HISTORY_SETTINGS_REVISION.md).

## V2-D4 Evidence

- Five-stage, memory-only onboarding with Back/Continue/progress, field-associated errors, disabled incomplete progression/Save, real authoritative target review and the existing atomic final save. No new fields, formula, forecast or partial server write.
- Updated existing auth/recovery surfaces; Today consumed-of-estimated-target hierarchy, current-goal context, actual food list and date/error/missing-target states; Analyze/result/nutrition/source/serving and padded saved-log feedback.
- View today's log appears after confirmed save only, selects the current profile-local day and focuses refreshed log/error context. Captured-date differences have explicit explanatory text.
- `npm.cmd run check`: 148 tests passed, 110-module build passed, npm audit zero vulnerabilities, security scan passed. D2 specimen browser suite: all 16 grouped checks passed.
- Real local browser journey passed: five-stage progression, no intermediate onboarding RPC, failed final Save and retry, all calculator states, serving and Advanced Input, log-write failure/retry, View today's log, Today failure/retry/missing target and prior auth/navigation/settings/edit/delete/account-deletion regressions.
- The same full journey passed against the compiled Vite artifact locally. D4 subsequently shipped to the branch preview as `b77b3a3`; all five checks and hosted smoke passed, and the user confirmed staging acceptance on 2026-12-03.
- Onboarding stages and match/amount/result panels passed four responsive widths and 200% root text scaling. Small-phone first-view consumed-calorie visibility and dominance were asserted. Local settled screenshots were inspected; hosted D4 acceptance is user-reported; real-device/assistive technology, actual midnight and Firefox/Safari are not claimed.
- Week/Settings detail and management revision remain D5; integrated design QA remains D6. No domain engine, dataset, service, migration, provider or dependency changes.

## V2-D3 Evidence

- User-requested onboarding correction implemented and browser-verified: Save Profile and Calculate stays disabled for incomplete/invalid required fields, missing applicable confirmations and pending submission. Associated helper text explains availability; existing controller/server validation remains authoritative.

- Guarded Today/Analyze/Week/Settings navigation; allowlisted same-document `?view=` hints, destination-only history state, Back/Forward, refresh, titles, focus/skip links and current-page semantics.
- Existing controller/service/view and calculator state boundaries preserved. Settings is now a destination; logout moves into it for complete profiles and remains in the lifecycle header during loading/incomplete setup. Only one destination and main are displayed.
- Mobile bottom bar, safe-area padding and tablet/desktop horizontal row; original local icons and text labels. No sidebar, framework or new dependency.
- `npm.cmd run check`: 144 JavaScript tests, 108-module build, npm audit zero vulnerabilities and security scan passed. D2 specimen suite: 16 grouped browser checks passed.
- Real local authentication/navigation integration verifies owner/session/profile guards, four destination reflow/touch areas, history, keyboard activation, refresh, calculator-result preservation and existing auth/settings/logging/deletion journeys. Exact final result and limitations are recorded in `V2_NAVIGATION_REVISION.md`.
- Local screenshots are ignored under `.vercel/navigation-review/`. D3 hosted acceptance passed per user confirmation on 2026-12-01; agent-run hosted journey, real-device safe areas, Firefox/Safari and dedicated assistive technology are not claimed.

## V2-D2 Evidence

- Shared runtime color/type/space/control/focus/elevation/motion tokens, standardized buttons/fields/status/surfaces, and ten original local SVG symbols implemented. No controller/service/domain/data/migration changes.
- Added a functioning review-only specimen at `prototypes/v2-foundations/`, included as a second Vite build entry. Existing screen layouts and navigation stay assigned to D3–D5.
- `npm.cmd run check` passed: 140 JavaScript tests, two-entry Vite build, npm audit 0 vulnerabilities, security scan.
- `npm.cmd run test:design:local` passed against development and built-artifact servers: eleven viewport/short-height checks, visible important control dimensions, semantics, local assets, twelve contrast pairs, keyboard/dialog/validation interactions, reduced motion, and scaling/reflow. Lowest checked normal-text contrast: 4.839:1.
- Existing `npm.cmd run test:auth:local` passed against confirmed local Supabase, including onboarding, all goals, log edit/delete, Today/Week, recovery, deletion, and session restoration.
- Phone/desktop screenshots inspected locally in ignored `.vercel/design-review/`. D2 hosted acceptance is user-reported. Agent-run hosted browser testing, Firefox/Safari, real touch/soft-keyboard and dedicated assistive technology are not claimed.
- Local Supabase and the build-preview server were stopped after verification. Vite development server remained available on 127.0.0.1:5173 for that D2 review; D3 subsequently restarted local Supabase for authenticated navigation checks.

## V2-D1 Evidence

- Read the canonical product, design, architecture, decisions, research, and testing documents; audited runtime markup, view/controller/service boundaries, CSS, and isolated prototype sources.
- Mapped all 10 auth states, all 7 calculator states, profile/onboarding/target outcomes, daily/weekly variants, logging/management/settings/deletion states, and cross-application feedback.
- Defined component ownership, allowed query/history behavior, responsive/asset rules, concrete D2–D6 slices/tests, catalog checkpoint, and regression risks in `V2_DESIGN_TRACEABILITY.md`.
- Reconciled prototype goal weight/date/BMI/sample data against ADR-032; no new formula, data field, or product feature approved.
- Source/anchor/prototype inventory checks, referenced-file checks, and whitespace checks passed. D1 changed documentation only; no new runtime, database, visual, or hosted acceptance test is claimed.

## Ordered Roadmap

1. V2-P1 through V2-P9 — **DONE**
2. V2-S0 — **DONE**
3. V2-D0 — **DONE — APPROVED 2026-11-03**
4. V2-G0 — **DONE — APPROVED 2026-11-03**
5. V2-G1 — **DONE LOCALLY; UNIT/REGRESSION VERIFIED**
6. V2-G2 — **STAGING MIGRATION APPLIED; LOCAL/REMOTE LEDGERS MATCH; REMOTE LINT PASSED**
7. V2-G3 — **DONE — STAGING CHECKLIST PASSED, USER-CONFIRMED 2026-11-23**
8. V2-D1 — **DONE — USER-APPROVED/PUSHED**; V2-D2 **DONE - STAGING PASSED**; V2-D3 **DONE - STAGING PASSED**; V2-D4 **DONE - STAGING PASSED**; V2-D5 **DONE - STAGING PASSED**; V2-D6 **DONE - STAGING PASSED 2026-12-11**
9. V2-P10 - **DONE - STAGING PASSED 2026-12-11** (`a6a5bb5`)
10. Post-P10 Turnstile/Today chores - **DONE - STAGING PASSED 2026-12-11** (`be1522d`)
11. V2-P11 - **DONE - STAGING ACCEPTED 2026-12-12; IPHONE UNAVAILABLE**
12. V2-P12 - **DONE - PRODUCTION ACCEPTED, USER-CONFIRMED 2026-12-15**
13. V2-P13 - **IN PROGRESS - AUTHORIZED PR / PRODUCTION CLOSEOUT**
14. V2-P14 - **NOT STARTED**

## Next Intended Action

Branch-preview publication and owner logo/keyboard staging acceptance are complete. Approved migration application and technical verification are complete. The owner reported "Post-migration staging passed" on 2026-12-16, accepting the requested normal food save/edit/delete checklist. Publish the reviewed acceptance documentation, verify every exact-head PR #43 gate, merge only if all gates pass, verify production and synchronize main under the 2026-12-16 closeout approval. Stop before P14; no freeze is authorized. Catalog expansion remains after freeze; a home-screen shortcut/PWA is separately scoped, not silently added. Separate hosted staging remains the approved operational follow-up. Published commits: `02e2a38` (`Harden persisted V2 payload validation and security audit coverage`) and `449c6f5` (`Add supplied brand logo and preserve keyboard-free log feedback`).

## P13 supplemental evidence - 2026-12-15

- Eight migrations / twelve suites / 234 pgTAP checks pass clean disposable replay and preserved local rollback-only execution. New 23-case finite/metadata suite demonstrates before/after failures and remediation; no hosted database test or reset.
- Existing direct API suite: twelve groups passed; supplemental suite: seven groups passed, including bounded concurrency, owner collision, fake role metadata and hardened RPC inputs. Disposable users cleaned.
- History scan: 847 reachable text blobs, four nontext blobs excluded, no pattern findings; six public sensitive-path GETs all 404. Baseline 165 Node tests/build/dependency audit passed; no dependency upgrade.
- Supplied logo moved unchanged to `assets/brand/caloriecheck-logo.png`. Successful logging resets the query and focuses View today's log instead of requesting input focus. Chrome final UI journey passed sixty checkpoints / 1,080 layouts / eighteen keyboard groups; owner-reported logo/keyboard staging acceptance received 2026-12-16. Earlier four-engine evidence is retained as baseline, not relabeled a retest of these later edits.
- New constraints were initially verified locally, then explicitly approved and applied to the shared hosted backend on 2026-12-16. All eight ledger pairs match; six constraints are validated. S13-01/02 technical remediation is complete; owner post-migration normal-write acceptance was received on 2026-12-16; PR/production closeout remains open. Logo/keyboard staging acceptance is complete.
- Final candidate: 165/165 Node tests, 113-module build, npm audit zero vulnerabilities, source/build scan 213 paths; 43 Markdown files / 128 local links / zero missing and whitespace check pass. Final Chrome includes 72 axe scans with zero violations. Owner authorized separate security/UI commits and branch-preview publication, then only the reviewed hosted SQL migration. Production frontend closeout was subsequently approved on 2026-12-16, conditional on all PR gates passing. P14 remains excluded. Two pre-existing reference PDFs remain excluded.

## Hosted security application - 2026-12-16

- Explicit owner authorization: compatibility preflight, dry run, apply only `20261215090000` if both pass, verify; do not merge PR #43.
- Count-only preflight: zero violations in profiles/targets/logs; dry run listed only the approved file. Published-source equality and linked project guards passed. Applied with `--linked --skip-vault --yes`, no roles/seeds/Auth config or function redeployment.
- Technical read-back at 15:30:44 Asia/Manila: all eight ledger pairs match; all six constraints present/validated; aggregate row counts, RLS, grants, policies and RPC fingerprints unchanged. Counts are not a byte-for-byte row-content comparison. No personal row values were queried/exported.
- Linked lint passed with no schema errors on a sequential retry after one temporary CLI-role authentication failure; no new credentials/provider changes. Anonymous public root/module/Auth health returned 200. `delete-account` ACTIVE v5/JWT/archive unchanged.
- PR #43 remains OPEN/DRAFT/unmerged at `449c6f5`. Public frontend stays `63c0d41`; the shared database now has the approved eighth migration. Do not reset/repair history merely to make the older main checkout match.
- Owner post-migration acceptance COMPLETE: the owner reported "Post-migration staging passed" on 2026-12-16 for the requested stable-preview normal save/edit/delete checklist. This is distinct from the accepted logo/keyboard review and is human-reported, not agent-run. The owner subsequently approved documentation publication, conditional PR merge, production verification and main synchronization; P14 remains not started.
- Detailed evidence is ignored under `.vercel/p13-review/hosted-security-*`; reviewed summaries are in `SECURITY_AUDIT.md` and `SECURITY_TEST_REPORT.md`. Documentation updates remain local for review; no new commit/push or merge was requested by this migration-only authorization.

Documentation reconciliation (verified 2026-12-11; committed as `91e8492` on 2026-12-12): all 38 pre-existing repository Markdown documents inspected; current plan/status/roadmap/security handoffs reconciled and historical evidence retained. New P11 evidence is in [V2_P11_ACCESSIBILITY_VERIFICATION.md](V2_P11_ACCESSIBILITY_VERIFICATION.md).

## P13 closeout authorization - 2026-12-16

The owner explicitly approved committing/pushing the reviewed documentation, verifying every PR #43 check at the new head, merging only if all gates pass, verifying production and synchronizing main. This supersedes the earlier migration-only prohibition on merging PR #43. Execution remains pending at this record; do not declare P13 DONE until production verification passes. Stop before V2-P14; no freeze, catalog expansion, new staging project or PWA is authorized.
