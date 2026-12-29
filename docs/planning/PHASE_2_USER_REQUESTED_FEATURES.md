# CalorieCheck Phase 2 — User-requested features

**2026-12-24 · PR #65 published · P2-00.1 accepted · P2-00.2 production accepted · P2-00.3 production accepted · P2-00.4 production accepted / P2-00.5 production accepted**

Phase 2 is a post-freeze workstream. The frozen V2 scope, published 13b guide and existing account, data and food contracts remain in force. P2-01 through P2-07 are new planning IDs independent of the historical V2-P2 milestone. No new product version or freeze is implied.

## Starting point and decisions

The planning baseline is main at `7d3c99b` (PR #65), including 84 foods, the four-tab interface, manual log corrections and the revised [tester guide](../../README.md). See the [roadmap](V2_PLAN.md), [operational tracker](V2_STATUS.md), [decision record](../engineering/V2_DECISIONS.md), [data contracts](../engineering/V2_DATA_CONTRACTS.md), [original freeze](../releases/V2_P14_FREEZE.md) and [test conventions](../engineering/TESTING.md).

The owner deferred F10 on 2026-12-23. Keep invitations, organized community testing, campaign feedback collection, triage and follow-up review on hold. Existing reporting and support channels stay available. Continue ordinary incident handling. This plan requires no community outreach. The deployment update exception covers local migration preparation and isolated local tests only. Hosted changes and deployment require separate approval.

**Sequencing update.** PR #65 published the seven-feature plan. The owner now requires P2-00 before those features. The owner accepted the audit, guidance and WebKit release and accepted the documentation and naming releases. The owner accepted PR #69 in production and authorized local quantity validation maintenance.

## P2-00 — Architecture, readability and repository organization

**Current step · Local Auth and deletion retry maintenance.** Quantity validation passed production review. The owner approved local notices and sharing Supabase with separate Vercel environments. Follow the [shared Supabase runbook](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging). P2-00.6 and all seven feature briefs remain pending. Require a separate verified staging database before F10.

### Execution order and review points

1. **P2-00.1 · Read-only audit and baseline.** After separate approval, read the repository instructions, current contracts, decisions, implementation and tests. Record the revision, working tree and tool versions. Run existing checks in an isolated workspace, establish the current build and test results, and identify pre-existing failures. Present the inventory, findings and proposed moves for review before changing the repository. No remote writes.
2. **P2-00.2 · Contributor guidance and regression protection.** After audit approval, update the root `AGENTS.md` with the rules below. Add missing characterization tests for the behaviors the approved changes touch. Document any baseline defect separately rather than silently preserving or fixing it. Establish a repeatable link and path check using existing tools where possible.
3. **P2-00.3 · Organize documentation first.** Publish an index and move the approved documentation in small groups. Repair all consumers in each group. Separate changes in wording or policy from mechanical moves. Keep a searchable old-path → new-path record. Verify each group before the next.
4. **P2-00.4 · Organize the remaining repository and standardize names.** Apply the [naming rules](../../AGENTS.md#file-and-folder-names), repair consumers and verify asset identity, favicon and theme behavior. Review every non-document path, including tests, fixtures, scripts, styles, assets, prototypes and infrastructure. Move only approved groups that improve discoverability or dependency direction. Keep working conventions where moving files adds risk without helping readers. Verify one group at a time. Record the rationale for areas retained as-is.
5. **P2-00.5 · Refactor approved code.** Tackle one demonstrated duplication or responsibility problem per change with before/after tests. Keep file relocations separate from logic changes. Preserve external behavior, labels, accessibility, numerical results, data contracts and error semantics. Recheck all seven downstream feature briefs against the resulting paths and boundaries.
6. **P2-00.6 · Verify and close.** Compare against the baseline, resolve regressions, document remaining risks and verify discoverability with a human walkthrough. Apply the delivery gates below to each implementation PR. Require owner acceptance of P2-00 before separately requesting P2-01. Do not start an unapproved feature as part of cleanup.

**Proposed branches after approval.** Use `maintenance/architecture-audit` for publishing findings if requested, `maintenance/contributor-guidance` for instructions and regression protection, `maintenance/docs-structure` for documentation, `maintenance/repository-layout` for justified non-document moves and `refactor/shared-rules` or a narrower branch for each approved code change. Start each from current synchronized main. Skip empty branches. Do not combine all moves into a single unreviewable PR.

### What the audit must produce

- Build a ledger from `git ls-files -z` at the audit revision. One row per tracked path with purpose, owning area, reader, current consumers, proposed action (keep, move, split, merge or investigate), destination, rationale, risk, required checks and rollback. Require complete coverage, unique destinations and a case-insensitive collision check. Resolve every unknown explicitly before its batch. Do not treat an apparently unused file as permission to delete it.
- Inventory untracked changes and ignored categories separately by safe metadata. Preserve the existing reference moves and uploads. Never publish private filenames, credentials, personal records or private research in audit artifacts. Exclude generated output, local databases, caches, secrets and vendor trees from moves. Review tracked reference provenance before proposing relocation. Do not promote private material to public docs.
- Map imports, entry points, state ownership, injected interfaces, circular dependencies, browser assets, build scripts, RPCs and test fixtures. Trace sign-in and recovery, profile → target history, search → serving → calculation → save, edit/delete → day/week and account deletion. Identify where a future maintainer changes each rule and which tests prove it.
- For each finding record path and symbol, observed evidence, affected workflows, failure risk, smallest useful correction, alternative of keeping it, tests and priority. Separate confirmed problems from hypotheses. Keep deliberate independent checks at trust boundaries. Deliver the findings, diagram, inventory, proposed tree, migration batches and acceptance checklist for owner review.

### Engineering rules for AGENTS.md

The local [contributor instructions](../../AGENTS.md#engineering-standards-and-change-checklist) apply these rules.

| Principle | Practical rule for future changes |
| --- | --- |
| Readability | Use domain names, explicit units and timezone semantics, short cohesive functions and straightforward control flow. Explain why a constraint exists. Avoid clever one-liners, arbitrary line limits and mechanical splitting. |
| DRY | Give each shared business rule one owner. Reuse the rule in messages and controls. Keep independent server validation and independent test expectations. Similar-looking code with different semantics can stay separate. |
| KISS | Prefer direct vanilla JS and existing tools. Add abstractions only for demonstrated variation or complexity. Keep the smallest public API that serves current callers. |
| Single responsibility | Keep parsing, calculation, persistence, orchestration and rendering independently testable. Name each module's reason to change. |
| Open/closed | Extend stable metadata or strategies where variation is established. Do not put food-specific exceptions in unrelated screens or invent a plugin framework. |
| Liskov substitution | Document observable success, error, retry and side-effect behavior. Require compatible implementations and test doubles to satisfy the same contract. No inheritance hierarchy is required. |
| Interface segregation | Pass only the view or service operations a consumer uses. Avoid dependency bags spanning unrelated workflows. |
| Dependency inversion | Keep business logic independent of DOM, Supabase and system time. Supply external dependencies at the composition boundary when needed. |

Add a short change checklist to the instructions covering readable names, ownership, deliberate duplication, dependency direction, accessibility, tests, documentation navigation and path checks. Retain existing mobile, privacy, nutrition, approval and Git rules. Update required-reading paths in the same change as any move. Never move the root instructions out of discovery scope.

**Original audit leads.** Compare `getSupportedMeasurementMessage` in `js/app.js` with unit option logic in `js/ui.js` and conversion validation in `js/serving-converter.js`. Compare local-date helpers in `js/dashboard/daily-summary.js` and `js/logs/food-log-mapper.js`, including invalid inputs and timezone errors before sharing code. Review whether Analyze orchestration and UI rendering need narrower responsibilities. Preserve the existing weekly reuse of daily functions and the injected log service, clock and request ID. Check tests against real service contracts. Module size alone is not evidence of a defect.

### Documentation layout and original inventory

At `7d3c99b`, Git listed 293 tracked paths, including 64 root and six nested Markdown files. The approved local layout keeps four root entry points and six contextual files. The [documentation index](../README.md) maps each of the 60 former root filenames to its new path. The table records the original inventory.

| Destination | Count | Original files |
| --- | ---: | --- |
| Repository root | 4 | `AGENTS.md`, `CONTRIBUTING.md`, `README.md`, `SECURITY.md` |
| docs/catalog/ | 20 | `FOOD_CATALOG.md`, `V2_F1_SOURCE_REVALIDATION.md`, `V2_F2_CATALOG_FOUNDATION.md`, `V2_F3_CATALOG_REVIEW.md`, `V2_F4_MATCHING_SERVING_VERIFICATION.md`, `V2_F5_CLOSEOUT.md`, `V2_F5_STAGING_VERIFICATION.md`, `V2_F6_CLOSEOUT.md`, `V2_F6_DOMAIN_REVIEW.md`, `V2_F7_REQUEST_INTAKE_REVIEW.md`, `V2_F8_CONTRIBUTION_REVIEW.md`, `V2_F9_TESTER_GUIDE_REVIEW.md`, `V2_FOOD_CATALOG_PLAN.md`, `V2_FOOD_FOLLOWUP_STAGING_REVIEW.md`, `V2_FOOD_SOURCE_MATRIX.md`, `V2_SHANGHAI_HOSTED_PREFLIGHT.md`, `V2_SHANGHAI_LOCAL_VERIFICATION.md`, `V2_SHANGHAI_PRODUCTION_VERIFICATION.md`, `V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md`, `V2_SHANGHAI_STAGING_REVIEW.md` |
| docs/design/ | 12 | `DESIGN.md`, `V2_DESIGN_REFERENCES.md`, `V2_DESIGN_REVISION_AUDIT.md`, `V2_DESIGN_REVISION_PLAN_PROPOSAL.md`, `V2_DESIGN_TRACEABILITY.md`, `V2_DESIGN_VERIFICATION.md`, `V2_DESIGN_WIREFRAMES.md`, `V2_HISTORY_SETTINGS_REVISION.md`, `V2_MOBILE_UI_REDESIGN_REVIEW.md`, `V2_NAVIGATION_REVISION.md`, `V2_PRIMARY_FLOWS_REVISION.md`, `V2_VISUAL_FOUNDATIONS.md` |
| docs/engineering/ | 5 | `ARCHITECTURE.md`, `DECISIONS.md`, `TESTING.md`, `V2_DATA_CONTRACTS.md`, `V2_DECISIONS.md` |
| docs/history/ | 2 | `PROMPTS.md`, `UI_REFERENCE_PROMPT.md` |
| docs/planning/ | 4 | `PHASE_2_USER_REQUESTED_FEATURES.md`, `ROADMAP.md`, `V2_PLAN.md`, `V2_STATUS.md` |
| docs/product/ | 4 | `PROJECT.md`, `V2_LOSE_GAIN_TARGET_PLAN.md`, `V2_MASTER_SPEC.md`, `V2_RESEARCH.md` |
| docs/releases/ | 4 | `V2_G3_STAGING_VERIFICATION.md`, `V2_P11_ACCESSIBILITY_VERIFICATION.md`, `V2_P12_RELEASE_VERIFICATION.md`, `V2_P14_FREEZE.md` |
| docs/security/ | 9 | `AUTH_EMAIL_DELIVERY_INCIDENT.md`, `SECURITY_AUDIT.md`, `SECURITY_TEST_REPORT.md`, `V2_P10_SECURITY_VERIFICATION.md`, `V2_P13_CLOSEOUT.md`, `V2_P13_FINAL_AUDIT.md`, `V2_PUBLIC_SECURITY_HARDENING_PLAN.md`, `V2_SECURITY_OPERATIONS.md`, `V2_SECURITY_THREAT_MODEL.md` |
| Keep with component or evidence | 6 | `.github/PULL_REQUEST_TEMPLATE.md`, `assets/icons/README.md`, `assets/reference/approved-responsive-notes.md`, `assets/reference/v2-goal-methodology/CALORIECHECK_DIRECTIONAL_TARGET_SAFETY_RESEARCH.md`, `assets/reference/v2-goal-methodology/CALORIECHECK_WEIGHT_CHANGE_METHOD_RESEARCH.md`, `prototypes/v2-ui/README.md` |

These destinations are implemented locally. Keep the GitHub PR template in its recognized location and retain nearby component instructions. Label historical evidence clearly. Identify one authoritative owner for each current fact. Consider replacing duplicated live checklists with one linked source only after reviewing the existing synchronization requirement. Until then keep both identical.

### Safe migration and acceptance

- **References.** Audit Markdown links, anchors, images, bare file references, absolute GitHub URLs, entry-point instructions, issue/PR templates, documented shell commands and developer checklists. Include links *from* moved files and links *to* them. Check Windows and case-sensitive Linux paths. Keep dated commit permalinks intact. Identify public links outside repository control and agree on compatibility pointers for important old locations before moving. A path map alone cannot redirect external bookmarks.
- **Known coupling.** `tests/filipino-catalog.test.js` reads `V2_F1_SOURCE_REVALIDATION.md` and parses table rows as evidence. Update the reader and preserve its assertions and table semantics in the same batch. Check `tests/fixtures/shanghai-source-evidence.json` and references to the Shanghai contract. Keep public catalog identity, attribution and source history intact. No mass replacement of paths inside historical records.
- **Runtime layout.** Inspect `index.html`, module and dynamic imports, CSS imports and URLs, SVG and PNG references, `public/appearance.js`, Vite inputs, Vercel routes, environment loading, npm scripts, security scan coverage, CI workflow paths and Supabase CLI paths. Retain tool-discovered locations unless an equivalent setup is proven. Preserve applied migrations, function names, RPC contracts, stable URLs, redirect behavior and auth callbacks. No provider or database changes in cleanup.
- **Checks.** Before and after each batch, reconcile old and new inventories, check unexpected file/content changes, local links and anchors, duplicate destinations and stale live references. Run `git diff --check`, catalog validation and affected tests. Run `npm.cmd run check` before publication and verify the built site and CI on a clean checkout. Verify rendered GitHub docs, required reading, issue/PR discovery and instructions. For source moves or refactors also run the applicable browser, local auth, database and security checks in the delivery gates below. Compare calculated values, partial nutrients, saved snapshots, timezones, retries and session behavior. Record baseline failures and coverage gaps truthfully.
- **Human review.** Have a reader locate the setup guide, active plan, decision log, food evidence, bug-report route and test command, then trace a food log from UI to persistence. Document unresolved navigation problems. Confirm the public quick start and app still work on phone and desktop. Check exact PR contents, protected Preview and production separately under owner approval.
- **Rollback.** Make each batch independently reversible. If a path or behavior breaks, stop dependent changes. Repair the affected consumer or revert the complete batch including links and configuration through a reviewed change. Recheck the previous known-good state. Never reset unrelated working changes or rewrite Git history.

## Feature order after P2-00

All seven features depend on P2-00 closeout. Independence in this table refers only to dependencies between features. The [local refactoring review](#p2-005-local-refactoring) maps all seven briefs to current code.

| ID | Proposed feature branch | Start condition and impact |
| --- | --- | --- |
| P2-01 | `feature/confirmation-manual-login` | After P2-00 and separate approval, verify callback and session behavior locally. Provider changes conditional. |
| P2-02 | `feature/custom-calorie-target` | Independent of P2-01. Requires a reviewed safety policy and versioned target contract before coding. |
| P2-03 | `feature/log-consumption-date` | Independent of custom mode. Reuse the log command if date validation passes. Test historical targets with every available mode. |
| P2-04 | `feature/meal-groups` | Build on the accepted P2-03 save and edit flow. Add persisted grouping only after data review. |
| P2-05 | `feature/serving-unit-parity` | Can proceed independently. Recheck the latest save, edit and recent-food paths. |
| P2-06 | `feature/filipino-food-batch-02` | Evidence review can be separate. Use stable P2-05 capabilities for new units. Existing supported bases need no new unit work. |
| P2-07 | `feature/home-screen-install` | Independent of catalog work. Retest P2-01 links and privacy across browser and standalone contexts. |

Use one short-lived branch and one PR per approved feature, from synchronized main after its dependencies land. Do not stack unrelated work. If evidence or safety review blocks a feature, record it and ask before changing order. The original planning branch merged through PR #65. Use a separate documentation branch for this amendment only if authorized. Keep reference uploads, deletions, secrets and local artifacts out of every commit.

### P2-01 — Confirm the account, then return to login

**Current path.** `js/auth/auth-service.js` creates `?auth=confirm` and `?auth=recovery` URLs. `js/services/supabase-client.js` enables URL session detection. The startup and event paths in `js/auth/auth-controller.js` can activate the private app immediately. A query flag or an existing session alone cannot establish that this confirmation succeeded.

1. Trace the local confirmation email, redirect, callback errors, session persistence and event order on cold start, reload and a second tab. Record sanitized outcomes only. Check same-browser and different-browser behavior. Inspect recovery separately. Stop for contract review if the client cannot distinguish a fresh verified confirmation from an unrelated session.
2. Propose an explicit confirmation handling state before private initialization. Coordinate `auth-routes.js`, `auth-state.js`, controller, service, `auth-ui.js`, `js/main.js`, `index.html` and auth styles. Consume callback material once and clean sensitive URL fields. Suppress premature session restoration, onboarding and navigation until resolved. Preserve normal login and recovery.
3. Isolate confirmation from existing signed-in users. End only a session attributable to this confirmation, verify the resulting signed-out state and avoid global logout. If isolation cannot be guaranteed, stop and review an isolated exchange or provider/template change before implementation. Never silently switch accounts. A failed cleanup must block private rendering and show an actionable error.
4. Show **Account confirmed** and **Return to login** on verified success. Move focus to the heading, announce the state and open a clean login form on request. A fresh login continues to onboarding or Today as appropriate. Expired, reused, malformed or unverifiable callbacks get a safe retry path without false success.

**Acceptance.** Extend auth foundation/service/controller tests and local mail integration. Cover valid confirmation, replay, forged route alone, stale session, another signed-in account, delayed sign-in events, failed cleanup, back/refresh, multi-tab, manual login and password recovery. Verify no private content or data fetch before login, no callback secrets in logs, and no unrelated session loss. Owner checks genuine confirmation and recovery with disposable accounts only after hosted review approval. No schema change expected. Roll back client and any separately approved provider settings together.

### P2-02 — Custom daily calorie target

**Decision before code.** Investigate the reported mismatch using synthetic profiles and the [existing methodology](../product/V2_LOSE_GAIN_TARGET_PLAN.md). Separate an owner-entered calorie preference from Maintain, Lose or Gain. Do not reinterpret one user's observation as a formula correction. Review eligible populations, exclusions, numerical limits, precision, warnings, disallowed combinations, conflicting goal directions and handling of later profile changes. Document evidence and obtain explicit approval for the policy and data contract. No numerical thresholds are assumed here.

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
2. Reuse `js/serving-options.js` for offered units. Align `js/analysis.js`, `js/input-parser.js`, `js/app.js`, `js/ui.js`, `js/count-reference.js`, `js/serving-converter.js` and `js/nutrition-calculator.js` around one supported-unit decision per food. Give both entry paths consistent choices after identification and a recovery path for invalid input. Keep entered text, preparation, quantity and focus where valid. Define increments and allowable fractions per unit. No silent quantity reinterpretation on switching.
3. Distinguish mass, volume, sourced conversions and native counts. Preserve Shanghai pieces/servings, descriptors, unavailable nutrients and explicit zeros. Never assume a universal cup or piece weight. Existing log edits retain original evidence. A new stored unit or snapshot format needs its own compatibility, RPC and migration review.

**Acceptance.** Compare both paths for every supported unit and representative unsupported combinations. Check raw results, rounding, recalculation, increment/decrement, ambiguity, missing amounts, re-edit and saved snapshots. Include rice, milk, banana varieties, okra and all three Shanghai/related choices. Require no silent fallback and no unexplained changes to existing fixtures.

### P2-06 — Evidence-backed food expansion

1. Use the existing owner requests and [catalog plan](../catalog/V2_FOOD_CATALOG_PLAN.md), [source matrix](../catalog/V2_FOOD_SOURCE_MATRIX.md) and [contribution rules](../../CONTRIBUTING.md). This batch does not require F10. Review the exact munggo with kalabasa, shrimp flesh and okra first. Record any extra ingredients, preparation, source access, attribution rights, edible weights, oil, retained broth, yield and serving evidence. Preserve separate ingredients and existing shrimp soup. Do not duplicate R077.
2. Present a source matrix and reproducible worksheet for owner review before editing records. Separate direct composition data, clearly attributed published estimates and derived recipes. A complete supported batch and documented portions can justify equal servings. Count alone cannot establish grams. Reject incomplete energy subtotals and arbitrary substitutions. Keep the exact dish unsupported when evidence is insufficient.
3. After approval, update `data/foods.js`, source metadata, dataset version, aliases, `js/food-search.js` where needed, [food catalog](../catalog/FOOD_CATALOG.md), tests, request status and guide examples. Preserve stable IDs and older saved snapshots. Keep meaningful exclusions and preparation qualifiers. No provider import or new estimate engine without separate review.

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
4. **Data and auth review.** For applicable changes use disposable local Supabase and synthetic users. Verify local-only configuration before running `npm.cmd run test:auth:local`, `npm.cmd run test:migrations:local`, `npm.cmd run test:db` and applicable local security suites. Validate migrations from empty and upgrade fixtures, previous clients, anonymous/owner/other-user access, constrained writes, replay, old snapshots and rollback. Never edit applied migrations. Update [contracts](../engineering/V2_DATA_CONTRACTS.md), [test guidance](../engineering/TESTING.md) and methodology records only when the approved behavior changes.
5. **Hosted safety.** Preview and production share Supabase under ADR 053. Apply mandatory migration safeguards to every hosted change. Keep risky exercises local. Verify a separate staging project before F10.
6. **Owner review.** Provide local commands and a short acceptance checklist. After explicit authorization, make scoped commits, push for a draft PR, verify CI and the exact protected Preview, check production remains unchanged and provide the copyable review link. Use disposable owned accounts. Never publish personal data, credentials or links containing tokens.
7. **Release.** Record staging feedback. Obtain separate production approval. Recheck current head, main, required checks, review threads and deployment. Merge only when clear. Verify deployed source, public configuration, routes and relevant smoke checks, synchronize main, request human confirmation for private workflows, and record evidence and unresolved issues. If a regression occurs, halt rollout, use the reviewed compatible build or forward repair and verify data preservation. No destructive rollback by default.

## Progress and handoff

Use the matching final checklists in [V2_PLAN.md](V2_PLAN.md#current-overall-progress-checklist---through-community-testing) and [V2_STATUS.md](V2_STATUS.md#current-overall-progress-checklist---through-community-testing). For each feature record scope approval, local results, hosted decisions, PR/Preview acceptance, production verification and owner acceptance separately. A design, PR or passing build alone does not close a feature.

After Phase 2, review deferred or blocked items and Phase 3 operational readiness. Keep F10 in Phase 4 until explicitly resumed. Revalidate the published guide against the then-current interface first. Active community security testing remains separately gated by isolation and written scope. Phase 5 release consolidation needs its own version and freeze decision.

**P2-00.1 accepted.** The local audit of main at `7d3c99b` covered 293 tracked paths, including 60 proposed documentation moves. Baseline checks passed for 84 catalog records, 559 Node tests, build, dependency audit and scanner. Chrome, Edge and Firefox passed the DOM fixture. WebKit passed one of three runs. The audit packet remains outside the repository.

**P2-00.2 guidance approved locally.** The approved branch is `maintenance/contributor-guidance`. See [verification instructions](../engineering/TESTING.md#p2-002-regression-protection) for coverage and local limitations. Exclude the pre-existing tracked reference deletion and private uploads from publication. Local `npm run check` passed with a warning for that deletion. All 84 foods validated, 566 Node tests passed (7 new, 0 failures or skips), Vite built, npm audit reported zero vulnerabilities and the scanner passed for 323 files. These are the initial guidance results before the WebKit follow-up.

**WebKit follow-up approved locally.** In the original trace, pointer-down hit Height at scroll position 198. Focus moved to the private shell, the page scrolled to 502 and click landed on the panel. The new deterministic test reproduced a 1,228 px jump at 320 × 480 with 150% text before the correction. The [focus guard](../../js/navigation/navigation-view.js) now skips the private shell and Analyze container. Descendant controls retain clearance.

The [mobile fixture](../../tests/integration/mobile-review.mjs) passed on WebKit, Chrome, Edge, Firefox, then WebKit twice more. It checks stable shell focus, offscreen control visibility, single-click editor opening, Escape, weight and height editing, pending edits and Back. Local Supabase preparation initially failed during Docker startup. After retry, the isolated review server started and all 279 pgTAP tests across 13 files passed. The final `npm run check` passed again with 566 tests, 84 foods, successful build and security checks, and the existing local reference warning. The local page and corrected module both returned HTTP 200. The DOM fixture uses simulated sessions. Physical Safari, the separate full authenticated browser journey and hosted review remain unverified in this step.

**Staging acceptance.** The owner passed the protected Preview of PR #66 at `570562c` and authorized production publication after fresh checks. The clean clone passed `npm run check` with 566 Node tests, 84 catalog records, build, audit and scanner. All five PR checks passed on the reviewed source. The Preview bundle included the focus correction. Device and browser details were not reported.

**P2-00.2 production accepted.** PR #66 passed all five checks at `07930b6` and merged at `97e05d4`. The production bundle contained the corrected focus guard. Public routes, legacy redirect, mobile landing page and post-merge Security CI and CodeQL passed. Main was synchronized and the owner confirmed production checks.

**P2-00.3 local candidate.** The [index and former paths](../README.md#former-root-paths) cover the approved 60 moves in eight groups. Keep root entry points and nearby component notes in place. The F1 catalog test reads the relocated evidence table. The Shanghai fixture references its relocated approval record. The checker verifies the index, paths and synchronized tracker sections. Original research exports, dated quotations and historical filenames remain evidence of their own revisions. The three local Shanghai images remain private.

**Local verification.** A temporary clean checkout identified 60 renames, one new index and no removals. The path checker, 566 Node tests, validation of 84 catalog records, Vite build, npm audit and security scan passed. The working copy retains a pre-existing local deletion of the UI reference list. It remains tracked in the publication candidate. No application, database or hosted behavior changed.

**Staging acceptance.** The owner accepted the documentation and protected Preview at `9f13ee9` on PR #67. All five checks passed. GitHub rendered 68 reviewed pages with 589 local links, 36 heading references and all 60 relocated documents accessible from the index. No broken links were detected in that check. External bookmarks to former root filenames still need updating.

**P2-00.3 production accepted.** PR #67 merged at `dedeea3` after five passing checks. Production and the default branch were verified, including 68 GitHub-rendered pages, 587 internal links, 34 heading references and 60 register destinations. Main was synchronized and the owner confirmed production checks.

### P2-00.4 layout and naming

The local branch is `maintenance/repository-layout`. The audit covered all 297 tracked paths at `dedeea3`. The 71 Markdown files retain the previous phase's navigation and discovery conventions. The other 226 paths are accounted for below.

| Area | Paths | Decision and reason |
|---|---:|---|
| Root | 9 | Retain package, lock, environment template, ignores, runtime pin, HTML and build/deployment entry points. Update the favicon URL. |
| GitHub | 6 | Preserve workflow, Dependabot and issue template names. Public report links use exact filenames. |
| Assets | 8 | Rename the two brand PNGs as a pair. Retain icon paths, placeholders and historical references. Exclude private uploads. |
| CSS | 14 | Retain existing names and cascade order. Change only the logo paths in main and mobile styles. |
| JavaScript | 62 | Retain domain folders and stable module imports. Separate logic review belongs to P2-00.5. |
| Food data | 17 | Keep the public catalog entry, source groups, validator and identifiers stable. |
| Prototypes and public | 7 | Preserve the foundations build input, prototype URLs and prepaint appearance script. |
| Scripts | 5 | Keep existing npm commands. Include new brand paths in pre-staging checks without scanning private reference uploads. |
| Supabase | 28 | Keep project configuration, Edge Function entry points, applied migrations and database test conventions unchanged. |
| Tests | 70 | Keep runner discovery, historical phase names and evidence fixture paths. Exercise logo and favicon loading in the mobile fixture. |

No directory moves are justified by this inventory. Existing domain names identify their owners. A general rename would introduce import and deployment churn without improving navigation.

| Previous path | Current path | Role |
|---|---|---|
| `assets/brand/caloriecheck-logo.png` | [caloriecheck-logo-light.png](../../assets/brand/caloriecheck-logo-light.png) | Light, System with light preference, and the favicon in all modes |
| `assets/brand/CalorieCheck Sprout Logo Recolor.png` | [caloriecheck-logo-dark.png](../../assets/brand/caloriecheck-logo-dark.png) | Dark and System with dark preference |

Both files retain their original bytes. The suffix identifies the background theme. Historical reports keep original filenames. Roll back the pair together with HTML, styles and test expectations if a consumer fails.

**Local verification.** An isolated candidate identified two exact renames and 11 related updates. The path check, 84-food validation, 566 Node tests, production build, npm audit (zero reported vulnerabilities) and 309-file scan passed. Built CSS and favicon references resolve to unchanged PNG bytes. The first Light test used an exact accessible name that excluded the selected checkmark. After matching the pressed state, the full fixture passed Chrome, Edge, Firefox and WebKit. Docker startup needed a retry. The isolated local page and both logos returned HTTP 200 and 279 database assertions passed. The pre-existing local UI reference deletion remains excluded. These local checks exclude physical devices and browser tab caches.

**Staging acceptance.** The owner passed PR #68 at `a6330f5`. All five checks passed. Preview HTML and CSS referenced the light favicon and correct theme assets. Both downloaded PNGs matched the approved files byte for byte. All five gates passed again at `0d82fe5`. PR #68 merged at `1824561`. Production served the expected HTML, styles, script and byte-identical PNGs. Main synchronized and the owner confirmed production.

### P2-00.5 local refactoring

The owner approved local changes for staging and PR review on `refactor/shared-rules` from `1824561`. The owner subsequently approved publication after verification. P2-00.6 remains pending.

| Feature | Ownership after refactoring |
| --- | --- |
| P2-01 Confirmation | Callback routing and session teardown stay in `js/auth/`. No login behavior changes. |
| P2-02 Custom targets | Profile and Settings still share the profile target command. Energy equations and target history remain separate from log rows. |
| P2-03 Consumption date | [Date formatting](../../js/local-date.js) shares calendar parts only. Daily validation still returns null on failure. The log mapper requires a profile zone and reports invalid zones. The controller owns the injected clock and retry identity. |
| P2-04 Meal groups | [Log mapping](../../js/logs/log-row.js) projects existing snapshots. Update the dashboard column list and save adapter together for future fields. Daily and weekly queries remain independent. |
| P2-05 Serving choices | [Supported units](../../js/serving-options.js) drives the identified-food selector and guidance. Descriptors remain separate. Conversion and discrete quantity validation remain independent. Advanced input parity is future work. |
| P2-06 Food evidence | [Pure analysis](../../js/analysis.js) accepts an injected catalog. `js/app.js` preserves both public exports and owns transitions. No food, portion or source changes. |
| P2-07 Home screen | The Vite entry, theme assets, favicon and browser storage remain unchanged. |

The log controller receives four view operations. Tests cover real and simulated adapters, including responses after a profile change. The readers preserve the distinction between omitted nutrient values (dashboard null, save NaN) and explicit SQL null. Keep live-region announcements local pending screen reader verification as recommended in the audit.

**Local evidence.** The original 566 Node tests passed. Four additional characterization cases passed before extraction. Both public analysis outputs matched the baseline across 387 inputs including names, aliases, unit queries and invalid cases. The final 572 tests passed with no skips. All 84 foods validated, Vite built, npm audit reported zero vulnerabilities and the scanner passed. Chrome, Edge, Firefox and WebKit passed the synthetic mobile fixture.

The isolated Docker stack passed 279 database assertions and 19 security groups. The two security runners used in-memory local configuration and the review database container name for the cascade check. A disposable local SDK account passed sign-in, identity, logout and session clearing. This excludes the legacy screenshot-producing auth journey, hosted email, physical devices and screen readers. No migration changed. Private references and their existing local deletion remain excluded.

**Staging acceptance.** The owner accepted PR #69 at `ae4b558`. All five checks passed, the protected Preview served the reviewed revision and both stylesheets loaded. All gates passed again at `90a04e4`. PR #69 merged at `7249a90`. The production bundle matched the merge revision, assets loaded, main synchronized and the owner confirmed production.

**Separate maintenance finding.** A very large fried rice amount was accepted by the calculator but exceeded the database quantity precision. The existing save error suggested a connection failure. This pre-existing behavior was outside the refactoring release.

### Quantity validation maintenance

The owner approved a separate local correction on `maintenance/quantity-validation` from `7249a90`. [ADR 051](../engineering/V2_DECISIONS.md#v2-adr-051---quantity-validation) records the entered-unit policy. [Local review steps](../engineering/TESTING.md#quantity-validation-maintenance) cover simple and advanced queries, identified-food amount, result adjustment and saved-log edits.

[Quantity rules](../../js/quantity.js) protect conversion, log creation and edits. [Field feedback](../../js/quantity-field.js) preserves the entered amount for correction. The log adapter distinguishes session, numeric range, rejected values and recognizable transport errors. Unknown failures use neutral retry wording. No catalog, nutrient, snapshot, migration, hosted configuration or RPC contract changes. P2-05 still owns broader unit parity.

**Local evidence.** The 572-test baseline grew to 582 passing Node tests with no failures or skips. The 84-food validation, build, dependency audit and scanner passed. The mobile fixture passed Chrome, Edge, Firefox and WebKit, including disabled actions, unit changes, stale-result prevention and corrected values. Docker passed 279 database assertions and 19 security groups using the isolated review stack. The legacy screenshot-based auth journey was updated but not run. Physical devices, assistive technology and hosted testing remain unverified for this candidate.

**Responsive feedback.** Advanced input and the identified-food form give the persistent error its own row beneath Amount and Unit. At narrow phone widths Advanced input stacks the fields. A valid quantity or unit correction clears the error. The shared maximum message states the per-entry limit. The limits and conversion rules remain unchanged.

**Staging acceptance.** The owner accepted quantity validation and responsive feedback on PR #70 at `9dc4b82`. All five checks passed. The protected Preview served the reviewed revision, maximum message, full-width error row and stylesheets. PR #70 merged at `929d93c`. Owner production review passed after refreshing.

### Deployment update maintenance

Owner approved the local implementation and revised design on 2026-12-24. Use [the operator and review guide](../releases/DEPLOYMENT_UPDATES.md) and [ADR 052](../engineering/V2_DECISIONS.md#v2-adr-052---manual-release-notices). [ADR 053](../engineering/V2_DECISIONS.md#v2-adr-053---shared-project-release-isolation) updates isolation. The owner accepted the shared architecture locally on 2026-12-28. Review the [Auth and retry corrections](../engineering/TESTING.md#authentication-and-deletion-retry-maintenance) before publication. Publication, configuration, migration and announcement require separate approval. A notification center and Web Push remain deferred independently.
