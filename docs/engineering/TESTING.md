# Calorie Calculator — Version 1 Testing Specification

## Purpose

Version 1 is not complete simply because the interface looks correct.

The core workflow must behave correctly across expected inputs and screen sizes.

## Primary Measurement Acceptance

Blocking Version 1 measurement coverage is:

- grams for mass-based solid foods
- cups for compatible solid foods with food-specific source-backed conversions
- milliliters for volume-based liquid foods
- direct numeric amount entry
- unit-aware increment and decrement controls

Piece counts, servings, and size descriptors are secondary tests. Preserve and test reliable existing support, but their absence does not fail the revised client measurement acceptance criteria.

## Post-freeze F2 catalog foundation gate - accepted checkpoint

Run `npm.cmd run catalog:validate` and `npm.cmd run check`. The Node suite includes `tests/food-catalog.test.js`: pinned original-record/calculator fingerprints, stable ordering, recursive immutability, strict nullable nutrients, finite quantities, compatible source-backed servings, source/provenance/version checks, shared normalization and explicit collision allowances. Malformed catalogs must return errors without modifying input. The actual catalog must validate; missing fields are never converted to zero. A new record requires a changed dataset version, while the legacy fixture/version and original records remain unchanged.

Only the existing 11 foods are present at F2 acceptance. F3 adds category records only from the approved F1 pool, reproduces each source transcription and passes the catalog/calculation/matching/nonmutation gates after each batch. F4 covers full token/preparation ambiguity beyond the validator's exact-phrase collision check; F5 covers snapshots, local database/browser integration and controlled preview phone review. No new source-origin, remote database, hosted email/CAPTCHA or physical-device pass is inferred from these unit/build checks. See [F2 evidence and review](../catalog/V2_F2_CATALOG_FOUNDATION.md).

# Functional Tests

## Post-freeze F6 domain compatibility gate

Run `npm.cmd run check` and `node tests/integration/domain-redirect-browser.mjs`. The domain configuration suite protects the exact old-root host condition, fixed temporary destination, Auth-query exceptions, same-origin callback assets and query-free canonical metadata. The Chrome harness checks real loopback HTTP 307 fragment/query behavior and the existing callback parser/cleanup with synthetic values, including origin-storage isolation. It does not evaluate Vercel's edge matcher or send real email/Auth requests.

Before F6 is DONE, approved exact-source deployment must verify old-root redirect status/destination/query retention, canonical no-loop behavior, old callback/asset exceptions and retained Preview access; the owner must accept controlled public Auth/core flows. Local success and a Preview origin that does not match the old hostname cannot certify these edge/real-user gates. See [F6 review/runbook](../catalog/V2_F6_DOMAIN_REVIEW.md).

## Post-freeze F3 source/batch/banana gate

Run npm.cmd run check and node tests/integration/catalog-f3-review.mjs. The latter uses an isolated synthetic localhost shell, blocks external requests and does not test authentication. tests/filipino-catalog.test.js checks the exact 65-row approved pool, all seven source/F1 values, 25/100/150/10,000 g scaling, five partial entries, grams-only units, unchanged log-command mapping and nonmutation; it replays cumulative 36/65/76 catalogs and each new displayed name. The validator rejects source references over the existing hosted 240-character limit.

ADR-040 intentionally changes unqualified banana to a three-member raw choice; assert preserved input/quantity/descriptor, specific variety exact matches, missing amount, unsupported Saba/Lakatan sizes, and no plain-fried-to-Turon substitution. Preserve all original record hashes and the old eight-outcome fixture; assert seven unchanged outcomes plus the explicitly superseded generic-medium query. Existing log tests use regular banana for their original explicit-food intent. Integration script query updates are not evidence that those suites ran. Full alias/preparation ambiguity and authenticated/database/phone acceptance remain F4/F5. See [F3 report](../catalog/V2_F3_CATALOG_REVIEW.md).

## Post-freeze F4 matching and serving gate

Run npm.cmd run check and node tests/integration/catalog-f4-review.mjs. tests/catalog-matching-serving.test.js verifies all 254 unique per-record names/aliases, the 55-case explicit fixture matrix, deterministic ordering, source-specific rice/munggo constraints, bounded preparations and Advanced Input, quantities/mass-volume separation, sourced cups/pieces/descriptors, no new household conversions, null/zero aggregation and captured correction, controller amount recovery/adjustment and no automatic save. All 76 catalog records must match the pre-F4 fingerprints; keep the original legacy fixture intact.

The browser check uses actual calculator form/button handlers in a synthetic localhost shell with external requests blocked. Check natural/Advanced forms, keyboard selection with amount retention, Change Measurement, missing amount without a default, decrement protection, partial nutrient text, expanded source details and no horizontal overflow. Retain axe incomplete contrast findings at small widths; do not claim full accessibility, Auth/RLS, physical-device, hosted or F5 acceptance from this run. F5's isolated database/authenticated integration and controlled preview review remain separate. See [F4 matching/serving verification](../catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md).

## Basic Search

Test:

150g grilled chicken breast

Expected:

- supported food is matched
- serving becomes 150 g
- calories scale correctly
- nutrients scale correctly
- result state is displayed

Test:

250g cooked white rice

Expected:

- Cooked White Rice is matched
- serving becomes 250 g
- nutrition scales from the record's mass reference

## Liquid Search

Test after Prompts 5.1–7.1 connect the sourced liquid records:

250ml liquid food

300 mL liquid food

Expected:

- the correct liquid is matched
- mL spelling and spacing variants normalize to milliliters
- the normalized unit remains mL
- nutrition scales from a volume reference
- no density-based gram conversion is invented

## Optional Piece-Based Search

Test:

2 fried eggs

Expected when the selected record defines the necessary conversion:

- egg food is identified
- quantity is 2
- food-specific piece weight/conversion is used
- nutrition is multiplied correctly

If the record lacks a source-backed piece conversion, a clear unsupported-serving result is acceptable. This optional path does not block Version 1 measurement acceptance.

## Cup-Based Search

Test:

1 cup cooked white rice

Expected:

- rice is identified
- cup conversion comes from rice metadata
- nutrition is calculated correctly

Repeat with:

0.5 cup cooked white rice

Verify that no global cup-to-gram conversion is used.

## Optional Food Descriptor

Test:

1 medium banana

Expected:

- banana is identified
- supported serving conversion is used
- nutrition is displayed

If the descriptor is unavailable, a clear unsupported-serving result is acceptable and does not block primary Version 1 acceptance.

# Ambiguous Search

Test:

chicken

Expected:

Do not immediately display a random chicken result.

Show multiple relevant supported choices.

User can select one.

Selected result then displays nutrition.

# Unknown Food

Test an unsupported food.

Expected:

- no fabricated result
- Food Not Found state
- user can edit search
- user can try again

# Empty Input

Submit an empty search.

Expected:

- no calculation
- concise validation message
- focus remains usable

# Invalid Quantity

Test zero, negative, missing, malformed, NaN, and infinite quantities.

Expected:

- safe validation
- no NaN
- no Infinity
- no broken layout

# Serving Recalculation

Start with:

100 g grilled chicken breast

Change to:

150 g

Expected:

All scalable nutrition fields update according to the same ratio.

Verify direct amount entry and unit-aware buttons:

- 150 g increment becomes 160 g
- 1 cup increment becomes 1.25 cups
- 250 mL increment becomes 260 mL
- the corresponding decrement reverses each valid increment
- decrement never produces zero or a negative amount
- directly entered valid amounts recalculate without repeated button presses
- invalid direct edits preserve the previous valid result

# Analyze Another

Expected:

- previous result state is cleared appropriately
- user can immediately perform another search
- no stale data remains

# Advanced Input

Test manual:

Food:
grilled chicken breast

Amount:
150

Unit:
grams

Preparation:
grilled

Expected:

Same nutrition calculation as equivalent supported natural input.

Repeat Advanced Input with a liquid record and mL after the measurement refinements are implemented.

# Missing Amount Test

Test:

chicken

Expected:

- application identifies that "chicken" is ambiguous
- user selects a chicken type
- application does NOT immediately calculate nutrition
- application enters NEEDS_AMOUNT
- user is asked how much they ate
- nutrition is calculated only after a valid amount is entered

Test:

grilled chicken breast

Expected:

If no quantity is supplied:

- matched food may be identified
- application enters NEEDS_AMOUNT
- application does not assume 100 g
- application does not assume one serving

# Secondary Food-Specific Descriptor Test

Test:

1 medium banana

Expected when the descriptor remains source-backed:

- banana is identified
- "medium" is interpreted using banana-specific serving metadata
- no universal "medium" conversion exists
- nutrition calculation uses the banana record's defined conversion

If the descriptor is not supported, verify a clear unsupported-serving result. Descriptor support is not a blocking measurement requirement.

# Secondary Preparation and Piece Test

Test:

2 fried eggs

Expected when the Fried Egg record defines the required piece conversion:

- fried egg record is matched
- generic raw egg or unrelated preparation is not silently substituted
- quantity is 2
- piece conversion comes from the fried egg record
- nutrition scales correctly

If the piece conversion is unavailable, verify that preparation still matches Fried Egg and that the serving is rejected without guessing. Piece support is not a blocking measurement requirement.

# Unsupported Unit Test

Test a food with a unit not supported by that food.

Expected:

- application does not guess a conversion
- application requests a valid supported unit
- INVALID or clarification state is shown appropriately

Required cross-basis cases:

- a mass-based solid rejects mL unless its record explicitly supports a sourced cross-basis conversion
- a volume-based liquid rejects grams unless its record explicitly supports a sourced cross-basis conversion
- a liquid rejects cups unless its own metadata explicitly supports them
- a solid without cup metadata rejects cups

# Quantity Validation Tests

Verify:

- `0 g` produces INVALID
- `-10 g` produces INVALID
- positive grams are valid when compatible with the selected food
- `10000 g` for a supported solid does not fail solely because of the amount
- `0 mL` produces INVALID
- `-250 mL` produces INVALID
- positive milliliters are valid when compatible with the selected food
- `6000 mL` for a supported liquid does not fail solely because of the amount
- missing required amounts, malformed values, NaN, Infinity, and -Infinity produce INVALID
- a calculation that produces a non-finite result fails safely

Version 1 has no arbitrary maximum gram or milliliter amount. These tests verify numeric and arithmetic safety rather than serving-size or health guidance.

# Rounding

Verify:

- calories display sensibly as whole kcal
- gram nutrients avoid unnecessary precision
- milligram values display sensibly

# State Tests

Verify each state:

- IDLE
- ANALYZING
- AMBIGUOUS
- NEEDS_AMOUNT
- SUCCESS
- NOT_FOUND
- INVALID

No state should accidentally display content that belongs to another state.

Maintain the Prompt 8 state-flow regression checks:

- empty main submission stays in IDLE with inline feedback and input focus
- rapid repeated analysis requests produce one transition and one rendered outcome
- ambiguous selection preserves a parsed amount when one was supplied
- NEEDS_AMOUNT validation stays inline and preserves the selected food and unit
- NOT_FOUND and INVALID recovery preserve useful search or food context
- serving adjustments update SUCCESS without showing the full ANALYZING state
- invalid serving edits retain the last valid result
- Analyze Another clears candidates, results, normalized serving, and validation messages
- every transition leaves exactly one primary state visible

# Mobile UX Tests

Primary testing target.

Test approximately:

320px width

360px width

390px width

430px width

Verify:

- no page-level horizontal scrolling
- food input fits screen
- text remains readable
- buttons are comfortably tappable
- macro information remains legible
- serving controls remain usable
- ambiguous matches remain tappable
- result does not become overly dense

# Tablet Tests

Verify intermediate layouts do not become awkward or excessively stretched.

# Maintained Responsive Viewport Matrix

Run the complete state and overflow checks at these exact viewport sizes:

- 320 × 568
- 360 × 800
- 390 × 844
- 430 × 932
- 768 × 1024
- 820 × 1180
- 1024 × 768
- 1280 × 800
- 1440 × 900
- 1920 × 1080

At every viewport, verify:

- IDLE, ANALYZING, AMBIGUOUS, NEEDS_AMOUNT, SUCCESS, NOT_FOUND, and INVALID each render as the only visible primary state
- there is no page-level horizontal overflow
- long match and source text wraps inside its container
- visible interactive controls remain at least 44 × 44 CSS pixels
- the primary food input and Analyze Food button remain visible without scrolling on the 1280 × 800 desktop viewport
- responsive changes are controlled by CSS and do not alter parsing, matching, conversion, calculation, or application-state behavior

## Prompt 10 QA Record

Completed on September 25, 2026:

- Chrome 154 received the complete semantic, keyboard, focus, form, state, responsive, reflow, rapid-interaction, console, and network test pass.
- Edge 153 received a Chromium cross-browser smoke pass covering grams, food-specific cups, milliliters, ambiguity, not-found and invalid outcomes, Enter submission, reduced motion, overflow, console errors, and runtime requests.
- All seven application states passed at the ten maintained viewports and the 1280 × 600 short-height viewport with one primary state visible and no page-level horizontal overflow.
- Effective 100%, 200%, and 400% reflow checks passed for IDLE, Advanced Input, AMBIGUOUS, and SUCCESS, including serving controls.
- Keyboard checks covered forward and reverse tabbing, native details operation, Enter submission, example-chip activation, ambiguity selection, serving controls, and recovery focus.
- Automated DOM checks found no duplicate IDs, missing label targets, unnamed controls, or accidental implicit-submit buttons.
- Contrast checks passed for body, muted, placeholder, error, source, primary-action, nutrient, and focus-indicator colors.
- Dataset validation, large valid quantities, non-finite quantity rejection, missing-versus-zero nutrients, determinism, and source-record immutability passed.
- Firefox, Safari, dedicated screen-reader software, and their platform-specific accessibility APIs were not available for direct testing. Semantic markup, the Chromium accessibility tree, live-region behavior, and compatibility risks were reviewed instead.

# Desktop Tests

Verify:

- sensible maximum content width
- adequate whitespace
- result can use larger-screen layout effectively
- mobile hierarchy remains recognizable
- no huge empty areas
- no unnecessarily oversized controls

# Keyboard Tests

Verify:

- tab order is logical
- buttons can be activated by keyboard
- inputs have visible focus
- match options are keyboard accessible

# Content Integrity

Version 1 must describe the local nutrition values honestly.

Do not display wording such as:

"verified live nutrition database"

until a production data source is actually connected.

# Regression Rule

After fixing a bug:

Re-test the workflow that caused the bug plus the core happy path.

Do not consider a visually correct page sufficient proof that the calculation still works.

# Version 1 Freeze Test Status

Version 1 is complete and frozen for the validated demo scope.

Final release verification covered:

- all 11 dataset records and their exact reference-serving nutrition invariants
- grams, the sourced cooked-rice cup conversion, and milliliter pathways
- deterministic parsing, food matching, ambiguity, missing amount, invalid input, and not-found handling
- positive finite validation without an arbitrary gram or milliliter maximum
- direct serving edits and unit-aware increment and decrement controls
- all seven application states and recovery paths
- missing-versus-zero nutrient behavior, calculation determinism, and source-record immutability
- the maintained viewport matrix, the 1280 × 600 short-height viewport, and effective 100%, 200%, and 400% reflow
- semantic structure, labels, keyboard behavior, focus, live announcements, invalid-control feedback, reduced motion, contrast, and touch targets
- local-only runtime requests, console output, and static frontend security boundaries

Browser status at freeze:

- Google Chrome 154: full QA and final release matrix passed
- Microsoft Edge 153: compatibility and release matrix passed
- Firefox: UNVERIFIED EXTERNAL ENVIRONMENT
- Safari: UNVERIFIED EXTERNAL ENVIRONMENT
- dedicated screen-reader and platform accessibility combinations: UNVERIFIED EXTERNAL ENVIRONMENTS

The unverified environments are not recorded as passed or failed. Version 1 is not claimed to have formal WCAG certification or exhaustive assistive-technology certification.

# Version 2 Public Security Hardening Tests

V2-S0 adds these mandatory checks before its security pull request may merge:

- CAPTCHA tokens are passed to signup, login, recovery, and account-deletion reauthentication; remote configuration fails closed; missing, expired, failed, and retried challenges stay recoverable.
- Deletion rejects missing/unapproved origins, wildcard CORS, unsupported methods, wrong content type, missing/invalid JWTs, malformed/extra/oversized bodies, invalid passwords, unavailable throttle state, and attempts above five per 15 minutes.
- The private deletion counter is inaccessible to `anon` and `authenticated`, executable only by `service_role`, uses a fixed empty function search path, behaves atomically, and cascades on user deletion.
- CSP and security headers are present without `unsafe-inline`, `unsafe-eval`, wildcard Supabase origins, framing permission, or production source maps.
- Frontend source contains no executable-HTML or dynamic-code sinks and no production console logging.
- Dashboard retrieval stops after five 1,000-row pages.
- A clean locked install, complete Node suite, production build, high-severity dependency audit, tracked/build secret scan, Supabase reset, pgTAP suite, database lint, and browser integration pass.
- Controlled staging verifies real CAPTCHA behavior, exact deployed headers, bounded 429 behavior, owner isolation, all existing product journeys, provider logs, and rollback without attack-volume load testing.

Provider dashboard settings, local Docker/database checks, remote migration/function application, and staging results must remain marked pending until actually verified.

## V2 Directional Target Verification

The V2-G1 through V2-G3 target work requires these checks in addition to the maintained regression suite:

- Maintain remains unchanged and succeeds from age 18.
- Lose/Gain fail closed below age 19 and succeed for eligible users from age 19.
- Female and male directional results use `241` and `342 kcal/day` SEPV with multiplier `1.96` against raw EER.
- Missing or negative non-persistent safety confirmations produce structured non-success outcomes and never enter persisted snapshots.
- Lose is unavailable below BMI `18.5`; both directional goals are unavailable below BMI `16`.
- A Lose result below the CalorieCheck `1,200 kcal/day` boundary is unavailable and is not clamped.
- Goal weight, goal date, desired rate, and forecast fields are absent.
- Calculation inputs are not mutated, results are deterministic, and rounding remains in the display layer.
- Onboarding and Settings produce the correct method/version and append effective target history without rewriting prior rows.
- Trusted RPCs reject wrong goal/age combinations, unsupported method versions, malformed snapshots, incorrect SEPV metadata, forged arithmetic, unsafe BMI inputs, and low Lose results.
- Owner/anonymous/cross-user RLS and rollback behavior remain unchanged.
- Today and Week select the correct historical target regardless of goal type.
- The exact calorie-estimate disclaimer is the bottommost Settings section on mobile and desktop.

Local JavaScript and build checks do not substitute for a clean Supabase reset, pgTAP, browser integration, or staging verification. Record each external gate only after it actually passes.

## V2 Visual Foundations Checks

Run Vite locally, then `npm.cmd run test:design:local`. The local-only browser suite opens the D2 component specimen in an isolated Chrome/Chromium profile. Set `DESIGN_TEST_CHROME_PATH` if Chrome is outside the supported discovery paths; set `DESIGN_TEST_APP_URL` to a local build-preview URL to test the compiled artifact instead of development assets.

Required D2 checks cover the maintained viewport matrix plus short height; no page overflow; important enabled controls at least 44 px; labels/names/unique IDs; local SVG resolution without external requests; normal-text contrast ≥4.5:1 and control/focus contrast ≥3:1 for the documented shared-token pairs; keyboard disclosure/dialog/focus return; field feedback and amount-control examples; reduced motion; and text scaling/reflow. Screenshots/results go under ignored `.vercel/design-review/`.

This suite passed against development and production-build preview on 2026-11-23. Native browser zoom, real-device touch/keyboard, other browser engines, and dedicated assistive technology are not certified by these emulated checks. Human staging component approval remains required before D3. The existing 140-test suite and authenticated local browser integration also passed after the D2 shared CSS changes. Full evidence and review instructions are in `docs/design/V2_VISUAL_FOUNDATIONS.md`.


## V2-D3 Navigation Acceptance

- User-requested onboarding submit guard: Save Profile and Calculate starts disabled, enables only for valid required data and applicable confirmations, disables again when a required value/confirmation is removed, and stays disabled during saving. Maintain does not require the directional confirmation; Lose/Gain do. Programmatic form submission must not bypass the view guard, and controller/server validation remains required.

- Four labeled destinations in the approved order, one displayed main/destination, accurate `aria-current`, dynamic title and skip link, visible keyboard focus, at least 44px navigation targets, and phone/tablet/desktop reflow without page overflow.
- Signed-out, session-checking, recovery, loading/error and incomplete-profile states must not expose private navigation or allow destination hints to bypass existing guards. Logout and identity changes clear private state.
- Back/Forward, direct valid/invalid entry and refresh restore only an allowlisted destination; history contains destination only. Callback processing remains authoritative and no credentials, dates, food names or personal values are added to navigation state.
- Switching destinations retains calculator results and selected date/week in memory. Hidden data completion must not steal focus. Settings Back returns to a safe prior destination; account controls remain reachable in Settings or the incomplete-profile shell.
- Run `npm.cmd run check` and `npm.cmd run test:auth:local` against the local-only environment with local Supabase. The browser suite now navigates actual visible destinations and verifies the shell; human staging navigation approval remains required. See `docs/design/V2_NAVIGATION_REVISION.md` for evidence and browser/device limitations.


## V2-D4 Primary Flow Acceptance

- Onboarding progresses through five stages with associated validation, Back/Continue/progress, truthful unsaved context, a real authoritative estimate review, disabled final Save until eligible/valid, and one atomic final save. No intermediate profile RPC, persistent draft or new forecasting fields. A failed save preserves answers and estimate for explicit retry.
- Exercise the real auth/recovery and seven calculator states, preparation-specific matching, Advanced Input, sourced gram/cup/mL controls, invalid amount recovery, explicit logging failure/retry and confirmed View today's log navigation. Analysis alone must not write a log.
- Today prioritizes consumed over its applicable estimated target, with neutral remaining/above text. Keep current-profile goal context distinct from historical daily targets. Verify empty/loading/error/retry and unavailable target, retained null/zero semantics, actual rows and immediate refresh after save/correction.
- Check each onboarding stage and match/amount/result panels at 320/390/768/1280 CSS pixels and 200% root text scaling; verify consumed calories fit the small-phone first view above navigation. Retain D2 component gates and frozen domain tests. Hosted phone review, real-device behavior and full integrated accessibility/browser QA remain required in their assigned gates.
- Commands, exact evidence, scope exclusions and the Windows alternate-port test configuration are documented in `docs/design/V2_PRIMARY_FLOWS_REVISION.md`; no blanket certification or unperformed hosted test is implied.


## V2-D5 History, Settings, and Data-Control Acceptance

- Weekly bars must use the authoritative seven-day rows and one common scale, including above-target intake. Keep exact consumed/target/comparison text, elapsed zero-log days, upcoming labels without bars, and partial/unavailable target coverage. No information depends on color or the bars.
- Target history is a bounded, stable ordered, owner-filtered read with explicit loading, empty, recoverable failure/retry and session-required states. Closing, a new request, identity/profile replacement and logout invalidate stale responses and clear rows. Dates show actual effective instants in the labeled profile timezone; missing targets remain unavailable.
- Name-only Settings saves preserve target history; target-affecting saves append through the existing atomic contract. Required input and applicable confirmations gate Save. Failed saves retain entered values and report safe errors.
- Edit/delete dialogs preserve captured serving/source/timezone context, cancel safely, reject Escape while pending, retain edits after errors, and refresh both affected dates/weeks. Focus returns to the invoker, or a durable visible Today heading if refresh removes it.
- Account deletion opens a separate native confirmation dialog with a safe initial focus. Preserve exact DELETE, current password, real hosted CAPTCHA, server throttle and cascade requirements. Cancellation clears password/confirmation; pending cannot cancel; 429 guidance remains 15 minutes. Keep the exact estimate disclaimer as the bottommost Settings section.
- Run `npm.cmd run check` and local authenticated integration. Optional development-only `AUTH_TEST_RENDER_FIXTURES=1` exercises the real rendering adapters with clearly synthetic dense/partial/long-content fixtures and never persists them. Built-artifact verification runs without this source-module fixture flag. Check phone/tablet/desktop reflow and modal content overflow, not only page width. D6/P11 retain integrated zoom/browser/assistive-device gates.


## V2-D6 Integrated Design Verification

Run `npm.cmd run check`, the existing local pgTAP suite, and `npm.cmd run test:design:local`. With the local-only app and Supabase running, opt into the integrated audit in PowerShell:

```powershell
$env:AUTH_TEST_DESIGN_AUDIT = '1'
$env:AUTH_TEST_RENDER_FIXTURES = '1'
$env:AUTH_TEST_MAILPIT_URL = 'http://127.0.0.1:56324'
npm.cmd run test:auth:local
```

The mail port above applies to the documented preserved alternate-port stack; use the actual local port for another setup. Do not target hosted infrastructure with this disposable-account suite. For compiled-artifact verification, build against the local API, serve the build on the allowlisted local origin, and remove `AUTH_TEST_RENDER_FIXTURES` because source-module imports are development-only. Remove both opt-in flags after the run.

The audit covers 16 layouts per captured checkpoint, including 320/360/390/430 phone widths, maintained tablet/desktop sizes, 200%/400% root text and short reflow equivalents; page/modal overflow, enabled control targets, semantic references, measured solid-background text contrast, reduced motion and native keyboard/modal focus. It records only checkpoint labels, element IDs and test results in ignored `.vercel/d6-design-review/checks.json`. Contrast on gradients/images and native browser zoom need visual review; these automated checks are not full accessibility/browser certification.

Conditional render fixtures use real view modules and no persistence handlers after the real journey. They cannot substitute for service or hosted CAPTCHA tests. Native modal keyboard tests allow browser chrome while proving the application background inert. Real keyboard activation is used when testing native cancellation; synthetic DOM clicks do not establish browser user activation. See `docs/design/V2_DESIGN_VERIFICATION.md` for the complete state/artifact matrix, limitations and final human staging gate.


### D6 review follow-up acceptance (2026-12-07)

Verify Today document order and the corrected house outline, and an Analyze another food action in both empty and populated logs. Historical-day views must clearly state new entries are logged to today. After a confirmed save, assert blank IDLE and appropriate visible input focus, persistent independent success/View action, no duplicate save, and another food requiring a fresh explicit action/request. Pending/failed saves must not reset; retry retains the same request. Newer unsaved analyses and owner resets must reject stale UI effects. Switching destinations retains unsaved results; no timer or automatic page navigation. Run the logging lifecycle unit tests and the integrated local browser/design audit.


## V2-P10 Security/Privacy Acceptance

- Run `npm.cmd run check`, `npm.cmd run test:security:local`, `npm.cmd run test:migrations:local`, the local pgTAP suite and existing local browser auth journey. Local-only credential/config setup and exact safe commands are in `docs/security/V2_P10_SECURITY_VERIFICATION.md`; never point disposable-account scripts at hosted data.
- Reject stale Auth, same-user reactivated onboarding, Settings save/deletion and log edit/deletion responses after reset. A stale finalizer cannot unlock a new lifecycle. Logout clears private names/dialog form remnants as well as hiding private views.
- Direct REST tests cover anonymous/owner/other-user reads and writes, ownership spoof/reassignment, invalid token, service-only throttle RPC, malformed/oversized/inconsistent snapshot input, replay and cascade. Test current/future table TRUNCATE denial, no future browser table/sequence/function access and no public schema CREATE. Temporary SQL test helpers must have explicit grants, never implicit PUBLIC EXECUTE.
- Replay all application migrations against an isolated empty application schema with only a local schema-only Auth/extension baseline; verify the full pgTAP suite and remove the test database. Do not label this a hosted backup/restore drill or reset the developer database.
- Verify constrained callbacks, CORS/auth/throttle/body limits, safe text rendering and logs, no privileged secrets in source/build, truthful privacy/deletion text and no dependency finding left unaddressed. Hosted Auth/settings, synthetic-data confirmation and reviewed remote application are separate closure gates; P10 is not done from local tests alone.


### Post-P10 Turnstile and Today revisions

- CAPTCHA remains centered/unclipped on narrow phones and desktop; use compact below 300px available width and flexible at/above 300px. Verify resize/reorientation, hidden forms, completion, error, expiry and replacement-token invalidation. Local provider-size fixtures do not certify hosted CAPTCHA.
- Explicit Today-tab activation resets to the profile-timezone current date and refreshes, including a repeated tap and midnight rollover. Historical controls, Back/Forward, profile reactivation and stale/session/error boundaries remain valid.
- Review login, signup, recovery and account deletion on the deployed preview after authorized push; no key or dashboard changes required.


## V2-P11 Browser and Accessibility Gate

`npm.cmd run test:p11:local` runs the existing complete local journey in installed Chrome/Edge and managed Firefox/WebKit with responsive, keyboard, contrast, semantic, reduced-motion, user text-spacing and axe tagged-rule checks. Use `-- chrome` / `-- edge` / `-- firefox` / `-- webkit` to select one engine. Browser binaries are installed into ignored `.vercel/p11-browsers`; no test dependency is bundled in the frontend. Exact setup and evidence boundaries are in [V2_P11_ACCESSIBILITY_VERIFICATION.md](../releases/V2_P11_ACCESSIBILITY_VERIFICATION.md).

Pass callable functions plus data arguments; never build executable test code by interpolating user/selectors. Application and mail endpoints must be localhost/127.0.0.1. Run only against disposable local users. Source fixtures cannot run against compiled artifacts; set `AUTH_TEST_RENDER_FIXTURES=0` for compiled checks. Keep per-engine versions, layouts, axe incomplete checks and accessibility snapshots as ignored synthetic evidence. Native browser zoom, a real screen-reader listening check, hosted CAPTCHA and real-phone keyboards/rotation require explicit human acceptance; WebKit automation is not an iPhone certification.


## P12 existing-project release gate - ADR-037

The owner approved a shared hosted backend for the initial V2 release; separate hosted staging follows after integration to main. Treat all current hosted records as production. Do not run disposable database-reset, interception, destructive or security suites against hosted URLs; keep those in local Docker. Hosted preview/final-domain review uses only explicitly controlled disposable-account smoke, preserves existing users/data and does not claim environment isolation. Compare exact backend/origins/redirects/Turnstile settings and require protected backup/recovery evidence before cutover. Validate existing accounts can log in on the new origin rather than recreating them.

Auth email templates must retain the native ConfirmationURL placeholder, contain no script/form/tracker or invented sender/domain, and work without external images/styles. Local HTML layout/placeholder checks are distinct from real recipient delivery and email-client review. Apply only after the SMTP sender is configured; verify confirmation and recovery to an external recipient with a disposable account and remove only that account. P12 setup/owner acceptance completed on 2026-12-15 within `docs/releases/V2_P12_RELEASE_VERIFICATION.md`'s evidence limits.

## V2-P13 Final Audit Evidence

P13 was authorized after PR #42 merge on 2026-12-15. `docs/security/V2_P13_FINAL_AUDIT.md` maps all 27 Definition of Done items to the actual source, test outputs and owner reports. Re-run the locked install, complete Node/build/audit/scan checks, isolated local migration replay, rollback-only pgTAP suites/local lint, direct disposable-user REST checks, component foundations and the four-engine P11 browser journey. An isolated clean application-schema replay supplies the clean-database gate without resetting the developer database. Keep all credentials and synthetic captures ignored; preserve only reviewed sanitized summary evidence in documentation.

Fresh production artifact/alias/header checks and hosted metadata read-back are distinct from the already accepted P12 human signup/email/CAPTCHA/core/deletion checklist. A maintenance/error response is not a fresh metadata PASS. Retain its exact verification gap and retry after provider recovery; do not run hosted destructive tests or invent device coverage. P14 freeze remains separate from this audit.

### P13 reopened — supplemental security and phone feedback, 2026-12-15

- Run `finite_payloads.test.sql` during fresh replay and rollback-only local pgTAP verification: reject NaN/infinite numerics, infinite birth/consumption dates and oversized target metadata; verify atomic rollback, valid finite inputs, nullable missing data and known zeros.
- Run `test:security:supplement:local` using explicitly supplied ignored localhost credentials: concurrent onboarding/log/settings/throttle, cross-owner request-ID collision, untrusted-role metadata and direct API rejection of malformed target payloads. Clean synthetic users in `finally`; never target hosted data.
- Run `security:history` on a non-shallow checkout, inspect masked findings/coverage and retain the stated exclusions. Do not print, rotate or rewrite credentials/history automatically.
- Successful Add to today's log must reset the query while focusing View today's log rather than an editable field. Verify reset, success feedback, keyboard-accessible action and retained retry behavior. The owner reported logo/keyboard staging PASS on 2026-12-16 for the requested review (previously identified Realme C12 / Bing Android); exact browser version and independent agent device execution are not claimed.
- The supplied logo must remain beside the wordmark without duplicate accessible naming or page overflow, including enlarged text. No profile/logout redesign, PWA/offline behavior or expanded catalog is inferred.
- Phone staging acceptance, approved hosted application/technical verification and owner-reported normal-write acceptance passed on 2026-12-16. PR #43 then merged after all five exact-head gates passed; main Security CI/CodeQL and exact-source production verification passed. P13 passed its readiness gate; P14 subsequently completed on 2026-12-16. Version 2 COMPLETE / FROZEN is recorded in `docs/releases/V2_P14_FREEZE.md`. Signed-in/email/device checks retain their human-reported and coverage limits. See `docs/security/SECURITY_TEST_REPORT.md` and `docs/security/V2_P13_CLOSEOUT.md`.

## Version 2 COMPLETE / FROZEN - P14 verification, 2026-12-16

Fresh local check passed: 165/165 tests, zero failed/skipped; 113-module build; dependency audit zero vulnerabilities; tracked/build credential-pattern scan 214 files. All five PR #44 gates and main Security CI/CodeQL passed. Read-only public artifact/health checks verified the exact `e18bb35` deployment. No production login, email, CAPTCHA, private-data mutation or new physical-device check was performed; earlier acceptance remains human-reported where identified. P14 is DONE; no next implementation phase is assigned. See [release facts and limitations](../releases/V2_P14_FREEZE.md). No acceptance criterion was weakened.

## V2-F5 integrated catalog acceptance - 2026-12-17

Run the full project check, isolated migration replay and preserved-stack rollback suites, plus the existing local direct/supplemental API security suites. Use the actual running localhost API and local publishable key in the review server process environment; do not repoint or reset hosted infrastructure. The preserved alternate stack uses API 56321 and Mailpit 56324; an old .env.local may refer to a stopped stack. Do not expose credentials in command output.

With SECURITY_TEST_CONFIG pointing to an ignored localhost credentials JSON, run node tests/integration/catalog-persistence-local.mjs. It creates and cleans one disposable local account, checks all 76 create/reload/replay/edit/delete paths, 11 synthetic old-version and 65 current snapshots, nullable nutrients, immutable source records and unchanged target history. Never target the shared hosted backend.

Set AUTH_TEST_CATALOG_AUDIT=1 and an ignored P11_REPORT_ROOT, then run npm.cmd run test:p11:local against the local app/Mailpit. The existing Auth/onboarding/settings/recovery/deletion journey includes partial-food save/correction/Today/Week/delete and banana choice/save/delete, plus responsive/axe checks. Remove the opt-in flag afterward. Full evidence and limitations, publication gate and the exact phone/desktop staging checklist are in [V2_F5_STAGING_VERIFICATION.md](../catalog/V2_F5_STAGING_VERIFICATION.md). F5 is not complete from local checks alone.

## V2-F7 food-request intake verification - 2026-12-17

Run `node --test tests/food-requests.test.js` for field/consent bounds, allowlisted export, fixed email/GitHub destinations, control/header injection, malformed Unicode, source-URL restrictions, Markdown-literal draft formatting, long-link fallback and JSON-compatible YAML issue-form structure. Run the complete `npm.cmd run check` before staging publication; use the actual results in the F7 report.

Run `node tests/integration/food-requests-browser.mjs` with the existing ignored `PLAYWRIGHT_BROWSERS_PATH` for Chrome, Edge, Firefox and WebKit at 320/390/768/1280 pixels. It uses the real calculator/controller/request view with synthetic visibility and clipboard fixtures; every external request/draft navigation is intercepted. Verify unmatched search, keyboard opening, editable seed excluding quantity, field/consent errors, draft preview, edit invalidation, explicit email/GitHub handoff wording, copy/manual fallback, stale clipboard completion after reset, hostile text as text, cancel/Edit Search, ordinary match and banana ambiguity. Check axe and overflow. This is not a real authenticated/physical-device/native-mail test.

Run `node tests/integration/food-requests-browser.mjs chrome --production-forms` to check native-form URL selection locally without contacting GitHub. Run `node tests/integration/catalog-f4-review.mjs` for existing serving/matching/browser controls. GitHub hosted form rendering is a separate post-merge check because templates activate on the default branch; do not claim it from JSON parsing or local UI tests. No test may send actual mail or create a public issue automatically.

The owner reviews the stable staging URL on phone/desktop and checks the request flow, real mail-app handoff without sending, copy behavior, Settings bug draft and regression flows. Preview uses the same live backend: synthetic/controlled data only. Keep production merge and F8 unapproved until the relevant explicit gate. See [F7 report and exact checklist](../catalog/V2_F7_REQUEST_INTAKE_REVIEW.md).

### F7 copy-button revision

The request browser suite additionally checks identical idle/success styles and dimensions (rounded to 0.01 CSS pixel to avoid position-dependent floating-point noise), unchanged height during feedback, per-button Copying…/Copied labels and accessible names, specific renewed live-region messages, duplicate pending-click suppression and retained keyboard focus. Verify that a success restores the original label after two seconds and that another success renews the deadline (at 320 pixels in each engine). Exercise denied clipboard and missing API on the two controls without any false Copied claim. Confirm edit/cancel/initialization restores labels and clears feedback, and a delayed old clipboard promise cannot repopulate state. Automated DOM/live-region checks do not claim verification with physical screen readers or phone clipboards.


## Auth email feedback and delivery incident ? 2026-12-18

- New/duplicate signup and registered/unknown recovery success responses must retain indistinguishable, conditional guidance; neither visual text nor live announcements may claim a generic 200 proves sending/delivery. Existing-account login/recovery guidance must remain available.
- Provider email errors (500) and email quotas (429) must stay on the input form as errors, never verification/reset success. Hourly email-cap feedback must not promise it clears after a few minutes. Preserve CAPTCHA, confirmation enforcement and safe error handling.
- Run `npm.cmd run check`; regression scenarios are in `tests/auth-foundation.test.js`. Focused local controller/UI tests at 320/390/768/1280 verified the changed screens with synthetic provider responses; no live emails or users are created by those checks.
- Hosted acceptance is separate: one genuinely unused controlled signup, confirmation, and recovery for an exact confirmed-account address. Check sender/provider events, recipient Inbox/Spam and SPF/DKIM/DMARC results. Redact private data; do not publish full headers/tokens. Respect the existing project cap and per-user interval. Phone/laptop-off and cross-provider results require actual owner tests, not local fixture inference. See [incident evidence and provider gates](../security/AUTH_EMAIL_DELIVERY_INCIDENT.md).

## Food follow-up acceptance - 2026-12-18

Run npm.cmd run check and node tests/integration/food-followup-browser.mjs. Verify all 76 prior records using the independent release fingerprint fixture, exact four-record source transcription, null rather than guessed values, explicit munggo/single-choice ingredient confirmation, quantity retention, unsupported-recipe qualifiers and grams-only support. Five scoped historical F4 expectations are identified in followup-matching-overrides.json; preserve the historical matrix and all other protections.

For database verification, run tests/integration/catalog-persistence-local.mjs with SECURITY_TEST_CONFIG pointing only to an ignored localhost config, after confirming the actual Docker API mapping. It creates/cleans a synthetic local account and verifies all 80 foods across V1/prior/current dataset snapshots, idempotent retries, edit/delete, nulls and unchanged target history. Never use hosted credentials or run this test against production. Local browser/DB success is separate from owner staging acceptance. See [candidate evidence and scope limits](../catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

## Approved 81-food evidence reconciliation

The newer acceptance scope supersedes the four-addition checkpoint above. Run `npm.cmd run check` and `node tests/integration/food-followup-browser.mjs`. Require 81 records, the unchanged 76-record fingerprint, independent five-record numeric transcription, exactly one original R077, G120 explicit 0/0/94 with preserved earlier null snapshots, unchanged unspecified D225 and separate attributed MEXT 06049 with null sugars. The sixth narrowly reviewed matrix override changes ginisang-with-shrimp automatic success to explicit related-soup choice; retain the historical matrix. Verify pumpkin/boiled reference choices and rejection of extra ingredients/exclusions and unsupported Shanghai. No guessed cups/pieces.

For this execution, do not run database suites or modify Supabase. The local persistence script is kept compatible with five appended records but has not been rerun for 81; historical 80-food persistence is not new evidence. Pure mapper/edit/daily/weekly regression tests and the owner-controlled staged signed-in checklist cover the current permitted boundaries. Browser checks use synthetic visibility and block all external requests; do not claim physical-phone or hosted Auth testing.

## Approved Shanghai count-reference acceptance - 2026-12-19

This later authorized local phase supersedes the earlier no-database/unsupported-Shanghai test boundary above. Run `npm.cmd run check`, `node tests/integration/shanghai-browser.mjs`, `node tests/integration/food-followup-browser.mjs` and `node tests/integration/migrations-local.mjs`. The database runner creates a disposable database inside local Docker, replays all migrations, runs all pgTAP suites and verifies all 84 foods through real SQL save/retry/edit using the JS mapper/editor, then drops the disposable database. It does not reset the developer database or use hosted credentials.

Require unchanged original 81 food facts (except active dataset tag); exact independent recipe transcription; grouped/explicit choices, qualifier/order preservation and no raw/yacon fallback; recipe-specific count units/fractions/quarter-serving controls; unknown-to-null propagation; immutable `1.0.0` and `1.1.0` histories; all seven scalar/arithmetic checks; count idempotency/anonymous/two-owner denial; existing constraints/grants/target history preserved. Browser acceptance includes 320/390/768/1280 widths, keyboard choice, useful source/approximation wording, retained Edit Search, invalid gram input, touch-sized controls, axe and no overflow. Screenshots do not establish physical-device or hosted acceptance.

The older localhost API persistence harness is kept compatible with native count units but is not new evidence unless explicitly executed against a separately prepared local schema. Current real persistence evidence comes from the disposable replay. No hosted migration, commit, push or deployment is authorized by passing these local gates. See [actual results and limitations](../catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md).

## Post-F9 mobile redesign checks

Run `npm.cmd run check` and `node tests/integration/mobile-review.mjs chrome msedge firefox webkit` with the corresponding browsers installed. With the existing local browser cache in PowerShell, set `$env:PLAYWRIGHT_BROWSERS_PATH = (Resolve-Path .vercel/p11-browsers).Path` first. The browser harness serves a loopback fixture using the real private app with synthetic service responses. It makes no real account changes and captures no images. Run the existing SQL tests against the disposable review stack with `npm.cmd run supabase -- test db --local --workdir .vercel/mobile-local` after startup. Keep legacy image-producing flows out of this review. See [manual acceptance](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md).

## P2-00.2 regression protection

Run `npm run check:paths` from the repository root before and after each move, then `npm run check`. The checker reads Git paths with exact case, selected new source paths, local inline Markdown links and simple heading anchors, static relative imports, asset references, key entry paths and matching overall tracker sections. The [index](../README.md) must link to every Markdown file under `docs/`. The historical Shanghai review describes three private captures. A locally absent but still tracked UI reference warns until its disposition is reviewed. A staged deletion with a dangling link fails. Check computed paths, absolute public URLs, historical references and external bookmarks manually.

Keep independent expectations for direct and descriptor-only units, date boundaries and invalid zones, historical log snapshots and idempotent RPC retries. An omitted nutrient column currently yields NaN through the save adapter and null through dashboard normalization. This characterizes a malformed response for review. Explicit SQL null and zero remain distinct.

Run `node tests/integration/mobile-review.mjs chrome msedge firefox webkit` separately with the corresponding browsers installed. Record every failure. Verify Settings opens the intended editor on a single press, including at large text sizes, and check Escape, cancel and focus clearance. Synthetic browser runs do not cover physical devices, hosted authentication or database policy tests.

### WebKit focus regression

At 320 × 480 with 150% text, focus the private shell using `preventScroll`. Wait two animation frames and verify the page stays at its original position. Focus the offscreen goal button and verify it clears the header and fixed navigation. A single click must open the editor. Escape must close it. Check weight and height fields become visible after one click, including with pending edits. Preserve pointer, keyboard and browser Back coverage. Run the full mobile fixture across Chrome, Edge, Firefox and WebKit, repeating WebKit twice more to check for intermittency.

### P2-00.4 brand assets

Compare each renamed image with its original Git blob. Run `npm run check:paths`, `npm run check` and the four-browser mobile fixture. Verify the source URLs and the built HTML and CSS resolve to the expected PNG bytes. Check the default and explicit Light logo, explicit Dark after reload, and System under both OS preferences. The favicon must always decode as the light asset. Inspect the browser tab manually for cached icons. Preserve the historical names in dated reports.

## P2-00.5 application contracts

Run `npm run check` and the mobile fixture above. Compare offered units with independent conversions for every catalog record, including descriptor-only choices. Verify existing application exports and injected catalogs. Check numeric log fields against explicit expected values in both readers, including missing fields, zero, null and historical metadata. Exercise late saves after a profile switch through both adapters. Test device-zone fallback for display and rejection of a missing profile zone for saves.

## Quantity validation maintenance

Run `npm run check` and the four-browser mobile fixture above. Use the isolated review app for manual checks.

1. Enter `203143314g fried rice`. Verify a 10,000 g limit beside the input, disabled analysis and no log write. Correct to `203g fried rice` and verify 380 kcal displayed (379.61 before rounding).
2. Check Advanced input with 51 cups. The message should read "Maximum amount is 50 cups per entry." below both fields until corrected. Switch to grams. Leaving the optional amount blank must still allow food identification.
3. Identify fried pork belly. Try an empty, negative, zero and excessive amount before correcting it. Verify Edit Food remains available.
4. On a valid result enter an oversized adjustment. Confirm the value stays editable, saving is disabled and no previous result can be saved. At the maximum check the plus control. Correct the value and save once.
5. Edit the saved entry above the limit. Verify Save Changes is disabled. Cancel and confirm the original totals. Repeat with a valid correction. Check supported source-specific fractional portions, exact caps, missing nutrients and retries.

## Manual deployment updates

2026-12-24 local verification on the PR #70 baseline. Run the [review lab](../releases/DEPLOYMENT_UPDATES.md) in a separate terminal. Run these commands sequentially using installed Playwright browsers. Each exercise resets the synthetic lab. Do not share an active manual lab review with an automated run.

```powershell
npm.cmd run check
npm.cmd run test:migrations:local
node tests/integration/mobile-review.mjs chrome msedge firefox webkit
node tests/integration/update-review.mjs firefox webkit chrome msedge
node tests/integration/update-safety.mjs
```

- 590 Node tests passed, including eight update tests for concurrent writes, missed events, no idle polling with mocked time, stale or offline checks, cancelled work, dismissal expiry, retries and publication inputs. Repository navigation, 84-food validation, build, dependency audit and tracked/build pattern scan passed. Known local warning on the moved reference list remains. The production build ID matched version.json. No lab or publisher entry is shipped.
- All 293 pgTAP assertions passed on a clean local replay of ten migrations, including 14 release checks. The existing 84-food persistence suite passed with idempotent retries, edits, mixed snapshots and unchanged historical targets. On a separate unlinked Docker review stack, only 20261224090000 was applied. A disposable local signed-in client received the synthetic enabled and disabled changes and matched both revisions via readback. The temporary test identity and scope were removed. The client requests subscription confirmation before the initial reconciliation.
- Existing mobile regression and update suites passed on Chrome, Edge, Firefox and Playwright WebKit. Verified stable-origin A/B/C changes, silence before publication, two tabs, withdrawal, rollback, manual override, cross-tab drafts within the app, Advanced input, Settings save/discard, history Back, failed and pending saves, and 150 to 203 g save and discard. The mock uses the same private app and editor with synthetic storage. These checks do not deliver hosted events.
- Notice geometry covered 320, 360, 375, 390, 430, 486, 768, 1024 and 1440 CSS pixels at default and 150% root font size. Appearance controls remained separate. At 486 by 864 the notice measured approximately 374 by 54. Checked scroll height and header, summary and navigation positions before and after announcement. Dialog dimensions were checked at the same widths including a short landscape-sized viewport. Component axe checks, keyboard focus, Escape, reduced motion and Light/Dark/System passed in the tested scenarios. Chrome touch emulation verified caret, backdrop, cancelling an in-flight discard, unlogged result and critical sheet deferral. Password recovery was a visibility simulation alongside existing auth unit tests.
- Manual gaps include real mobile safe-area insets, physical keyboard and screen reader behavior, suspended devices, actual GitHub environment approvals and pooler login, hosting headers, stable alias and skew behavior, hosted Auth callbacks and phone delivery. YAML was parsed locally. No Actions job or real announcement ran. No P2-00.6 acceptance is implied.

### Shared project regression

2026-12-24 local follow-up superseding the single-scope evidence above. Security CI runs the locked CLI in disposable Docker on PRs to main, main pushes and dispatch. Run `npm run test:migrations:local` on the local calculator database container, then `npm run test:releases:local` on the unlinked mobile review stack with both migrations and empty release scopes. CI uses its own fresh stack. Never target a hosted project.

- `npm run check` passed 594 Node tests, path and checklist checks, catalog validation, production build, dependency audit and tracked/build scan. The moved private links file remains a known local warning.
- Clean replay passed 11 migrations, 14 SQL suites and 306 assertions including 27 announcement checks. All 84 foods passed persistence, retry, edit, mixed history and target checks. Two disposable local accounts received scoped changes and withdrawals. Unfiltered REST and unfiltered Realtime listeners returned only the permitted audience and direct writes failed.
- Mobile and release browser suites passed Chrome, Edge, Firefox and WebKit. Closed dialog controls are hidden from layout checks. Touch, caret, backdrop, cancelled discard, critical sheet and recovery visibility checks passed. Both workflow files parsed locally. Hosted runner execution, pooler credentials, stable Preview delivery and physical phones remain unverified.
- All 12 local REST security groups passed. The supplemental suite failed, passed on retry, then failed again with a 901-second delay against the 900-second maximum. Concurrent statements can acquire the row in a different order from their start times. The existing 20261019090000 function uses statement_timestamp() before the upsert and rounds up. This is a plausible cause. Preserve the bound and review a separate forward fix before release. No throttling logic changed.
- Local Chrome Auth passed signup, confirmation and onboarding before the legacy greeting assertion failed. The PR #70 baseline already expects a fixed Welcome while the current view uses time-dependent copy. Subsequent scenarios in that suite remain unverified. Resolve the baseline mismatch before publication. No hosted changes or notifications.

### Authentication and deletion retry maintenance

2026-12-28. The earlier failures above describe the pre-correction baseline. A deterministic pgTAP case reproduces the 901-second reply when an older statement encounters a window opened 100 ms after it began. Migration `20261228090000` calculates the remaining interval relative to the later of statement start and window start. The original statement timestamp still controls reset, the atomic upsert still counts every request, and attempt six remains denied. No original migration or stored counter was edited.

- Test a delayed attempt, persisted count, 899.9-second rounding and exact 900-second expiry. Materialize the single retry call before BETWEEN to prevent a volatile expression consuming two attempts.
- Local upgrade from `20261224120000` and clean replay of 12 migrations passed. The 14 SQL suites passed 310 assertions plus the 84-food persistence checks. Both release audiences passed REST and Realtime checks. The 12 REST security groups and three consecutive seven-group supplemental runs passed, each allowing exactly five of twelve concurrent requests.
- Run the local Auth journey with Mailpit, the local deletion function and a synthetic identity. Verify time-based greeting, Settings field editing and review, independent safety confirmations, unchanged target history on renaming, draft restoration on navigation and canonical data after reload, logout and two-step deletion. Preserve seven chart dates using the [approved narrow chart exception](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md) only when the chart cannot fit seven 44 px controls. Require at least 32 by 100 px and a corresponding full-sized selectable day row. Check 200% text reflow on Today, including the 44 px date arrows.
- Full Chrome Auth run passed with `P11_BROWSER=chrome` and `npm.cmd run test:auth:local` against loopback Supabase, Mailpit and the local account-deletion function. All 34 automated axe captures reported zero violations. This is limited to captured states and rules. The separate dense Week fixture passed in the local mock. The historical P11 design campaign was not repeated.
- An inherited minimum width made the next-date arrow extend to 402 px on a 390 px viewport at 200% text size. The arrow now uses the 44 px grid track as its minimum. Verify Today after logging food, change dates, and inspect the Week chart at narrow widths. The full suite still checks target history, pending actions, confirmation and user isolation.
- Repository checks passed with 594 Node tests, zero skips, 84 foods, production build, dependency audit and tracked/build scan. The manual notification suite passed in Chrome, Edge, Firefox and WebKit, plus touch, draft and recovery safety checks. No hosted testing or migration was performed.
- The default Chrome driver also passed the full local Auth command. The mobile DOM suite passed Chrome, Edge, Firefox and WebKit. Edge initially timed out during fixture startup under concurrent load. The sequential rerun passed without changing the timeout. Physical device and hosted verification are still pending.


## PR 76 protected metadata preparation ? 2026-12-29

Local implementation only; no hosted credential configured or announcement executed. `npm.cmd run check` passed 596/596 Node tests (0 failed, 0 cancelled, 0 skipped), 84-food validation, repository paths, build and dependency audit (0 vulnerabilities). Selected-pattern scan passed 357 tracked/build paths. Focused `tests/updates.test.js`: 14/14 passed, included in the total.

A loopback HTTP protection fixture imported the actual release-source module. Chrome and WebKit each passed 3/3 scenarios: missing cookie rejects redirect; HttpOnly same-origin cookie returns the exact build; expired/removed cookie rejects redirect again. Total 6/6, zero failed/skipped in the final run. WebKit initially could not launch because its pinned executable was absent; installing that test browser resolved the setup failure. No live Vercel credential was used. Node's first sandboxed test launch was blocked by EPERM; the authorized unsandboxed run passed. These are transport tests, not a full repeated visual or Auth matrix.

Fresh local migration replay: 12 migrations, 14 suites, 310/310 SQL assertions; 84-food persistence, retry and edit checks passed with historical targets unchanged. Fresh encrypted backup decryption and disposable restore: 4/4 application tables matched row hashes, 9 baseline migrations replayed. Auth rows/provider configuration were not cloned; no complete hosted recovery claim. Docker was initially stopped; started locally before the successful backup retry. No permanent hosted changes.

See [preflight and remaining gates](../releases/PR76_INFRASTRUCTURE_PREFLIGHT.md). Actual protected hosted metadata and scoped publisher delivery remain unverified until separately approved configuration. Keep the detector disabled until those checks pass.
