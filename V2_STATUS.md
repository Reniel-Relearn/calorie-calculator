# CalorieCheck Version 2 Status

**Current Version:** V2

**Current Program:** V2-D6 - Integrated Design Verification and Approval

**Current Status:** BLOCKED - USER ACTION REQUIRED: D6 STAGING REVIEW. The user explicitly authorized commit/push for phone/staging review on 2026-12-06; this is not a claim of completed visual acceptance. D5 staging passed per user confirmation on 2026-12-05 (`d9f020d`). D6 is locally verified; final evidence and the review checklist are in `V2_DESIGN_VERIFICATION.md`. D6 is not DONE.
**Next Phase after D6 approval:** V2-P10 - Security, Privacy, Data Integrity, and RLS QA (not started)

## Completed Baseline

- V2-P1 through V2-P9 are complete and staging-verified.
- V2-S0 public-exposure security hardening is complete and production-verified.
- V2-D0 design planning, references, wireframes, and isolated prototype were approved on 2026-11-03.
- V2-G0 scientific/product methodology was authorized by the product owner on 2026-11-03.
- V2-G1 through V2-G3 are complete for staging; the user confirmed the full G3 staging checklist passed on 2026-11-23. Evidence and its attribution are in `V2_G3_STAGING_VERIFICATION.md`.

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

- D5 is DONE: the user confirmed staging acceptance and authorized D6 on 2026-12-05. Hosted acceptance is human-reported.
- Optional local review remains at http://localhost:5173/ using a local account; confirmation/recovery mail is at http://127.0.0.1:56324/. Hosted accounts are separate. The preserved alternate-port stack is used; no database reset or tracked environment/configuration change.
- Review all four destinations, onboarding, logging, Week, Settings/history and safe destructive confirmations on phone/desktop, with keyboard and native browser 200%/400% zoom. Follow `V2_DESIGN_VERIFICATION.md`.
- Commit/push for staging review was explicitly authorized on 2026-12-06. Verify PR checks/Ready preview and review the same stable staging origin: https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/ . Confirm preview readiness against the pushed D6 commit before reviewing.
- D6 remains open until final staged visual acceptance and explicit authorization for P10. Commit/push for D6 staging review is authorized; merge, remote migration and production deployment are not.
- Unsafe reference PDFs, test captures/logs and temporary local configuration remain excluded. Backup-factor enrollment and professional-review limitations remain as previously documented.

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
8. V2-D1 — **DONE — USER-APPROVED/PUSHED**; V2-D2 **DONE - STAGING PASSED**; V2-D3 **DONE - STAGING PASSED**; V2-D4 **DONE - STAGING PASSED**; V2-D5 **DONE - STAGING PASSED**; V2-D6 **IN VERIFICATION - LOCAL/STAGING REVIEW REQUIRED**
9. V2-P10 onward — **NOT STARTED**

## Next Intended Action

Commit/push the verified D6 files as authorized on 2026-12-06. Verify PR checks and Ready preview, then obtain phone/desktop staging approval and explicit authorization for V2-P10. See [V2_DESIGN_VERIFICATION.md](V2_DESIGN_VERIFICATION.md).
