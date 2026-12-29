# CalorieCheck Version 2 — Architecture Decision Record

Status values: `ACCEPTED`, `PROPOSED`, `SUPERSEDED`, `REJECTED`.  
Research support is recorded in [V2_RESEARCH.md](../product/V2_RESEARCH.md).

## V2-ADR-001 — Version 2 Product Scope

**Status:** ACCEPTED  
**Decision:** Version 2 adds authentication, private profiles, evidence-based calorie targets, explicit food logging, daily/weekly tracking, settings, persistence, and deployment. The frozen Version 1 calculator remains the nutrition engine and its 11-food demo catalog remains the nutrition source.  
**Reason:** This creates a coherent authenticated tracker without combining it with the separate challenge of production-scale food search.  
**Consequences:** Production nutrition search moves to a later unassigned version. V2 must preserve V1 regressions.

## V2-ADR-002 — Backend and Authentication Provider

**Status:** ACCEPTED  
**Decision:** Use Supabase Auth and PostgreSQL.  
**Reason:** Profiles, effective target history, owned food logs, date-range aggregation, constraints, migrations, and database-enforced row ownership are relational. Supabase supports those needs in one service.  
**Alternatives:** Firebase remains viable and has strong offline capabilities, but Firestore document modeling and rules are less direct for the chosen history and aggregation model. Full offline sync is out of scope.  
**Consequences:** Use the Supabase CLI, SQL migrations, RLS, and the JavaScript client. Provider configuration remains an external human action.

## V2-ADR-003 — Frontend Build Tool

**Status:** ACCEPTED  
**Decision:** Adopt Vite while retaining semantic HTML, custom CSS, and vanilla JavaScript.  
**Reason:** Vite adds dependency management, a development server, environment modes, deterministic production builds, and static deployment without requiring a frontend framework.  
**Consequences:** V2-P1 introduces `package.json`, pinned dependencies, scripts, a `dist` build, and environment documentation. Existing V1 modules are preserved or moved only when justified.

## V2-ADR-004 — Frontend Hosting

**Status:** ACCEPTED  
**Decision:** Use Vercel for frontend staging and production.  
**Reason:** It has a direct Vite deployment path, Git/CLI previews, environment-scoped values, HTTPS, custom domains, and documented Supabase auth redirect patterns.  
**Alternatives:** Netlify and Cloudflare Pages both meet the core static-hosting requirements.  
**Consequences:** The original separate-project release arrangement is superseded for the initial V2 release by V2-ADR-037: retain the existing Vercel project with Production and Preview environments. Separate hosted staging is deferred until after V2 integration to main. Hobby remains personal/non-commercial; recheck terms/limits before release.

## V2-ADR-005 — Environment Separation

**Status:** SUPERSEDED FOR INITIAL V2 RELEASE BY V2-ADR-037 (user-approved 2026-12-12)
**Decision:** Use local, staging, and production environments. Staging and production each use separate Supabase projects and separate Vercel configuration.  
**Reason:** Auth redirects, users, personal data, migrations, and credentials must not cross release boundaries.  
**Consequences:** Staging is created in V2-P1 with synthetic data. Production is created in V2-P12. The same versioned migrations are promoted after review.

**Current disposition:** Local Docker remains isolated. Hosted Preview and Production intentionally share the existing Supabase backend for this release; do not claim preview-data isolation. Separate hosted staging follows after V2 integration to main. Preserve existing users and records.

## V2-ADR-006 — Authentication Scope

**Status:** ACCEPTED  
**Decision:** Support email/password signup, required remote email verification, login, logout, session restoration, password reset, protected views, and recoverable errors. Do not add social login in V2.  
**Reason:** It fulfills the product journey with a smaller security and UI surface.  
**Consequences:** Staging and production require allow-listed confirmation/reset URLs. Production requires a suitable SMTP sender. Protected rendering waits for initial session resolution.

## V2-ADR-007 — Identity and Profile Model

**Status:** ACCEPTED  
**Decision:** Keep identity/credentials in managed `auth.users` and create a private `public.profiles` row keyed to the auth user ID. Create the profile explicitly during onboarding instead of using an automatic signup trigger.  
**Reason:** The public schema is the supported application-data pattern, while explicit onboarding avoids a fragile trigger blocking signup.  
**Consequences:** `profiles.user_id` references the auth primary key with `ON DELETE CASCADE`; RLS allows only the owner. Email is not duplicated.

## V2-ADR-008 — Minimized Profile Data and Canonical Units

**Status:** ACCEPTED  
**Decision:** Store display name, date of birth, sex used for the source equation, height in centimeters, weight in kilograms, activity category, goal, IANA timezone, and audit/completion timestamps.  
**Reason:** These fields support eligibility, equation selection, personalization, and local-day reporting. Date of birth avoids stale age and supports the 18/19 boundary.  
**Consequences:** Gender identity, pregnancy status, body-fat percentage, health conditions, and other speculative data are not stored. Imperial entry may be a future UI convenience but persistence remains canonical.

## V2-ADR-009 — Maintenance Energy Method

**Status:** ACCEPTED — VERIFIED IN V2-P4
**Decision:** Use the 2023 National Academies Dietary Reference Intakes for Energy equations. Age 18 through 18.99 uses the report's matching adolescent branch; age 19+ uses the adult branch.  
**Reason:** This is a current authoritative method and avoids extending adult coefficients to an unsupported age.  
**Consequences:** The pure engine records methodology, version, equation branch, normalized inputs, activity category, assumptions, and output. The UI presents an estimate with uncertainty, not a prescription.

## V2-ADR-010 — Goal Types and “Healthy”

**Status:** ACCEPTED  
**Decision:** Model `MAINTAIN`, `LOSE`, and `GAIN` as user-selected goals. “Healthy/general wellness” is explanatory context and never a fourth equation.  
**Reason:** No authoritative fourth formula was identified, and the application must not decide a user's goal.  
**Consequences:** Maintain has an accepted method. Lose/gain availability depends on V2-ADR-011.

## V2-ADR-011 — Weight-Change Target Method

**Status:** SUPERSEDED BY V2-ADR-032 ON 2026-11-03
**Decision:** Ship Version 2 with the verified maintenance method only. Keep `LOSE` and `GAIN` as recognized user goal concepts that return an explicit unavailable outcome. Do not implement the Hall model, copy the NIDDK planner, or use a fixed `±500 kcal` adjustment.
**Reason:** The published Hall model requires additional goal, timeframe, continuous activity, body-composition, diet-composition, sodium, and numerical-simulation behavior. The official implementation is listed through NIH technology transfer, no reusable software license was identified, and independent consumer target vectors—especially for intentional gain—were not available for a defensible implementation.
**Consequences:** V2-P4 shipped no deficit, surplus, or dynamic weight-change model. This was the production rule until the separate V2-G0 evidence and product decision established V2-ADR-032. The historical reason for rejecting the Hall/fixed-adjustment approaches remains valid.

## V2-ADR-012 — Eligibility and Life-Stage Scope

**Status:** ACCEPTED  
**Decision:** Personalized targets are available from age 18. Minors receive no target. Pregnancy and breastfeeding are excluded in Version 2.  
**Reason:** The chosen sources have explicit age/life-stage boundaries, and Version 2 does not implement specialized life-stage equations.  
**Consequences:** Use a non-persistent eligibility confirmation and clear limitation. Do not store pregnancy/breastfeeding status or apply generic adjustments.

## V2-ADR-013 — Food Log Snapshot Strategy

**Status:** ACCEPTED  
**Decision:** Store scalar serving/nutrient fields for querying plus a sanitized calculation and provenance snapshot for historical reproduction.  
**Reason:** Old logs must remain meaningful after `foods.js`, serving metadata, or nutrition values change. Serving edits must not silently adopt new source data.  
**Consequences:** Null nutrients remain null. Editing recalculates from the captured reference snapshot. The V1 calculator result is mapped into a log command only after explicit user confirmation.

## V2-ADR-014 — Target History Strategy

**Status:** ACCEPTED  
**Decision:** Store immutable/effective-dated `calorie_targets` with input and methodology snapshots. Close the current row and create a new row when a target-affecting profile or goal value changes.  
**Reason:** Overwriting one target would corrupt historical daily/weekly interpretation.  
**Consequences:** Only one current target may exist per user. Target replacement should be atomic. Completed-day reports resolve the last target effective by the end of that local date; the current day uses the target effective now. Same-day changes update that day's comparison, while prior dates keep their former target.

## V2-ADR-015 — Timezone and Week Boundaries

**Status:** ACCEPTED  
**Decision:** Store instants as PostgreSQL `timestamptz`, profile timezones as IANA names, and each log's `timezone_at_entry` plus stable `local_date`. Weeks run Monday through Sunday.  
**Reason:** “Today” must not depend on server time, and historical dates must not move when a user changes timezone. A fixed week rule is predictable and testable.  
**Consequences:** Browser timezone is only a suggestion. Timezone changes apply to future day assignment; explicit entry edits may change historical dates.

## V2-ADR-016 — Dashboard Aggregation

**Status:** ACCEPTED  
**Decision:** Calculate daily and seven-day totals on demand from `food_logs` and effective target history. Do not create summary tables in V2.  
**Reason:** The data volume and query shape are small, and on-demand sums avoid synchronization bugs.  
**Consequences:** Add indexes for owner/date and effective-target queries. Reconsider summaries only with measured performance evidence.

## V2-ADR-017 — Private Data Authorization

**Status:** ACCEPTED  
**Decision:** Private tables use least-privilege grants plus operation-specific RLS owner policies. No profile is public.  
**Reason:** Enabling RLS alone is insufficient, and browser filtering is not authorization.  
**Consequences:** Every private table requires allow and deny tests for owner, other authenticated user, and signed-out requests before its phase completes.

## V2-ADR-018 — Client and Privileged Credentials

**Status:** ACCEPTED  
**Decision:** The browser receives only the Supabase URL and publishable key. Privileged secret/legacy `service_role` credentials remain in a server-managed environment and never use a `VITE_` prefix.  
**Reason:** Vite embeds `VITE_*` variables into client code, and privileged Supabase credentials bypass RLS.  
**Consequences:** `.env.local` is ignored; `.env.example` documents public placeholders only. Account deletion runs through a protected server function.

## V2-ADR-019 — Account and Data Deletion

**Status:** ACCEPTED  
**Decision:** Include Delete Account in Version 2. A protected server-side function deletes the auth user; foreign-key cascades remove the profile, targets, and food logs.  
**Reason:** Users should control persistent personal data, and the browser cannot safely perform privileged auth deletion.  
**Consequences:** Require explicit confirmation, verify the caller and current provider reauthentication guidance, test cascades and cross-user denial, clear local session state, and explain that the operation is irreversible.

## V2-ADR-020 — Offline Behavior

**Status:** ACCEPTED  
**Decision:** Do not implement offline synchronization or a durable write queue.  
**Reason:** Conflict resolution would add substantial complexity and is not required for V2.  
**Consequences:** Local calculation may continue in an already loaded app, but remote writes and dashboards display clear retryable network states. Unsaved results may remain in memory only.

## V2-ADR-021 — Accessible Weekly Visualization

**Status:** ACCEPTED  
**Decision:** Use a small native CSS/SVG visualization only if it improves comprehension, backed by a semantic textual list/table. Do not add a chart library by default.  
**Reason:** Seven values do not justify a heavy dependency, and information must remain available without vision, color, pointer input, or animation.  
**Consequences:** V2-P8 tests labels, focus, contrast, non-color cues, reduced motion, and equivalence between chart and text.

## V2-ADR-022 — Browser Authentication Lifecycle

**Status:** ACCEPTED
**Decision:** Render a session-checking boundary before any private shell, restore stored sessions with Supabase Auth and validate the current user against the Auth server, defer auth-event work outside the provider callback, and log out only the current browser session. Confirmation and recovery redirects are fixed same-origin URLs generated by the application, and callback parameters are removed after processing. Require remote email confirmation and an eight-character minimum password.
**Reason:** This prevents protected-content flashes, avoids user-controlled open redirects, catches invalid stored sessions, avoids Supabase callback deadlocks, and does not unexpectedly end sessions on a user's other devices.
**Consequences:** The browser uses `?auth=confirm` and `?auth=recovery`; each deployed origin must allow-list those URLs. Signup and reset responses resist account enumeration, provider details never reach visible errors, and a provider configuration that returns an immediate signup session is treated as a blocking confirmation error.

## V2-ADR-023 — Atomic Profile Onboarding Mutation

**Status:** ACCEPTED
**Decision:** Complete initial profile onboarding through one `security definer` PostgreSQL RPC. The function derives the owner from `auth.uid()`, uses an empty search path with schema-qualified objects, validates the profile and target payloads, and writes the profile plus first effective target in one transaction. Grant execution only to `authenticated`, accept no caller-supplied user ID, and revoke direct browser mutations for the onboarding-owned profile and target fields.
**Reason:** The profile and its first target form one logical operation. A single authenticated transaction prevents partial persistence, reduces exposed write privileges, and makes the ownership boundary enforceable in the database.
**Consequences:** The browser supplies canonical validated values and the V2-P4 target snapshot, then consumes the returned profile and target. Identical retries return the existing completed result without adding a duplicate target. Future settings changes that replace an effective target require a separate atomic workflow consistent with V2-ADR-014.

## V2-ADR-024 — Idempotent Food-Log Creation Boundary

**Status:** ACCEPTED
**Decision:** Create initial food logs through one authenticated `security definer` PostgreSQL RPC. A browser-generated UUID serves as both the log ID and idempotency key. The function derives ownership from `auth.uid()`, uses an empty search path with schema-qualified objects, validates the snapshot against its core scalars, and returns an existing row only when an identical retry uses the same ID and payload. Direct authenticated food-log inserts are revoked.
**Reason:** Disabling a button prevents ordinary double clicks but cannot resolve a network response lost after a committed insert. A stable request ID makes retry behavior deterministic while keeping ownership out of browser-controlled input.
**Consequences:** The logging controller retains the complete command after a recoverable failure and retries it unchanged. A conflicting retry fails, another user cannot reuse an existing ID, and future edits remain separate owner-scoped operations. The contract is documented in `V2_DATA_CONTRACTS.md`.

## V2-ADR-025 — Null-Aware Daily Aggregation and Target Resolution

**Status:** ACCEPTED
**Decision:** Build daily summaries on demand from owner-filtered food logs for one stable `local_date`. Resolve the current day's target at the current instant and a completed day's target as the last target that became effective by the end of that date in the profile timezone. Represent each nutrient total as complete, partial, or unavailable rather than coercing missing source values to zero.
**Reason:** Food-log history already contains queryable snapshots, and effective target history already preserves changes. Client-side on-demand aggregation keeps the daily view consistent with V2-ADR-014 and V2-ADR-016 without a summary table or server-time day boundary.
**Consequences:** Calories total all logged calorie snapshots. A nutrient with values on every entry has a complete total; mixed known and null values show a disclosed known partial total; all-null values remain unavailable; explicit numeric zeros remain zero. The interface uses neutral remaining/above language and a labeled native meter only when a target exists.

## V2-ADR-026 — Post-Feature Interface Revision Gate

**Status:** ACCEPTED — APPROVED 2026-10-07

**Decision:** Complete V2-P8 and V2-P9 before revising the full interface, then require the V2-D0 through V2-D6 design program before V2-P10. V2-D0 is a hard external-input gate: **Blocker: Requires user's plan and mockups for design.** No design revision implementation may begin until the supplied plan, mobile mockups, non-happy states, and responsive direction are reviewed and explicitly approved.

**Reason:** V2-P8 and V2-P9 create the remaining weekly, settings, editing, deletion, and account-control screens. Revising earlier would target an incomplete information architecture and cause avoidable rework. Revising after security, accessibility, release, or freeze phases would invalidate late-stage verification.

**Consequences:** Existing phase identifiers remain stable. Seven inserted design phases cover approval, audit, foundations, navigation, primary flows, management flows, and integrated staging verification. V2-P10 depends on their completion. The revision preserves validated behavior and scope and does not authorize a UI framework, native wrapper, PWA work, or future feature.

## V2-ADR-027 — Weekly Average and Presentation Policy

**Status:** ACCEPTED — IMPLEMENTED 2026-10-07

**Decision:** Use fixed Monday-through-Sunday weeks in the profile timezone. For a completed week, average intake across all seven dates, including zero-log dates. For the current week, average intake across elapsed dates from Monday through today and exclude future dates. Average target across only those elapsed dates with an applicable numeric target, and disclose complete, partial, or unavailable target coverage. Use a semantic seven-item ordered list as the complete V2-P8 representation and do not add a chart.

**Reason:** Counting elapsed zero-log dates prevents logging frequency from changing the intake denominator, while excluding future dates avoids depressing a current-week average with days that have not occurred. Target history may be absent for part of a week, so a separate applicable-target denominator is more accurate than inventing or carrying an unavailable value. Seven textual records remain clear on small phones and do not justify duplicate chart interaction or a chart dependency.

**Consequences:** Every weekly result contains exactly seven ordered dates. Upcoming dates remain visible but are labeled and excluded from averages and comparison. The UI states both denominator counts, preserves historical per-day targets, and conveys all information in text without relying on color. The approved V2 design revision may add a lightweight visualization only if it remains equivalent to the semantic list.

## V2-ADR-028 — Settings, Historical Log Correction, and Hard Deletion Boundaries

**Status:** ACCEPTED — IMPLEMENTED AND VERIFIED ON STAGING 2026-10-07

**Decision:** Apply profile and target-affecting settings through one authenticated database transaction. A display-name-only change updates the profile without rotating target history; any canonical equation input or timezone change closes the current target and creates one new effective row. Edit a food log only through its saved calculation snapshot and keep its saved unit, descriptor, food identity, dataset, reference, and conversion route immutable. Delete logs through owner-scoped RLS. Delete an account only through a JWT-protected Edge Function that validates the caller, verifies the current password, and invokes hard auth-user deletion with a server-only privileged credential.

**Reason:** Target and log history must remain interpretable after settings and dataset changes. The browser cannot safely hold an admin credential, and destructive account removal needs recent proof that the signed-in user knows the current password.

**Consequences:** Direct authenticated updates to food-log calculation fields are revoked. The `update_profile_settings` and `update_food_log` RPCs derive the owner from `auth.uid()` and reject partial or provenance-changing mutations. Existing log dates do not move when the profile timezone changes; an explicit edit may assign a new date and refresh both affected dashboard ranges. The frontend receives only a success or safe failure from `delete-account`; auth-user deletion cascades application rows and the client clears its local session. The staging deployment and disposable-account cascade test passed before V2-P9 was marked complete.

## V2-ADR-029 — Public Exposure Hardening Before Design Revision

**Status:** ACCEPTED — IMPLEMENTED AND VERIFIED ON STAGING 2026-10-21

**Decision:** Insert V2-S0 before V2-D0. Use free-tier controls by default: Vercel security headers and Hobby protections, Cloudflare Turnstile Free with Supabase Auth validation, provider Auth limits, exact-origin Edge Function CORS, a PostgreSQL-backed per-user deletion throttle, locked dependency checks, GitHub security automation, and documented incident actions. Keep V2-P10 after the design program for the full regression.

**Reason:** The staging application is already public. Direct Supabase requests bypass Vercel Firewall, authentication/email quotas can be exhausted, and the privileged deletion endpoint needs durable abuse controls before additional design work expands the interface surface.

**Consequences:** Staging and production authentication fail closed when Turnstile is not configured. The browser receives only the public Turnstile site key; its secret is stored only in Supabase Auth. Account deletion allows five attempts per user in a 15-minute window and rejects oversized, malformed, unsupported-method, unauthenticated, and unapproved-origin requests. Provider settings, migration/deployment, staging checks, repository rules, pull-request approval, and merge remain human-controlled completion gates. No paid service or trial is authorized.

## V2-ADR-030 — Design Architecture, Navigation, and Reference Baseline

**Status:** ACCEPTED — D0 BASELINE VISUALLY APPROVED 2026-11-03

**Decision:** Retain Vite, semantic HTML, custom CSS, modular vanilla JavaScript, the existing controller/service/view separation, and the deterministic V1 calculator engine. Use four labeled primary destinations—Today, Analyze, Week, Settings—with lightweight same-document History API and allowlisted non-sensitive query state. Make consumed of estimated target the dominant Today relationship and remaining or neutral above-target text secondary. Use five-stage progressive onboarding with the existing atomic final save. Preserve one information architecture across mobile, tablet, and desktop, using restrained two-column enhancement without a permanent sidebar. Keep deterministic submitted food search and show accessible preparation-specific choices for ambiguity; do not add live typeahead.

Use a hybrid reference model: CalorieCheck V1 for brand/calculator continuity, Lose It! for primary Today/diary UX principles, Apple Fitness for glanceability and hierarchy, and Cronometer for nutrition and diary-data hierarchy. Borrow principles only. Do not copy trademarks, brand systems, rings, exact layouts, proprietary assets, or incidental features. Use a small local audited SVG set only if useful, keep text labels authoritative, retain the semantic weekly list with optional CSS bars, use restrained 100–200 ms functional motion with reduced-motion support, omit food imagery by default, and defer dark mode. Screenshot-based visual ingestion is complete for the current batch. Hands-on behavioral UX research remains separate and pending; no hidden interaction is inferred.

**Reason:** The existing application already has complete tested V2 behavior and hardened security boundaries. The selected approach improves hierarchy and navigation without adding framework or dependency risk, while the hybrid references cover complementary product qualities without importing another product's scope or identity.

**Consequences:** React, Tailwind, React Router, external state management, component libraries, icon packages, chart libraries, decorative food photography, dark mode, path-based private routes, and live autocomplete are excluded from this design program unless a future separately approved decision provides concrete evidence. Auth callbacks, session restoration, accessibility, RLS, privacy, target history, null-aware nutrition, demo-data disclosure, and security controls remain unchanged. The approved isolated prototype is the design source of truth. The optional hands-on behavioral walkthrough is deferred and no hidden reference behavior is inferred. V2-ADR-032 records the subsequently approved production directional-target method.

## V2-ADR-031 — Lose/Gain Scientific Phase Placement

**Status:** ACCEPTED FOR PLANNING — APPROVED 2026-11-03

**Decision:** Keep production Maintain-only while inserting V2-G0 through V2-G3 before production design integration. V2-G0 must approve the scientific method, licensing boundary, separate Gain evidence, inputs, BMI policy, activity/recalculation assumptions, safety thresholds, and independent reference vectors. V2-G1 may then implement the pure model, V2-G2 the private data contract/migration, and V2-G3 the application/service integration. BMI is screening context and never the calorie formula. Fixed deficits/surpluses, linear kilogram rules, copied NIDDK code/UI, undocumented remote calculators, and prototype sample calorie values are prohibited.

**Reason:** The product owner selected Lose/Gain as intended Version 2 directions, but the existing evidence still does not authorize a production method. Settling science and persistence before design integration prevents the approved interface from being wired to invented or temporary logic.

**Consequences:** `V2_LOSE_GAIN_TARGET_PLAN.md` remains the execution and verification artifact. V2-ADR-032 now supersedes the temporary Maintain-only production rule. G1 through G3 must still pass local, database, staging, and deployment review before the new behavior is released.

## V2-ADR-032 — Adult Directional Lose/Gain Starting Estimates

**Status:** ACCEPTED — PRODUCT OWNER AUTHORIZED 2026-11-03

**Decision:** Keep the existing NASEM EER for Maintain from age 18. For eligible users age 19+, calculate Lose as raw EER minus `1.96 × adult SEPV` and Gain as raw EER plus `1.96 × adult SEPV`, using the published adult constants `342 kcal/day` for the male equation and `241 kcal/day` for the female equation. Treat the outputs as starting estimates, retain raw internal precision, and round only for display. Do not collect goal weight, goal date, desired rate, or forecast weight change.

Adopt fail-closed product safeguards: age 18–18.99 remains Maintain-only; Lose is unavailable below BMI `18.5`; both directional goals are unavailable below BMI `16` or when the non-persistent safety confirmation is not satisfied; and a Lose result below `1,200 kcal/day` is unavailable rather than clamped. The `1,200` boundary is a CalorieCheck policy, not a NASEM formula constant. Pregnancy, breastfeeding, unsupported inputs, and known high-risk circumstances remain outside the self-directed contract.

**Reason:** NASEM 2023 Chapter 7 explicitly applies `EER ± 1.96 × SEPV` as adult starting intakes likely to fall outside an individual's maintenance range and supplies both Lose and Gain examples. The method is traceable, deterministic, compatible with the existing EER inputs, and does not require the unlicensed planner implementation or forecasting inputs rejected in V2-ADR-011.

**Consequences:** Directional targets use methodology `nasem-dri-energy-2023-directional-sepv`, version `1.0.0`, and store the SEPV displacement provenance in the effective-dated input snapshot. Recalculation happens only after explicit target-affecting profile changes. All eligible authenticated accounts receive the same behavior; no allowlist or feature flag is added. Licensed-professional review remains outstanding and recommended, but the product owner explicitly removed it as a release prerequisite. CalorieCheck claims neither professional endorsement nor clinical validation.


## V2-ADR-033 - D6 Today hierarchy and consecutive logging feedback

**Status:** ACCEPTED - user-approved 2026-12-07.

**Decision:** Today presents Consumed, Nutrition totals, Logged foods, then Current goal in document order. Logged foods always offers Analyze another food; the existing global Analyze destination supplies persistent navigation without a floating overlay. Confirmed logging prepares a fresh Analyze input while preserving a separate accessible confirmation and View today's log action. No timed reset. Failed/pending saves retain retry context; unsaved analyses survive destination changes. Late completion must not clear a newer result or expose feedback after owner reset.

**Reason:** Prioritize frequently changing daily data and reduce friction for consecutive foods without hiding success feedback or introducing an unpredictable timer.

**Consequences:** Presentation/controller coordination changes only. Each food still requires explicit logging, current-day assignment and existing idempotent server behavior. Current goals remain distinct from historical daily targets. D6 must be reviewed again before closing; no scientific/data/schema change.


## V2-ADR-034 - P10 lifecycle isolation and explicit future-object grants

**Status:** IMPLEMENTED/VERIFIED - P10 hosted acceptance reported passed by user (2026-12-11).

**Decision:** Ignore stale Auth/private-operation completions after a lifecycle reset, clear private form/summary remnants, and default future public objects to no browser grants. Remove PostgreSQL's implicit global PUBLIC EXECUTE for future postgres-created routines so all new application RPC access is explicit. Existing application read/delete/RPC grants and creator defaults for other roles remain unchanged.

**Reason:** Runtime owner reset must invalidate asynchronous UI effects; new tables/functions must not accidentally inherit unsafe browser access. Per-schema revocation cannot remove PostgreSQL's global PUBLIC EXECUTE default (R-030).

**Consequences:** Review future postgres-created functions in every schema for deliberate grants, including provider/custom migration compatibility. No existing function grants, business data, scientific contract or paid provider changes. Apply the reviewed additive migration to staging only after explicit approval. P10 cannot close before staged/provider verification.


## V2-ADR-035 - Today destination returns to the current day

**Status:** ACCEPTED - user-approved 2026-12-11; local verification passed and user confirmed staging acceptance for `be1522d`.

**Decision:** Keep Today as the primary destination label. Explicit activation selects the current profile-timezone date and reloads its tracker, including when Today is already selected. Back/Forward and profile reactivation preserve the existing navigation contract; they do not trigger the explicit reset. Keep historical date controls and the upper Today shortcut.

**Reason:** Match the destination label to its action without resetting historical browsing unexpectedly during background/profile/history navigation.

**Consequences:** Reuse the existing daily controller and its stale-load/error handling. No new date persistence, routes, schema, calculator or backend behavior.


## V2-ADR-036 - Align release builds and CI on one Node major

**Status:** VERIFIED LOCALLY, ON HOSTED CANDIDATES AND LIVE PRODUCTION 2026-12-15. PR #14 merged as `a04f601` after all five checks passed at approved head `dfbae29`. Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` serves both public aliases on Node 24.x with compiled `production`; Preview uses `staging`. Security CI/CodeQL passed on the merge. The owner subsequently reported all five final production checks passed, completing H5/P12 within the report's evidence limits.

**Decision:** Use Node 24.x for the project engine, root lockfile, .nvmrc and Security CI. Allow provider security patches within that major. Do not let an unbounded package engine advance the deployed major independently of CI and local checks.

**Reason:** The accepted P11 deployment selected Node 26 from the old >=22.12.0 range, overriding its Vercel project's 24.x setting; local verification used 24.18.0 and CI used 22.12.0. P12 needs a consistent reviewed major before release.

**Consequences:** README local prerequisites change to 24.x. No third-party dependency version or app/scientific behavior changes. New CI/preview evidence is required after authorized push; local tests/build pass. This decision does not provision or deploy production, or waive the current sender, recovery or domain gates. ADR-037 subsequently supersedes the separate-project requirement for the initial release.


## V2-ADR-037 - Retain existing hosted projects for the initial V2 release

**Status:** ACCEPTED - user-approved 2026-12-12; separately approved H5 merge/public release applied 2026-12-15 as `a04f601`. Existing resources/accounts retained; final owner acceptance completed H5/P12 on 2026-12-15. Separate hosted staging remains pending.

**Decision:** Retain Supabase `calorie-calculator` (`refqjrqxtgwfgxdbbcgw`) and the existing Vercel project for this release. Treat the shared backend as production, preserving accounts/data. Continue branch/PR previews in that same Vercel project. Defer separate Supabase/Vercel staging projects until after V2 is integrated to main; record the follow-up instead of blocking P12 on provisioning.

**Reason:** The owner prefers the existing free resources and account continuity. The owner reports four accounts (two theirs and two others), with limited stored data; this is not permission to reset/delete them. Creating a new frontend domain does not invalidate backend identities or passwords; browser sessions may require login again.

**Consequences:** Supersedes the initial-release separate-project clauses in ADR-004/005, master-spec deployment requirements and P12/DoD isolation gate. Docker-only database/security/destructive test suites remain local. Hosted previews are not isolated staging: they share users, RLS policies, Auth/email quotas, functions and schema. Only explicitly controlled disposable-account smoke checks run remotely, never wholesale destructive suites. Require protected backup/recovery handling, reviewed compatible migrations, exact existing backend configuration, provider controls and explicit production cutover approval. Frontend rollback does not revert shared schema or data.

**Follow-up:** Establish separate staging after V2 integration to main, with owner approval and before subsequent high-impact remote schema/security experiments. This is pending operational work, not DONE or a new feature/version. Food expansion remains sequenced after freeze and its source gates. All accounts/data remain unchanged in this documentation decision.

## V2-ADR-038 - Freeze the verified Version 2 scope

**Status:** ACCEPTED - owner authorized P14 on 2026-12-16; documentation-only verification complete; owner approved publication through the checked PR workflow.

**Decision:** Version 2 COMPLETE / FROZEN at verified production/main source `e18bb35902b40f7aac7c609939dffe6486c45816`, following P13 closeout and approved PR #44 merge. Pin methodology `1.0.0`, safety policy `1.0.0`, demo dataset `v1-demo-2026-09-25` (11 foods), snapshot `1.0.0`, eight applied migrations and existing hosted resources. Full evidence/limits/ownership: [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md).

**Reason:** Establish a reproducible completed scope without turning deferred catalog, installation or infrastructure work into an automatic next phase.

**Consequences:** Preserve V1/V2 behavior and historical snapshots. Require separately reviewed scope for maintenance, sourced food expansion or future features; separate staging remains pending before later high-impact remote work. Retain all security, science, data, provider and device verification limits. The owner separately approved committing/pushing and conditionally merging the freeze documentation after all checks pass. No code change, package release, automatic Version 3, tag or further implementation is authorized.

## V2-ADR-039 - Preserve the legacy catalog behind a validated expansion facade

**Status:** OWNER-APPROVED (2026-12-16); F2 checkpoint preserved, F3 owner-approved; F4 local verification pending separate review. Owner-approved F1 scope is 76 total, with five deferrals and explicit indexed-source limits.

**Decision:** Keep data/foods.js imports/exports stable. Preserve original record blocks/order in a recursively frozen legacy-v1 module. Separate schema/version/provenance validation; share existing exact-phrase normalization with the matcher. Create category modules only when reviewed F3 records are added, appending after legacy records. Require a new dataset version for new IDs, explicit new-record provenance and reviewed exact-collision allowances.

**Reason:** Expand the local subset without changing the deterministic engine, original values/servings or captured historical logs. Avoid empty category scaffolding and divergent alias normalization.

**Consequences:** F2 retains only 11 records and the old dataset version. New CLI/regression gates reject malformed data but do not prove source accuracy, rights or access. No new dependency, UI, database migration or snapshot-schema change. Source/citation/access qualifications for F3 must remain available in the existing captured sourceReference. Full implementation/verification: [V2_F2_CATALOG_FOUNDATION.md](../catalog/V2_F2_CATALOG_FOUNDATION.md). F2 review is accepted; F3 is owner-approved; F4 now awaits human review before F5. No commit/push/release inferred.

## V2-ADR-040 - Banana family and explicit supported-variety choices

**Status:** OWNER-APPROVED 2026-12-16; implemented/verified in F3 and accepted by the owner; F4 retains this contract.

**Decision:** Treat Banana as a food family, varieties as separate from preparations, and broad banana queries as a choice of supported exact records. Retain legacy food values and names; keep taxonomy/choice presentation metadata separate. Only generic/unspecified raw Banana, raw Saba and raw Lakatan are supported family choices in this expansion. Unsupported Latundan, Senorita, dried or plain fried banana are not inferred. Turon remains a distinct prepared dish. Quantity/descriptor input survives selection; unsupported descriptors fail safely.

**Consequence:** This owner-approved scope exception supersedes the earlier automatic generic Banana selection, while preserving exact qualified searches and historical snapshots. Update expected generic-query tests explicitly; do not regenerate original nutrient fingerprints. No separate navigation or tree-style UI, new source data, backend change or publication is implied. Stop for F3 review.

F3 provenance implementation note: the existing hosted source_reference limit is 240 characters. Retain a compact attributed source ID/basis/edition/access-date/scope/library citation in that unchanged field and existing snapshots; retain FNRI's full recommended citation in catalogProvenance and catalog documentation. No snapshot-schema or database change. See [F3 review](../catalog/V2_F3_CATALOG_REVIEW.md).

F4 implementation clarification - 2026-12-16, human phase review pending: preserve all food records and exact-first behavior. The existing A020 boiled-white-rice alias may pass its source-specific preparation filter; this is not a general cooked/boiled equivalence. R077 requires mung/munggo plus shrimp context; unsupported generic munggo does not select a shrimp dish or bun. Recognize supported baked/steamed/smoked/barbecued preparations and expose them in Advanced Input; recognize unavailable dried/cured preparations without adding records. No new family, nutrient value, serving conversion, snapshot schema or backend change. [F4 matching/serving verification](../catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md).

## V2-ADR-041 - Temporary canonical-domain transition with callback compatibility

**Status:** OWNER-APPROVED AND RELEASED 2026-12-17 in PR #48 / 84da452. Actual edge verification and owner final public acceptance passed. F6 DONE / OWNER-ACCEPTED 2026-12-17; PR #49 checked documentation closeout publication authorized.

**Decision:** Declare `https://caloriecheck.vercel.app/` as the query-free canonical root. Use one fixed-destination temporary 307 rule for only the old public hostname's root, excluding Auth callback query parameters. Keep assets/other paths, canonical, Preview and local origins outside that rule. Do not add a provider-wide redirect or permanent 308 during initial acceptance.

**Reason:** Preserve same-origin legacy callback pages and their module/assets while making ordinary visits use the short public address. Fragment-only implicit callbacks follow standard HTTP fragment inheritance; actual browser behavior is locally verified with synthetic values. Query/host matching is a separate real Vercel deployment gate.

**Consequences:** Existing accounts/backend/allow lists stay intact. Origin-local sessions are not copied; an existing account may need to log in on the canonical origin. No database, identity migration, new provider setup, token forwarding code or path router. F6 remains open until reviewed publication, edge checks and owner acceptance. See [F6 exact scope and gates](../catalog/V2_F6_DOMAIN_REVIEW.md).

## V2-ADR-042 - Reviewed food-request drafts and public issue intake

**Status:** Implementation and staging-only publication OWNER-APPROVED; STAGING OWNER-ACCEPTED 2026-12-17 at 06f4beb. The approved production release is live via PR #50 at 624a60c; technical checks and main synchronization passed. The owner reported "F7 production checks passed" on 2026-12-17 for the final public/native-form checklist. F7 is DONE / OWNER-ACCEPTED; human acceptance is distinct from automated verification. F7 closeout documentation was published through PR #51 on 2026-12-18.

**Decision:** Add an inline editable request under the existing NOT_FOUND state, seeded only from parsed food/preparation, with explicit privacy review, bounded fields and fixed email/GitHub destinations. Prepare a draft or copyable details; never auto-send, auto-collect failed searches, attach private application data or auto-insert requested nutrition. Invalidate prepared links on edit and clear them on calculator/session reset. Ignore stale clipboard completion. Keep native issue forms in JSON-compatible YAML without a new dependency. Preview uses ordinary issue drafts until default-branch templates activate; the production branch selects matching template/field IDs after separately approved release.

**Consequences:** No new API, storage, provider, SMTP secret, schema, nutrition method or Auth change. Client validation and chooser configuration are not spam/access-control boundaries. Retain mailbox/provider moderation, duplicate review, private vulnerability reporting and source verification. Native hosted form rendering and phone/mail handoff require their separately recorded human/release checks. F8-F10 remain unstarted. See [F7 review](../catalog/V2_F7_REQUEST_INTAKE_REVIEW.md).

## V2-ADR-043 - Source-backed follow-up foods and explicit family choices

**Status:** Historical 80-food checkpoint below; superseded by the separately approved 81-food reconciliation and release, owner-accepted 2026-12-19 at `4665abc`.

**Decision:** Append only four verified reference records (C028, D140, G120 with unverified fields null, D225 with preparation unspecified), preserving the earlier 76 record facts/servings and old saved snapshots. Mungo spellings and related ingredient queries use explicit local family groups and ask for a supported preparation/species/reference. A single available dish is not silently chosen for a generic query. Qualified spelling aliases may resolve the existing R077 shrimp soup; never drop extra recipe ingredients. Source-specific grams remain authoritative; no assumed cups, pieces, frying yields or recipe calories.

**Consequences:** Candidate dataset v2-filipino-demo-2026-12-18 contains 80 records. No ordinary fried Shanghai or exact pumpkin/shrimp/okra munggo record is introduced without suitable evidence. Historical F4 query expectations remain preserved with five declared family-discovery overrides, and original 76 record fingerprints remain protected excluding only the active catalog version tag. Local verification and owner staging acceptance precede a separately approved production release. Confirmation UX, dark mode, meal/date additions and F8 remain separate. See [follow-up candidate evidence](../catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md).

**Subsequent approved outcome:** G120 explicit fiber/sugar zeros and sodium 94 mg were reconciled; D225 remains preparation unspecified; MEXT 06049 was appended separately with unknown total sugars. R077 remains one unchanged cooked soup; ginisang-with-shrimp requires explicit related-soup choice. Dataset `v2-filipino-demo-2026-12-18-r2` has 81 foods. PR #52 released after approved gates, production/main verification and final owner acceptance; no Supabase or historical-snapshot rewrite. The original checkpoint above is retained as history, not current availability.

## V2-ADR-044 - Combined Shanghai and related spring-roll discovery

**Status:** OWNER-APPROVED 2026-12-19; locally implemented/verified together with ADR-045. Hosted migration, publication and staging acceptance remain pending.

**Decision:** A generic Shanghai search may offer supported Shanghai records and supported related spring-roll records on one grouped choice screen. Rank Shanghai matches first, clearly label related alternatives, preserve meaningful filling/preparation/exclusion qualifiers and require explicit selection. Every food keeps its own identified source, recipe/preparation, nutrition and serving basis. Do not reject applicable research solely because it says spring roll; do not give all spring rolls one universal calorie profile.

**Consequences:** Display only approved, implemented records; no enabled Japanese or other placeholder without verified evidence. No raw R064 or yacon R103 substitution for ordinary fried pork Shanghai. New published estimates, count-based units, provenance snapshots and database/RPC changes require the separate [source and contract review](../catalog/V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md). Existing 81-food production and prior saved snapshots remain unchanged. The owner instruction to proceed executes that review gate, not an implicit hosted migration or approval of unreviewed nutrition values.

## V2-ADR-045 - Source-specific recipe count references and captured evidence

**Status:** OWNER-APPROVED 2026-12-19 / RELEASED through PR #53 at 9a38cc1; count migration applied/verified. Technical production checks and final owner public smoke passed; release owner-accepted 2026-12-19.

**Decision:** Accept the reviewed Ajinomoto pork, Panlasang Pinoy chicken and related RecipeTin published estimates as three separate records (84 total locally). Keep sourceType `demo`; identify published recipe evidence separately. Use native count/piece or count/serving references with sourced inter-count conversions. Chicken's five-roll serving equivalence is approximate. Do not convert source piece/serving weights into supported grams or apply universal frying factors.

**Consequences:** Emit new count snapshots as `1.1.0`, retaining mass/volume `1.0.0`. Capture immutable evidence/reference/conversion metadata; preserve nulls through calculation, log edits and summaries. Extend database units and RPC validation through one additive migration, verified only in disposable local databases at this phase. Production remains 81 foods; hosted application/publication require separate approval. See [local evidence and release gates](../catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md).

## V2-ADR-046 - Post-freeze four-tab appearance and profile review

Approved for local implementation on 2026-12-22. The original freeze and its dark-mode deferral remain historical. Use Light by default, Dark or System on request. Only the appearance enum is stored locally. Use native dialogs, local SVGs and responsive CSS without new packages. Keep target edits in memory and submit a single reviewed change through the existing validated settings command. Display-name updates use saved measurements. Recents are optional, owner-filtered suggestions for review against the current catalog. They never replace captured history. No new target mode, email redirect behavior or backend contract.

## V2-ADR-047 — Defer community testing and plan user requests first

**2026-12-23 · Owner-approved sequencing decision only.** Keep 13b published and F10 on hold. Preserve invitations, organized feedback, triage and outcome review for explicit resumption. Existing support, reporting and routine incident response continue. Active security testing remains a separate isolated-environment decision.

The owner approved the [Phase 2 plan](../planning/PHASE_2_USER_REQUESTED_FEATURES.md) and documentation branch `maintenance/phase-2-plan` for draft PR review. This leaves all seven features, target policy, data contracts, migrations, provider changes, outreach and version decisions pending. No merge or P2-01 work is authorized.

## V2-ADR-048 — Prioritize human-readable code and repository organization before feature work

**2026-12-23 · Sequencing and audit accepted. Local guidance and regression protection approved.** PR #65 published the original plan at `7d3c99b`. The owner inserted [P2-00](../planning/PHASE_2_USER_REQUESTED_FEATURES.md#p2-00--architecture-readability-and-repository-organization) before P2-01 through P2-07. F10 remains deferred.

Audit every tracked path and assess maintainability before proposing changes. Review the evidence and path map before moving documentation or code. Once approved, codify readability, DRY, KISS and SOLID in root AGENTS.md, organize documentation and remaining folders, implement justified refactoring and verify compatibility. Preserve public entry points and historical evidence. Exact moves and code changes require review. The owner approved the guidance and narrow WebKit correction, accepted staging at `570562c` and authorized conditional production publication of PR #66. File moves still require separate approval.

## V2-ADR-049 — Organize project documentation by reader task

The owner accepted PR #66 in production and approved local P2-00.3. Keep README, AGENTS, CONTRIBUTING and SECURITY at the repository root for discovery. Keep component notes beside their subjects. Use the [index](../README.md) to locate moved files and the [operational checklist](../planning/V2_STATUS.md#current-overall-progress-checklist---through-community-testing) for current status. Preserve dated evidence and exact commit links. The execution and status checklists still require synchronization. The owner accepted the protected Preview and documentation review and authorized conditional publication of PR #67. Further repository organization and application refactoring require separate approval.

## V2-ADR-050 — File and directory names

After PR #67 production acceptance the owner approved local P2-00.4. Use [the repository naming rules](../../AGENTS.md#file-and-folder-names) and keep externally consumed paths stable. Name the two logos by the theme in which they appear. System reuses the matching logo and the favicon stays constant. The [inventory](../planning/PHASE_2_USER_REQUESTED_FEATURES.md#p2-004-layout-and-naming) records exceptions and the rationale for retaining existing directories. No application logic refactoring in this phase.

## V2-ADR-051 - Quantity validation

Locally approved for staging review. Apply inclusive per-entry limits to the entered unit. Allow up to 10,000 g or mL, 50 cups, 100 pieces (including size descriptors) or 100 servings. Keep the existing 10,000 g and mL regression cases. The household limits accommodate large portions while catching runaway input. They are typo safeguards, with no dietary meaning or universal equivalence between units.

Use a minimum entered amount of 0.000001, consistent with the existing edit input. Independently guard converted amounts against rounding to zero or overflowing numeric(14,6). Keep existing conversion evidence and fractional recipe support. Previously saved entries remain readable and unchanged. Editing an out-of-range entry requires correcting its amount. These client rules do not impose new database limits on older clients. Preserve server validation and avoid inferring a connectivity problem from a generic write failure.

## V2-ADR-052 - Manual release notices

Local maintenance before P2-00.6. Deployment creates an opaque build UUID and no-store version metadata. Only a verified operator action publishes or disables the scoped row for its environment. Postgres Changes events trigger authoritative reads. Reconcile after subscription, return, reconnect, dismissal expiry and explicit checks. No scheduled version polling or automatic reload. Require a current live match, guard writes, preserve drafts and confirm discard. Store only a device dismissal for 24 hours and tab reload metadata. A rollback can be announced deliberately. ADR 053 supersedes the dedicated-project requirement and single-scope design. The delivery model and later approval boundaries are in the [operator guide](../releases/DEPLOYMENT_UPDATES.md).

## V2-ADR-053 - Shared project release isolation

Accepted locally on 2026-12-24. Continue ADR 037 across Vercel Preview and Production. Defer a dedicated staging Supabase project until before F10. This supersedes earlier notification-specific provisioning requirements. Database changes affect live users even for Preview. Require the repository migration gates, synthetic local regression and independent approval for each hosted step.

Authorize readers through Auth identity and a private administrator-managed tester list. Authorize writers through separate restricted logins with one fixed-target function each. Bind clients to exact approved origins and verify the deployed build before offering a reload. No general-purpose publisher login. Preview still shares application data and operational quotas. Require proven separate infrastructure before community testing. See the [runbook](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging).


### ADR 053 preparation amendment ? 2026-12-29

Retain the established git-feature staging alias and Vercel protection. Browser metadata checks use same-origin cookies. The manual Node publisher may use an environment-secret automation bypass header only for the fixed staging endpoint, never production, redirects, query strings or client bundles. Vercel grants the secret project-wide access; endpoint restriction is enforced by our publisher, not by the provider. Expired browser sessions fail closed. Alias reassignment and credential configuration require later hosted approval. See [preflight](../releases/PR76_INFRASTRUCTURE_PREFLIGHT.md).
