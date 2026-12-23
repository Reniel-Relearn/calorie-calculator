# Calorie Calculator — Product Roadmap

## Development Principle

The application is developed incrementally.

Future functionality may influence architecture, but future features must not be implemented before their version is approved.

---

# Version 1 — Core Calorie Calculator

STATUS: COMPLETE / FROZEN

## Goal

Prove the basic:

food → amount → match → nutrition

workflow.

## Required Features

### Input

- natural food text field
- quantity support
- grams for solid foods
- cups for compatible solid foods when a source-backed conversion exists
- milliliters (mL) for liquid foods
- optional pieces, servings, and food-specific descriptors when reliably defined
- optional preparation method
- optional Advanced Input mode

Examples of food-specific descriptors may include:

- medium banana
- large egg
- slice

These descriptors remain secondary conveniences. They must be defined per food and must not use universal conversions, but they are not required for Version 1 completion.

### Food Matching

- supported food recognition
- exact/close demo matching
- ambiguous food handling
- user-selectable alternatives
- food-not-found state

### Nutrition

Display:

- calories
- serving amount
- protein
- carbohydrates
- fat
- fiber
- sugar
- sodium

### Quantity

- direct numeric amount entry
- increment and decrement controls
- unit-aware steps: 10 g, 0.25 cup, and 10 mL
- automatic recalculation
- food-specific unit conversion
- decrement protection against zero and negative amounts

### Application States

- initial/default
- analyzing/loading
- ambiguous match
- needs amount
- success
- food not found
- invalid input
- reset/analyze another

The NEEDS_AMOUNT state occurs when a food has been identified but the user has not supplied a usable serving amount.

The application must not silently assume 100 g or one serving.

### Device Support

Mobile-first.

Support:

- small smartphone
- standard smartphone
- tablet
- desktop

### Data

Use a small local demo dataset.

Suggested starting foods:

- grilled chicken breast
- fried chicken
- roasted chicken thigh
- fried egg
- boiled egg
- cooked white rice
- banana
- saba banana
- cheeseburger

These nine solid records remain part of Version 1. Prompt 4.1 added two sourced liquid records, Whole Milk and Orange Juice, so the mL path can be verified across more than one record.

Each food record should include:

- aliases
- preparation information
- food type and measurement basis
- reference amount and reference unit
- nutrition values
- supported serving conversions
- source metadata

Nutrition values should be curated from a defined trusted reference rather than invented by AI.

The interface must continue to identify this limited local catalog as:

Demo nutrition dataset

### Quantity Rules

Serving amounts must be numeric, finite, and greater than zero.

If the user identifies a food without supplying an amount, enter the NEEDS_AMOUNT state.

Mass-based foods normalize to grams. Volume-based foods normalize to milliliters. Food-specific cups and optional units normalize through their sourced conversion metadata.

Version 1 does not impose an arbitrary maximum gram or milliliter amount. A supported input such as 10,000 g or 6,000 mL must not fail solely because of its size when its normalized amount and calculated results remain finite.

Zero, negative, missing, malformed, NaN, and infinite amounts remain invalid. Non-finite calculated output must fail safely.

Version 1 primary measurement acceptance requires:

- solids measured in grams
- compatible solids measured in cups using food-specific sourced conversions
- liquids measured in mL

Pieces and size descriptors are optional. Existing reliable support may remain without blocking completion when unsupported.

### Version 1 Completion

Version 1 is complete and frozen for the validated demo scope. The full core flow works on mobile, tablet, and desktop using the 11-record local demo dataset, including verified mass, food-specific cup, and volume pathways. Prompts 1–12, R1–R2, and refinements 4.1–7.1 established and verified the release.

The frozen release does not include later functionality. The completed/frozen Version 2 roadmap is recorded below.

---

# Version 2 — Personalized Calorie Tracking

STATUS: Version 2 COMPLETE / FROZEN (2026-12-16)

## Goal

Extend the frozen Version 1 calculator into a private authenticated application with personalized calorie estimates, explicit consumption logging, and useful daily and weekly tracking.

Committed Version 2 areas:

- email/password authentication and persistent sessions
- private profile onboarding and settings
- evidence-based, versioned calorie target methodology
- user-selected maintain/lose/gain goal concepts with scientific gates
- explicit Add to Today's Log action
- persistent food and nutrition snapshots
- daily calorie tracking and neutral target comparison
- Monday-through-Sunday seven-day history
- edit/delete controls and account deletion
- database migrations, constraints, and per-user authorization
- early staging plus late production deployment
- a user-directed mobile interface revision after the complete feature surface exists and before security/release QA
- mobile-first responsive and accessibility QA

The existing 11-food curated catalog remains the Version 2 nutrition source and continues to be labeled **Demo nutrition dataset**. Production-scale nutrition search is deferred.

The authoritative scope and implementation sequence are maintained in:

- `docs/product/V2_MASTER_SPEC.md`
- `docs/planning/V2_PLAN.md`
- `docs/planning/V2_STATUS.md`
- `docs/engineering/V2_DECISIONS.md`
- `docs/product/V2_RESEARCH.md`

V2-P9 and V2-S0 Public Exposure Security Hardening are complete and verified. V2-D0 closed with explicit visual approval on 2026-11-03; optional behavioral reference research is deferred. V2-G0 approved the adult NASEM directional Lose/Gain starting method and safeguards. G1 through G3 pass local calculation, migration, database/RLS, schema-lint, browser, build, and security verification. The reviewed staging migration is applied, and the G3 staging checklist passed per user confirmation on 2026-11-23. V2-D1 traceability is user-approved and pushed as `5ee3340`. V2-D2 visual foundations passed local/staging user review on 2026-11-23 (`4f9d708`). V2-D3 navigation passed staging per user confirmation on 2026-12-01 (`26e5d7d`). V2-D4 primary flows passed staging per user confirmation on 2026-12-03 (`b77b3a3`). V2-D5 Week/Settings/data controls passed staging per user confirmation on 2026-12-05 (`d9f020d`). V2-D6 final staging passed per user confirmation on 2026-12-11 (`6610cee`). P10 is DONE: approved staging application and technical checks passed, and the user reported hosted staging acceptance on 2026-12-11 (`a6a5bb5`); see `docs/security/V2_P10_SECURITY_VERIFICATION.md`. Both Turnstile/Today chores passed staging per user confirmation on 2026-12-11 (`be1522d`). P11 is DONE: user-reported staging acceptance on 2026-12-12, with physical iPhone/Safari unavailable. See `docs/releases/V2_P11_ACCESSIBILITY_VERIFICATION.md`.

P12 retains the existing hosted projects under ADR-037. H2 recovery, H3 owner-confirmed email flows and H4 configuration passed within their recorded limits. After final approval, PR #14 merged to `main` as `a04f6011` on 2026-12-15, and READY Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` now serves canonical `https://caloriecheck.vercel.app/` and the retained old public alias. Main Security CI/CodeQL, bounded production configuration/header checks and 16 anonymous UI checks passed. **P12 is DONE following the owner's 2026-12-15 report that all five final production checks passed.** Final public authenticated/email/CAPTCHA/core/deletion acceptance is human-reported, separate from the agent's anonymous checks; see `docs/releases/V2_P12_RELEASE_VERIFICATION.md`. Separate hosted staging remains a pending post-integration follow-up. P13 is DONE / READY FOR FREEZE following the approved PR #43 merge and production verification on 2026-12-16. P14 is DONE; Version 2 COMPLETE / FROZEN. See `docs/releases/V2_P14_FREEZE.md`.

---

## Approved release and catalog sequence (2026-12-12)

P11 acceptance is complete. P12 protected recovery and owner-confirmed email flows passed within their recorded scope. H4 configured Production/Preview application values, the new domain, function origins and exact Auth URLs; all ten earlier callbacks remain (13 total). The correct-widget Turnstile hostname addition is owner-confirmed. The historical H4 source/candidate checks are retained in `docs/releases/V2_P12_RELEASE_VERIFICATION.md`.

After final H5 approval, PR #14 merged on 2026-12-15 at 07:42:41 UTC as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`. Main Security CI and CodeQL passed. READY Node 24 Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` compiles `production`, uses the retained backend and serves both public aliases; **`https://caloriecheck.vercel.app/` is now canonical**. Local `main` was fast-forwarded to `origin/main`. Public root/auth-query entries returned HTTP 200 without Vercel login, and 16 anonymous Chrome display/focus/overflow checks passed. Cloudflare auxiliary DNS failures in the runner limit third-party challenge evidence; challenge completion and actual Auth/core/deletion journeys are not proven by this smoke. The owner subsequently answered **"All final production checks passed"** on 2026-12-15, accepting all five final checks and closing H5/P12. This human report covers existing-account preservation, external-recipient signup/confirmation and CAPTCHA, signed-in core flows, password recovery/new-password login, and disposable-account deletion. The documentation closeout is prepared for the phase PR workflow.

PR #42 documentation closeout merged as `63c0d41`. P13 and P14 are DONE; Version 2 COMPLETE / FROZEN on 2026-12-16. See `docs/releases/V2_P14_FREEZE.md`. Resume the separate Filipino catalog branch only after separate authorization, synchronize it with the release baseline, reconcile F1 permission/source evidence, then authorize F2-F5 toward 60-100 total sourced records. Do not expand the catalog between P12 and P13. This is a curated local catalog update, separate from the future live nutrition-search milestone below. See `docs/planning/V2_PLAN.md` for service details and phase gates.

---

# Future Version — Production Nutrition Search

STATUS: DEFERRED / VERSION UNASSIGNED

The former Version 2 production nutrition search milestone is retained as future work rather than deleted. Its potential scope remains:

- evaluate trusted nutrition providers
- introduce a protected backend/API layer where required
- food search and normalization
- expanded standard, branded, and Philippine food coverage
- improved serving metadata and matching

This work requires separate approval and must not be introduced during the current Version 2 tracker roadmap.

---

# Version 3 — Smart Natural-Language Parsing

STATUS: NOT STARTED

## Goal

Understand more flexible food descriptions.

Examples:

"I ate 2 eggs and 1 cup of rice."

"150g grilled chicken with half a cup of rice."

"Two slices of toast and one banana."

Potential capabilities:

- multiple foods in one sentence
- quantity extraction
- unit extraction
- preparation extraction
- ingredient separation
- confidence handling

Nutrition values must still come from nutrition data sources rather than being invented by the language model.

---

# Version 4 — Meal Builder

STATUS: NOT STARTED

## Goal

Allow several foods to form one meal.

Example:

Breakfast

- 2 eggs
- 1 cup rice
- coffee

Show:

- individual food nutrition
- total calories
- total protein
- total carbohydrates
- total fat

Potential actions:

- add food
- remove food
- edit quantity
- rename meal
- clear meal

---

# Version 5 — Daily Nutrition Tracking

STATUS: HISTORICAL PLAN / SUPERSEDED BY VERSION 2

## Goal

Allow meals to become part of a daily record.

Example:

Breakfast — 480 kcal

Lunch — 650 kcal

Snack — 180 kcal

Dinner — 720 kcal

Daily total — 2,030 kcal

Potential features:

- daily totals
- meal history
- recent foods
- favorite foods
- nutrition goals
- calorie target
- macro target

This historical milestone is preserved for context. Its account, target, history, and daily tracking scope has been deliberately moved into the completed Version 2 roadmap and should not be implemented again as a separate Version 5.

---

# Version 6 — Advanced Food Input

STATUS: NOT STARTED

## Goal

Reduce manual food entry.

Potential capabilities:

- barcode scanning
- food photo recognition
- packaged-food recognition
- restaurant food lookup
- custom food creation
- Philippine/local food expansion

Photo-based food estimation must communicate uncertainty because visual portion estimation may not be exact.

---

# Beyond Version 6

Potential future areas should only be considered after the core product proves useful.

Examples:

- cross-device accounts
- nutrition trends
- exports
- integrations
- health platform connections

These are ideas, not committed requirements.
