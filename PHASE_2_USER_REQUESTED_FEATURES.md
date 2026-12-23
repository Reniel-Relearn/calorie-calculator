# CalorieCheck Phase 2 — User-requested features

**2026-12-23 · Plan approved for draft PR review · No implementation started**

Phase 2 is a post-freeze workstream. The frozen V2 scope, published 13b guide and existing account, data and food contracts remain in force. P2-01 through P2-07 are new planning IDs independent of the historical V2-P2 milestone. No new product version or freeze is implied.

## Starting point and decisions

The baseline is main at `60ad635` (PR #64), including 84 foods, the four-tab interface, manual log corrections and the revised [tester guide](README.md). See the [roadmap](V2_PLAN.md), [operational tracker](V2_STATUS.md), [decision record](V2_DECISIONS.md), [data contracts](V2_DATA_CONTRACTS.md), [original freeze](V2_P14_FREEZE.md) and [test conventions](TESTING.md).

The owner deferred F10 on 2026-12-23. Keep invitations, organized community testing, campaign feedback collection, triage and follow-up review on hold. Existing reporting and support channels stay available. Continue ordinary incident handling. This plan requires no community outreach. No dependency upgrades, provider changes, schema changes, remote tests or deployments are approved.

**Plan approved.** The owner authorized documentation commits and draft PR review only. Feature-specific policies and implementation decisions remain open at their respective review points.

## Work order and dependencies

| ID | Proposed feature branch | Start condition and impact |
| --- | --- | --- |
| P2-01 | `feature/confirmation-manual-login` | First proposed task. Verify callback and session behavior locally. Provider changes conditional. |
| P2-02 | `feature/custom-calorie-target` | Independent of P2-01. Requires a reviewed safety policy and versioned target contract before coding. |
| P2-03 | `feature/log-consumption-date` | Independent of custom mode. Reuse the log command if date validation passes. Test historical targets with every available mode. |
| P2-04 | `feature/meal-groups` | Build on the accepted P2-03 save and edit flow. Add persisted grouping only after data review. |
| P2-05 | `feature/serving-unit-parity` | Can proceed independently. Recheck the latest save, edit and recent-food paths. |
| P2-06 | `feature/filipino-food-batch-02` | Evidence review can be separate. Use stable P2-05 capabilities for new units. Existing supported bases need no new unit work. |
| P2-07 | `feature/home-screen-install` | Independent of catalog work. Retest P2-01 links and privacy across browser and standalone contexts. |

Use one short-lived branch and one PR per approved feature, from synchronized main after its dependencies land. Do not stack unrelated work. If evidence or safety review blocks a feature, record it and ask before changing order. The approved documentation branch is `maintenance/phase-2-plan`, with separate 13b closeout and planning commits. Keep reference uploads, deletions, secrets and local artifacts out of every commit.

### P2-01 — Confirm the account, then return to login

**Current path.** `js/auth/auth-service.js` creates `?auth=confirm` and `?auth=recovery` URLs. `js/services/supabase-client.js` enables URL session detection. The startup and event paths in `js/auth/auth-controller.js` can activate the private app immediately. A query flag or an existing session alone cannot establish that this confirmation succeeded.

1. Trace the local confirmation email, redirect, callback errors, session persistence and event order on cold start, reload and a second tab. Record sanitized outcomes only. Check same-browser and different-browser behavior. Inspect recovery separately. Stop for contract review if the client cannot distinguish a fresh verified confirmation from an unrelated session.
2. Propose an explicit confirmation handling state before private initialization. Coordinate `auth-routes.js`, `auth-state.js`, controller, service, `auth-ui.js`, `js/main.js`, `index.html` and auth styles. Consume callback material once and clean sensitive URL fields. Suppress premature session restoration, onboarding and navigation until resolved. Preserve normal login and recovery.
3. Isolate confirmation from existing signed-in users. End only a session attributable to this confirmation, verify the resulting signed-out state and avoid global logout. If isolation cannot be guaranteed, stop and review an isolated exchange or provider/template change before implementation. Never silently switch accounts. A failed cleanup must block private rendering and show an actionable error.
4. Show **Account confirmed** and **Return to login** on verified success. Move focus to the heading, announce the state and open a clean login form on request. A fresh login continues to onboarding or Today as appropriate. Expired, reused, malformed or unverifiable callbacks get a safe retry path without false success.

**Acceptance.** Extend auth foundation/service/controller tests and local mail integration. Cover valid confirmation, replay, forged route alone, stale session, another signed-in account, delayed sign-in events, failed cleanup, back/refresh, multi-tab, manual login and password recovery. Verify no private content or data fetch before login, no callback secrets in logs, and no unrelated session loss. Owner checks genuine confirmation and recovery with disposable accounts only after hosted review approval. No schema change expected. Roll back client and any separately approved provider settings together.

### P2-02 — Custom daily calorie target

**Decision before code.** Investigate the reported mismatch using synthetic profiles and the [existing methodology](V2_LOSE_GAIN_TARGET_PLAN.md). Separate an owner-entered calorie preference from Maintain, Lose or Gain. Do not reinterpret one user's observation as a formula correction. Review eligible populations, exclusions, numerical limits, precision, warnings, disallowed combinations, conflicting goal directions and handling of later profile changes. Document evidence and obtain explicit approval for the policy and data contract. No numerical thresholds are assumed here.

1. Recommend Settings first, retaining calculated onboarding and existing defaults. Show Calculated or Custom, units, a review summary, source and effective date. Require explicit confirmation. Allow cancel and return to calculated. Do not display a custom value as a scientific recommendation. Preserve existing safeguards and never use custom mode to bypass exclusions.
2. Trace `js/targets/`, `js/profile/profile-target-command.js`, `js/settings/`, `js/dashboard/`, `profiles`, `calorie_targets`, `complete_profile_onboarding` and `update_profile_settings`. Specify a mode discriminator or equivalent versioned metadata, source, target, compatible maintenance fields and immutable historical interpretation. Older rows resolve as calculated. Preserve previously unknown values.
3. Design an additive migration and compatible RPC path. Validate identity, eligibility, finite values, range and method consistency on the server. Apply a mode change atomically with its target history, keeping effective ranges non-overlapping. Explicitly handle stale edits, retries, concurrent saves, display-name-only edits and old clients. Require review before a profile change invalidates an active custom target. Never overwrite past snapshots.
4. Propagate mode and label through Settings, history, Today and Week. Preserve existing date selection and missing-target behavior. Verify today's effective instant, earlier local dates, same-day switches and timezone boundaries.

**Acceptance.** Test calculated → custom → calculated, incomplete or invalid values, both policy boundaries, blocked profiles, old clients, concurrent sessions, direct RPC validation and isolation, reload and historical totals. Calculated outputs must match the current fixtures. If an older client cannot represent saved custom targets safely, provide a compatible reader or forward fix before rollout. Never roll back by deleting history.

### P2-03 — Choose the consumption date before saving

1. Keep the fast **Add to today's log** default. Offer Today, Yesterday and a date picker with editable local time. Show the destination before saving. Browsing a previous day must not silently redirect a save. Confirm allowed lookback, handling of repeated daylight-saving times and the future-time policy before implementation.
2. In `js/app.js`, `js/ui.js`, `js/logs/food-log-controller.js` and `food-log-mapper.js`, replace unconditional `now()` only for an explicit choice. Reuse the profile-timezone conversion from `food-log-editor.js`. Derive yesterday by calendar date. Validate gaps, ambiguous times and timezone changes. Reconfirm stale selections at midnight. Preserve inputs on error and clear them after a confirmed save or user reset.
3. Check `food-log-service.js` and the applied `create_food_log` and `update_food_log` contracts for `consumed_at`, `local_date` and `timezone_at_entry`. Verify consistent server checks for invalid combinations and the approved bounds. Existing parameters may suffice. If validation is missing, review an additive RPC change separately. Keep the same request ID and payload for an uncertain retry. Resolve an uncertain save before accepting a changed command.
4. Replace today's success wording for past entries with the saved date and **View log**. Open that date and refresh the affected daily and weekly summaries. Use historical targets where available. Preserve current Today-tab reset, log corrections, nutrition snapshots and keyboard behavior.

**Acceptance.** Test default today, yesterday across month/year and week boundaries, midnight, differing profile/device zones, invalid and future dates, DST gaps and overlaps, old dates without targets, retries, duplicates and move/delete corrections. Save once, reload and confirm exactly one entry in the intended day and week. Retain existing edit support if the new picker must be withdrawn.

### P2-04 — Meal groups

1. Recommend optional Breakfast, Lunch and Dinner with an **Unassigned** fallback. Decide on Snacks, display order and whether Week needs any grouping. Avoid inferring meals from time. Older entries and untouched saves stay unassigned.
2. Propose a nullable constrained meal identifier on `food_logs`. Extend create, update, replay comparisons, returned fields and dashboard queries. Older clients must not clear an existing category when editing unrelated fields. Distinguish omitted input from explicit removal. Keep owner checks, grants, row-level security and historical nutrition unchanged.
3. Add a selector to Analyze and the log editor. Update `js/logs/`, `js/dashboard/dashboard-data.js`, daily summary/view and related markup and CSS. Keep recently logged reuse explicit. Show each entry once, preserve usable within-group ordering and keep the Analyze action reachable. Use existing aggregation for null nutrients and totals.

**Acceptance.** Test old rows, all groups, clear/reassign, date and group edits together, unsupported values, repeated saves, deletion and cross-account isolation. Moving groups alone must preserve daily and weekly totals. Test old-client compatibility and rollback with saved meal values retained.

### P2-05 — Consistent serving units

1. Inventory the 84 foods against typed input, Advanced input, amount entry, result adjustment, recent selections and existing log edits. The Advanced select in `index.html` already lists grams, cups, milliliters, pieces and servings. Availability is food-specific. Matching and ambiguity resolution must precede any implied conversion.
2. Align `js/input-parser.js`, `js/app.js`, `js/ui.js`, `js/count-reference.js`, `js/serving-converter.js` and `js/nutrition-calculator.js` around one supported-unit decision per food. Give both entry paths consistent choices after identification and a recovery path for invalid input. Keep entered text, preparation, quantity and focus where valid. Define increments and allowable fractions per unit. No silent quantity reinterpretation on switching.
3. Distinguish mass, volume, sourced conversions and native counts. Preserve Shanghai pieces/servings, descriptors, unavailable nutrients and explicit zeros. Never assume a universal cup or piece weight. Existing log edits retain original evidence. A new stored unit or snapshot format needs its own compatibility, RPC and migration review.

**Acceptance.** Compare both paths for every supported unit and representative unsupported combinations. Check raw results, rounding, recalculation, increment/decrement, ambiguity, missing amounts, re-edit and saved snapshots. Include rice, milk, banana varieties, okra and all three Shanghai/related choices. Require no silent fallback and no unexplained changes to existing fixtures.

### P2-06 — Evidence-backed food expansion

1. Use the existing owner requests and [catalog plan](V2_FOOD_CATALOG_PLAN.md), [source matrix](V2_FOOD_SOURCE_MATRIX.md) and [contribution rules](CONTRIBUTING.md). This batch does not require F10. Review the exact munggo with kalabasa, shrimp flesh and okra first. Record any extra ingredients, preparation, source access, attribution rights, edible weights, oil, retained broth, yield and serving evidence. Preserve separate ingredients and existing shrimp soup. Do not duplicate R077.
2. Present a source matrix and reproducible worksheet for owner review before editing records. Separate direct composition data, clearly attributed published estimates and derived recipes. A complete supported batch and documented portions can justify equal servings. Count alone cannot establish grams. Reject incomplete energy subtotals and arbitrary substitutions. Keep the exact dish unsupported when evidence is insufficient.
3. After approval, update `data/foods.js`, source metadata, dataset version, aliases, `js/food-search.js` where needed, [food catalog](FOOD_CATALOG.md), tests, request status and guide examples. Preserve stable IDs and older saved snapshots. Keep meaningful exclusions and preparation qualifiers. No provider import or new estimate engine without separate review.

**Acceptance.** Expected count is 84 plus approved unique additions, subject to rechecking the release baseline. Corrections do not increase count. Test aliases, near matches, ambiguous choices, all nutrients, scales, attribution, missing values, logging and old snapshots. Revert a bad candidate without reassigning IDs or rewriting past entries.

### P2-07 — Home-screen access first

1. Confirm desired devices and distinguish browser shortcut instructions from installable standalone mode. Inspect current favicon, two logo variants, `index.html`, `public/`, `vite.config.js` and `vercel.json`. Review owner-approved install artwork, padding, contrast and maskable crops. Preserve header appearance behavior.
2. Recommend online-only first. Plan accessible browser-specific instructions, touch icon and, if approved, a manifest with stable identity, icons, scope and clean start URL. Use a browser install action only when available. Never promise a prompt on every device. Review relevant current platform guidance at implementation.
3. Verify actual iPhone Safari and Android behavior, desktop fallback, installed launch, updates and uninstall, navigation, system appearance, safe areas, session expiry, sign-out, password recovery and confirmation from an external browser. Never embed credentials or callback parameters in launch metadata. No service worker, private caching, offline writes or sync in the initial scope. Offline capability requires a distinct privacy, conflict, invalidation and rollback review.

**Acceptance.** The app remains usable without installation. Confirm the correct icon, clean origin and safe account transitions, including after account changes. Record device/browser results and unresolved platform limits. A browser simulation alone cannot close physical install acceptance.

## Delivery and test gates for every feature

1. **Scope.** Confirm branch, user story, decisions, dependencies and explicit authorization. Read repository instructions and current specs. Recheck main, working tree and deployed contracts. Preserve unrelated work and exclude private references. Compare against a pre-change baseline. Draft updates to relevant decision records, contracts and tests with the feature.
2. **Local implementation.** Work only on the approved feature branch. Use existing vanilla JS modules, semantic HTML, responsive CSS and existing tooling. Add no library by default. Preserve the 84-food baseline until approved additions. Cover loading, validation, empty state, pending save, retry, cancellation, duplicate action, expired session, success and keyboard focus where relevant. Check Light, Dark and System at small phone through desktop widths, zoom, screen reader labels and keyboard access.
3. **Verification.** Use Node 24 and the existing scripts. Run `npm.cmd run check` for tests, catalog validation, production build, audit and scan. Add focused regressions alongside `tests/auth-*.test.js`, target/settings, food-log, dashboard, catalog, serving and mobile suites as applicable. Run `node tests/integration/mobile-review.mjs chrome msedge firefox webkit` with installed browsers for UI changes. Exercise `npm.cmd run review:local` in the isolated review stack. Report passes, failures, skipped checks and limitations separately.
4. **Data and auth review.** For applicable changes use disposable local Supabase and synthetic users. Verify local-only configuration before running `npm.cmd run test:auth:local`, `npm.cmd run test:migrations:local`, `npm.cmd run test:db` and applicable local security suites. Validate migrations from empty and upgrade fixtures, previous clients, anonymous/owner/other-user access, constrained writes, replay, old snapshots and rollback. Never edit applied migrations. Update [contracts](V2_DATA_CONTRACTS.md), [test guidance](TESTING.md) and methodology records only when the approved behavior changes.
5. **Hosted safety.** Preview and production share Supabase. Before high-impact auth, data or provider changes, evaluate dedicated staging and document the isolation decision. Prefer isolated staging. Without adequate isolation keep risky tests local. Require explicit owner approval of the exact migration or provider change, target, backup/restore readiness, compatibility preflight, dry run and rollback before any hosted mutation. Stop on drift or failed checks. Apply only reviewed compatible changes, verify them, and keep old clients working. A staging push is never permission to modify the shared backend.
6. **Owner review.** Provide local commands and a short acceptance checklist. After explicit authorization, make scoped commits, push for a draft PR, verify CI and the exact protected Preview, check production remains unchanged and provide the copyable review link. Use disposable owned accounts. Never publish personal data, credentials or links containing tokens.
7. **Release.** Record staging feedback. Obtain separate production approval. Recheck current head, main, required checks, review threads and deployment. Merge only when clear. Verify deployed source, public configuration, routes and relevant smoke checks, synchronize main, request human confirmation for private workflows, and record evidence and unresolved issues. If a regression occurs, halt rollout, use the reviewed compatible build or forward repair and verify data preservation. No destructive rollback by default.

## Progress and handoff

Use the matching final checklists in [V2_PLAN.md](V2_PLAN.md#current-overall-progress-checklist---through-community-testing) and [V2_STATUS.md](V2_STATUS.md#current-overall-progress-checklist---through-community-testing). For each feature record scope approval, local results, hosted decisions, PR/Preview acceptance, production verification and owner acceptance separately. A design, PR or passing build alone does not close a feature.

After Phase 2, review deferred or blocked items and Phase 3 operational readiness. Keep F10 in Phase 4 until explicitly resumed. Revalidate the published guide against the then-current interface first. Active community security testing remains separately gated by isolation and written scope. Phase 5 release consolidation needs its own version and freeze decision.

**Current stop:** Draft PR review. No merge, P2-01 investigation or implementation is authorized.
