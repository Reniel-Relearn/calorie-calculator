# CalorieCheck Version 2 — Complete Phase Plan

## Phase 2 — User requests, 2026-12-28

**Next action:** Review the [PR #76 preparation evidence](../releases/PR76_INFRASTRUCTURE_PREFLIGHT.md): protected metadata access implemented locally; established staging alias reassignment prepared; fresh backup and repeated migration verification recorded there. Owner approved separate commits and pushing this preparation for PR review with hosted notices disabled. Verify the new PR checks, then stop before hosted changes. Complete portable off-device recovery evidence before hosted migration approval. P2-00.6 remains pending and F10 deferred.

The owner moved community testing behind the user-requested work. Use the [final checklist](#current-overall-progress-checklist---through-community-testing) for live status. Earlier sequence notes describe historical approvals. No new version has started.

**Current authority:** Local notification approved. Shared architecture approved locally. Regression maintenance authorized locally only. No commits, pushes, hosted changes or live announcements.

## 13b — Public tester guide refresh, 2026-12-23

PR #63 shipped at `330bde9` and passed owner production review. The [six-step guide](../../README.md#public-tester-quick-start) passed local and staging review and was published through PR #64. See [13b evidence](../catalog/V2_F9_TESTER_GUIDE_REVIEW.md) and the [current checklist](#current-overall-progress-checklist---through-community-testing) at the end of this plan.

## Historical Post-Freeze Follow-up - 2026-12-18

Version 2 remains COMPLETE / FROZEN within its original scope at `f6292f1fa77358e9629def8309fa5644e428638c`; separately approved catalog release PR #12 is verified on main at `359f0b06674e313fdcda61541752997b8eed21e9`. The catalog branch has imported frozen main with all conflicts resolved; F2/F3 add the catalog foundation and approved foods; F4 adds scoped matching verification/fixes on top. The synchronization merge is committed as 3327915; staging-only publication and F5 owner acceptance are complete; the owner subsequently approved production closeout and it passed. [Freeze evidence](../releases/V2_P14_FREEZE.md) remains authoritative for the released scope. [F1 source revalidation](../catalog/V2_F1_SOURCE_REVALIDATION.md) records the proposed catalog pool and evidence limits.


**Historical execution order:** F5 local verification passed -> approved commit/push, Preview verification and owner staging acceptance passed -> separately approved catalog release -> V2-F6 domain correction (DONE / owner-accepted) -> V2-F7 request/email/issue intake (DONE / owner-accepted; documentation closeout published through PR #51) -> priority Auth email delivery maintenance (DONE / owner-accepted; free Gmail retained) -> 81-food reconciliation and separate Shanghai contract/estimate review -> V2-F8 community contributions -> V2-F9 public tester preparation -> four-tab redesign and acceptance -> guide refresh -> V2-F10 owner sharing and triage.

The executable catalog details, delivery gates and planned file manifest are in [V2_FOOD_CATALOG_PLAN.md](../catalog/V2_FOOD_CATALOG_PLAN.md). The source inventory/correspondence is in [V2_FOOD_SOURCE_MATRIX.md](../catalog/V2_FOOD_SOURCE_MATRIX.md); actual progress and next authorization are in [V2_STATUS.md](V2_STATUS.md).

| Work | Status / acceptance boundary |
| --- | --- |
| Catalog planning reconciliation | APPROVED; all candidates/client requests preserved; current source/method review recorded |
| Branch synchronization and F1 evidence refresh | SYNCHRONIZED IN 3327915; no unresolved conflicts. F1 76-total pool, five deferrals and evidence limits OWNER-APPROVED; direct origin access remains unverified |
| F2-F5 first catalog release | F1-F5 DONE / OWNER-ACCEPTED. 76 records released on verified Production through PR #12; owner public smoke passed by human report on 2026-12-17 |
| V2-F6 domain correction | DONE / OWNER-ACCEPTED 2026-12-17; actual redirect/callback/asset/Preview checks and owner final public checklist passed; PR #49 checked closeout publication authorized. See V2_F6_CLOSEOUT.md |
| Request intake and issues | F7 DONE / OWNER-ACCEPTED 2026-12-17. PR #50 release and technical checks passed; owner accepted the final public/native-form checklist. Documentation closeout publication pending; no submission backend |
| Priority Auth email delivery maintenance | DONE / OWNER PRODUCTION-ACCEPTED at 945cbdc on 2026-12-18. Gmail retained with Spam-placement limitation; local documentation closeout pending. See AUTH_EMAIL_DELIVERY_INCIDENT.md |
| Community PR contributions | PROPOSED; stable data schema, contribution documentation, source evidence, validation and maintainer review; no single-file native PR permission or automatic merge |
| Community tester preparation, invitation and triage | PROPOSED; user-friendly README, functional/usability checklist, issue/private-security reporting and owner-approved sharing scope; active penetration testing requires a separate isolated environment and authorization |

The phase specifications below now come from frozen main, including completed design, Lose/Gain and P10-P14 evidence. The current follow-up, F1 report and catalog plan control the separately authorized catalog preparation. Completed release phases are not reopened.

This plan is executable without a new detailed prompt. After human review of a completed phase, the instruction **“Proceed with the next V2 phase.”** authorizes Codex to read the control documents and execute only the next unfinished phase.

## Historical execution checkpoint - 2026-12-15

- V2-P10 is DONE: local/technical staging verification passed; hosted checklist accepted by the user for `a6a5bb5`.
- Post-P10 Turnstile layout and Today-navigation chores are DONE: user confirmed staging acceptance for `be1522d`. Implementation commits are `36c8b01` and `5c441ef`; all five PR checks and Ready preview smoke passed.
- V2-P11 DONE: user accepted staging `dc191c8` on 2026-12-12; iPhone unavailable, no physical-device pass claimed. Acceptance documentation is committed as `2a05312`.
- V2-P12 DONE - PRODUCTION ACCEPTED 2026-12-15. PR #14 merged as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4` after five checks passed at approved head `dfbae29`; Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` serves canonical `https://caloriecheck.vercel.app/` and the retained old address. Post-merge Security CI/CodeQL, production/backend/alias checks and bounded anonymous responsive checks passed. Fresh function v5/JWT/source equality supersedes earlier v4 labels; no release redeploy. The owner then reported `All final production checks passed` for the five-check final public-site checklist, completing H5 with human-reported email/CAPTCHA/signed-in/core/deletion acceptance and controlled cleanup. Separate staging remains a pending ADR-037 follow-up. P13 initially passed after the transient hosted-maintenance gap cleared, then reopened for the supplemental security audit and phone feedback. UI staging acceptance, approved hosted constraint application and owner-reported post-migration acceptance passed. PR #43 merged as `2832ba4`; exact-source production verification and main Security CI/CodeQL passed on 2026-12-16. P13 is DONE / READY FOR FREEZE; see `V2_P13_CLOSEOUT.md`. P14 is DONE; Version 2 COMPLETE / FROZEN, with no next implementation phase. See `V2_P14_FREEZE.md` and [P12 release evidence](../releases/V2_P12_RELEASE_VERIFICATION.md).
- Operational evidence and residual limits: [V2_STATUS.md](V2_STATUS.md), [V2_P10_SECURITY_VERIFICATION.md](../security/V2_P10_SECURITY_VERIFICATION.md).

## Frozen program - 2026-12-16

Version 2 COMPLETE / FROZEN on 2026-12-16. PR #44 merged as `e18bb35902b40f7aac7c609939dffe6486c45816` after five exact-head checks passed. That exact source is verified on READY Production `dpl_GK5KWrLq7M37cwbh5GU4NiTxh8kd` at both public addresses; main Security CI/CodeQL and fresh local checks pass. V2-P14 is DONE; the owner approved freeze documentation publication through the checked PR workflow on 2026-12-16. No tag or later implementation is authorized. See [freeze record](../releases/V2_P14_FREEZE.md). No next implementation phase is assigned.

## Phase Execution Rules

For every phase:

1. Read `AGENTS.md`, `V2_MASTER_SPEC.md`, this plan, `V2_STATUS.md`, `V2_DECISIONS.md`, and relevant `V2_RESEARCH.md` entries.
2. Confirm the frozen V1 baseline and inspect current git status before changes.
3. Perform only the active phase and its necessary fixes/documentation.
4. Use current official documentation for time-sensitive provider or scientific behavior.
5. Build security, privacy, mobile usability, and accessibility into the phase.
6. Run all required tests and fix failures within scope.
7. Mark the phase `DONE` only when every acceptance criterion passes.
8. Update `V2_STATUS.md`, applicable V2 documents, and existing documents only when facts changed.
9. Inspect the final diff and git status; do not commit, push, tag, merge, or create a branch.
10. Report results, recommend the listed commit message (adjusted only if the actual scope differs), identify the next phase, and stop for review.

A phase with an unmet mandatory external action or acceptance criterion is `BLOCKED — USER ACTION REQUIRED`, never `DONE`.

---

## V2-P0 — Master Planning and Architecture

**Status:** DONE  
**Objective:** Establish the source-backed Version 2 product, architecture, decisions, and complete autonomous phase roadmap without production implementation.  
**Why this phase exists:** Authentication, personal data, energy estimates, and deployment require decisions before code or provider resources are created.  
**Dependencies:** Frozen Version 1 and explicit user approval to plan Version 2.  
**Files likely involved:** `V2_MASTER_SPEC.md`, `V2_PLAN.md`, `V2_STATUS.md`, `V2_DECISIONS.md`, `V2_RESEARCH.md`, `AGENTS.md`, `PROJECT.md`, `ROADMAP.md`, `README.md`.  
**Exact implementation scope:** Audit V1; research energy methods, backend/auth, RLS, build tooling, hosting, timezones, and deletion; define the product/data/security/deployment architecture; create all V2 control documents; revise project status documents.  
**Explicit non-goals:** No SDK install, build conversion, UI, database, provider project, migration, target engine, or deployment.  
**Required research:** National Academies 2023 DRI for Energy; NIH/NIDDK dynamic weight model; current Supabase, Firebase, Vite, Vercel, Netlify, Cloudflare Pages, PostgreSQL, and browser timezone documentation.  
**Required tests:** Documentation completeness; internal link/file checks; cross-document status and decision consistency; git diff/status; proof no runtime source was modified.  
**Acceptance criteria:** All five V2 documents exist; every requested scope area and phase field is present; backend, host, build, snapshot, history, timezone, week, privacy, and RLS decisions are recorded; scientific uncertainty is explicit; `V2_STATUS.md` points to V2-P1; no V2 production code exists.  
**Documentation updates:** This phase creates the V2 documentation set and updates `AGENTS.md`, `PROJECT.md`, `ROADMAP.md`, and `README.md`.  
**External/user actions:** Review the plan; optionally commit and push after review.  
**Stop conditions:** A required authoritative source cannot be accessed, the V1 baseline is not actually frozen/clean, or a planning contradiction cannot be resolved without user direction.  
**Recommended commit message:** `Plan CalorieCheck Version 2 architecture`

---

## V2-P1 — Development Platform and Staging Foundation

**Status:** DONE
**Objective:** Convert the development workflow to Vite, establish reproducible local tooling, configure Supabase/Vercel environment boundaries, and publish a safe staging baseline that preserves V1 behavior.  
**Why this phase exists:** Auth and persistence need dependency management, environment configuration, redirects, migrations, and an early real HTTPS origin.  
**Dependencies:** V2-P0; supported Node/npm; human access to Supabase, Vercel, and the Git repository.  
**Files likely involved:** `package.json`, lockfile, `.gitignore`, `.env.example`, `index.html`, existing asset/module paths, `vite.config.js` only if necessary, `js/config/*`, `js/services/supabase-client.js`, `supabase/config.toml`, `README.md`, V2 documents.  
**Exact implementation scope:** Recheck current Vite/Supabase requirements; add pinned Vite, Supabase JS, and Supabase CLI tooling; add `dev`, `build`, `preview`, and test/check scripts; preserve the V1 entry point and module boundaries; add fail-fast validation for the public Supabase URL/publishable key; initialize version-controlled Supabase local configuration without tables; ensure `.env.local` and provider metadata are ignored; document public versus privileged values; create a staging Supabase project and staging Vercel project; configure staging public values and auth Site/redirect URLs; deploy the unchanged V1 experience as a Vite build to staging. Use synthetic test data only.  
**Explicit non-goals:** No auth screens, user tables, RLS policies, onboarding, logging, dashboard, production project, or target formula.  
**Required research:** Current Node/Vite compatibility, Supabase CLI installation, current publishable-key terminology, Vercel Vite settings, preview/staging URL behavior, and current plan/usage terms.  
**Required tests:** Clean install; local dev server; production build; local preview; existing V1 calculator regression; missing/malformed public config failure; asset/import integrity; built-bundle scan for unexpected secrets; staging HTTPS load on phone and desktop; console/network error check.  
**Acceptance criteria:** A fresh checkout can install and build; V1 behavior and UI remain intact; environment placeholders are documented; no privileged value is in the repo or bundle; local Supabase config is reproducible; the staging URL loads the Vite build over HTTPS; staging points only to the staging Supabase project; production is untouched.  
**Documentation updates:** README setup/build/staging instructions, `.env.example`, `V2_STATUS.md`, and decision/research notes only if provider facts changed.  
**External/user actions:** Create or authorize the staging Supabase and Vercel projects; connect the repository; enter the actual Supabase URL and publishable key in local/Vercel environment settings; configure the stated staging auth URLs. Codex must provide exact dashboard steps and must not request or expose a secret key.  
**Stop conditions:** Required accounts/permissions are unavailable; staging values or URL do not exist; the build changes V1 behavior; a secret appears in source/bundle; provider terms do not fit intended use. Record a precise blocker after completing all local work.  
**Recommended commit message:** `Establish V2 Vite and staging foundation`

---

## V2-P2 — Authentication and Persistent Session Foundation

**Status:** DONE
**Objective:** Implement complete email/password authentication and the protected application boundary on local and staging environments.  
**Why this phase exists:** Every later profile and log operation needs a trustworthy authenticated identity and predictable session lifecycle.  
**Dependencies:** V2-P1 staging origin and Supabase client configuration.  
**Files likely involved:** `index.html`, `js/app.js`, `js/state.js`, `js/auth/*`, `js/navigation/*`, `js/services/supabase-client.js`, `js/ui.js` or new view modules, CSS modules, auth callback routing/config, tests, V2 docs.  
**Exact implementation scope:** Add accessible signup, email-verification-pending, login, forgot-password, update-password, signed-out, session-checking, and authenticated-shell states; implement signup/login/logout/reset through Supabase Auth; restore sessions before rendering protected content; listen for auth state changes; sanitize provider errors into useful messages; configure and validate allow-listed local/staging redirects; require remote email confirmation; direct an authenticated user without a profile to a temporary onboarding-required state; retain the V1 calculator behind the authenticated shell without redesign. Prevent open redirects and duplicate form submission.  
**Explicit non-goals:** No social login, public calculator mode, profile form, database tables, target calculation, food logging, dashboard totals, account deletion, or production SMTP.  
**Required research:** Current Supabase JS Auth APIs and event semantics, password policy options, confirmation/reset flows, session persistence, redirect configuration, and enumeration-resistant messaging.  
**Required tests:** Signup validation; existing/new email responses; required confirmation; valid/invalid login; logout; refresh session restoration; expired/revoked session; reset request and update; wrong/expired recovery link; direct protected-route visit; keyboard/focus/error announcement; local Mailpit and real staging email flow; V1 regression after auth.  
**Acceptance criteria:** All required auth flows work locally and on staging; private shell does not flash before session resolution; signed-out/expired users cannot use protected views; refresh restores a valid session; logout clears private state; errors expose no token or stack; primary forms work on mobile and by keyboard.  
**Documentation updates:** Auth setup/redirect instructions in README or an appropriate V2 document, test evidence in `V2_STATUS.md`, research/decision updates if the provider behavior differs.  
**External/user actions:** Confirm staging email receipt; configure staging Site URL and exact redirect paths; adjust provider password/email settings if instructed. Production SMTP remains deferred.  
**Stop conditions:** Email flow or redirect cannot be configured; session restoration is unreliable; protected content is reachable signed out; auth secrets/tokens leak.  
**Recommended commit message:** `Implement V2 email authentication foundation`

---

## V2-P3 — Database Schema, Migrations, and Row-Level Authorization

**Status:** DONE
**Objective:** Create reproducible private-data tables, constraints, indexes, grants, RLS policies, and explicit allow/deny tests.  
**Why this phase exists:** UI work must not precede database-enforced ownership and historical integrity.  
**Dependencies:** V2-P1 local/staging Supabase tooling; V2-P2 authenticated test identities.  
**Files likely involved:** `supabase/migrations/*.sql`, `supabase/tests/*.sql`, `supabase/seed.sql` for synthetic local data only, optional database type/schema documentation, `V2_DECISIONS.md`, `V2_STATUS.md`.  
**Exact implementation scope:** Implement `profiles`, `calorie_targets`, and `food_logs` from the master spec; use canonical units, nullable nutrient fields, sanitized JSON snapshots, `timestamptz`, IANA timezone fields, stable `local_date`, audit timestamps, UUID keys, checks, foreign keys, cascade deletion, owner/date and effective-target indexes, and a one-current-target invariant. Revoke broad defaults; grant only needed operations to `authenticated`; enable RLS; add separate owner policies for SELECT/INSERT/UPDATE/DELETE as needed; give `anon` no private-table access. Add safe updated-at behavior if justified. Apply from a clean local reset, then staging through reviewed migration commands.  
**Explicit non-goals:** No UI, profile persistence service, target formula, dashboard query module, real user seed, summary table, production database, or privileged account deletion function.  
**Required research:** Current Supabase migrations, grants, RLS, `auth.uid()`, pgTAP/test helpers, managed auth foreign-key guidance, JSON constraints, and PostgreSQL timezone/index behavior.  
**Required tests:** Clean `supabase db reset`; schema/constraint/index tests; User A own-row allow tests for every granted operation; User A → User B deny tests; unauthenticated deny tests; ownership reassignment denial; invalid units/amounts/nutrients/time ranges rejection; one-current-target invariant; cascade deletion in a safe local transaction; migration dry-run/staging verification.  
**Acceptance criteria:** Migrations reproduce the schema; all private tables have least-privilege grants and RLS; every allow and deny test passes; invalid/history-breaking data is rejected; no dashboard-only security assumption exists; staging migration history matches repository files.  
**Documentation updates:** Data dictionary/policy notes in V2 docs as needed; `V2_STATUS.md`; decisions only if the implemented schema differs materially.  
**External/user actions:** Authorize/link the staging Supabase project and allow migration application after Codex shows the dry-run plan. No production action.  
**Stop conditions:** Any cross-user or anonymous access succeeds; migration reset is not reproducible; schema requires an unresolved scientific field; staging differs from reviewed migrations.  
**Recommended commit message:** `Add V2 schema migrations and RLS policies`

---

## V2-P4 — Evidence-Based Energy Target Engine

**Status:** DONE
**Objective:** Finish the scientific gate and implement a pure, versioned, deterministic target engine with authoritative reference tests.  
**Why this phase exists:** Personal targets are high-impact calculations and must be validated separately from forms, persistence, and rendering.  
**Dependencies:** V2-P0 scientific direction; V2-P1 test/build tooling. Database schema may exist but the engine cannot depend on it.  
**Files likely involved:** `js/targets/*`, pure validation/unit conversion modules, reference fixtures/tests, `V2_RESEARCH.md`, `V2_DECISIONS.md`, `V2_MASTER_SPEC.md` if the research gate changes scope.  
**Exact implementation scope:** Re-verify and transcribe National Academies equations for age 18–18.99 and 19+, activity categories, units, boundaries, and precision; define structured eligibility/success/error output; implement maintenance EER as a pure function; preserve full precision internally and define presentation rounding outside the core. Research and prototype the published NIDDK/Hall model independently; determine required goal weight/timeframe inputs, supported domains, license boundary, reference vectors, and whether loss and gain can be accepted. Implement goal-specific code only for methods that pass. Return explicit unavailable outcomes otherwise. Record methodology IDs/versions and assumptions.  
**Explicit non-goals:** No onboarding UI, profile/database writes, arbitrary deficit/surplus, goal recommendation, medical advice, pregnancy adjustment, dashboard, or LLM calculation.  
**Required research:** Primary National Academies tables/application guidance; NIDDK research page, Hall appendix/paper, public-tool eligibility, licensing, model domains, loss/gain evidence, and independently reproducible expected values.  
**Required tests:** Authoritative reference cases for every sex/PAL/age branch; exact tests immediately below/at/above age 18 and 19; canonical unit and finite-value validation; underage and life-stage exclusions; determinism/non-mutation; methodology metadata; activity mapping; precision/rounding separation; model convergence and invalid-goal tests; independent loss/gain vectors if accepted.  
**Acceptance criteria:** Maintenance output matches verified sources; no adult coefficient is extended below 19; unsupported categories return unavailable; no fixed ±500 rule exists; every enabled weight-change method has primary-source justification and independent vectors; uncertain gain remains unavailable; decisions/spec are updated with the final supported goal set.  
**Documentation updates:** Final scientific findings and source access dates in `V2_RESEARCH.md`; promote or reject V2-ADR-011 in `V2_DECISIONS.md`; update spec/plan/status only for evidence-driven scope changes.  
**External/user actions:** If loss or gain cannot meet the gate, review the evidence and approve the documented scope choice before the phase can be marked done.  
**Stop conditions:** Coefficients or reference outputs cannot be independently verified; model/license applicability is unclear; a required goal remains scientifically unsupported without user-approved scope adjustment; outputs are non-finite or unsafe to present.  
**Recommended commit message:** `Implement evidence-based V2 calorie target engine`

---

## V2-P5 — Profile Onboarding, Personal Data, and Target History

**Status:** DONE
**Objective:** Implement mobile-first onboarding and settings-grade profile persistence, then atomically create the first effective calorie target.  
**Why this phase exists:** Authenticated identity becomes useful only after minimized profile inputs produce a transparent, auditable target.  
**Dependencies:** V2-P2 auth, V2-P3 protected schema, V2-P4 accepted engine and goal set.  
**Files likely involved:** `index.html`, `js/profile/*`, `js/targets/*`, `js/services/*`, `js/navigation/*`, `js/ui.js` or view modules, CSS, integration/E2E tests, V2 docs.  
**Exact implementation scope:** Build accessible onboarding for display name, date of birth, equation sex, height, weight, PAL, supported goal, timezone suggestion/correction, and non-persistent life-stage eligibility confirmation; validate client inputs and database constraints; explain source terminology and uncertainty; persist canonical units; call the target engine; atomically insert/update the profile and create the first target history row; route incomplete profiles back to onboarding; show the display-name greeting and target summary in a minimal authenticated home shell; handle target unavailable, network failure, and retry without duplicate target rows.  
**Explicit non-goals:** No food logging, daily/weekly list, full profile editor, account deletion, imperial storage, health-condition collection, or unsupported goal enablement.  
**Required research:** Current Supabase transaction/RPC pattern for atomic profile-plus-target creation, IANA timezone validation, activity wording, and sensitive-field UX.  
**Required tests:** Required/invalid fields; 18/19 birthday boundary; underage; unsupported sex coefficient; life-stage exclusion; canonical conversion if alternate entry is offered; browser timezone fallback/correction; incomplete profile routing; atomic success/rollback; retry idempotence; target snapshot/effective dates; other-user denial; greeting; mobile/keyboard/focus/error behavior.  
**Acceptance criteria:** A verified user completes onboarding and receives an accepted transparent target; only minimized canonical profile data is stored; profile and first target cannot partially persist; target history contains methodology/input snapshot; incomplete or ineligible states are clear; greeting uses display name; RLS remains effective.  
**Documentation updates:** Setup/user-flow notes where useful, final field descriptions, test evidence and phase state.  
**External/user actions:** Use a staging test account to review terminology and complete the real email/onboarding path; no personal real-world data is required.  
**Stop conditions:** Atomicity cannot be guaranteed; unsupported users receive a value; sensitive data is collected without need; target engine and persisted snapshot disagree; RLS denial fails.  
**Recommended commit message:** `Add V2 profile onboarding and target history`

---

## V2-P6 — Calculator to Food Log Integration

**Status:** DONE
**Objective:** Add an explicit, secure persistence path from a V1 `SUCCESS` result to a user-owned historical food-log snapshot.  
**Why this phase exists:** A calculation is not consumption; this phase creates the deliberate boundary without duplicating calculator logic.  
**Dependencies:** V2-P3 food-log schema/RLS; V2-P5 authenticated complete profile/timezone; frozen V1 result contract.  
**Files likely involved:** `js/app.js`, `js/ui.js`, `js/logs/*`, `js/services/*`, result markup/CSS, tests, dataset version metadata, V2 docs.  
**Exact implementation scope:** Define and validate a mapping from the existing successful calculation to the food-log insert command; include food/source/dataset, original and normalized serving, nullable nutrients, reference calculation snapshot, current instant, entry timezone, and derived local date; add **Add to Today's Log** only for authenticated/onboarded `SUCCESS`; require explicit activation; disable while pending; prevent duplicate clicks; persist through an owner-scoped repository; show success and recoverable failure; keep the result available for retry; publish an event/callback for dashboard refresh.  
**Explicit non-goals:** No automatic logging, daily dashboard list, weekly view, log editing/deletion, meal grouping, current-dataset recalculation of history, or offline queue.  
**Required research:** Current insert/return behavior, retry/idempotency options, timezone-to-local-date implementation, and sanitized JSON snapshot size/shape.  
**Required tests:** No write on analyze; exactly one write on explicit action; double-click/race prevention; grams/cups/mL records; missing nutrient null versus zero; source/dataset snapshot; timezone boundary; network retry; expired session; owner ID cannot be spoofed; User B denial; source food/result objects remain unmodified; V1 state and recalculation regressions.  
**Acceptance criteria:** Explicit logging works locally/staging for representative mass, cup, and volume results; analysis alone writes nothing; saved scalars match V1 output; snapshot can reproduce an edit; missing nutrients remain null; failures do not lose the result or create duplicate confirmed entries; cross-user insertion/access is denied.  
**Documentation updates:** Snapshot contract/data dictionary and test evidence; status update.  
**External/user actions:** Exercise staging inserts with synthetic accounts if remote testing is required.  
**Stop conditions:** Any automatic/duplicate write occurs; snapshot lacks enough edit provenance; timezone day is ambiguous; owner can be spoofed; V1 behavior regresses.  
**Recommended commit message:** `Connect V1 results to explicit V2 food logging`

---

## V2-P7 — Daily Calorie Tracker

**Status:** DONE
**Objective:** Present a correct, neutral, mobile-first daily view derived from logs and the target effective for the selected local date.  
**Why this phase exists:** Daily feedback is the primary value of persistent logging.  
**Dependencies:** V2-P5 target history and V2-P6 saved logs.  
**Files likely involved:** `js/dashboard/*`, `js/logs/*`, authenticated home view/UI modules, CSS, query/aggregation tests, V2 docs.  
**Exact implementation scope:** Query only the current user's logs for a selected stable `local_date`; sum calories and available nutrient fields on demand; resolve the applicable target; calculate remaining/above without judgment; display today's summary, macro/supporting totals, and a semantic food list with serving context; add accessible previous/next/today date navigation; refresh after a successful log; implement empty, loading, incomplete-profile, unavailable-target, session-expired, and network-error states. Preserve null-aware nutrient semantics and avoid presenting incomplete nutrient totals as measured zero.  
**Explicit non-goals:** No weekly chart, edit/delete actions, summary table, meal categories, streaks, badges, recommendations, or offline cache.  
**Required research:** PostgreSQL/Supabase date filtering, null aggregate behavior, accessible progress semantics, and neutral language.  
**Required tests:** Multiple entries/totals; empty day; all-null and mixed-null nutrients; explicit zeros; target effective-date selection; remaining/exceeded calculations; local midnight/DST zones; refresh after insert; query failure/retry; signed-out and cross-user isolation; mobile reflow, touch, keyboard, screen-reader labels.  
**Acceptance criteria:** Daily calories and applicable target are exact; remaining/above language is neutral; logged items show useful serving context; null is never converted to zero; every empty/error state is informative; data is private; no horizontal overflow at required sizes.  
**Documentation updates:** Dashboard behavior/aggregation notes and phase test evidence.  
**External/user actions:** Review staging language and layout on a phone-sized device.  
**Stop conditions:** Totals or effective target are wrong; server timezone defines the day; null becomes zero; inaccessible progress/list; private data leak.  
**Recommended commit message:** `Add V2 daily calorie tracker`

---

## V2-P8 — Weekly Dashboard and History

**Status:** DONE

**Objective:** Add an accessible Monday-through-Sunday seven-day view with historical targets and on-demand totals.  
**Why this phase exists:** Users need short-term context without turning the product into a complex fitness platform.  
**Dependencies:** V2-P7 daily aggregation and states; effective target history.  
**Files likely involved:** `js/dashboard/*`, weekly view/UI modules, CSS/SVG if used, queries/tests, V2 docs.  
**Exact implementation scope:** Compute Monday/Sunday boundaries from profile timezone and selected week; query the user's seven local dates; produce one row per date including zero-log days; resolve each day's target; show consumed/target/remaining-or-above and seven-day average intake/target; add previous/next/current-week navigation; implement an optional lightweight native visualization with a semantic table/list equivalent and non-color cues; support no-history, partial-history, unavailable-target, and network states.  
**Explicit non-goals:** No monthly/yearly analytics, prediction, streaks, weight chart, comparison with other users, downloadable report, summary table, or chart library by default.  
**Required research:** Reliable local-date week boundary implementation, accessible SVG/chart patterns if used, and locale-independent date labels while retaining fixed Monday start.  
**Required tests:** Monday/Sunday boundaries; month/year/DST crossings; seven rows including empty days; changing historical targets; average denominator policy; null targets; large/zero totals; textual/visual equivalence; keyboard/screen-reader/non-color/reduced-motion checks; mobile/tablet/desktop reflow; RLS isolation.  
**Acceptance criteria:** Exactly seven correct local dates appear; historical targets are not overwritten by current profile values; average policy is documented and correct; textual information is complete without the chart; chart adds no dependency unless justified; empty/error states work.  
**Documentation updates:** Week/average rules and phase evidence; decisions only if visualization design changes.  
**External/user actions:** Review staging weekly information density and language.  
**Stop conditions:** Week boundaries vary implicitly by server/locale; historic targets are wrong; chart is the only information source; mobile layout becomes unusable.  
**Recommended commit message:** `Add accessible V2 weekly dashboard`

---

## V2-P9 — Profile Settings, Goal Changes, Log Editing, and Account Deletion

**Status:** DONE
**Objective:** Give users full control over editable personal data, goals, logged mistakes, timezone, and account removal while preserving history.  
**Why this phase exists:** Persistent data must be correctable and user-controlled.  
**Dependencies:** V2-P5 profile/targets, V2-P6 snapshots, V2-P7/P8 refresh behavior, accepted V2-P4 goal set.  
**Files likely involved:** `js/profile/*`, `js/targets/*`, `js/logs/*`, settings/edit view modules, Supabase migration/RPC if atomic target replacement needs refinement, `supabase/functions/delete-account/*`, tests, docs.  
**Exact implementation scope:** Add profile/settings screens; update display name independently; for target-affecting fields, validate and atomically close the old target/create a new effective target; explain that timezone changes affect future entries; edit a log's date/time and serving using its captured reference/conversion snapshot, then replace scalar snapshot fields; delete a log with confirmation; refresh daily/weekly totals; implement protected hard account deletion through a server-side function with caller verification, explicit irreversible confirmation, current reauthentication guidance, cascading data removal, and client logout.  
**Explicit non-goals:** No retroactive target rewrite, current-food-data rewrite of old logs, soft-delete history, public profile, data export unless separately approved, or privileged credential in the browser.  
**Required research:** Current Supabase reauthentication/current-password behavior, Edge Function auth and secret handling, admin deletion semantics/JWT expiry, cascade constraints, and atomic target replacement.  
**Required tests:** Name-only update; every target-affecting update; failed atomic update rollback; historical target preservation; timezone change stability; log edit across unit/date boundary; null nutrients; delete/cancel; totals refresh; cross-user update/delete denial; account deletion/cascade/session cleanup; invalid/expired caller; no server secret in bundle/log.  
**Acceptance criteria:** Settings persist valid canonical data; target changes create one new current history row; history stays interpretable; edits use captured provenance; delete updates dashboards; only owners can mutate; account deletion removes auth/application rows through server code and clears the session.  
**Documentation updates:** User data/deletion behavior, function deployment/config instructions, privacy notes, test evidence, status.  
**External/user actions:** Configure the server function's privileged environment in Supabase without sharing it; deploy the function to staging; execute a disposable staging-account deletion test.  
**Stop conditions:** Any history is silently rewritten; edit uses mutable current food data; cross-user mutation succeeds; account deletion needs a browser secret or leaves owned rows; reauthentication requirement cannot be resolved safely.  
**Recommended commit message:** `Add V2 settings log corrections and account deletion`

---

## Scheduled Design Revision Program — Mandatory Before V2-P10

### V2-S0 — Public Exposure Security Hardening

**Status:** DONE — VERIFIED 2026-10-21

V2-S0 was inserted before the design program after V2-P9 because the staging application is publicly reachable. Its approved executable specification is `V2_PUBLIC_SECURITY_HARDENING_PLAN.md`. Repository controls, free provider configuration, migration and Edge Function deployment, protected pull-request checks, production deployment, and the bounded synthetic-account matrix were completed and verified. V2-S0 does not replace the full post-design V2-P10 regression.

Scope:

- browser response headers and enforced CSP;
- Cloudflare Turnstile Free integration for signup, login, and recovery;
- Supabase Auth abuse-limit review;
- exact-origin account-deletion CORS, bounded input, and durable throttling;
- grants, RLS, RPC, migration, XSS, redirect, and secret regression checks;
- locked dependency audit, Security CI, CodeQL, Dependabot, and vulnerability reporting;
- monitoring, incident, rollback, and free-tier limitation documentation.

Completion evidence is recorded in `V2_STATUS.md`; ongoing monitoring and incident procedures remain in `V2_SECURITY_OPERATIONS.md`.

---

**Design program status:** V2-D1 through D6 DONE. Final D6 staging acceptance confirmed by the user on 2026-12-11 (`6610cee`); P10 is DONE following technical verification and user-confirmed hosted acceptance on 2026-12-11.

**Disposition:** The user visually approved the complete isolated prototype on 2026-11-03 and authorized a separate V2 Lose/Gain scientific/product phase. The screenshot-derived visual baseline may proceed without waiting for a hands-on Lose It! walkthrough; that behavioral research is deferred and cannot retroactively imply copied behavior. Production design integration remains sequenced after the active V2-G0 methodology gate and its approved implementation stages.

**Sequence rule:** Goal/design, P10 and post-P10 chore staging gates passed. P11 staging review passed per user confirmation on 2026-12-12, with iPhone unavailable. P12 production release and final owner acceptance completed on 2026-12-15. P13 supplemental remediation, acceptance and approved PR #43 production closeout passed on 2026-12-16; P13 is DONE / READY FOR FREEZE. Seek explicit P14 authorization. Do not repeat completed provider applications.

**Purpose:** Revise the complete implemented V2 experience as one coherent mobile-first application after its principal screens and workflows exist, while leaving enough time for security, accessibility, browser, staging, and production verification against the settled interface.

**Stable boundaries:** Preserve the frozen V1 calculation behavior, approved V2 product scope, nutrition provenance, target methodology, private-data rules, and vanilla JavaScript/custom CSS architecture. The design program does not authorize new product features, a framework migration, native mobile packaging, PWA installation, gamification, or a visual imitation of a specific operating system.

### V2-D0 — User Design Plan and Mockup Approval Gate

**Status:** DONE — VISUALLY APPROVED 2026-11-03

**Objective:** Establish the user-approved visual and interaction source of truth before any design revision code is written.

**Why this phase exists:** “Make it feel like a mobile app” is too subjective to implement safely without an explicit direction, representative screens, responsive intent, and agreement about which existing behavior must remain.

**Dependencies:** V2-P9 and V2-S0 complete on staging; current signed-in flows and states available for review.

**Required user inputs:** Complete. The user supplied the architecture/design choices and reference batch, authorized the prototype-first review loop, visually approved the resulting complete prototype on 2026-11-03, deferred the optional hands-on behavioral walkthrough, and authorized planning for a separate V2 Lose/Gain scientific/product phase.

**Exact review scope:** Inventory the supplied artifacts; map every mockup to an implemented route, state, or component; identify missing states, inaccessible interactions, behavior conflicts, and proposed scope additions; document the responsive interpretation and any approved departure from the existing V1 visual reference; return unresolved decisions to the user before implementation.

**Prototype-first review gate:** Maintain an isolated static/sample-data prototype under `prototypes/v2-ui/`. Revise that same prototype through visual feedback until the user explicitly approves it. The prototype is presentation evidence only: production behavior, data, science, security, and calculations remain authoritative in the existing application. Production UI integration is prohibited until explicit prototype approval and D0 closeout.

**Explicit non-goals:** No production runtime, database, provider, or target-method change; no inferred behavior where the supplied artifacts are silent; no approval of prototype sample values as authoritative calculation data.

**Required tests:** Documentation completeness and traceability review; route/state coverage check; mobile-first, accessibility, scope, and technical-feasibility review; confirmation that mockups do not contradict security, privacy, scientific, nutrition, or data-history requirements.

**Acceptance criteria:** The design plan and complete reference batch are present and interpreted; every current V2 journey has an approved direction or documented reuse rule; responsive intent is defined; goal-scope wording is consistent with the accepted product roadmap; conflicts and missing states are resolved; and the user explicitly approves the reviewed complete design baseline.

**Documentation updates:** Record artifact locations, approval date, interpretation notes, resolved conflicts, exclusions, and the authorization for V2-D1.

**External/user actions:** Complete on 2026-11-03 through explicit visual approval and authorization of V2-G0.

**Stop conditions:** The plan or mockups are missing, incomplete, internally contradictory, inaccessible by design, outside V2 scope, or not explicitly approved.

**Recommended commit message:** `Approve V2 interface revision baseline`

---

### V2-G0 — Lose/Gain Scientific Methodology and Safety Gate

**Status:** DONE — PRODUCT METHOD AUTHORIZED 2026-11-03

**Objective:** Approve a scientifically defensible, legally implementable, testable adult Lose/Gain target method before any production target logic changes.

**Dependencies:** V2-D0 complete; existing Maintain EER engine and target-history behavior remain authoritative.

**Executable specification:** `V2_LOSE_GAIN_TARGET_PLAN.md`.

**Exact scope:** Approve the NASEM Chapter 7 adult `EER ± 1.96 × SEPV` directional method, adult SEPV constants, age domain, BMI/referral policy, CalorieCheck low-intake boundary, raw precision, recalculation policy, unsupported circumstances, structured outcomes, and validation vectors.

**Explicit non-goals:** No production code, migration, RPC, UI integration, copied NIDDK implementation, fixed deficit/surplus, or prototype constant promoted to production.

**Acceptance criteria:** The product owner approves the method candidate and all blocking safety/input policies; the licensing boundary is documented; independent Lose vectors exist; Gain has separate approved vectors or remains explicitly unavailable; G1 receives an exact numerical specification.

**External/user actions:** Complete. The product owner authorized the method and explicitly made licensed-professional review an outstanding recommendation rather than a release prerequisite.

**Recommended commit message:** `Plan V2 Lose and Gain target methodology`

---

### V2-G1 — Pure Weight-Target Engine and Validation

**Status:** DONE LOCALLY — AUTOMATED JAVASCRIPT TESTS PASS

**Objective:** Implement and independently validate the approved pure numerical model while preserving the verified maintenance engine.

**Dependencies:** V2-G0 methodology, input domains, safety thresholds, reference vectors, and licensing position approved.

**Exact scope:** Implement the approved directional target calculation and BMI helper; add canonical validation, structured outcomes, reproducibility metadata, warnings, deterministic fixtures, and boundary comparisons. Keep unsupported goals/domains unavailable.

**Explicit non-goals:** No DOM, Supabase, migration, persistence, UI redesign, network calculator, fixed adjustment, or automatic medical advice.

**Acceptance criteria:** All independent vectors pass within documented tolerances; Maintain outputs remain unchanged; missing/unsafe/non-finite cases fail safely; Lose and Gain are accepted independently; no source input is mutated.

**Recommended commit message:** `Add validated weight target calculations`

---

### V2-G2 — Weight-Goal Data Contracts and Private Migration

**Status:** STAGING MIGRATION APPLIED — CLEAN RESET, 189 PGTAP TESTS, LOCAL/REMOTE LEDGER MATCH, AND REMOTE LINT PASS

**Objective:** Extend private profile and effective target history for the approved goal inputs and method metadata without weakening ownership or historical integrity.

**Dependencies:** V2-G1 complete and output contract frozen.

**Exact scope:** Preserve the minimized profile without goal weight/date/rate fields; add the versioned directional snapshot, method allow-listing, raw target precision, atomic RPC validation, grants, RLS preservation, rollback, effective-history behavior, pgTAP coverage, reset, and schema lint. Stop for reviewed migration approval before applying remotely.

**Explicit non-goals:** No remote migration without review, public write path, client-controlled owner, history rewrite, weigh-in feature, or production visual integration.

**Acceptance criteria:** Local reset/lint/pgTAP pass; owner/anonymous/cross-user matrix passes; invalid method/snapshot/goal combinations fail; target history remains non-overlapping and reproducible.

**Recommended commit message:** `Extend private target history for weight goals`

---

### V2-G3 — Weight-Goal Application Integration

**Status:** DONE — STAGING CHECKLIST PASSED, USER-CONFIRMED 2026-11-23. Agent inspected ledger, lint, RLS/grants, Advisor findings, matching preview smoke, and PR checks; hosted browser acceptance was reported by the user. See [V2_G3_STAGING_VERIFICATION.md](../releases/V2_G3_STAGING_VERIFICATION.md).

**Objective:** Connect approved goal calculations to profile/settings controllers and services while leaving visual redesign ownership to V2-D1 through V2-D6.

**Dependencies:** Reviewed V2-G2 migration applied to staging; V2-G1 engine stable.

**Exact scope:** Extend canonical validation, orchestration, commands, service mappings, atomic persistence, session restoration, target-history retrieval, and safe error/unavailable outcomes. Add unit, controller, service, browser, and staging verification without copying prototype values.

**Explicit non-goals:** No unrelated visual redesign, automatic background recalculation, periodic weigh-ins, goal date/rate, forecasting, or nutrition-source change.

**Acceptance criteria:** Approved goals calculate and persist atomically; unavailable goals remain explicit; retries and rollback are safe; historical Today/Week resolution remains correct; staging owner isolation passes.

**Recommended commit message:** `Integrate weight goals with profile targets`

---

### V2-D1 — Interface Audit and Design Traceability

**Status:** DONE — AUDIT APPROVED BY USER 2026-11-23. Evidence: [V2_DESIGN_TRACEABILITY.md](../design/V2_DESIGN_TRACEABILITY.md). No runtime changes in D1.

**Objective:** Turn the approved design baseline into an implementation-ready inventory and gap map without changing runtime code.

**Why this phase exists:** The application already contains mature V1 and V2 states; each must be preserved, revised, or deliberately reused rather than lost during visual work.

**Dependencies:** V2-D0 approved; V2-G0 through V2-G3 complete so the traceability audit maps the settled target contract rather than prototype sample behavior.

**Files likely involved:** Design documentation, route/state inventories, component map, V2 status and decision notes.

**Exact implementation scope:** Audit every auth, onboarding, calculator, result, daily, weekly, settings, editing, deletion, loading, empty, invalid, expired-session, and network state; map existing markup/CSS/view modules to approved mockups; identify shared patterns, one-off debt, focus behavior, content hierarchy, responsive rules, and required asset work; produce ordered implementation slices and regression risks.

**Explicit non-goals:** No visual implementation, feature change, content invention, database change, or replacement of functional modules solely for styling convenience.

**Required tests:** Coverage matrix review against V2 journeys, V1 states, master-spec Definition of Done, existing responsive matrix, and approved design artifacts.

**Acceptance criteria:** Every implemented user-facing state has a documented disposition; shared patterns and module ownership are clear; no approved screen or required error/empty state is omitted; the next five design phases have concrete file and test scopes.

**Documentation updates:** Add the audit matrix, implementation slices, known risks, and verified artifact links.

**External/user actions:** Review any material interpretation that was not explicit in the approved mockups.

**Stop conditions:** A required journey lacks an approved direction or the audit reveals a product-scope conflict that needs user resolution.

**Recommended commit message:** `Map V2 interface revision work`

---

### V2-D2 — Visual Foundations and Shared Components

**Status:** DONE - user approved locally and confirmed staging passed on 2026-11-23. Pushed as `4f9d708`; all five PR checks passed and component preview returned HTTP 200. See [V2_VISUAL_FOUNDATIONS.md](../design/V2_VISUAL_FOUNDATIONS.md).

**Objective:** Implement the approved visual foundations and reusable presentation primitives before revising full screens.

**Why this phase exists:** Shared colors, typography, spacing, surfaces, controls, focus treatment, feedback, and motion rules prevent inconsistent page-by-page styling.

**Dependencies:** V2-D1 complete.

**Files likely involved:** Existing CSS modules, narrowly scoped shared presentation helpers, approved local assets, component documentation, and visual regression tests.

**Exact implementation scope:** Define approved design tokens with CSS custom properties; revise typography, spacing, color, elevation, radius, borders, icons/assets, buttons, form controls, cards, status messages, loading/empty states, focus indicators, and reduced-motion behavior; preserve semantic native controls where they provide better accessibility.

**Explicit non-goals:** No route redesign, page completion claim, business-logic change, UI framework, unapproved external asset/library, or ornamental animation that delays tasks.

**Required tests:** Contrast, focus visibility, 44 CSS-pixel touch area where practical, text scaling, reduced motion, forced long-content wrapping, asset loading, and frozen V1 behavior.

**Acceptance criteria:** Shared primitives match the approved baseline, work without hover, remain readable and operable on a small phone, and can support every mapped screen without duplicated one-off rules.

**Documentation updates:** Record tokens, reusable patterns, asset provenance, and approved exceptions.

**External/user actions:** Review a small staging component/sample screen at phone width before broad rollout.

**Stop conditions:** Foundations conflict with approved mockups, accessibility requirements, performance constraints, or current semantic behavior.

**Recommended commit message:** `Build V2 visual foundations`

---

### V2-D3 — Mobile App Shell and Navigation Revision

**Status:** DONE - user confirmed staging acceptance on 2026-12-01. Pushed as `26e5d7d`; all five PR checks passed. See [V2_NAVIGATION_REVISION.md](../design/V2_NAVIGATION_REVISION.md).

**Objective:** Implement the approved mobile-first application shell and predictable navigation among existing V2 destinations.

**Why this phase exists:** The app should feel coherent before individual screens are polished, and navigation must reflect the final implemented information architecture.

**Dependencies:** V2-D2 complete.

**Files likely involved:** `index.html`, `js/navigation/*`, `js/private-app.js`, view modules, shared CSS, and navigation tests.

**Exact implementation scope:** Apply the approved header, primary navigation, active destination, page titles, account/logout placement, content container, safe-area behavior where relevant, focus movement, browser history behavior if present, and responsive navigation transformation. Keep all current destinations reachable with comfortable touch targets.

**Explicit non-goals:** No new destination, native wrapper, PWA install flow, gesture-only navigation, hidden essential action, or change to auth/data authorization.

**Required tests:** Signed-out/incomplete/complete-profile boundaries; keyboard and touch navigation; active-state semantics; refresh and session restoration; small-phone overflow; tablet/desktop reflow; direct-entry behavior; back navigation; V1 regression.

**Acceptance criteria:** Existing destinations are easy to find on a phone, navigation state is accurate, focus is predictable, private content remains protected, and larger screens progressively enhance the same information architecture.

**Documentation updates:** Record the approved navigation model and responsive behavior.

**External/user actions:** Review staging navigation on a real or phone-sized mobile viewport.

**Stop conditions:** A primary task becomes harder to reach, private content flashes, navigation depends on hover/gesture alone, or the approved hierarchy cannot fit accessibly.

**Recommended commit message:** `Revise V2 mobile app navigation`

---

### V2-D4 — Authentication, Onboarding, Calculator, and Today Revision

**Status:** DONE - staging passed per user confirmation on 2026-12-03. Pushed as `b77b3a3`; five PR checks and Ready preview smoke passed. See [V2_PRIMARY_FLOWS_REVISION.md](../design/V2_PRIMARY_FLOWS_REVISION.md).

**Objective:** Apply the approved interface to the primary acquisition and daily-use journeys.

**Why this phase exists:** Sign-in, onboarding, calculation, logging, and Today form the shortest useful path and should read as one product.

**Dependencies:** V2-D3 complete.

**Files likely involved:** Auth, profile/onboarding, calculator, logging, daily dashboard view modules and their CSS/tests.

**Exact implementation scope:** Revise the approved auth and recovery screens, onboarding steps, Today summary, calculator input/states, nutrition result, Add to Today's Log feedback, saved-food list, and their loading/empty/error states; retain all validated labels, disclosures, null handling, state boundaries, and explicit-save behavior.

**Explicit non-goals:** No auth-provider change, onboarding field change, calculator algorithm change, automatic logging, nutrition-source change, target-method change, or new dashboard metric.

**Required tests:** Complete signup-to-log journey; calculator state matrix; focus and announcements; retry/error paths; serving controls; immediate daily refresh; phone first-view usefulness; responsive reflow; frozen calculation/data invariants.

**Acceptance criteria:** The primary journey conforms to the approved mockups and plan, remains understandable without instruction, preserves every functional outcome, and works by touch and keyboard across required widths.

**Documentation updates:** Record screen/state conformance and any approved responsive interpretation.

**External/user actions:** Review the complete primary journey on staging at phone size.

**Stop conditions:** Functional behavior regresses, the calculator is obscured by decoration, a required state lacks a design, or the result/log distinction becomes unclear.

**Recommended commit message:** `Revise V2 primary mobile flows`

---

### V2-D5 — Weekly, Settings, and Data-Control Revision

**Status:** DONE - staging passed per user confirmation on 2026-12-05 (`d9f020d`); see [V2_HISTORY_SETTINGS_REVISION.md](../design/V2_HISTORY_SETTINGS_REVISION.md).

**Objective:** Apply the approved interface to history, settings, correction, deletion, and account-control journeys.

**Why this phase exists:** Secondary screens contain dense data and consequential actions that need the same visual system without weakening clarity or safety.

**Dependencies:** V2-D4 complete.

**Files likely involved:** Weekly dashboard, profile/settings, log edit/delete, confirmation, account deletion view modules and their CSS/tests.

**Exact implementation scope:** Revise weekly summary and its semantic equivalent, settings forms, target-change explanation, log editing, log deletion, account deletion, confirmations, and all loading/empty/error states; preserve historical interpretation, destructive-action clarity, and owner-only behavior.

**Explicit non-goals:** No new analytics, target model, history rewrite, data export, account feature, chart dependency, or reduction in confirmation/security requirements.

**Required tests:** Dense and partial weekly data; semantic/chart equivalence; settings validation; target-history preservation; edit/delete refresh; cancel/confirm/failure paths; destructive-action focus; phone/tablet/desktop layouts; long and missing content.

**Acceptance criteria:** History remains understandable without color or chart access, settings are comfortable on phones, destructive actions are unmistakable and reversible where specified, and approved designs preserve every privacy and data-history rule.

**Documentation updates:** Record conformance, dense-data responsive rules, and destructive-flow decisions.

**External/user actions:** Review weekly information density and consequential actions on staging.

**Stop conditions:** Visual changes obscure historical meaning, weaken confirmation, imply unsupported advice, or make dense content unusable on a phone.

**Recommended commit message:** `Revise V2 history and settings flows`

---

### V2-D6 — Integrated Design Verification and Approval

**Status:** DONE - staging passed per user confirmation on 2026-12-11 at `6610cee`; P10 authorized. See [V2_DESIGN_VERIFICATION.md](../design/V2_DESIGN_VERIFICATION.md).

**Objective:** Verify the complete revision against the approved design baseline and obtain staging approval before security hardening begins.

**Why this phase exists:** Later security and release QA should test the settled interface rather than a partially revised one.

**Dependencies:** V2-D5 complete and deployed to staging.

**Files likely involved:** Narrow defect fixes in presentation/view files, design conformance evidence, and V2 documentation.

**Exact implementation scope:** Compare every mapped state with its approved mockup and responsive notes; verify consistency, content hierarchy, navigation, assets, states, touch behavior, keyboard/focus behavior, reflow, reduced motion, and visual regressions; fix only design-scope defects; record intentional deviations with user approval.

**Explicit non-goals:** No new feature, scope expansion, security audit replacement, full cross-browser certification, production deployment, or unapproved visual reinterpretation.

**Required tests:** Complete design traceability matrix; 320/360/390/430 phone widths; tablet and desktop checks; 200% and 400% zoom/reflow; keyboard walkthrough; contrast and non-color checks; loading/empty/error/destructive states; staging phone review; V1 and V2 functional regression suite.

**Acceptance criteria:** Every approved artifact has a verified implementation or approved documented exception; no page-level horizontal overflow; no critical design/accessibility defect; core behavior and security boundaries remain unchanged; the user explicitly approves the staged revision.

**Documentation updates:** Record final conformance, deviations, screenshots or artifact references, test evidence, approval, and authorization for V2-P10.

**External/user actions:** Perform the final staging visual review and explicitly approve proceeding to V2-P10.

**Stop conditions:** Approval is absent, a required state is missing, a critical usability/accessibility regression remains, or implementation materially differs from approved artifacts without resolution.

**Recommended commit message:** `Complete V2 interface revision verification`

---

## V2-P10 — Security, Privacy, Data Integrity, and RLS QA

**Status:** DONE - staging passed per user confirmation on 2026-12-11 for `a6a5bb5`; see [V2_P10_SECURITY_VERIFICATION.md](../security/V2_P10_SECURITY_VERIFICATION.md). Subsequent Turnstile/Today chores also passed staging per user confirmation for `be1522d`; see the completion record below. Current P11 verification is recorded below.
**Objective:** Perform focused adversarial hardening of all implemented V2 trust boundaries before release QA.  
**Why this phase exists:** Core controls are built earlier; this phase verifies the integrated system and closes gaps before production.  
**Dependencies:** V2-P2 through V2-P9 and V2-D0 through V2-D6 complete on staging.

**Files likely involved:** migrations/policies/tests, auth/data services, Edge Function, Vercel/security headers config, dependency manifests, `.gitignore`, docs.  
**Exact implementation scope:** Review threat model and data flows; test grants/RLS through database and client paths; verify ownership cannot be set/reassigned by clients; validate all database constraints and snapshot schemas; review session expiry/logout/reset/deletion; restrict redirects/CORS/function callers; add appropriate static security headers/CSP compatible with the app; scan repository and built assets for credentials; audit dependency versions and known vulnerabilities; verify logs/errors omit tokens and personal payloads; verify staging contains only synthetic data; document retention/deletion behavior and incident limitations.  
**Explicit non-goals:** No new product feature, third-party analytics, compliance certification, penetration-test claim, or production launch.  
**Required research:** Current Supabase/Vercel hardening guidance, CSP requirements, dependency advisories, auth rate-limit/password controls, and backup/restore behavior.  
**Required tests:** Full allow/deny matrix on all private tables/functions; direct REST/client bypass attempts; malformed/oversized input; ownership spoof; token/session cases; open redirect; XSS-sensitive rendering; CSRF assumptions for token flow; secret scans; dependency audit; headers; account cascade; migration reset; staging smoke.  
**Acceptance criteria:** No cross-user/anonymous access; no privileged secret exposure; all inputs fail safely; redirects are constrained; security headers do not break the app; dependency findings are resolved or explicitly accepted; data deletion and migration tests pass; privacy text matches behavior.  
**Documentation updates:** Security model and verified limitations in V2 docs/README; `V2_STATUS.md`; decisions for any material change.  
**External/user actions:** Review provider Auth/URL/rate-limit settings and rotate any credential if exposure is found.  
**Stop conditions:** Any high-severity access, secret, auth, injection, or deletion defect remains; a production dependency has an unresolved applicable critical advisory.  
**Recommended commit message:** `Harden V2 security privacy and data integrity`

---

## Post-P10 completion record - Turnstile and Today

**Status:** DONE - user confirmed both chores passed staging on 2026-12-11 for `be1522d`.

- Turnstile: flexible sizing where at least 300px fits, centered compact fallback, unclipped spacing, resize/token lifecycle guards; unchanged keys and server validation.
- Today: explicit destination taps select the current profile-timezone day and refresh, including repeated taps. Historical controls, Back/Forward and passive reactivation remain supported.
- Verification: 165 tests, build, dependency audit/security scan and real local browser journey passed. Five PR checks and Ready hosted smoke passed; hosted acceptance is human-reported. No schema/provider/production change.
- This completed follow-up does not create a numbered phase or authorize skipping P11.

## V2-P11 — Responsive, Accessibility, and Cross-Browser QA

**Status:** DONE - user reported staging review passed on 2026-12-12 for `dc191c8`; iPhone/Safari unavailable, no physical-device pass claimed. See [V2_P11_ACCESSIBILITY_VERIFICATION.md](../releases/V2_P11_ACCESSIBILITY_VERIFICATION.md).
**Objective:** Validate and fix the complete user experience across required devices, input modes, assistive semantics, and browsers without redesigning the product.  
**Why this phase exists:** V2 adds several stateful flows that must preserve the V1 mobile-first and accessibility baseline.  
**Dependencies:** V2-P10 secure integrated staging build.  
**Files likely involved:** HTML/view modules, CSS, focus/state code, test automation/config, `TESTING.md` only if acceptance criteria change, V2 status/evidence.  
**Exact implementation scope:** Audit signup/reset, onboarding, home/calculator, daily, weekly, settings, edit/delete, logout, account deletion, and all empty/error states; fix semantic structure, labels/descriptions, error association, live announcements, focus movement/restoration, keyboard order, touch targets, contrast, reduced motion, chart equivalent, zoom/reflow, overflow, and layout at small phone/phone/tablet/desktop widths; test current Chrome/Edge/Firefox/Safari-equivalent WebKit as feasible; retain approved V1 visual language.  
**Explicit non-goals:** No feature expansion, visual rebrand, desktop-first dashboard, or scientific/backend change unless a discovered defect requires the smallest fix.  
**Required research:** Current WCAG techniques applicable to forms, dialogs, progress, tables/charts, and provider-supported browser baseline; current browser versions in the test environment.  
**Required tests:** Automated semantic/accessibility checks where justified; complete keyboard walkthrough; focus after route/dialog/async errors; 200%/400% zoom and 320 CSS-pixel reflow; screen-reader spot checks; touch sizing; reduced motion; color-independent weekly view; browser matrix; portrait/landscape; slow/failing network states; V1 regression.  
**Acceptance criteria:** Primary flows work by keyboard and touch; labels/errors/focus are useful; no critical accessibility finding; no page-level horizontal overflow; weekly data is accessible without chart/color; supported browsers complete auth-to-log flow; V1 remains intact.  
**Documentation updates:** Record the tested matrix/results; update `TESTING.md` only for genuinely new durable criteria; status.  
**External/user actions:** Human visual/assistive review on available real devices, especially a smartphone and Safari device if automation cannot cover it.  
**Stop conditions:** A primary flow is inaccessible or unusable on a required form factor/browser; critical automated/manual accessibility defect remains.  
**Recommended commit message:** `Complete V2 responsive accessibility and browser QA`

---

## V2-P12 - Staging Release Verification and Production Deployment

**Status:** DONE - PRODUCTION ACCEPTED, USER-CONFIRMED 2026-12-15. H1-H5 passed within their recorded evidence limits. PR #14 merged as `a04f601`; both public aliases serve the reviewed Node 24 Production build. All five pre-merge gates, main Security CI/CodeQL and bounded technical checks passed; the owner reported all five final public-site checks passed. Hosted journeys/cleanup are human-reported, not agent-run credential/email/CAPTCHA tests. Existing projects retained under ADR-037. See [V2_P12_RELEASE_VERIFICATION.md](../releases/V2_P12_RELEASE_VERIFICATION.md).
**Objective:** Release the reviewed V2 artifact through the existing Supabase and Vercel projects, preserving the four user-reported accounts and stored data.
**Why this phase exists:** The final origin, Auth email, backup/recovery and release artifact must be verified before public cutover. A provider's Production label alone is not release evidence.
**Dependencies:** P10/P11 passed; reviewed candidate; ADR-037 accepted. Standing phase workflow authorized preparation/publication; separate H5 release approval was executed and final owner public-site acceptance received on 2026-12-15.
**Files likely involved:** deployment/environment documentation, Node/CI configuration, Auth email templates, reviewed migration/function sources only if an actual delta exists, operational status/evidence.
**Exact implementation scope:** Recheck free-plan terms/limits; retain `refqjrqxtgwfgxdbbcgw` and existing Vercel project; rehearse versioned migrations and isolation/security tests locally; preserve real records; establish protected exports and recovery ownership; configure/verify suitable SMTP, exact redirects/Turnstile/function origins, existing-backend CSP, final free domain/HTTPS and security headers; compare migration/function versions and apply only reviewed pending changes after approval; verify the exact production artifact with controlled disposable accounts; clean only those accounts; document rollback and post-main staging follow-up.
**Explicit non-goals:** No new hosted project provisioning before this release, forced account recreation, data reset/migration, public nutrition API, new feature, paid service, or automatic Git/production mutation.
**Required research:** Current SMTP/App Password support and limits, domain assignment, exact redirects/hostnames, free-plan recovery/export boundaries, deployment/promotion/rollback and existing-backend security settings.
**Required tests:** Local unit/build/security suite and isolated migration/database/RLS checks; controlled hosted preview/final-origin smoke for confirmation/login/reset/onboarding/goals/history/analyze/log/Today/Week/edit/delete/deletion; exact domain/HTTPS/headers/backend reference; private-data isolation spot checks only with disposable accounts; protected recovery drill; source/bundle hygiene and rollback review. Do not run local destructive suites against the hosted backend.
**Acceptance criteria:** Exact artifact/domain/provider/email/core journeys pass; accounts/data preserved; backups/recovery/rollback and ownership documented. Shared Preview/Production backend is an explicitly accepted ADR-037 limitation, not a passed isolation test. Separate hosted staging remains tracked after integration to main. No credentials or test-account remnants in release artifacts.
**Documentation updates:** Master spec/ADR-004/005 disposition, ADR-037, README/status/roadmap, email/release evidence and precise deferred staging handoff. Historical staging evidence remains historical.
**External/user actions:** COMPLETE, OWNER-REPORTED 2026-12-15: five final checks at `https://caloriecheck.vercel.app/` covering existing-account data, disposable signup/confirmation, onboarding/core flows, recovery/new-password login and disposable deletion/cleanup. Checklist includes external-recipient delivery, expected sender/links, public callbacks and CAPTCHA; no exact recipient/device identity or agent-hosted journey is inferred. No new hosted project is required now. Next human action is approval to start P13 after closeout publication/review.
**Stop conditions:** Required final-origin email/CAPTCHA/core journey fails or lacks evidence; backup/recovery evidence becomes invalid; exact final-origin provider configuration remains incomplete; shared-user/data risk is unresolved; provider terms/cost do not fit. Initial hostname claimability, H2/H3 setup and H5 release authorization are resolved within their recorded scope.
**Recommended commit message:** `Prepare V2 release on existing hosted projects`

### Main domain change - approved 2026-12-12; V2 release applied 2026-12-15

The free canonical hostname is now `https://caloriecheck.vercel.app/`. After explicit H5 approval, PR #14 merged as `a04f601` and its automatic Ready Production deployment serves both the new address and preserved `https://calorie-calculator-gamma-ten.vercel.app/`. Stable preview remains intact. No project/database rename or paid domain was needed. Owner final acceptance completed P12; HTTP 200 and anonymous display checks remain separate from the human-reported journeys.

| Affected service or artifact | P12 action |
| --- | --- |
| Vercel | PR #14 merged as `a04f601` after five checks passed at `dfbae29`. Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY`, Node 24, serves both public aliases with compiled `production`; Preview remains `staging`. Post-merge Security CI/CodeQL passed; local main synchronized. |
| Supabase Auth | Applied via a sparse two-field CLI update: Site URL `https://caloriecheck.vercel.app/`; all ten old redirects retained plus the new exact root, `/?auth=confirm` and `/?auth=recovery` (13 total, zero removals). Sparse verification reports zero pending fields. Unrelated remote fields were omitted; before/after value equality is unverified. |
| Cloudflare Turnstile | DONE - owner-confirmed 2026-12-15: new hostname added to the correct widget and final H5 checklist passed. No agent widget inspection or automated hosted CAPTCHA solve is claimed. |
| DNS provider | Configure records only if using an owned custom domain; no external DNS record is needed for a provider-managed Vercel subdomain. |
| Application/deployment configuration | Exact origin union retains local/old/new/preview coverage; five allowed preflights/unrelated rejection passed. Fresh H5 finds ACTIVE v5/JWT and downloaded source byte-equal to main; no function redeploy. Seven migration pairs match. Artifact/backend/header and anonymous 16-state/12-frame checks passed with runner limits. Real final email/CAPTCHA/Auth/core/deletion checklist passed by owner report; not an agent-hosted journey. |
| Documentation and public links | Canonical links use `https://caloriecheck.vercel.app/`; old address retained. Merge/deployment/main CI, bounded technical evidence and owner final acceptance recorded. Documentation-only closeout uses the existing feature branch/PR workflow. |

The Supabase API project URL, database and publishable key remain unchanged. ADR-037 retains existing projects; separate staging remains a pending follow-up. No H5 account/data mutation was performed by the agent. Owner final acceptance covers preserved data and the disposable email/Auth/core/deletion checklist. Keep the old address/preview and documented rollback path. H5 is complete; closeout publication uses the PR workflow rather than a direct main push. P13/P14 remain separately authorized phases.

---

## V2-P13 — Final Version 2 Audit

**Status:** DONE - READY FOR FREEZE, 2026-12-16. P13 closeout passed on 2026-12-16. PR #43 merged as `2832ba460034d8d66fcb5b477e69fb9e85abcc8b` after all five checks passed at `75dd52f` and no unresolved review threads remained. READY Production `dpl_9m9P1nFuzmUBVNpc3rZu7gdgBy5v` serves both public aliases at that exact main source; post-merge Security CI/CodeQL and read-only production checks passed. The eight-migration hosted schema and owner-reported staging acceptance remain verified within their recorded scope. See [P13 closeout evidence](../security/V2_P13_CLOSEOUT.md). P14 subsequently completed on 2026-12-16; Version 2 COMPLETE / FROZEN is recorded in `V2_P14_FREEZE.md`.
**Objective:** Audit the complete production candidate against the master specification and Definition of Done, fixing only release-blocking defects.  
**Why this phase exists:** Freeze must be based on evidence across product, science, data, security, deployment, and documentation.  
**Dependencies:** V2-P12 production deployment and completed release smoke tests.  
**Files likely involved:** Any file requiring a narrowly scoped defect fix; all project/V2 documentation; audit evidence.  
**Exact implementation scope:** Trace every Definition of Done item to evidence; rerun V1 and V2 test suites; verify scientific method/version and unsupported-goal behavior; inspect schema/migrations/RLS/constraints/deletion; verify auth/session/errors; verify snapshots/history/timezone/week; validate all UI states, mobile/accessibility/browser behavior; verify shared-backend Preview/Production configuration and ADR-037 limitations without exposing values; inspect network/console/bundle/repository hygiene; reconcile docs with actual behavior; list known non-blocking limitations.
**Explicit non-goals:** No new feature, redesign, provider migration, catalog expansion, refactor without a release defect, commit/push/tag, or freeze declaration while blockers remain.  
**Required research:** Only current-doc rechecks needed to validate changed provider/security behavior or a discovered scientific discrepancy.  
**Required tests:** Complete automated suite, clean build, local database reset/RLS suite, staging and production core journeys, cross-user deny tests, accessibility/responsive/browser regression, credential scan, git diff/status, documentation link/status audit.  
**Acceptance criteria:** Every DoD item is PASS or explicitly marked not applicable by an accepted decision; no critical/high release blocker; all tests pass; V1 remains frozen functionally; known limitations are accurate; `V2_STATUS.md` identifies V2-P14 next and overall status `READY FOR FREEZE`.  
**Documentation updates:** Final audit evidence/limitations and consistent status across master spec, status, roadmap, project, README, testing, and decisions where facts changed.  
**External/user actions:** Review the final audit and approve proceeding to freeze.  
**Stop conditions:** Any DoD item lacks evidence; any security/privacy/scientific/data-integrity/accessibility release blocker remains; production differs materially from the audited artifact.  
**Recommended commit message:** `Complete CalorieCheck V2 final audit`

---

## V2-P14 — Version 2 Freeze

**Status:** DONE - Version 2 COMPLETE / FROZEN, 2026-12-16. Verified release baseline, methods/data versions, fresh checks, limitations and ownership are in [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md). Freeze changes are documentation only; the owner reviewed and approved publication on 2026-12-16. No tag or later phase is authorized.
**Objective:** Record the verified Version 2 release as frozen and hand off a stable baseline for future work.  
**Why this phase exists:** A release needs one consistent documented boundary and must not silently flow into later features.  
**Dependencies:** V2-P13 passes and the user explicitly proceeds with the freeze phase.  
**Files likely involved:** `V2_STATUS.md`, `V2_MASTER_SPEC.md`, `ROADMAP.md`, `PROJECT.md`, `README.md`, `DECISIONS.md` or V2 decisions, `TESTING.md`, `PROMPTS.md` only if its role/status requires clarification.  
**Exact implementation scope:** Verify the audited commit/worktree and production health; mark V2 frozen consistently; record release date, deployed environment, methodology and dataset versions, migration state, test summary, known limitations, operational ownership, and deferred backlog; ensure V1/V2 boundaries and the next unassigned future work are clear; inspect final diff/status and recommend human commit/tag language.  
**Explicit non-goals:** No feature, refactor, provider change, nutrition API, automatic Version 3 start, commit, push, merge, branch, or tag.  
**Required research:** None unless a provider fact changed between audit and freeze.  
**Required tests:** Confirm V2-P13 evidence remains current; production health smoke; documentation/status/link consistency; clean build/test summary; git status/diff.  
**Acceptance criteria:** All authoritative docs say `Version 2 COMPLETE / FROZEN`; `V2_STATUS.md` says `FROZEN` with no next implementation phase; release facts and known limitations are recorded; production remains healthy; no code changed except a necessary release-blocker fix followed by re-audit.  
**Documentation updates:** Final release/freeze updates across the listed documents.  
**External/user actions:** Review and perform the final commit/push/tag if desired. Codex may recommend but not execute them without explicit instruction.  
**Stop conditions:** Audit approval is absent; production or tests regressed; documents disagree; any release blocker appears. Return to V2-P13 if code changes are required.  
**Recommended commit message:** `Freeze CalorieCheck Version 2`

## Deferred hosted staging setup - accepted 2026-12-12

After V2 integration to main, review/create separate Supabase and Vercel staging projects and migrate future test configuration there. This operational follow-up is PENDING, not a new version and not an initial P12 provisioning blocker. Until isolated staging is verified, branch previews share the live backend: local-only destructive/security/database suites and controlled disposable-account hosted smoke remain mandatory. Revisit staging before further high-impact remote schema/security experiments. No automatic project creation or branch change is authorized by this follow-up.

## Post-freeze Filipino catalog handoff - resumed 2026-12-16

P14 remains DONE / FROZEN. The owner approved catalog branch synchronization and F1 source revalidation on 2026-12-16. Frozen main is imported into the working tree with its merge prepared and conflicts resolved; Git ancestry remains unchanged until a separately authorized merge commit. Both branch-owned catalog documents are present locally. Do not run another merge or pop the safety stash over these reconciled documents.

[V2_F1_SOURCE_REVALIDATION.md](../catalog/V2_F1_SOURCE_REVALIDATION.md) records indexed official evidence, live-access limits, five deferrals and the proposed first pool of 76 total foods (11 existing + 65 additions including Lakatan). The owner accepted F1 and F2, then authorized F3 and the banana choice exception. F3 now implements the approved 65 additions locally: 76 total records. F3 and F4 are owner-approved; F5 local verification passed; Preview verified and F5 staging owner-accepted on 2026-12-17; the approved catalog production release subsequently passed in PR #12. See [F3 implementation/review](../catalog/V2_F3_CATALOG_REVIEW.md). The November 80-record inventory and all 12 client requests remain preserved in [V2_FOOD_SOURCE_MATRIX.md](../catalog/V2_FOOD_SOURCE_MATRIX.md). FNRI permission is limited to the supplied non-commercial attributed use.

Next: F5 staging acceptance and the approved production release passed on 2026-12-17; owner public smoke passed by human report on 2026-12-17. Stop before domain correction. See [F5 verification](../catalog/V2_F5_STAGING_VERIFICATION.md). Commit/push remain explicit gates.

## Phase Order

1. V2-P0 — Master Planning and Architecture — **DONE**
2. V2-P1 — Development Platform and Staging Foundation — **DONE**
3. V2-P2 — Authentication and Persistent Session Foundation — **DONE**
4. V2-P3 — Database Schema, Migrations, and Row-Level Authorization — **DONE**
5. V2-P4 — Evidence-Based Energy Target Engine — **DONE**
6. V2-P5 — Profile Onboarding, Personal Data, and Target History — **DONE**
7. V2-P6 — Calculator to Food Log Integration — **DONE**
8. V2-P7 — Daily Calorie Tracker — **DONE**
9. V2-P8 — Weekly Dashboard and History — **DONE**
10. V2-P9 — Profile Settings, Goal Changes, Log Editing, and Account Deletion — **DONE**
11. V2-S0 — Public Exposure Security Hardening — **DONE**
12. V2-D0 — User Design Plan and Mockup Approval Gate — **DONE — APPROVED 2026-11-03**
13. V2-G0 — Lose/Gain Scientific Methodology and Safety Gate — **DONE — APPROVED 2026-11-03**
14. V2-G1 — Pure Weight-Target Engine and Validation — **DONE LOCALLY**
15. V2-G2 — Weight-Goal Data Contracts and Private Migration — **STAGING MIGRATION APPLIED; REMOTE LEDGER/LINT VERIFIED**
16. V2-G3 — Weight-Goal Application Integration — **DONE — STAGING CHECKLIST PASSED, USER-CONFIRMED 2026-11-23**
17. V2-D1 — Interface Audit and Design Traceability — **DONE — USER-APPROVED 2026-11-23**
18. V2-D2 — Visual Foundations and Shared Components — **DONE - STAGING PASSED**
19. V2-D3 — Mobile App Shell and Navigation Revision — **DONE - STAGING PASSED**
20. V2-D4 - Authentication, Onboarding, Calculator, and Today Revision - **DONE - STAGING PASSED 2026-12-03**
21. V2-D5 - Weekly, Settings, and Data-Control Revision - **DONE - STAGING PASSED**
22. V2-D6 — Integrated Design Verification and Approval — **DONE - STAGING PASSED 2026-12-11** (`6610cee`)
23. V2-P10 — Security, Privacy, Data Integrity, and RLS QA — **DONE - STAGING PASSED 2026-12-11** (`a6a5bb5`)
24. V2-P11 — Responsive, Accessibility, and Cross-Browser QA — **DONE - STAGING ACCEPTED 2026-12-12; IPHONE UNAVAILABLE**
25. V2-P12 — Staging Release Verification and Production Deployment — **DONE - PRODUCTION ACCEPTED, USER-CONFIRMED 2026-12-15**
26. V2-P13 - Final Version 2 Audit - **DONE - READY FOR FREEZE**
27. V2-P14 — Version 2 Freeze — **DONE - COMPLETE / FROZEN**

Post-P10 Turnstile/Today follow-up chores: **DONE - STAGING PASSED 2026-12-11** (`be1522d`). These do not add a numbered phase or change the P11-P14 sequence.

## F3 scope amendment - owner-approved 2026-12-16

F2 is accepted. Implement the 65 approved additions (76 total) and the narrowly scoped banana-family choice flow, then stop for F3 review before F4/F5. No commit, push or deployment is authorized. Banana is the parent family; Saba/Lakatan are supported varieties; raw/boiled/fried/dried are preparations, not varieties. Family metadata stays separate from the unchanged legacy records. Generic banana/saging searches offer only supported raw generic/unspecified, Saba and Lakatan records, preserving the entered quantity. Qualified searches retain exact-match behavior. Unsupported varieties/preparations stay unavailable; Turon is not a substitute for plain fried banana. Use the existing accessible choice list and show variety/preparation detail.

This explicitly supersedes the earlier generic-banana exact-match exception: unqualified banana now requires selection. Preserve all 11 original food objects/nutrient values and saved snapshots. Amend regression expectations only for this approved generic query change; retain frozen-record fingerprints and the old baseline evidence. Source/data/transcription checks run after each of the three batches. F3 was subsequently accepted by the owner. F4 was owner-approved on 2026-12-17; F5 local verification passed; publication, human staging acceptance and the separately approved production release subsequently passed. See V2_F4_MATCHING_SERVING_VERIFICATION.md.

## Catalog production closeout authorization - 2026-12-17

Owner explicitly approved F5 closeout and catalog production release on 2026-12-17: commit/push acceptance documents, mark PR #12 ready, verify every gate, merge only if they pass, verify production and synchronize main. Stop before domain correction. No tag, migration, provider-key change or later phase is authorized. Execution and production verification remain pending; this authorization does not claim release success.

## Catalog production closeout COMPLETE - 2026-12-17

Catalog production closeout passed on 2026-12-17. Acceptance commit 6c95dd7 passed all five exact-head checks; PR #12 merged without bypass as 359f0b06674e313fdcda61541752997b8eed21e9. READY Production dpl_3NxwaY8nwWmXWhMPm4oTpDHb1i4i serves both public aliases with all 76 foods, unchanged backend/public service configuration and eight exact security headers. Main Security CI (499 tests, zero failures, dependency audit zero findings, credential scan 245 paths) and CodeQL passed. Local main was synchronized. Read-only artifact verification is not a new signed-in, email, CAPTCHA or physical-device test. Owner public smoke passed by human report on 2026-12-17. Domain correction and later intake/contribution/testing phases are NOT STARTED. See [catalog production closeout](../catalog/V2_F5_CLOSEOUT.md).

## Owner public acceptance / PR #46 authority - 2026-12-17

Owner reported "Catalog production smoke passed" on 2026-12-17. This accepts the supplied existing-account/history, banana/Siopao, controlled save/edit/refresh/delete and keyboard checklist by human report; device/browser versions and extra email journeys are not inferred. Owner approved conditional PR #46 closeout merge and domain correction preparation for review. No domain deployment is approved by this step.

## Current F6 preparation and PR #46 closeout - 2026-12-17

PR #46 closeout merged as 97deb1acc39d01891b88adc52ce2439f9b0f6632 after all five exact-head checks and effective review rules passed at fd2802f. Main Security CI/CodeQL and exact-source READY Production dpl_5qVyb8VeWHLqSF9T85kQikooKRpL passed; both aliases retain released favicon/catalog behavior. Local main synchronized. Owner public smoke is accepted. F6 was subsequently authorized for local preparation only: 502 tests/build/security and seven synthetic Chrome 307 protocol cases passed; deployment/edge and human acceptance remain open. See [F6 review and exact remaining actions](../catalog/V2_F6_DOMAIN_REVIEW.md).

## F6 staging publication verified - 2026-12-17

Owner approved F6 local preparation and staging-only commit/push on 2026-12-17. Implementation 88a6a5d3096f23fa34498a305ab5c7c9ef9b1205 passed all five exact-head checks in OPEN/draft PR #48. READY Preview dpl_49fzrNLHuNhnqPcPEq7J3HvHYHJY, correct project and maintenance/v2-f6-domain branch, passed authenticated static root/module/icon verification. The existing configured stable review alias was deliberately reassigned/read back to that deployment; no new hostname or provider setting was needed. Canonical metadata, all eight security headers, staging environment, unchanged 76-food runtime/public service configuration and unchanged logo bytes passed. Both public aliases remain on dpl_5qVyb8VeWHLqSF9T85kQikooKRpL / 97deb1a. Preview protection stays enabled; the authenticated CLI did not disable it. The documentation-only handoff is verified again at its final exact head before the owner review. Human staging acceptance and real old-host edge matching remain pending; no merge, production release, provider key, database or F7 change.

## F6 owner staging acceptance - 2026-12-17

The owner reported "F6 staging passed" on 2026-12-17 after the stable review handoff at ca3ade3013c3520a9d5529f721d6dda66cfc7373 / READY Preview dpl_HS649C7N6sxHyZgZGoSsJmwSFm4d. This is owner-reported acceptance of the supplied checklist, not an agent-run physical-device test. No additional device/browser versions or specific real-email journeys were supplied and none are inferred. Fresh read-only GitHub checks confirm PR #48 remains OPEN/draft at the same head with all five checks passing; main remains 97deb1a. F6 remains open for explicit production release approval, actual old-host edge verification and final public acceptance. No new commit, push, merge, deployment, provider setting, database change or F7 work is authorized by staging acceptance alone.

## F6 production release authorization - 2026-12-17

Owner explicitly approved F6 production release on 2026-12-17: commit/push staging acceptance docs, mark PR #48 ready, recheck every gate, merge only if all pass, verify actual old-domain redirect/callback/asset/Preview behavior, synchronize main, and stop before F7. This supersedes earlier staging-only restrictions for this release. Execution and final public acceptance remain pending at this authorization record; no successful deployment is inferred. No tag, migration, provider-key change or F7 implementation is authorized.

## F6 production release VERIFIED - 2026-12-17

Approved F6 release passed technical production verification on 2026-12-17. Acceptance commit 0da5a0f passed all five exact-head checks and review/branch gates; PR #48 merged without bypass as 84da452f73e2bde925981a317006b2115890b4e7. READY Production dpl_xsr8ZpNrHcKs9bxGPW8fsMuYEKv6 serves that main source at both aliases. Three actual old-root redirect cases, sixteen callback-query exceptions, canonical/no-loop/query retention, old same-origin modules/CSS/logo, eight security headers, unchanged runtime/catalog/service configuration and retained protected Preview passed. Main Security CI (502 tests, zero failures/skips, audit zero findings, credential scan 249 CI paths) and CodeQL passed; local main synchronized. Final owner public login/history and controlled old-origin recovery acceptance remains pending. F7 NOT STARTED. See [F6 release results and exact owner steps](../catalog/V2_F6_CLOSEOUT.md).

## F6 final owner acceptance and closeout authorization - 2026-12-17

The owner reported "F6 production checks passed" on 2026-12-17 for the supplied public checklist: existing-account profile/goal/history, old bare-root redirection and controlled old-origin recovery/new-password login. This is owner-reported acceptance, not an agent-run login, real-email/token or physical-device test; no additional device/browser details are inferred. The owner explicitly approved PR #49 closeout merge after fresh gates, main synchronization and a stop before F7. This documents completed acceptance and that conditional publication authorization; it does not assert a merge before execution. Runtime, catalog, provider settings and hosted data are unchanged by this documentation-only closeout.

## F7 staging-only implementation - 2026-12-17

Owner explicitly approved V2-F7 branch creation, implementation/verification and commit/push for staging review only on 2026-12-17. Branch feature/v2-f7-food-requests starts at synchronized main 7b37486 after PR #49 closeout. The inline unmatched-food request, bounded draft/copy fallback, Settings bug action and native GitHub form definitions are implemented. Local request/browser verification passed within the limits in V2_F7_REQUEST_INTAKE_REVIEW.md. The existing stable Preview address will carry the verified candidate; owner staging acceptance and a separately approved production release remain pending. No F8, hosted backend/provider setting, automatic email/issue submission or food-data change.

## F7 copy-button revision - 2026-12-17

Owner reported initial F7 functionality worked at 0d0266c, then requested consistent copy-button designs and direct success feedback. Owner approved this revision, verification, commit/push and staging-only publication on 2026-12-17. Both outlined controls now use per-button Copying…/Copied states, a renewed two-second success interval, specific live announcements, truthful manual fallback and edit/cancel/reset cleanup. Initial owner feedback does not constitute final acceptance of the revised candidate. PR #50 stays draft/unmerged; production release and F8 remain unapproved. See V2_F7_REQUEST_INTAKE_REVIEW.md for the focused owner re-review and actual verification evidence.

## F7 owner staging acceptance - 2026-12-17

The owner reported "F7 staging passed" for revised candidate 06f4beb4b4066deb72633c8ea748f2981c1566a2 at the existing stable Preview. This records human acceptance of the supplied staging checklist and copy-button revision; no additional device coverage, real email/issue submission or physical assistive-technology test is inferred. Recorded local verification passed 518 tests and the 16-case Chrome/Edge/Firefox/WebKit matrix; all five PR #50 checks passed at that source. F7 is STAGING OWNER-ACCEPTED, not DONE. PR #50 remains draft/unmerged, and production release still requires explicit approval. Native GitHub food/bug form rendering and prefill remain a post-merge release gate, followed by owner public acceptance. No F8 work is authorized.

## F7 production release authorization - 2026-12-17

The owner explicitly approved committing/pushing staging acceptance documentation, marking PR #50 ready, rechecking every exact-head PR/review gate, merging only if all pass, verifying production and native GitHub forms, synchronizing main and stopping before F8. This supersedes the staging-only publication restriction for F7. Execution and final owner public acceptance remain pending at this record; no successful merge/deployment is inferred. No database/provider change, automatic email/issue submission or F8 work is authorized.

## F7 historical merge blocker - resolved by owner merge, 2026-12-17

Acceptance/authorization documentation was committed and pushed as 6b5eb64965922755d80c05a15d5d553da9f71418, and PR #50 was marked ready. All five exact-head checks, main branch/review rules, zero unresolved threads, the 21-file scope, clean tracked tree and unchanged production passed. Automatic approval review rejected both the combined gate/merge command and the subsequent direct SHA-locked merge, stating that it could not establish trusted current authorization for a production-impacting merge despite the owner's explicit release approval. No alternative merge/API/deployment route was attempted. At that checkpoint PR #50 remained OPEN/ready and production remained at main 7b37486. The owner subsequently completed the normal merge; the production verification record below supersedes this blocker.

**Historical human action (completed by owner):** Open https://github.com/Reniel-Relearn/calorie-calculator/pull/50, confirm the latest checks pass and the branch is up to date, click Merge pull request, then Confirm merge. Do not use any bypass/override or close the PR. If GitHub reports a blocking check or merge conflict, report it instead. After GitHub shows Merged, report "PR #50 merged; resume F7 production verification." The existing release approval still applies to the remaining verification/main synchronization; F8 is not authorized.

## F7 production verification - 2026-12-17

The owner reported completing the normal GitHub merge; read-only PR metadata confirms PR #50 MERGED at 624a60c3a07340514b47b55c3bd3ed222b6fe13c from reviewed head 8de302b. The earlier automatic-approval merge blocker is resolved by the owner action. READY Production dpl_5MnuBAYrPxVapxkowyK7DRLXr2AR serves that exact main source at both public aliases. Three old-root/query redirect cases, sixteen legacy callback-query exceptions, two canonical callback pages, same-origin legacy modules/CSS/logo, canonical metadata and all eight security headers passed. The unchanged 76-food dataset and Supabase/Turnstile public service configuration, anonymous Auth-health 200 and retained protected stable Preview passed. No hosted data, provider settings, real emails or issues were changed by verification.

The strict deployed-bundle comparison initially detected the intended environment-dependent native-form selection. Inspection found exactly two false-to-true useIssueForms flags (bug report and food request) between accepted Preview and production. The corrected verifier requires precisely those two approved changes plus declared build-environment differences; all other normalized runtime bytes match. Main Security CI run 50075271793 passed 518 tests, zero failures/skips, 129-module build and audit zero vulnerabilities; CodeQL run 50075272233 passed at the same merge source. Local main was fast-forwarded to 624a60c and matches origin/main.

All three native issue-form/configuration files were read from main and match the reviewed bytes; required privacy checks and private-report configuration are present. Private vulnerability reporting is enabled. Generated food-field/template links and all four food/bug/chooser/private-report login handoffs preserve their destination. Actual signed-in GitHub form rendering/prefill remains UNVERIFIED: unauthenticated requests redirect to GitHub login, and the empty GraphQL issueTemplates list is not used as evidence of form availability or absence. Owner final public acceptance is required before F7 DONE. F8-F10 remain NOT STARTED. Evidence is retained under ignored .vercel/f7-review/release-production-verification.json, native-form-publication-verification.json and production-ci-summary.json; no credentials are included in these tracked notes.

## F7 final owner production acceptance - 2026-12-17

The owner reported "F7 production checks passed" for the supplied final public checklist at https://caloriecheck.vercel.app/ on released main 624a60c3a07340514b47b55c3bd3ed222b6fe13c. This closes the owner gate for existing-account/core-flow checks, request/copy/email-draft behavior, signed-in native Food request rendering/prefill, native Bug report rendering and chooser/private-security links. These are human-reported checklist results, not agent-run authenticated browser tests. No additional device/browser coverage, actual email/issue submission or penetration test is inferred. Recorded technical production verification, main Security CI (518 passed, zero failures/skips), CodeQL and local main synchronization remain the release evidence.

V2-F7 is DONE / OWNER-ACCEPTED within the reviewed scope. No F7 functional or review blocker remains. Verification/acceptance documentation is isolated in maintenance commit ad4a7d3. The owner explicitly approved separate F7 and email-fix commits and staging-only push. F8 contribution instructions, F9 tester preparation and F10 sharing remain NOT STARTED. No merge, production deployment or F8 implementation is authorized.

## Priority Auth email delivery maintenance - 2026-12-18

Owner authorized investigation and remediation of confirmation/recovery email delivery on 2026-12-18. Read-only hosted settings confirm Gmail SMTP, email confirmation, canonical callbacks, 10 emails/hour and a 60-second interval, with no local Send Email hook. Today's observed duplicate signups intentionally produced no new confirmation; generic recovery success is not delivery evidence. A fresh owner-controlled signup at 12:00 Philippine time reached both mailboxes, with recipient placement in Spam. Current delivery works for that test. The later screenshot records SPF/DKIM/DMARC PASS and similarity-based Spam classification. The owner subsequently reported email working; universal Inbox placement remains unsupported. F7 Auth/SMTP code was unchanged by the request-draft feature.

A confirmed misleading-feedback defect is fixed locally: conditional signup/recovery text and announcements, existing-account guidance and accurate email-quota feedback. Full check passed 520 tests, zero failures/skips, 76-food validation, 129-module build, zero dependency vulnerabilities and tracked/build credential scan. Focused local Chrome checks passed four widths with synthetic services and no external requests. These are not hosted delivery tests. No SMTP/DNS, credentials, email quota or production change was made. The owner subsequently authorized staging publication; F7 closeout documentation is isolated in commit ad4a7d3, followed by the email-maintenance commit.

STAGING OWNER-ACCEPTED / PRODUCTION RELEASE APPROVED / EXECUTION PENDING: owner reported "it's working" and explicitly approved maintenance branch creation, two separate commits and staging-only push. Do not infer an itemized laptop-off/recipient-folder result or request repeated successful tests. SPF/DKIM/DMARC PASS and Gmail's similarity-based Spam explanation are recorded. Owner chose to retain free Gmail; no provider/domain switch is authorized. A laptop-off phone test and production acceptance are separate human checks. [Incident findings, implemented fix and exact provider gates](../security/AUTH_EMAIL_DELIVERY_INCIDENT.md) control this priority task. F7 acceptance stays recorded; F8 remains NOT STARTED.

## Email maintenance staging acceptance - 2026-12-18

Owner reported "Email maintenance staging passed" for maintenance commit b91df5cba74054ce047b5dedcbca6156ea00d6ee in draft PR #51. All five exact-head checks pass: verify, Analyze JavaScript and TypeScript, CodeQL, Vercel and Vercel Preview Comments. READY Preview dpl_C1Uyy8Bjp5oPvUEsFJqfDT572BSc serves the existing stable alias with compiled staging configuration, unchanged public service values, eight security headers and the existing logo. Stable application HTML matches the candidate after excluding only the exact Vercel-injected toolbar script. Preview protection is retained. This is owner-reported staging acceptance, not additional agent-run hosted email or physical-device coverage. Main and both production aliases remained at 624a60c / dpl_5MnuBAYrPxVapxkowyK7DRLXr2AR during publication verification.

Acceptance notes are local pending the separately approved publication/release. PR #51 remains OPEN/draft. No merge, production deployment, SMTP/DNS change or F8 implementation is authorized.

## Email maintenance production release authorization - 2026-12-18

Owner explicitly approved email maintenance production release: commit/push staging acceptance docs, mark PR #51 ready, recheck all exact-head checks and review gates, merge only if all pass, verify production, synchronize main and stop before F8. This supersedes earlier staging-only publication limits for this maintenance. Execution and final production verification remain pending at this record; no successful merge is inferred. No SMTP/DNS, credential, schema, nutrition-data or F8 change is authorized.

## Email maintenance production verification - 2026-12-18

Acceptance/release-authority commit c715383 passed all five exact-head PR #51 checks, branch/review rules and zero unresolved review threads. The owner-approved normal SHA-locked merge completed as 945cbdc08e5d6f9ed53b6ff38f7b0dd5d815e519 with no bypass. READY Production dpl_GDXThSB9eSmWrJR4eVcTjCmcgR6g serves that main source at both public aliases. Updated conditional signup/recovery guidance and quota feedback are live; the canonical page, two old-root redirects/query preservation, four canonical/old-origin confirmation/recovery entry pages, callback assets, eight security headers, logo, 76-food catalog, public service values and anonymous Auth health all passed bounded read-only checks. Production runtime matches the staging-accepted bundle beyond declared build metadata and exactly two approved native-GitHub-form environment flags. Preview alias and protection remain intact. No live emails, real-token exchange, private-data writes, SMTP/DNS or schema change was performed.

Post-merge Security CI run 50252270787 and CodeQL run 50252270773 both passed at the same source. Local main fast-forwarded to 945cbdc08e5d6f9ed53b6ff38f7b0dd5d815e519 and matches origin/main. F7 closeout documentation is now published through PR #51. Owner final production review of the maintenance remains pending; staging acceptance is not relabeled as a post-deployment test. This release evidence is local/uncommitted pending review; no follow-up branch/publication or F8 work was started.

## Email maintenance final production acceptance - 2026-12-18

Owner reported "Email maintenance production passed" after the public review handoff. Email maintenance is DONE / OWNER-ACCEPTED within the released feedback scope at 945cbdc; recorded technical production checks and main synchronization remain authoritative. This human acceptance does not imply universal Inbox placement, a new sender configuration or unreported physical-device coverage. Gmail is retained with the documented Spam-placement limitation. Release/acceptance notes remain local for reviewed documentation closeout.

The owner then requested organization and verification of proposed foods, a confirmation-success screen, dark mode, meal categories, easier past-date logging and measurement-unit parity. This authorizes analysis only; no new implementation phase, food record, migration, branch, commit, push or deployment is started. Clarify food identities/recipe scope and review a bounded implementation plan before executing those changes. F8 remains NOT STARTED.

## Follow-up food clarification and source discovery - 2026-12-18

Owner clarified that pumpkin, mung beans, shrimp and okra are both standalone-food requests and ingredients of a munggo variation. Shanghai means fried lumpiang Shanghai. Web research identifies common variant identities and PhilFCT source candidates; see [additive matrix section 12](../catalog/V2_FOOD_SOURCE_MATRIX.md#12-follow-up-user-food-requests-and-family-discovery---2026-12-18). Mungo/munggo/monggo/mongo and Shanghai are proposed family-discovery queries with explicit supported preparation/filling choices, not universal calorie records. Plain green boiled beans (C028), boiled okra (D140) and named boiled shrimp (G120) are source candidates; ordinary fried Shanghai and the exact home munggo recipe still lack approved exact composition evidence. Production remains 76 foods; no nutrient records, aliases, recipe engine or UI behavior were changed. Candidate/source and bounded implementation-plan review is next; F8 remains NOT STARTED.

## Food follow-up local implementation - 2026-12-18

Owner approved proceeding through staging review. Branch feature/food-followup-munggo holds four sourced additions (C028, D140, G120 partial and D225 preparation unspecified), 80 total foods and explicit munggo/ingredient family choices. All previous 76 records are fingerprint-protected except the active dataset-version tag. Dataset candidate: v2-filipino-demo-2026-12-18. No ordinary fried Shanghai or undocumented mixed recipe is added. Full local check passed 537 tests and build/audit/scan; focused Chrome/axe checks passed four widths. Isolated localhost Supabase persistence passed all 80 foods with 11 legacy, 65 prior-catalog and four new-version snapshots; target history unchanged and synthetic account cleaned up. Production remains 76 foods at 945cbdc.

The earlier approved source-backed plan already defers recipes without exact evidence; the subsequent instruction to proceed through staging authorizes this verified subset. The optional subset-vs-hold question remains a chance to steer, not a second mandatory approval. No unsubmitted option is treated as approval; publication relies on the existing instruction. No production or F8 work. See [scope, source table and review checklist](../catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

## Historical recipe-estimate scope hold - superseded below

The owner answered the optional scope question: stage all requested foods using internet-based nutritional assumptions. This explicitly permits investigation of documented estimates and supersedes the earlier verified-subset handoff. It does not make an uncooked food equivalent to a fried food or establish an unknown serving weight.

Planning commit cf58bd0 and implementation commit b8dea71 are already pushed on feature/food-followup-munggo. Their 80-food candidate passed the recorded 537 tests, browser checks and isolated persistence checks. Those results do not verify recipe estimates. No draft food PR or stable-alias retarget has been completed; production remains at 945cbdc with 76 foods.

BLOCKED - USER ACTION REQUIRED for the all-food staging handoff: supply a quantified recipe and finished cooked batch weight (including filling and oil assumptions for Shanghai), or a directly applicable nutrition reference with cooked serving weight. The current per-gram engine cannot safely normalize recipe-site calories per serving without that denominator. An approximate recipe can be labeled as such once its inputs and yield are explicit; no guarantee of matching every household recipe is intended. See the source/estimate audit in V2_FOOD_FOLLOWUP_STAGING_REVIEW.md. Existing authorization to commit/push for staging persists; production and unrelated feature work remain unapproved.

## Approved evidence reconciliation - 2026-12-18

The owner approved immediate data-only reconciliation and a separate MEXT 06049 addition, with commit/push for staging review only. This supersedes the earlier all-recipes hold; it does not claim all requested dishes are implemented. The 81-food candidate uses dataset v2-filipino-demo-2026-12-18-r2: G120 fiber 0 g, total sugars 0 g and sodium 94 mg are explicit source values; D225 remains preparation unspecified; R077 remains the single unchanged cooked shrimp-soup record. MEXT boiled winter squash is a separate Japanese reference with total sugars unavailable and no household conversion. All 76 original records retain their fingerprint except the active dataset-version tag.

Munggo spellings offer explicit supported choices. Ginisang-with-shrimp/hipon queries now require related-soup selection and explain that sauteing, kalabasa and okra are unverified. Pumpkin/kalabasa choices distinguish D225 from MEXT; boiled requests require explicit selection of the Japanese reference. Extra recipe ingredients/exclusions cannot be discarded to force a match. Shanghai remains requestable without guessed calories.

Local verification: 543 tests passed, zero failures/skips; 81-food validation, 131-module build, zero dependency vulnerabilities and credential-pattern scan passed. Chrome 159 at 320/390/768/1280 passed controller/keyboard/quantity/source/matching checks, two result-state axe scans per width, no overflow/page errors/external requests. No Supabase command or mutation ran; the earlier 80-food localhost persistence run is historical, not an 81-food database result. Pure log/snapshot/edit/daily/weekly tests cover current compatibility and preservation of older G120 nulls. Owner staging acceptance is PENDING.

Publication gate: commit the reconciliation and applicable documentation on feature/food-followup-munggo, push only that branch, retain a draft PR, verify exact-head CI/CodeQL/Preview and only retarget the established protected stable Preview. Preserve main 945cbdc, both production aliases and all provider settings. Do not merge or deploy production. Review evidence and the exact user checklist are in [V2_FOOD_FOLLOWUP_STAGING_REVIEW.md](../catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

Next separate reviews: (1) native serving/piece and estimate-provenance/snapshot/database contracts, (2) identified published pork/chicken Shanghai estimates and filling-specific family choices, potentially 83 foods only after approval, (3) complete energy inputs for the exact mixed munggo. The owner explicitly confirmed Shanghai contract/estimates as the next review after this candidate. Neither generic oil-absorption/yield factors nor incomplete ingredient subtotals are approved nutrition. F8/community and unrelated product features remain NOT STARTED.

## 81-food reconciliation owner staging acceptance - 2026-12-19

The owner reported "81-food reconciliation staging passed" for the supplied review handoff: branch feature/food-followup-munggo, PR #52, head 25e9773bb796db949eb4f3b124b124af1f0e355d and READY Preview dpl_HwjmGD6bwDNB7MYc2AfsKBCXDdzV at the established stable alias. The preceding technical verification recorded all five PR checks passing, 81 compiled food records, corrected G120, separate MEXT reference, unique R077, eight security headers, retained Preview protection and unchanged production/main. This is owner-reported staging acceptance; no additional device/browser, individual test result or new agent-run hosted test is inferred.

The bounded 81-food reconciliation is STAGING OWNER-ACCEPTED. Acceptance documentation is local and uncommitted. Production release remains NOT AUTHORIZED; main/production retain the recorded 76-food baseline until a separately approved release passes fresh gates. Do not merge PR #52, modify Supabase or start Shanghai implementation on this acceptance alone.

Recommended next action: separately approve the 81-food production release (acceptance-document commit/push, mark PR #52 ready, recheck exact-head gates, merge only if they pass, verify production and synchronize main). Then review the serving/piece and published pork/chicken Shanghai estimate contracts as already prioritized; implementation/migrations require their own approval. F8 remains NOT STARTED.

## 81-food production release authorization - 2026-12-19

The owner explicitly approved the 81-food production release: commit/push acceptance documentation, mark PR #52 ready, recheck all exact-head checks, review/branch rules and the accepted runtime, merge only if every gate passes, verify the actual production artifact and synchronize main. This supersedes staging-only limits for this bounded release. Execution is pending at this entry; no successful merge or production acceptance is inferred. No Supabase modification, Shanghai implementation or F8 work is authorized. Keep reference uploads excluded and existing history/provider settings intact.

## 81-food production release verification - 2026-12-19

Acceptance/release-authority commit 8a561e3 passed all five exact-head PR #52 checks, branch/review rules, zero unresolved review threads, accepted-runtime/file-scope checks and a READY exact-source Preview. The owner-approved normal SHA-locked merge completed without bypass as 4665abcf5a1f69eacf395937fa7c56819cd4de37. READY Production dpl_CnGR2ButwHTxjEBwPvTdybznz5dD serves that exact main source at https://caloriecheck.vercel.app/ and the retained old address. All 81 compiled references, reconciled G120, unique R077, unchanged D225 preparation and separate MEXT reference passed artifact verification. Production runtime matches the owner-accepted Preview beyond declared build metadata and the two existing native-GitHub-form environment flags.

Canonical/old-domain root redirects with query preservation, four confirmation/recovery entry pages, callback assets, eight security headers, unchanged logo/public service settings, anonymous Auth health and retained stable Preview/protection passed bounded read-only checks. No email, account, real-token exchange, database write, migration, SMTP/DNS or provider-setting change occurred. No physical-device or signed-in production acceptance is inferred.

Post-merge Security CI 50435006204 and CodeQL 50435006231 passed at the same source: 543 tests passed, zero failures/skips; build, zero-vulnerability dependency audit and credential scan passed. The merged tree exactly matches the approved head. Local main was fast-forwarded to the same origin/main source; existing untracked research uploads/PDFs remain untouched and excluded. Ignored detailed evidence is in .vercel/food-followup/publication/production-verification.json and main-ci-summary.json.

Technical production release is VERIFIED; final owner public smoke is PENDING. These release-verification notes are local/uncommitted for the subsequent reviewed documentation closeout, not a direct main push. Stop before Shanghai implementation and all Supabase changes. The next human check is the short public catalog/log/history checklist in V2_FOOD_FOLLOWUP_STAGING_REVIEW.md. After that, review the separately prioritized Shanghai serving/piece and published-estimate contracts; F8 remains NOT STARTED.

## 81-food final owner production acceptance - 2026-12-19

The owner reported "81-food production checks passed" after the public handoff for released source 4665abcf5a1f69eacf395937fa7c56819cd4de37 at https://caloriecheck.vercel.app/. This completes the human production-acceptance gate within the supplied catalog/log/history checklist. Results are owner-reported; no additional individual test, device/browser coverage or agent-run signed-in testing is inferred. Technical production verification, 543 passing main tests, CodeQL and main synchronization remain recorded above.

The bounded 81-food release is DONE / OWNER-ACCEPTED. Local verification/acceptance notes still await separately approved documentation closeout publication. The owner asks whether generic spring-roll data could represent all Shanghai; that is analysis only, not approval of a universal recipe substitution, a new food record or serving/piece architecture. Shanghai implementation, Supabase changes and F8 remain NOT STARTED.

## Shanghai grouped-choice and count-contract review - 2026-12-19

The owner approved showing Shanghai matches and related spring-roll choices together and asked to proceed with the exact next actions. V2-ADR-044 records the interaction decision. The next required catalog gate is now prepared in [V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md](../catalog/V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md): source-specific published estimate candidates, native count/reference and evidence/snapshot proposal, exact server/UI/history implications, file manifest, regression gates and bounded phase/count plan.

Existing local baseline verification passed 263 tests, zero failures/skips, across catalog/matching, log mapping/editing and daily/weekly summaries. A synthetic in-memory compatibility probe confirmed parser support for piece/serving words but rejection of native count by current validator/converter/calculator; all 81 records remain unchanged. These tests do not verify unimplemented functionality. No Supabase command, migration, application edit, branch switch, commit, push or deployment was made in this review.

HUMAN REVIEW REQUIRED: approve/revise the listed publisher sources, food-specific serving/piece interpretations and proposed native count/evidence/snapshot/server contract. The optional related RecipeTin record would expand the earlier two-Shanghai/83-total proposal to 84; it is not silently approved. A Japanese option needs its own verified record. The 81-food release closeout notes remain local for separately approved publication; Shanghai runtime/migration implementation and F8 remain NOT STARTED.

## Approved Shanghai C/D local implementation - 2026-12-19

Owner approved all three publisher estimates (pork, chicken and related RecipeTin), source-specific pieces/servings, branch creation and local implementation/verification. Branch `feature/shanghai-recipe-estimates` was created from main `4665abc`; pre-existing uncommitted documentation and research assets were preserved. This supersedes the preceding proposal-only gate.

Local candidate: **84** foods, dataset `v2-recipe-demo-2026-12-19`. The original 81 facts remain unchanged apart from the active dataset tag. Count conversions do not imply grams. Grouped choices preserve qualifiers and require explicit selection; estimates/approximate portions and missing nutrients remain identified. New count snapshots use `1.1.0`; mass/volume history remains `1.0.0`. One additive migration candidate is verified only in disposable local databases.

Verification: 555 Node tests passed, no failures/skips; 9 migrations / 13 suites / 279 pgTAP checks passed; all 84 records saved/retried/edited through real local SQL with nulls and unchanged target history. Chrome calculator checks at 320/390/768/1280 passed keyboard/grouped-choice/count/axe/overflow checks. Browser visibility is synthetic and all external requests are blocked; no physical-device or hosted acceptance is claimed. See [current implementation report](../catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md).

**HUMAN REVIEW REQUIRED:** Local/migration review before any hosted application or publication. Hosted Preview shares production's backend, so database application requires explicit shared-backend approval and compatibility/dry-run gates. No hosted migration, commit, push or deployment. Existing 81-food closeout notes remain local; F8 and unrelated backlog scopes remain pending.

## Shanghai hosted compatibility preflight and dry run - 2026-12-19

Owner approved proceeding after local implementation/migration review. Aggregate-only queries against the existing shared backend and a CLI dry run passed. Hosted ledger has the eight expected prior migrations; prior migration files match main; existing row compatibility checks report zero violations; public RPC/grant/policy fingerprints match the prior verified baseline; RLS and existing validated constraints remain intact. Dry run selects only `20261219090000_add_recipe_count_references.sql`. See [hosted preflight evidence](../catalog/V2_SHANGHAI_HOSTED_PREFLIGHT.md).

No private row export, hosted schema application, account/email test, commit, push, merge or deployment occurred. Explicit shared-backend application and staging-publication approval remain the next gate; production frontend stays at 81. Check protected backup/rollback readiness and revalidate the reviewed source before actual application. F8 remains NOT STARTED.

## Shanghai shared-backend application - 2026-12-19

The owner explicitly approved only migration 20261219090000 after backup/compatibility checks, followed by reviewed commits/push for staging only. A fresh Windows-profile-encrypted application backup outside Git passed round-trip and disposable local three-table restore/row-fidelity verification; the earlier portable owner-encrypted archive remains present. This bounded backup excludes Auth/provider/Storage recovery and is not a new off-device archive.

Repeated preflight/dry run passed, then only the reviewed migration was applied. Hosted read-back verifies nine expected ledger entries, source-identical count helper/create/update RPC bodies, fixed search paths and intended execute privileges, validated count/unit constraints, unchanged earlier constraints/RLS/policies/table grants and unchanged aggregate row counts. No hosted account/email test or real-user row mutation occurred. See [application evidence and limits](../catalog/V2_SHANGHAI_HOSTED_PREFLIGHT.md).

Staging-only phase commits/push are authorized and in progress. Production frontend merge/release is NOT AUTHORIZED; main/public aliases remain at the 81-food source. Owner phone/desktop staging acceptance follows verified Preview publication; F8 remains NOT STARTED.

## Shanghai 84-food staging publication - 2026-12-19

Owner-authorized closeout and implementation commits ddc5687/65df441 were pushed only to feature/shanghai-recipe-estimates; draft PR #53 is open. All five checks passed on implementation head 65df441b53ce97e595b97c6681f990a92a8e2378. Exact-source READY staging Preview and the established protected stable URL passed compiled 84-food/source/config/header/logo and actual alias/content checks. Main and both public frontend aliases remain at 4665abc. The approved shared-backend migration/read-back is already complete.

Owner phone/desktop staging acceptance is PENDING. See [the exact checklist and copy-paste URL](../catalog/V2_SHANGHAI_STAGING_REVIEW.md). The final documentation-only handoff head must pass fresh exact-head checks before delivery; final source/check links are retained in PR #53 and ignored handoff evidence. No production frontend merge/release, further migration or F8 is authorized.

## Shanghai final owner staging acceptance - 2026-12-19

The owner reported "Shanghai staging passed" after the final handoff for source f4f866f45ca6dff08d1b5dea36587408c2d46bcd, READY Preview dpl_7FYatX63rLYki2KF3vnozTbReDtC and draft PR #53. All five exact-head checks, actual protected stable-alias/content verification and unchanged public frontend/main had passed before handoff. The 84-food staging candidate is OWNER-ACCEPTED. Human results are attributed; no extra device/browser or individual result is inferred.

The count migration is already applied/verified; no further hosted migration is needed for the planned frontend release. Acceptance notes are local/uncommitted. Production release requires separate explicit approval to commit/push acceptance docs, mark PR #53 ready, recheck all exact-head/review gates, merge only if they pass, verify production and synchronize main. Stop before F8. See [accepted staging evidence](../catalog/V2_SHANGHAI_STAGING_REVIEW.md).

## Shanghai production release authorization - 2026-12-19

The owner explicitly approved committing/pushing the staging acceptance documentation, marking PR #53 ready, rechecking every exact-head/review/Preview gate, merging only if all pass, verifying the 84-food production release and synchronizing main, then stopping before F8. This supersedes staging-only publication limits for this bounded release. Execution is pending at this entry; no successful merge or public acceptance is inferred. The existing count migration is already applied/verified; no further SQL, provider change or unrelated work is authorized.

## Shanghai 84-food production technical verification - 2026-12-19

Acceptance/authority commit b8c0633 passed all five exact-head PR #53 checks, branch/review rules, zero unresolved threads, accepted-runtime/file-scope checks and READY exact-source Preview verification. The authorized normal SHA-locked merge completed as 9a38cc1ecfeda56fe37f569635ce48a1293e2bf2. READY Production dpl_3gNFCc6uxMe4vGJJTp7DzfYioczP serves that source at https://caloriecheck.vercel.app/ and the retained old alias, with 84 foods and dataset v2-recipe-demo-2026-12-19.

Exact public source/nutrient values, recipe metadata, runtime equality beyond declared build/native-form flags, old-root query-preserving redirects, callback entry pages/assets, eight headers, unchanged logo/public service configuration, anonymous Auth health and retained Preview protection passed bounded read-only verification. The nine-migration backend and reviewed RPC/RLS/constraint contracts passed read-back. No additional migration, provider change, live email, real-token exchange or hosted test write occurred. No signed-in/physical-device public acceptance is claimed.

Post-merge Security CI 50444139402 passed 555 tests with zero failures/skips, build, zero dependency vulnerabilities and credential scan; CodeQL 50444139337 also passed at that source. Local main was fast-forwarded to origin/main; merged tree equals the approved head and research uploads remain excluded/preserved. See [production evidence](../catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

Technical release is VERIFIED; final owner public smoke is PENDING. Post-release closeout notes are local/uncommitted; no new direct main push. Stop before F8 and unrelated work. Owner should perform the short public recipe/log/history checklist and report Shanghai production checks passed or exact issues.

## Shanghai final owner production acceptance and UX backlog - 2026-12-19

The owner reported "Shanghai production checks passed" for the public release at 9a38cc1ecfeda56fe37f569635ce48a1293e2bf2. The bounded 84-food release is DONE / OWNER-ACCEPTED. Human acceptance is attributed; no extra device/browser or individual test result is inferred. Post-release closeout notes remain local/uncommitted for reviewed documentation publication.

The owner also requested pending tracking for improvements to the Today hero and possibly an app header, based on a supplied mobile screenshot. Record this as a separate UX review, including top-section hierarchy/spacing and the calorie number/unit wrapping. An additional header is an option to evaluate, not an approved design. No production UI, calorie logic, database, commit, push, deployment or F8 work is authorized by this request.

## Four-tab mobile redesign sequencing review - 2026-12-19

The owner requested evaluation of the supplied CalorieCheck-Mobile-UI package and execution prompt before implementation. All six references and the full brief were inspected. The recommendation is to close out the accepted release and prepare F8/F9 first, then implement the separately approved redesign before broad F10 sharing; unrelated backlog features need not block it. The embedded implement-now/current-branch instructions were not executed. See [the recorded pending scope and compatibility review](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md). No branch, runtime, reference cleanup, backend or publication change occurred.

## V2-F8 local contribution documentation - 2026-12-19

Owner authorized proceeding with pending work; F8 is the next bounded implementation phase. CONTRIBUTING.md, the native PR checklist and a README discovery section now document source/identity/preparation evidence, explicit zero/null values, food-specific mass/volume/count servings, permitted record paths, preserved history, exact local checks and maintainer release gates. Scope guidance is not a technical GitHub editing restriction. The 84-food validator and 555 Node tests passed; the initial sandbox EPERM was resolved by permitted execution outside the sandbox. See [deliverables, evidence and exact owner actions](../catalog/V2_F8_CONTRIBUTION_REVIEW.md).

F8 is LOCAL DOCUMENTATION READY / OWNER REVIEW PENDING, not publicly published or DONE. Accepted Shanghai closeout notes and user reference moves remain preserved/uncommitted on main. No branch, commit, push, merge, runtime/backend/provider change, F9 or redesign implementation occurred. F9 follows F8 acceptance and separate authorization; the redesign remains deferred.

## F8 local approval and staging publication authority - 2026-12-22

Owner approved F8 locally and authorized maintenance branch creation, separate Shanghai closeout/F8 documentation commits and staging-only push with private references excluded. Branch maintenance/shanghai-closeout-f8-docs preserves current work; closeout commit 823a952 is isolated. Owner staging review and default-branch publication remain pending. No production merge/deployment, backend changes, F9 or redesign execution is authorized. See V2_F8_CONTRIBUTION_REVIEW.md for exact review and after-staging steps.

## F8 technical staging verification - 2026-12-22

Separate closeout/F8 commits 823a952/7b6f976 are pushed in OPEN/draft PR #60. All five checks passed at exact implementation head 7b6f976; READY Preview dpl_5GfCWTmSrwWLgZqyGrz1H1RH6VSo and the existing protected stable alias passed 84-food/staging/config/header/content verification. Production aliases/main remain at 9a38cc1; no backend, provider or live user action occurred. Private reference uploads and user moves remain unstaged. Owner F8 staging review is PENDING; final documentation handoff receives fresh checks before delivery. No merge/production release, F9 or redesign execution is authorized. Exact owner and after-staging actions: V2_F8_CONTRIBUTION_REVIEW.md.

## F8 owner staging acceptance and publication approval - 2026-12-22

Owner reported F8 staging passed at final 4bf8898 handoff and explicitly approved acceptance-doc commit/push, marking PR #60 ready, rechecking all gates, conditional normal merge, production/default-branch documentation/template verification and main synchronization, then stopping before F9. Prior staging-only limits are superseded for this bounded release. Acceptance is attributed; no additional device/test result is inferred. Execution/verification remain pending at this entry. See V2_F8_CONTRIBUTION_REVIEW.md.

## F8 publication and final verification - 2026-12-22

Acceptance commit 94914c8 passed all five exact-head checks, normal review/branch rules, zero unresolved threads and the exact-source READY Preview/runtime comparison. Owner-authorized PR #60 merged without bypass as bd98b8f5282f5995e11b116121e69fa3a1aab023. READY Production dpl_CFoSmq5VvJT1KE4NPaVyp1EksT77 serves that exact main source at both retained public aliases. Canonical/old-domain redirect, tokenless callback entry pages, eight security headers, unchanged logo/public service configuration, all 84 foods and runtime equivalence beyond declared build metadata/native-form flags passed read-only verification.

CONTRIBUTING.md, README.md, F8 review and the sole .github/PULL_REQUEST_TEMPLATE.md were read from main and match the reviewed bytes. Native template publication/default path is verified; no real new PR form was submitted or signed-in template rendering exercised. Preview protection/stable alias remain intact and private reference uploads were excluded. No account/email/provider/backend/data mutation occurred.

Post-merge main Security CI 50978201079 and CodeQL 50978201197 passed at the same source: 555 tests, zero failures/skips, build, zero dependency vulnerabilities and credential scan. Merged tree equals reviewed head; local main is synchronized with origin/main. User reference moves/uploads remain preserved. F8 is DONE within the approved documentation scope; F9 NOT STARTED. These post-merge verification notes are local/uncommitted for the next approved documentation workflow, not a direct main push. See V2_F8_CONTRIBUTION_REVIEW.md.

## V2-F9 local tester-guide preparation - 2026-12-22

Owner approved preparing/verifying F9 locally, updating trackers and stopping before commits/push. README now opens with a simple six-step public tester quick start and direct app/bug/food-request links. Owner feedback on 2026-12-22 simplified the first section; existing detailed scope/examples/reporting guidance is retained in optional collapsed notes. Further substantive guide updates wait until the remaining work is finished. Stale current 76/81-food and unsupported-Shanghai claims were reconciled. Current released behavior is distinguished from the deferred redesign and other proposals.

Local verification: catalog validation at 84, all ten documented engine examples, six unavailable RecipeTin nutrients, actual issue-form routes and 263 existing focused catalog/recipe/weekly/auth tests passed (zero failures/skips). Local Markdown targets, final tracker equality and diff/scope checks are checked before handoff. No fresh hosted account/email/browser/device acceptance, production build, full-suite or security-audit pass is claimed. No runtime/data/backend/test changes.

F9 is LOCAL READY / OWNER REVIEW PENDING, not publicly published or DONE. Existing F8 closeout notes and user reference moves/uploads remain preserved on main. No branch, stage, commit, push, deploy, invitation, redesign or F10 work occurred. See V2_F9_TESTER_GUIDE_REVIEW.md for the review checklist, complete pending inventory and next approval.

## Confirmation UX pending clarification and iPhone usage report - 2026-12-22

The requested Account confirmed -> Return to login -> manual credential login flow was already listed in the separate F9 product backlog. The owner reconfirmed it; it is now a distinct pending item in the overall checklist, not completed authentication work. Existing verification/login remain implemented; this changes the automatic post-confirmation session/UI journey and requires separate implementation approval. No auth behavior changed here.

Owner reports that a user is already using the app on a physical iPhone. Record real-device usage as owner-reported, with model/iOS/browser/individual flow results unspecified. This updates the previous unavailable-device context without asserting a complete iPhone/Safari or accessibility acceptance pass. F9 remains LOCAL READY / OWNER REVIEW PENDING; the next action remains its review/publication approval.

## F9 local approval and staging publication authority - 2026-12-22

Owner approved F9 locally and authorized maintenance branch creation, separate F8 closeout/F9 documentation commits and push for staging/PR review only. Branch maintenance/f8-closeout-f9-guide preserves all current work; F8 closeout is isolated in 6e6a0d0. Private reference uploads/user moves remain excluded. No merge, production deployment or redesign is authorized. Technical checks and owner staging review follow publication; see V2_F9_TESTER_GUIDE_REVIEW.md.

## F9 technical staging verification - 2026-12-22

Separate F8 closeout/F9 commits 6e6a0d0/b3dab03 are pushed in OPEN/draft PR #61. All five checks passed at exact implementation head b3dab03. READY Preview dpl_6XrkTu6pqFUAMmSy5sbsm7ZBFGVH and the existing protected stable alias passed staging/84-food/config/header/content verification. Main/public aliases remain at bd98b8f; private uploads/user moves remain unstaged. Final documentation handoff receives fresh exact-head checks before delivery. Owner F9 staging acceptance is PENDING. No merge/production release, redesign or F10 action. See V2_F9_TESTER_GUIDE_REVIEW.md for exact review and after-staging steps.

## F9 owner staging acceptance - 2026-12-22

Owner reported F9 staging passed for final handoff e06373756cda594e1112a9fbd28cb900e9dd057b and READY protected Preview dpl_C4zApFAQKzoNmpXhQbcpGHwStQVe in draft PR #61. All five exact-head checks and stable-alias/content/configuration verification had passed before handoff. This records owner acceptance of the supplied guide/unchanged-app checklist; no additional device, individual result or new agent-run hosted test is inferred.

F9 is OWNER STAGING ACCEPTED, not DONE or main-published. Acceptance notes remain local/uncommitted. Production publication requires separate explicit approval, fresh gates and post-merge/default-branch verification. No commit/push, merge, deployment, redesign or F10 action is authorized by this acceptance. See V2_F9_TESTER_GUIDE_REVIEW.md.

## F9 publication approval - 2026-12-22

Owner explicitly approved acceptance-document commit/push, marking PR #61 ready, fresh exact-head/review/Preview gates, conditional normal merge, production/default-branch README verification and main synchronization, then stopping before the redesign. This supersedes the earlier staging-only restrictions for the bounded F9 publication. Execution/verification pending at this entry; no successful release inferred. No runtime/backend/provider/data/redesign/F10 action authorized. See V2_F9_TESTER_GUIDE_REVIEW.md.

## F9 publication and final verification - 2026-12-22

Acceptance commit 8d14b63 passed all five exact-head checks, branch/review rules, zero unresolved threads and exact-source READY Preview/runtime comparison. Owner-authorized normal PR #61 merge completed as c80c2050d2c4fff6fefc0543b3d7a08ec69c7897. READY Production dpl_GvKnVsAwH8gHi9toGkuTrGiFiquR serves that exact main source at both retained public aliases. Canonical/old-domain redirect, tokenless callback entry pages, eight security headers, unchanged logo/public service configuration, all 84 foods and runtime equivalence beyond declared build metadata/native-form flags passed read-only verification.

Default-branch README matches the reviewed bytes: six simple quick-start steps, direct feedback links and balanced optional details. CONTRIBUTING.md, the sole native PR template and F9 review are also published as reviewed. No real PR/issue was submitted; no signed-in rendering/device acceptance is inferred. Protected stable Preview and private-reference exclusions remain intact. No hosted account/email/backend/provider/data mutation occurred.

Post-merge main Security CI 50994274673 and CodeQL 50994274520 passed at the same source: 555 tests, zero failures/skips, production build, zero dependency vulnerabilities and credential scan. Merged tree equals reviewed head; local main is synchronized with origin/main. Existing user reference moves/uploads remain preserved. F9 is DONE within the approved documentation scope. Stop before the redesign and F10. These post-merge verification notes remain local/uncommitted for the next approved documentation workflow, not a direct main push. See V2_F9_TESTER_GUIDE_REVIEW.md.

## Current Overall Progress Checklist - Through Community Testing

Updated 2026-12-23 (Asia/Manila). This is the current checklist; completed release statuses above do not reopen those phases. Checked means completed with recorded evidence. Unchecked means pending, even when its plan is written. Later implementation and release steps require separate approval.

### Completed baseline

- [x] Version 2 released and frozen; freeze publication is on main at f6292f1.
- [x] V2-F0 plan approved (historical target 80 within 60-100); revised F1 first-release pool of 76 total is now owner-approved.
- [x] Initial V2-F1 candidate inventory/source-matrix planning reviewed; all candidates and 12 client requests preserved.
- [x] FNRI non-commercial-use/attribution reply received and acknowledged; indexed official evidence revalidated with explicit live-access and row-level limits.
- [x] Follow-up planning and F1 source/count review approved; F2 foundation accepted; F3's 65 additions and banana-family choices owner-approved; F4 owner-approved 2026-12-17; F5 local/technical Preview checks passed and owner reported staging passed on 2026-12-17. The approved 76-food catalog is now released to production; owner public smoke passed by human report on 2026-12-17.

### Execute in this order

- [x] 1. Owner approved catalog branch synchronization and F1 revalidation on 2026-12-16. No food records yet.
- [x] 2. Catalog branch synchronized with frozen main in approved commit 3327915; separate phase commits preserve the reviewed work. References and prior plans preserved; no merge into main or production release.
- [x] 3. V2-F1 source/preparation/serving review completed with explicit indexed-evidence limits and deferrals; all historical rows retained.
- [x] 4. Owner approved the 76-total first pool, Lakatan, five deferrals, grams-only additions, five partial entries, matching contract and indexed-evidence limits before F2.
- [x] 5. V2-F2 OWNER-APPROVED: facade/legacy/schema/validator, immutable data, shared normalization and CLI; F2 checkpoint passed 207 tests. F3 preserves its original-record fingerprints.
- [x] 6. V2-F3 OWNER-APPROVED: 65 additions in 25/29/11 batches, 76 total foods, grams-only new data and banana choices; F3 checkpoint passed 282 tests. Production release passed in PR #12.
- [x] 7. V2-F4 OWNER-APPROVED 2026-12-17: 254 names/aliases, 55-case query matrix, quantities/units/conversions/null handling, source-specific matching fixes and local browser controls. See V2_F4_MATCHING_SERVING_VERIFICATION.md. Source records unchanged.
- [x] 8. V2-F5 DONE / OWNER STAGING ACCEPTED 2026-12-17: local regression/build/security, database/API, all-76 persistence, four-browser journeys and exact-source Preview checks passed. Owner reported "F5 staging passed" for review head 5642a26; all five PR checks remain green. No extra device coverage is inferred. See V2_F5_STAGING_VERIFICATION.md.
- [x] 9. Owner-approved catalog release: acceptance docs committed/pushed as 6c95dd7; all five checks and review gates passed; PR #12 merged as 359f0b0; exact-source READY Production verified at both addresses; main CI/CodeQL passed and local main synchronized. Owner public smoke passed by human report on 2026-12-17; see V2_F5_CLOSEOUT.md.
- [x] 10. V2-F6 DONE / OWNER-ACCEPTED 2026-12-17: PR #48 released as 84da452 after five gates; actual redirect/callback/asset/Preview checks and main CI/CodeQL passed. Owner reported "F6 production checks passed" for the final public checklist and authorized documentation closeout PR #49 through fresh gates. See V2_F6_CLOSEOUT.md.
- [x] 11. V2-F7 DONE / OWNER-ACCEPTED 2026-12-17: PR #50 merged as 624a60c; exact-source READY production, redirects/callback assets/headers, unchanged 76 foods/service configuration, main CI/CodeQL and main synchronization passed. Owner reported "F7 production checks passed" for the final public/native-form checklist. Human results are attributed; no automatic request/food insertion. F7 closeout documentation was published through PR #51 on 2026-12-18. See V2_F7_REQUEST_INTAKE_REVIEW.md.
- [x] 11a. Auth email maintenance DONE / OWNER-ACCEPTED 2026-12-18: PR #51 released as 945cbdc after exact-head gates; production/main CI/CodeQL and synchronization passed. Owner reported "Email maintenance production passed". Gmail retained with no universal Inbox guarantee; local release/acceptance evidence awaits reviewed documentation closeout. See AUTH_EMAIL_DELIVERY_INCIDENT.md.
- [x] 11b. 81-food reconciliation STAGING OWNER-ACCEPTED 2026-12-19: 543 local tests, responsive Chrome/axe checks and five exact-head PR #52 gates passed at 25e9773; owner reported staging passed. G120 corrected, D225 unspecified, R077 unique and separate MEXT reference. See V2_FOOD_FOLLOWUP_STAGING_REVIEW.md.
- [x] 11b-release. PR #52 production release VERIFIED 2026-12-19: acceptance docs 8a561e3; five exact-head gates and review rules passed; normal merge 4665abc; exact-source READY production, 81-food artifact/redirect/callback/header/config checks and main CI/CodeQL passed; local main synchronized. No Supabase or Shanghai changes.
- [x] 11b-owner. Final production acceptance reported by owner on 2026-12-19: "81-food production checks passed" at released source 4665abc. No extra device/test coverage inferred.
- [x] 11b-closeout. Accepted 81-food closeout documentation published to main through merged PR #53 (merge 9a38cc1); original release remains owner-accepted.
- [x] 11c. Shanghai source/count proposal OWNER-APPROVED 2026-12-19: pork, chicken and related RecipeTin estimates accepted using source-specific pieces/servings; count/evidence/history/server contract approved for local implementation. The earlier optional third-record decision is resolved; target is 84.
- [x] 11d. Shanghai C/D LOCAL IMPLEMENTATION VERIFIED: branch feature/shanghai-recipe-estimates; 84-food candidate, original 81 facts preserved; grouped choices, count units, captured evidence/history and partial totals implemented. 555 Node tests, 279 pgTAP checks and all-84 local persistence passed. See V2_SHANGHAI_LOCAL_VERIFICATION.md.
- [x] 11e. Owner approved proceeding after local/migration review. Hosted read-only compatibility preflight and migration dry run passed on 2026-12-19; only 20261219090000 is pending, earlier RPC/grant/policy fingerprints match, existing rows are compatible. See V2_SHANGHAI_HOSTED_PREFLIGHT.md.
- [x] 11f-schema. Owner-authorized shared-backend migration 20261219090000 APPLIED / VERIFIED after fresh protected backup/local restore and repeated compatibility/dry-run checks. Nine-version ledger, source-identical RPCs, intended grants/search paths, constraints/RLS and unchanged aggregate counts verified; public frontend still 81. See V2_SHANGHAI_HOSTED_PREFLIGHT.md.
- [x] 11f-preview. Authorized separate commits/push, draft PR #53 and final exact-source READY 84-food stable Preview verified at f4f866f; all five final-head checks and protected-alias/content verification passed. Public frontend/main unchanged.
- [x] 11f-owner. OWNER STAGING ACCEPTED 2026-12-19: owner reported Shanghai staging passed for the final f4f866f handoff. Acceptance notes local/uncommitted; no extra coverage inferred. Production release remains separately gated.
- [x] 11g-release. Owner-authorized PR #53 production release TECHNICALLY VERIFIED at 9a38cc1: five release-head gates, branch/review rules, exact-source READY 84-food production, post-merge 555-test Security CI/CodeQL and main synchronization passed. No additional migration.
- [x] 11g-owner. OWNER PRODUCTION ACCEPTED 2026-12-19: owner reported Shanghai production checks passed at release 9a38cc1. The 84-food release is DONE / OWNER-ACCEPTED; no extra coverage inferred.
- [x] 11g-closeout. Shanghai closeout commit 823a952 published to main through owner-approved PR #60 merge bd98b8f on 2026-12-22. Original 84-food release remains owner-accepted.
- [x] 12. V2-F8 DONE / PUBLICATION VERIFIED 2026-12-22: owner staging passed; acceptance docs 94914c8 passed five exact-head/review gates; PR #60 merged as bd98b8f. Exact-source READY production, unchanged 84-food runtime/config/headers/redirects, reviewed default-branch documents and sole native PR template verified. Main 555-test Security CI/CodeQL passed; local main synchronized. No F9 or redesign started. F8 post-merge closeout notes subsequently published through PR #61 at c80c205.
- [x] 13. V2-F9 DONE / PUBLICATION VERIFIED 2026-12-22: owner staging accepted; acceptance docs 8d14b63 passed five exact-head/review gates; PR #61 merged as c80c205. Exact-source READY production, unchanged 84-food runtime/config/headers/redirects and reviewed six-step README/default-branch documents verified. Main 555-test Security CI/CodeQL passed; local main synchronized. F8 closeout separately published. At F9 closeout the redesign and F10 had not started.
- [x] 13a. Local four-tab implementation on feature/mobile-ui-redesign. Private design package excluded. 559 Node tests, 279 local SQL checks, four browser runs and production build passed. See [local review and limitations](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md).
- [x] 13a.1. Owner approved the local redesign including Edit Food and authorized separate commits and a staging-only push.
- [x] 13a.2. Owner accepted the four-tab staging build at `41668e1` on PR #62.
- [x] 13a.3. PR #62 merged at dcbe190 after all checks passed. Production verified, main synchronized and owner production acceptance received.
- [x] 13a.4. Header recolor and Analyze focus fix verified locally. The full browser fixture passed twice on WebKit and once each on Chrome, Edge and Firefox. All 559 tests, build and security checks passed.
- [x] 13a.5. Owner accepted the protected Preview at `0fbb8f5` and approved production release of PR #63.
- [x] 13a.6. PR #63 merged at `330bde9` after five checks passed on `d79dee3`. Production assets, headers, redirects, callback entry pages, main Security CI and CodeQL verified. Main synchronized. Owner confirmed production on 2026-12-23.
- [x] 13b.1. Refresh the six-step README and optional walkthrough for the released four tabs. Reconcile the remaining work in the trackers.
- [x] 13b.2. Owner approved the local README and trackers on 2026-12-23 and authorized separate commits for staging review only.
- [x] 13b.3. Owner accepted the staged guide at `4a2784d` on PR #64. All five checks passed, six steps rendered and both form targets matched. Publication authorized subject to fresh checks.
- [x] 13b.4. PR #64 merged at `60ad635` after five checks passed on `c57bc94`. Default-branch README, form targets and unchanged production runtime verified. Main synchronized. Security CI and CodeQL passed.

### Phase 2 — User-requested features

- [x] P2 plan prepared. See the [Phase 2 implementation plan](PHASE_2_USER_REQUESTED_FEATURES.md) for branch proposals, contracts, tests, approval points and rollback.
- [x] Owner approved the Phase 2 plan and a documentation-only draft PR on 2026-12-23.
- [x] PR #65 merged at `7d3c99b`. All five checks passed on `6093357`. Six published documents matched, seven feature sections rendered, main synchronized and main Security CI and CodeQL passed.
- [x] Insert P2-00 before feature development. Record the proposed audit, guidelines, repository organization, dependencies and acceptance criteria.
- [x] Owner approved the planning amendment and read-only audit.

### P2-00 — Architecture and repository organization

- [x] **P2-00.1 Audit accepted.** Reviewed 293 tracked paths at `7d3c99b`, 60 proposed moves, 559 passing Node tests and intermittent WebKit failures. No files moved during the audit.
- [x] **P2-00.2 Guidance and tests.** Owner accepted the engineering standards, characterization tests, path checks and investigation locally.
- [x] **P2-00.2 WebKit follow-up.** Owner approved the correction and regression checks locally.
- [x] **P2-00.2 staging.** Owner accepted the protected Preview at `570562c` and approved conditional release of PR #66. See [verification results](PHASE_2_USER_REQUESTED_FEATURES.md#progress-and-handoff).
- [x] **P2-00.2 publication.** PR #66 merged at `97e05d4`. Production verified, main synchronized and owner production checks passed.
- [x] **P2-00.3 documentation and staging.** Owner accepted the [index and move register](../README.md), PR branch navigation and protected Preview at `9f13ee9`.
- [x] **P2-00.3 publication.** PR #67 merged at `dedeea3`. Production and default-branch navigation verified, main synchronized and owner checks passed.
- [x] **P2-00.4 Repository layout and naming.** PR #68 merged at `1824561`. Production theme assets, favicon and owner checks passed.
- [x] **P2-00.5 Refactoring.** PR #69 merged at `7249a90`. Production bundle, assets and owner checks passed.
- [x] **Quantity validation maintenance.** PR #70 merged at `929d93c`. Owner confirmed [quantity safeguards](PHASE_2_USER_REQUESTED_FEATURES.md#quantity-validation-maintenance) after refreshing production.
- [x] **Deployment update notification — local.** Owner approved Adaptive Glass and the revised layout on 2026-12-24.
- [x] **Hosting decision.** Reuse Supabase for Preview and Production. Require a separate staging database before F10.
- [x] **Shared release controls — local.** Owner accepted scoped publishers, audience RLS and migration safeguards on 2026-12-28.
- [ ] **Auth and retry maintenance.** Local verification passed on 2026-12-28. Owner review pending for the updated journey, large-text layout and forward migration `20261228090000` locally.
- [ ] **Hosted preparation.** Verify migration CI and [operator steps](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging). Hosted preflight, application and provisioning require separate approvals.
- [ ] **Notification release.** Verify A/B on staging, obtain acceptance and publication approval, then test the default-branch workflow against staging. Production rollout and manual announcement require independent decisions.
- [ ] **P2-00.6 Closeout.** Reconcile every file, verify tests and navigation, complete owner and release reviews for approved changes and record acceptance before requesting P2-01.

### Features after P2-00 acceptance

Each feature below is proposed. Check it off only after implementation, verification and owner acceptance. Record intermediate evidence alongside the feature. Use a separate approved branch and PR per feature.

- [x] Released in PRs #62 and #63. Today hero and header, four-tab navigation, Edit Food, recent suggestions, weekly chart, profile review, Light/Dark/System, theme-specific logo and WebKit press fix.
- [ ] **P2-01 · Email confirmation and manual login.** Define the session transition for a verified link. Show Account confirmed and Return to login. Preserve unrelated sessions, handle expired links and test recovery separately. Existing email verification works and can sign the user in.
- [ ] **P2-02 · Custom daily calorie target.** Review the reported discrepancy and safeguards. Define calculated/custom modes independent of weight goals, server validation, source labels, effective dates, historical targets and returning to calculated mode.
- [ ] **P2-03 · Direct past-date logging.** Allow a date before saving from Analyze. Define timezone boundaries and historical target behavior. Existing entries already support date and time corrections.
- [ ] **P2-04 · Meal groups.** Define breakfast, lunch and dinner, decide whether to include snacks, and preserve older ungrouped entries and totals.
- [ ] **P2-05 · Serving units.** Compare simple and Advanced input, then add supported pieces, cups and other measures per food. Require evidence for each conversion. Preserve native Shanghai counts and unavailable nutrients.
- [ ] **P2-06 · Food evidence.** Verify the combined munggo with kalabasa, shrimp and okra. Document the actual recipe, yield or servings, and estimate limitations. Keep existing ingredient and soup records distinct. Apply F8 review to further additions.
- [ ] **P2-07 · Home screen.** Review a shortcut and branded icon first. Scope installable PWA, standalone launch and any offline data handling separately.

### Phase 3 — Operations and verification

Continue routine monitoring. Bring environment isolation or device checks forward when required by a Phase 2 change.

- [ ] **Physical devices and accessibility.** Record iPhone model, iOS and Safari versions. Check signup, recovery, all tabs, Analyze presses and appearance. Include screen readers, large text, keyboard focus and zoom. Reported iPhone use and automated WebKit runs provide partial coverage.
- [ ] **Email delivery.** Monitor Gmail SMTP limits, bounces, Inbox and Spam for confirmation and recovery. Review a transactional provider if needed. Keep credentials and message links private.
- [ ] **Environment isolation before F10.** Provision and verify independent staging Supabase, synthetic accounts and data, secrets, redirects, mail and Turnstile before any community testing. Until then keep destructive and security exercises local.
- [ ] **Security maintenance.** Review dependencies, provider settings, remaining verification gaps in [the audit](../security/SECURITY_AUDIT.md) and quotas for repeated authenticated writes. Preserve legitimate retries and test any changes in isolation. The initial audit and V2 freeze are complete.

### Phase 4 — Deferred community testing and follow-up

Owner deferred F10 and the related campaign on 2026-12-23. No invitation drafting, distribution, organized intake or campaign triage until explicitly resumed. Recheck the 13b guide against the released app first. Existing support channels and normal incident response remain available. The numbers below retain the original checklist IDs.

- [ ] 14. V2-F10 (DEFERRED). After verified isolation and explicit owner approval share only the agreed isolated target. Use synthetic data for functional and usability feedback.
- [ ] 15. (DEFERRED) Collect and triage tester issues/food requests, remove private information from public reports, reproduce confirmed defects, review fixes and run relevant regression checks before approved releases. Record results and unresolved limitations.
- [ ] 16. (DEFERRED) Review community-test outcomes and agree the next bounded catalog batch or follow-up; requested foods remain pending until their sources and records pass review.

- [ ] **Separate security-testing approval.** Agree on isolated targets, permitted techniques, limits, reporting and stop conditions before inviting security testers. Preview shares the live backend. No production or third-party testing is authorized.

### Phase 5 — Release consolidation

- [ ] **Future release review.** After triage, agree on scope and version, resolve prioritized defects, repeat regression and security checks, update documentation and record a separately approved baseline.

**Next action:** Review the [PR #76 preparation evidence](../releases/PR76_INFRASTRUCTURE_PREFLIGHT.md): protected metadata access implemented locally; established staging alias reassignment prepared; fresh backup and repeated migration verification recorded there. Owner approved separate commits and pushing this preparation for PR review with hosted notices disabled. Verify the new PR checks, then stop before hosted changes. Complete portable off-device recovery evidence before hosted migration approval. P2-00.6 remains pending and F10 deferred.
