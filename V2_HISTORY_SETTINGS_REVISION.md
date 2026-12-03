# V2-D5 Week, Settings, and Data Controls

**Date:** 2026-12-03 (Asia/Manila)
**Status:** Locally approved by the user on 2026-12-03; commit/push explicitly authorized. BLOCKED - USER ACTION REQUIRED: STAGING ACCEPTANCE. Not DONE.
**Prerequisite:** D4 staging passed per user confirmation on 2026-12-03. D4 commit `b77b3a3` has five passing PR checks and a Ready preview. Hosted functional acceptance is human-reported.

## Local review

http://localhost:5173/?view=week

http://localhost:5173/?view=settings

Use a local account; hosted accounts are separate. Local confirmation/recovery mail:

http://127.0.0.1:56324/

The existing ignored alternate-port Supabase setup is reused from D4. No reset or remote migration occurred. Tracked Supabase configuration, environment files, food data, target methodology and dependencies are unchanged. Restart commands are in [V2_PRIMARY_FLOWS_REVISION.md](V2_PRIMARY_FLOWS_REVISION.md). Test logs and screenshots stay under ignored `.vercel/`.

## Implemented scope

### Week

- Preserves fixed Monday-Sunday dates, elapsed-day intake averages including zero-log days, and separately disclosed applicable-target coverage.
- Adds lightweight CSS bars to the same authoritative seven rows: filled length is consumed calories, a vertical mark is the available target, and all elapsed rows use a common scale including above-target values. Bars are supplementary and hidden from assistive technology; exact consumed/target/comparison values remain in the semantic list.
- Upcoming days retain explicit upcoming/not-started text and have no bar. Missing targets have no marker. Neutral above-target wording and zero intake remain distinct from unavailable targets.
- Retains loading, empty, network/session failure, retry, previous/current/next guards and refresh behavior. Mobile is stacked; larger screens place summary alongside the list. No chart library, new analytics, or forecast.

### Settings and target history

- Groups account controls, current estimate/method/effective-time context, profile editing, history and account deletion. One accessible form preserves atomic saving; required fields/native constraints and applicable confirmations gate Save with explanatory status text.
- Name-only changes preserve the target. Target-related changes still use the existing validator, engine and atomic RPC; failures retain editable values. Navigation retains an in-memory draft; refresh restores canonical server data. Nothing saves automatically.
- Adds an explicit, read-only history expansion using existing `calorie_targets`, with loading, empty, populated, recoverable failure/retry and session-required outcomes. Displays goal, estimate or unavailable, actual effective instants and method/version. Times use the explicitly labeled current profile timezone; no date or history is rewritten. An open period is labeled as such rather than assuming it is already effective.
- The service selects only dashboard target columns, filters by owner, orders by effective time and stable ID, and uses the existing five-page/5,000-row fail-safe bound. An oversized result is an error rather than a silently incomplete history. No IDs or private input snapshots are displayed. The long list is scrollable and keyboard-focusable.
- Rendering contains no Supabase queries. A separate controller invalidates pending responses on close, profile/identity replacement, reset and newer requests. Leaving Settings closes/clears history; reopening loads fresh data on request.
- Preserves the exact calorie-estimate disclaimer as the bottommost Settings section.

### Correction, deletion and account controls

- Refines the existing labeled native edit/delete dialogs with comfortable fields and distinct safe/destructive actions. Captured food identity, source, unit, timezone and recalculation basis remain unchanged. Failed edits retain answers; successful changes still refresh both affected dates/weeks.
- Preserves Cancel/Escape before submission and blocks cancellation during pending mutations. Explicit invoker references restore focus after cancellation; if refresh replaces the invoking row, focus falls back to the visible log heading or durable Today heading.
- Account deletion now requires opening a separate native confirmation dialog from a clearly labeled danger section. Initial focus is **Keep my account**. Cancel/navigation clears password and confirmation and resets CAPTCHA. Pending cancellation is blocked.
- Exact `DELETE`, current-password reauthentication, real hosted Turnstile, server-only deletion, durable five-attempt/15-minute throttle and account-data cascade remain authoritative. Ordinary incomplete confirmation/password input disables deletion; CAPTCHA remains verified by the existing controller/server before any deletion. Failure and throttling stay visible inside the dialog; completion returns signed out and clears private state.

## Verification

- `npm.cmd run check`: **153 tests passed**, 113-module Vite build passed, dependency audit **0 vulnerabilities**, repository/bundle security scan passed. Five new tests cover scale/missing/future/zero semantics, bounded owner history, sanitized errors, stale responses and effective-time labels.
- Full development browser integration passed with real local Supabase: signup/confirmation/recovery/session guards, five-stage onboarding, all goals, name-only history preservation, settings failure/retry, real history loading/failure/retry, calculator/logging, cross-date edit/delete and refresh, cancellation/pending guards, focus return, account deletion and signed-out completion.
- Development-only presentation fixtures passed: 100 synthetic log entries across a partially targeted week, above-target days, upcoming days, empty/session-required history, and 30 history rows including unavailable and deliberately long markup-like method text. Actual rendering adapters are exercised; text stays escaped. These fixtures are not persisted and do not change the catalog.
- Settings/history, Week, edit/delete and account dialogs checked at 320/390/768/1280 widths and 200% root text scaling. Both page and open-dialog content overflow are checked. Phone/desktop captures are ignored under `.vercel/navigation-review/`.
- The full compiled-artifact browser journey passed, including a controlled HTTP 429 account-deletion response and pending cancellation check. This tests UI handling, not a new live throttle/load test. The development server was restored for review after the compiled check.
- No hosted D5 acceptance, real-device soft-keyboard/notch testing, dedicated assistive technology or Firefox/Safari certification is claimed. Integrated 400%/browser/contrast/route-state coverage remains D6/P11. No database reset, RLS-policy change, deployment or production action occurred.

To include the isolated development-only rendering fixtures, in the existing alternate-port local setup:

```powershell
$env:AUTH_TEST_MAILPIT_URL = 'http://127.0.0.1:56324'
$env:AUTH_TEST_RENDER_FIXTURES = '1'
npm.cmd run test:auth:local
```

Remove `AUTH_TEST_RENDER_FIXTURES` when testing the compiled artifact; that optional fixture section imports source modules available through Vite development mode. The ordinary full integration journey works with either development or the compiled build.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | History/current-estimate structures, grouped Settings, weekly bar explanation, separate account dialog, durable Today focus target, stylesheet link |
| `css/history-settings.css` | Scoped mobile-first Week/Settings/dialog presentation, bars and bounded long-history layout |
| `js/dashboard/weekly-view.js` | Supplementary bars from existing rows using a testable display-scale helper |
| `js/dashboard/daily-view.js` | Pass actual row action as dialog return-focus target |
| `js/settings/settings-service.js` | Bounded owner-only history reader; existing mutation/deletion methods preserved |
| `js/settings/target-history-controller.js` | History request state and stale-response invalidation |
| `js/settings/target-history-view.js` | Escaped semantic history, method/goal/time labels and all read outcomes |
| `js/settings/settings-view.js` | Current context, input availability/help, account-dialog lifecycle and existing controller handlers |
| `js/logs/log-management-controller.js` | Pass optional invoking element to the view; mutation behavior unchanged |
| `js/logs/log-management-view.js` | Safe return focus and revised native-dialog presentation lifecycle |
| `js/private-app.js` | Coordinate history/profile/navigation lifecycle; keep services/controllers/views separate |
| `tests/history-presentation.test.mjs` | Meaningful history privacy/bounds/stale-response and weekly display invariants |
| `tests/integration/auth-local.mjs` | Real D5 journey, failures/cancel/focus, optional rendering fixtures, responsive/modal checks |
| `README.md`, `ROADMAP.md`, `TESTING.md`, `V2_PLAN.md`, `V2_STATUS.md`, `V2_PRIMARY_FLOWS_REVISION.md` | D4 acceptance, D5 status/evidence, durable checks and review handoff |

No architectural deviation: the bounded history reader/view was explicitly anticipated by D1. No new RPC, table, API, framework, scientific rule, nutrition value or future feature.

## Human review and next actions

1. Open the local Week and Settings links. Check phone and desktop layout, history expansion and explanations, profile editing and Save availability.
2. Use disposable local entries to review Edit, Cancel, date/amount changes and Delete. Open account deletion, inspect the password/confirmation requirements and cancel; use only a disposable account for actual deletion.
3. The user approved D5 locally and explicitly authorized commit/push on 2026-12-03. Commit the reviewed files, excluding reference PDFs and temporary local configuration.
4. After passing PR checks and Ready preview, review the same stable branch origin configured in Supabase and Turnstile:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

Use this stable branch alias once the D5 preview is Ready. No new deployment hostname is needed.

5. Confirm **D5 staging passed. Proceed with V2-D6.** D6 verifies the complete design traceability/state matrix, responsive behavior, keyboard/focus, contrast, reduced motion and staged visual conformance before requesting approval for P10. D6 has not started.

Authorized commit message: `Revise V2 history and settings flows`.
