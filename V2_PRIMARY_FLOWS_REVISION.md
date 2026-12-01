# V2-D4 Primary Mobile Flows

**Date:** 2026-12-01 (Asia/Manila)
**Status:** Locally approved by the user on 2026-12-01; commit/push explicitly authorized. Staging acceptance pending. Not DONE.
**Prerequisite:** User confirmed D3 staging passed and authorized D4 on 2026-12-01. D3 commit `26e5d7d` was pushed with all five PR checks passing; the stable design-branch preview is the hosted review origin.

## Local review

http://localhost:5173/?view=today

Use an existing local account or create one. Hosted accounts do not automatically exist locally. Local confirmation/recovery messages for this verification stack appear here:

http://127.0.0.1:56324/

Vite and the local stack are running for review. The user approved D4 locally and explicitly authorized commit/push on 2026-12-01. Hosted staging acceptance remains pending; no merge, production deployment or remote migration is authorized.

## Implemented scope

### Authentication and recovery

Refined existing account surfaces with the approved tokens, restrained cards, responsive headings, comfortable fields, full-width primary form actions and consistent supporting text. Existing checking, signed-out, signup, login, verification, reset-requested, recovery, invalid-link, error and completion outcomes remain owned by the tested auth controller/UI. Real Turnstile, callback sanitization, enumeration-resistant messages, session validation and fail-closed behavior are unchanged. No simulated CAPTCHA or prototype account state is introduced.

### Five-stage onboarding

1. Personal information: name, birth date, source equation category.
2. Body measurements: canonical centimeters/kilograms.
3. Activity: existing source-backed category descriptions.
4. Goal, timezone and applicable non-persistent safety confirmations.
5. Review: actual estimate, canonical answers and versioned methodology; final explicit save.

Back/Continue, step/progress context, associated field errors, visible validation help and heading focus support progression. Continue stays disabled for incomplete/invalid current-stage values. Final Save stays disabled until review with all required values/confirmations, a successful target outcome and valid native constraints, and during the pending save. Removing a required answer/confirmation disables progression again. Enter advances the current stage rather than submitting unfinished onboarding.

Review calls the existing validator and target engine without persistence. The controller recalculates/revalidates before the existing atomic final RPC. No intermediate server writes, browser-stored draft, new profile field or alternate formula is added. A save failure preserves the real estimate and answers for retry. Inputs stay in memory; refresh can restart incomplete onboarding. Goal weight/date/rate, forecasting and prototype sample calorie/BMI values remain excluded under ADR-032. Unsupported target outcomes explain why Save is unavailable; Back permits correction.

### Today

Consumed calories are visually dominant, the applicable estimated target is secondary, and remaining/above-target text is supporting context. The native labeled meter remains a supplementary representation. Current-profile goal/method/effective-target context follows the selected day's summary in an expandable card; its label explicitly distinguishes it from historical daily targets. The redundant top-level large target card is removed without losing metadata.

Mobile is one column. Tablet/desktop place summary/goal/nutrients alongside the actual logged-food list. Date navigation, empty/loading/error/retry states, unknown historical target, null-aware totals, edit/delete actions, timezone boundaries and refresh behavior remain functional. No new metric or chart is introduced. Saved rows retain food identity, serving/time and explicit correction actions. Consumed calories fit the checked 320px first view above the bottom bar.

### Analyze, results and logging

Submitted deterministic search and Advanced Input retain their behavior. All seven calculator states remain intact; ambiguous choices are preparation-specific, scrollable and keyboard-accessible. No live search, automatic match selection or catalog expansion.

The result uses one coherent card: food/source description, calories and consumed amount, centered SVG amount controls, a six-nutrient grid, explicit missing-value explanation when needed, and an expandable source disclosure labeled **Demo nutrition dataset**. Direct entry and unit-specific increments remain authoritative; no serving conversions are changed. Available zero is displayed as zero; null/undefined/non-finite nutrient presentation remains unavailable. The current actual catalog's grilled-chicken sugar value is zero; the old prototype's missing-sugar example is not copied into data.

Add to Today's Log remains the primary explicit action. Pending/saved/error messages, retry, disabled confirmed-save button and padded feedback surfaces preserve the existing idempotent command boundary. Analyze Another and Change Amount remain available. After confirmed save only, View today's log selects the profile-local current day, switches destination and focuses its refreshed log heading (or current error feedback). If the saved date differs from the current day, the view explains both dates; it does not silently relabel the saved entry. This midnight-specific explanation is implemented; an actual midnight transition was not exercised in this browser run.

## Implementation files

| File | Purpose |
| --- | --- |
| `index.html` | Progressive stage/progress/review markup, compact goal context, revised result/nutrition/source/feedback structures, saved-log navigation control; existing required IDs preserved |
| `css/primary-flows.css` | Scoped mobile-first auth/onboarding/Today/Analyze presentation using D2 tokens, two-column enhancement and result-control alignment |
| `js/profile/onboarding-flow.js` | Stage field mapping, reusable step validation and real review adapter, in-memory view progression, field associations, review rendering; no persistence |
| `js/profile/profile-view.js` | Delegates stage presentation, reveals invalid-field stage, preserves disabled Save and busy/reset behavior |
| `js/ui.js` | Source/missing-nutrient disclosure and pending/success/error saved-log controls; pure nutrient formatter exported for critical missing-versus-zero verification |
| `js/app.js` | Optional View today's log callback wiring; deterministic calculator engine untouched |
| `js/private-app.js` | Connects confirmed save context, navigation and daily controller; clears saved-log context with profile lifecycle |
| `js/dashboard/daily-view.js` | Focuses refreshed log/error and explains captured saved date when different from current day |
| `tests/onboarding-flow.test.mjs` | Partial-stage validation, exact authoritative target review for all goals, unsupported outcomes, zero/unavailable formatting |
| `tests/integration/auth-local.mjs` | Actual five-stage progression, validation/Back/review/save retry, no intermediate RPCs, calculator state/serving/Advanced Input matrix, logging retry/View action, Today states and responsive checks |

No food records, nutrition values, parsing/matching/conversion algorithms, scientific engine, auth provider, services, database contracts, migrations or dependencies changed. Week/Settings detail and destructive-action redesign remain D5. The shared shell heading was compacted to reduce repeated context above the daily task.

## Verification

- `npm.cmd run check`: **148 tests passed**, 110-module build passed, npm audit zero vulnerabilities, security scan passed. Four tests supplement the prior 144-test baseline.
- `npm.cmd run test:design:local`: all **16 grouped D2 checks passed**.
- Full real local Supabase journey passed: signup/confirmation, auth validation/expired session/recovery/bad link, five-stage onboarding and atomic final save, Maintain/Lose/Gain Settings, explicit logging, captured-snapshot edit/delete, Today/Week refresh and protected account deletion.
- The same full browser journey also passed against the compiled Vite artifact on the allowlisted local origin, verifying the bundled CSS/assets and behavior. The development server was then restored for user review; the review build used the process-local alternate API URL and was not deployed.
- Browser checks observed zero onboarding RPC attempts before final Save; a controlled first Save network failure preserved review and permitted retry. Controlled food-log failure preserved result/retry; confirmed retry produced one saved row. Today load failure/retry and unavailable historical target were exercised.
- Calculator UI checks exercised IDLE (including empty search), ANALYZING, AMBIGUOUS, NEEDS_AMOUNT, SUCCESS, NOT_FOUND and INVALID; gram and mL adjustments, sourced cups, invalid zero correction and Advanced Input. Existing pure regression cases retain the rest of the calculation/conversion invariants.
- All five stages plus match/amount/result panels checked at 320×568, 390×844, 768×1024 and 1280×800 and 200% root text scaling without page overflow. Existing navigation/touch checks still pass. Small-phone consumed-calorie visibility and greater visual weight than target were asserted.
- Settled phone/desktop captures in ignored `.vercel/navigation-review/` were inspected. Finite animations settle before capture; no artificial application delay was introduced. Auth/session tokens, screenshots and third-party research PDFs are not committed.
- Real-device soft keyboards/notches, Firefox/Safari, dedicated assistive technology, actual midnight crossing and hosted D4 acceptance are not claimed. D6/P11 retain integrated browser/accessibility work. Token contrast/reduced-motion checks are retained from D2; no blanket accessibility certification is claimed.

## Temporary Windows local-port workaround

On 2026-12-01 Windows excluded the configured local ports in ranges 55261–55360 and 55361–55460. Healthy restored Docker containers had no usable mappings; restarting the project stack confirmed a forbidden socket bind. No Windows services or firewall policies were changed.

An ignored copy at `.vercel/d4-local-stack/supabase/` uses API `56321`, database `56432`, Studio `56323` and Mailpit `56324`, with the same project ID and existing local backup/volumes. No database reset occurred. Vite receives only a process-local URL override; `.env.local` and tracked `supabase/config.toml` are unchanged. Logs/config copies remain ignored. This is a local review workaround, not an application architecture or hosted configuration change.

If restarting this same local review while the Windows exclusions persist, from the repository root:

```powershell
npx.cmd supabase start --workdir .vercel/d4-local-stack
$env:VITE_SUPABASE_URL = 'http://127.0.0.1:56321'
npm.cmd run dev -- --host 127.0.0.1
```

Run the browser suite from another PowerShell terminal with:

```powershell
$env:AUTH_TEST_MAILPIT_URL = 'http://127.0.0.1:56324'
npm.cmd run test:auth:local
```

The normal tracked setup remains authoritative for fresh checkouts and hosted builds. Do not copy local API addresses or local credentials into Vercel. If the ignored copy is absent, do not guess its configuration; resolve the local port reservation or recreate a reviewed local-only configuration.

## Human review / next phase

1. Local review was approved by the user on 2026-12-01: auth/recovery, onboarding progression/review, Today, Analyze and saved-log feedback are ready for staging review.
2. Commit/push the approved D4 files as explicitly authorized, excluding third-party reference PDFs and temporary local configuration.
3. After CI/preview checks, use the stable design-branch URL already configured in Supabase/Turnstile for authenticated staging review:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

Use this stable branch alias after the D4 preview is Ready. Do not add a new per-deployment auth hostname merely to review each phase.

4. Confirm D4 staging acceptance before authorizing D5: Weekly presentation, Settings/profile management/target history, log correction/deletion and account-data controls. D6 follows with integrated design verification. No D5 implementation began here.

Authorized commit message: `Revise V2 primary mobile flows`.
