# CalorieCheck Version 2 — Research Record

Initial research date: **2026-09-28**
Latest phase recheck: **2026-10-05**
Policy: Prefer current official or primary sources. Recheck provider behavior, prices, limits, and SDK versions in the phase that installs or configures them.

## Research Status Key

- **Resolved**: sufficient to make an architecture decision.
- **Phase gate**: direction is identified, but exact implementation must be verified before code is accepted.
- **Unresolved**: no production behavior may be inferred yet.

## R-001 — Which method should estimate maintenance calories?

**Status:** Resolved and verified in V2-P4.

**Authoritative sources**

- National Academies of Sciences, Engineering, and Medicine, [Dietary Reference Intakes for Energy (2023), Chapter 5](https://www.nationalacademies.org/read/26818/chapter/7), especially Tables 5-15 and 5-16.
- National Academies/NCBI, [full report record](https://www.ncbi.nlm.nih.gov/books/NBK588659/?report=classic), DOI `10.17226/26818`.
- National Academies, [Chapter 7 activity examples and application guidance](https://www.nationalacademies.org/read/26818/chapter/9).

**Finding**

The 2023 report supplies sex-specific Estimated Energy Requirement equations using age in years, height in centimeters, weight in kilograms, and physical activity category. Table 5-16 covers adults age 19+ and states that EER equals predicted total energy expenditure for weight-stable adults. The report has a separate 14-to-18.99 branch, so an 18-year-old must not be run through the 19+ coefficients.

Adult 19+ equations verified in V2-P4:

| Equation sex | PAL category | EER (kcal/day) |
|---|---|---|
| Male | Inactive | `753.07 - 10.83×age + 6.50×heightCm + 14.10×weightKg` |
| Male | Low active | `581.47 - 10.83×age + 8.30×heightCm + 14.94×weightKg` |
| Male | Active | `1004.82 - 10.83×age + 6.52×heightCm + 15.91×weightKg` |
| Male | Very active | `-517.88 - 10.83×age + 15.61×heightCm + 19.11×weightKg` |
| Female | Inactive | `584.90 - 7.01×age + 5.72×heightCm + 11.71×weightKg` |
| Female | Low active | `575.77 - 7.01×age + 6.60×heightCm + 12.14×weightKg` |
| Female | Active | `710.25 - 7.01×age + 6.54×heightCm + 12.34×weightKg` |
| Female | Very active | `511.83 - 7.01×age + 9.07×heightCm + 12.56×weightKg` |

The report emphasizes that PAL selection is difficult and approximate. Adult PAL ranges are inactive `1.00–<1.53`, low active `1.53–<1.68`, active `1.68–<1.85`, and very active `1.85–<2.50`, with activity examples intended as general guides.

**Consequence for CalorieCheck**

- Use the 2023 National Academies EER method for maintenance.
- Support eligible users from age 18, routing age 18 through 18.99 to the report's matching younger equation branch and age 19+ to Table 5-16.
- Use source activity labels and explanatory examples; do not claim precise PAL measurement.
- Store normalized inputs, equation identifier, methodology version, and output in target history.
- Describe the number as an estimate, not a prescription.

**V2-P4 verification**

The primary report's Tables S-2 and S-3 confirm all 16 sex, PAL, and supported-age branches. Age 18 through values below 19 use the 14-to-18.99 equations plus 20 kcal/day for growth; age 19 and above uses the adult equations without the growth term. The implementation matches the report's worked example for a 22-year-old, low-active woman at 165 cm and 63 kg: 2,275.37 kcal/day before presentation rounding and 2,275 kcal/day when displayed as a whole calorie value.

## R-002 — What should “sex” mean in the profile?

**Status:** Resolved.

**Source**

- National Academies 2023 equations above, which publish separate male and female coefficients.

**Finding**

The source variable is a two-category sex variable. It does not publish a coefficient for gender identity or another sex category.

**Consequence for CalorieCheck**

Use the label **Sex used for energy estimation** with `male` and `female`, explain why it is requested, and document the source limitation. Do not collect gender identity without a separate product need. If the user cannot select a supported coefficient, the target is unavailable; the application must not invent one.

## R-003 — What are the adult and pregnancy/breastfeeding limits?

**Status:** Resolved for Version 2 scope.

**Sources**

- National Academies 2023 report above.
- NIDDK, [About the Body Weight Planner](https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner).

**Finding**

The public NIDDK planner is for adults age 18+ and explicitly excludes younger people and people who are pregnant or breastfeeding. The National Academies report has distinct life-stage treatment and a 19+ adult equation branch.

**Consequence for CalorieCheck**

- Product eligibility begins at age 18, with the correct National Academies age branch.
- No target is returned below 18.
- Pregnancy and breastfeeding are excluded in V2 instead of adding unsourced adjustments.
- Use a clear eligibility confirmation without persisting pregnancy/breastfeeding status.

## R-004 — How should weight-loss and weight-gain targets be calculated?

**Status:** No Version 2 weight-change method passed the V2-P4 gate; maintain-only scope approved on 2026-10-05.

**Primary sources**

- NIDDK, [Research Behind the Body Weight Planner](https://www.niddk.nih.gov/research-funding/at-niddk/labs-branches/laboratory-biological-modeling/integrative-physiology-section/research/body-weight-planner).
- Hall et al., [Dynamic Mathematical Model of Body Weight Change in Adults — web appendix](https://www.niddk.nih.gov/-/media/Files/BWP/Hall_Lancet_Web_Appendix.pdf).
- Hall et al., *Quantification of the effect of energy imbalance on bodyweight*, *The Lancet* (2011), cited by NIDDK.
- Chow and Hall, [The Dynamics of Human Body Weight Change](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1000045) (2008, open-access primary research).

**Finding**

The NIDDK Body Weight Planner uses a dynamic adult model to create calorie/activity plans for reaching a goal weight in a specified time and maintaining it. This is a better scientific direction than a fixed `maintenance ± 500 kcal` rule. The model is materially more complex than a constant deficit, and the official public-facing research is centered on weight loss and maintenance. The equations model positive and negative energy imbalance, but current official material reviewed here does not provide enough product validation to accept a consumer weight-gain target without further work.

NIDDK also describes a newer Personalized Body Weight Management System as patented/licensable. That product must not be conflated with the published 2011 equations.

**Consequence for CalorieCheck**

- Do not implement a fixed deficit or surplus.
- V2-P4 rechecked the published model, implementation boundary, required inputs, public tool behavior, and available validation evidence.
- A loss target would require at least current weight, goal weight, goal date or timeframe, age, sex, height, and continuous activity assumptions, plus body-composition and numerical-simulation defaults that the current product does not define.
- A gain target still lacks a separate set of authoritative consumer target vectors and official product validation.
- Keep the National Academies maintenance estimate visible even when a separate goal model supplies a goal-specific target; label each methodology.

**Unresolved uncertainty**

- The official Body Weight Planner implementation is listed by NIH Technology Transfer as a licensable invention, while the linked peer-reviewed appendix publishes model equations but no reusable software license was identified.
- The public planner adds a 1,000 kcal/day floor and goal-weight/BMI warnings. Importing those product rules would require separate evidence and product decisions rather than treating them as equation constants.
- The official sources center on adult weight loss and weight-loss maintenance. They do not provide sufficient independent consumer target vectors for intentional gain.
- A later implementation would need an approved licensing position, exact numerical integration specification, independently reproduced outputs, safe input domains, and user-facing limits.

## R-005 — Is “healthy” a separate goal formula?

**Status:** Resolved.

**Finding**

No reviewed authoritative source defines a fourth “healthy” EER equation. Health context depends on factors beyond a calorie target.

**Consequence for CalorieCheck**

“Healthy” or “general wellness” may be messaging only. The product supports `MAINTAIN`, `LOSE`, and `GAIN` concepts and never calculates a fabricated fourth value.

## R-006 — Supabase or Firebase?

**Status:** Resolved: select Supabase.

**Official Supabase sources**

- [Password-based Auth](https://supabase.com/docs/guides/auth/passwords)
- [User sessions](https://supabase.com/docs/guides/auth/sessions)
- [Managing user data](https://supabase.com/docs/guides/auth/managing-user-data)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Database migrations](https://supabase.com/docs/guides/local-development/database-migrations)
- [Local development workflow](https://supabase.com/docs/guides/local-development/cli-workflows)
- [Database testing](https://supabase.com/docs/guides/local-development/testing/overview)
- [API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [JavaScript admin deleteUser](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser)
- [Pricing](https://supabase.com/pricing)

**Official Firebase sources**

- [Firebase Authentication for web](https://firebase.google.com/docs/auth/web/start)
- [Authentication state persistence](https://firebase.google.com/docs/auth/web/auth-state-persistence)
- [Firestore Security Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [Testing Firestore Security Rules](https://firebase.google.com/docs/firestore/security/test-rules-emulator)
- [Firestore offline data](https://firebase.google.com/docs/firestore/manage-data/enable-offline)
- [Firebase API keys](https://firebase.google.com/docs/projects/api-keys)
- [Firebase pricing](https://firebase.google.com/pricing)

### Comparison

| Criterion | Supabase | Firebase |
|---|---|---|
| Email/password auth | Supported, including confirmation and reset flows | Supported, including verification/reset flows |
| Session persistence | Supabase Auth SDK manages JWT/refresh sessions | Firebase Auth offers local/session/memory persistence |
| Data fit | Relational Postgres fits profile → targets/logs and date-range totals | Firestore documents can model the data but require denormalized query design |
| User isolation | Postgres grants plus RLS policies using `auth.uid()` | Firestore Security Rules using `request.auth.uid` |
| Integrity | Foreign keys, checks, numeric types, transactions, indexes | Rules validation and application logic; no relational foreign keys |
| Migrations | Versioned SQL migrations and reproducible local resets | Rules/indexes are versionable; document-shape migrations need application/admin work |
| Local test | CLI local stack, Mailpit, pgTAP/RLS tests | Emulator Suite and rules tests |
| Daily/weekly aggregation | Natural SQL sums and effective-date joins | Possible, but query/aggregation and history joins are less direct |
| Offline | No full client sync selected | Strong optional Firestore offline cache |
| Frontend complexity | One client SDK; SQL/RLS requires care | Modular SDK; document/rules modeling requires care |
| Demo cost | Current free tier exists; limits must be rechecked | Spark/no-cost tiers exist; limits must be rechecked |

**Decision consequence**

Select Supabase because the product is relational, needs effective-dated target history and date aggregation, and benefits from database constraints and migration-first RLS. Firebase remains viable, especially if offline sync became primary, but Version 2 explicitly does not require that capability.

## R-007 — What is the Supabase authorization model?

**Status:** Resolved architecturally.

**Finding**

Supabase states that grants and RLS policies are separate checks. Exposed tables require least-privilege grants, RLS, and operation-specific policies. `auth.uid()` identifies the current authenticated user. INSERT requires `WITH CHECK`; UPDATE should use both `USING` and `WITH CHECK` and also needs a SELECT policy; DELETE uses `USING`. The current docs explicitly include database policy tests and warn that the privileged service role bypasses RLS.

**Consequence for CalorieCheck**

- Revoke default grants and grant only required operations to `authenticated`.
- Give `anon` no access to profiles, targets, or food logs.
- Write explicit owner policies for each permitted operation.
- Test User A allow cases, User A → User B deny cases, and signed-out deny cases for each table.
- Treat UI filtering as presentation only; the database remains authoritative.

## R-008 — How should auth identities and profiles relate?

**Status:** Resolved.

**Source**

- Supabase, [Managing user data](https://supabase.com/docs/guides/auth/managing-user-data).

**Finding**

The managed `auth` schema is not exposed through the generated API. Supabase recommends a public application table referencing the `auth.users` primary key, protected by RLS, with `ON DELETE CASCADE` where appropriate. Signup triggers can block signup if faulty and require thorough testing.

**Consequence for CalorieCheck**

Use `auth.users` for identity and `public.profiles` for private application data. Prefer explicit profile creation during onboarding over a complex signup trigger. All user-owned rows reference the auth user primary key and cascade on account deletion.

## R-009 — Which keys can be in the browser?

**Status:** Resolved.

**Sources**

- Supabase, [API keys](https://supabase.com/docs/guides/getting-started/api-keys).
- Vite, [Environment Variables and Modes](https://vite.dev/guide/env-and-mode).

**Finding**

Supabase's current terminology is **publishable key** for public client initialization and **secret key** for privileged server work; legacy `anon`/`service_role` keys are being deprecated. Authorization still depends on the user's JWT, grants, and RLS. Vite embeds every `VITE_*` value into the client bundle.

**Consequence for CalorieCheck**

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are public client configuration.
- No secret key, legacy `service_role` key, database password, SMTP credential, or provider management token may use a `VITE_` name or enter frontend code.
- Account deletion runs in a server-side Supabase Edge Function (or equivalent) with its privileged secret supplied by the server environment.

## R-010 — Should email verification be required?

**Status:** Resolved: yes in staging and production.

**Sources**

- Supabase, [Password-based Auth](https://supabase.com/docs/guides/auth/passwords).
- Supabase, [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

**Finding**

Hosted Supabase projects enable confirmation by default, while local development differs. Signup confirmation and password reset need correct allow-listed redirect URLs. Supabase's default email service is limited and best effort; production should use custom SMTP.

**Consequence for CalorieCheck**

- Require email verification in remote environments.
- Test local email flows with Mailpit and remote flows with the staging sender.
- Configure exact production redirects and restricted preview patterns only where needed.
- Configure a production-capable SMTP provider before production release; never place SMTP credentials in the frontend.

## R-011 — How should account deletion work?

**Status:** Resolved architecturally.

**Sources**

- Supabase, [admin deleteUser](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser).
- Supabase, [Deleting users](https://supabase.com/docs/guides/auth/managing-user-data#deleting-users).

**Finding**

Deleting an auth user requires a privileged server operation and must never run with a browser-exposed credential. A deleted user's already-issued access JWT can remain valid until expiry, while refresh sessions are removed. Foreign keys can cascade application data.

**Consequence for CalorieCheck**

Use a protected Edge Function, verify the caller and recent authentication/explicit confirmation, delete the auth user, and rely on tested cascades for profile, target, and log rows. Keep access-token expiry appropriately bounded and immediately clear client state. Do not add Storage ownership in V2.

## R-012 — Native ES modules or Vite?

**Status:** Resolved: adopt Vite and retain vanilla JavaScript.

**Sources**

- Vite, [Getting Started](https://vite.dev/guide/)
- Vite, [Building for Production](https://vite.dev/guide/build)
- Vite, [Deploying a Static Site](https://vite.dev/guide/static-deploy)
- Vite, [Environment Variables and Modes](https://vite.dev/guide/env-and-mode)

**Finding**

Vite keeps `index.html` as the entry point, serves native modules during development, builds a static `dist` artifact, supports environment modes, and does not require a frontend framework. It also makes the Supabase client a normal pinned dependency.

**Consequence for CalorieCheck**

Introduce Vite in V2-P1, keep vanilla JavaScript and the V1 module boundaries, and document the supported modern browser baseline. Vite is a build tool only. No UI framework is approved.

## R-013 — Which frontend host should be used?

**Status:** Resolved: Vercel, with terms/limits rechecked before release.

**Official sources**

- Vercel, [Environments](https://vercel.com/docs/deployments/environments), [Vite](https://vercel.com/docs/frameworks/frontend/vite), [environment variables](https://vercel.com/docs/environment-variables), and [CLI deployment](https://vercel.com/docs/projects/deploy-from-cli).
- Netlify, [Deploy overview](https://docs.netlify.com/deploy/deploy-overview/), [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/), and [environment variables](https://docs.netlify.com/build/environment-variables/overview/).
- Cloudflare Pages, [Preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/), [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), and [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

### Comparison

| Criterion | Vercel | Netlify | Cloudflare Pages |
|---|---|---|---|
| Vite static deploy | First-class documented support | Standard build/deploy support | Standard Vite/Pages support |
| Previews | Per branch/commit, separate Preview values | Deploy previews and branch deploys | PR previews and stable branch aliases |
| Environment values | Development/Preview/Production; custom staging is paid | Context and branch-specific values | Preview/production build values |
| HTTPS/domain | Automatic HTTPS and custom domains | Automatic SSL and domains | HTTPS and domains; apex domain prefers Cloudflare DNS |
| Auth redirects | Supabase documents Vercel preview patterns | Supabase documents Netlify preview patterns | Possible, needs manual URL planning |
| Demo suitability | Simple Vite path; Hobby is personal/non-commercial | Strong deploy workflow | Strong free limits and preview controls |

**Decision consequence**

Use Vercel for the lowest-friction Vite and preview workflow. Use separate staging and production Vercel projects/configurations so database credentials and auth redirect domains cannot cross environments. The free Hobby plan is suitable only when its current personal/non-commercial terms fit; confirm plan and cost before production.

## R-014 — How should staging and production be separated?

**Status:** Resolved.

**Sources**

- Supabase, [Managing environments](https://supabase.com/docs/guides/deployment/managing-environments).
- Vercel environment sources above.

**Finding**

Both providers support environment-specific configuration. Supabase migrations can be applied to linked remote projects after local verification. Auth redirects are environment-specific.

**Consequence for CalorieCheck**

- Local: Vite plus local Supabase CLI stack where available.
- Staging: dedicated Supabase project and dedicated Vercel project/URL, created in V2-P1; synthetic/test accounts only.
- Production: separate Supabase and Vercel projects, created/configured in V2-P12 after QA.
- Apply the same reviewed migrations to each database; do not clone secrets or real personal data into staging.

## R-015 — What timezone model is reliable?

**Status:** Resolved.

**Sources**

- PostgreSQL, [Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html).
- MDN, [`Intl.DateTimeFormat.prototype.resolvedOptions()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions).

**Finding**

PostgreSQL stores timezone-aware timestamps internally as UTC and recognizes IANA timezone names. Browsers expose a default IANA timezone through `Intl.DateTimeFormat`.

**Consequence for CalorieCheck**

Store `consumed_at` as `timestamptz`, profile timezone as an IANA name, and a `timezone_at_entry` plus stable `local_date` on each log. Suggest the browser timezone and permit correction. Existing local dates do not move when the profile timezone changes. Define weeks as Monday through Sunday.

## R-016 — Snapshots or recalculation for historical logs and targets?

**Status:** Resolved: snapshots plus effective history.

**Finding**

Recalculating old logs against a changing food catalog would silently change history. Overwriting a target after profile changes would make earlier daily/weekly comparisons misleading.

**Consequence for CalorieCheck**

- Store scalar nutrient outputs and a sanitized calculation/source snapshot per food log.
- Store effective-dated calorie target records with input/methodology snapshots.
- Edit a log from its captured reference snapshot, creating a new updated snapshot; never depend only on current `foods.js` values.
- Compute dashboard aggregates on demand; do not add summary rows in V2.

## R-017 — What is the offline requirement?

**Status:** Resolved: no offline synchronization.

**Finding**

Firebase offers client offline persistence, but adopting sync/conflict behavior would materially increase scope. Supabase Auth can persist a session, while database work still needs connectivity.

**Consequence for CalorieCheck**

No offline write queue. Local calculator operations can continue in an already loaded authenticated app, but saving and remote dashboards show clear retryable network errors. Do not present cached totals as current without an explicit stale indication.

## R-018 — V2-P1 provider and toolchain recheck

**Status:** Verified and implemented; local and remote staging checks completed on 2026-09-30.

**Official sources**

- Vite, [Getting Started](https://vite.dev/guide/) and [Vite 8 announcement](https://vite.dev/blog/announcing-vite8).
- Supabase, [Local development with CLI](https://supabase.com/docs/guides/local-development/cli/getting-started) and [API keys](https://supabase.com/docs/guides/api/api-keys).
- Vercel, [Vite](https://vercel.com/docs/frameworks/frontend/vite), [Environment Variables](https://vercel.com/docs/environment-variables), and [Hobby plan](https://vercel.com/docs/plans/hobby).

**Finding**

- Vite 8 requires Node.js 20.19+ or 22.12+. CalorieCheck selects Node 22.12+ as its documented development baseline and pins Vite 8.3.1.
- The Supabase CLI supports project-local npm installation and requires Node.js 20+. CalorieCheck pins CLI 2.118.0 and Supabase JS 2.117.2.
- Current browser configuration uses a publishable key beginning with `sb_publishable_`. Supabase secret keys are privileged, bypass normal RLS protection, and must remain outside source and browser bundles. Legacy `anon` and `service_role` key terminology is being phased out.
- Vercel supports Vite's static `dist` output and environment-scoped values. A separate Vercel project remains the chosen staging boundary because a Vercel project's production environment can represent CalorieCheck staging without sharing the later production project.
- Vercel's Hobby plan is restricted to personal, non-commercial use. The user must confirm that the intended use fits those terms or select an eligible paid plan before staging is approved.
- Local Supabase requires a Docker-compatible container engine. The stack runs successfully on Docker Desktop after disabling the unused local analytics/log-collector service; database, Auth, REST, Storage, Realtime, Studio, Edge Runtime, and Mailpit remain enabled.

**Implementation consequence**

Use the pinned project-local tools and lockfile, expose only the staging URL and publishable key through `VITE_*`, validate them before constructing the client, and keep staging isolated from production. The dedicated Supabase/Vercel staging projects and `https://calorie-calculator-gamma-ten.vercel.app/` HTTPS deployment satisfy the V2-P1 environment boundary.

## R-019 — V2-P2 authentication behavior recheck

**Status:** Verified locally on 2026-10-01 and on remote staging on 2026-10-02.

**Official sources**

- Supabase, [Password-based Auth](https://supabase.com/docs/guides/auth/passwords), [Password security](https://supabase.com/docs/guides/auth/password-security), and [Auth error codes](https://supabase.com/docs/guides/auth/debugging/error-codes).
- Supabase JavaScript, [`signUp`](https://supabase.com/docs/reference/javascript/auth-signup), [`getUser`](https://supabase.com/docs/reference/javascript/auth-getuser), [`onAuthStateChange`](https://supabase.com/docs/reference/javascript/auth-onauthstatechange), and [`signOut`](https://supabase.com/docs/reference/javascript/auth-signout).
- Supabase, [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls) and [User sessions](https://supabase.com/docs/guides/auth/sessions).

**Finding**

- Hosted Supabase projects normally require email confirmation, while local/self-hosted Auth does not by default. Local configuration must enable confirmations to reproduce the deployed flow.
- With confirmation enabled, signup can intentionally obscure whether an address already exists. Password-reset requests also do not reveal whether an account exists. The application should show the same safe success response in both cases.
- `onAuthStateChange` reports initial, sign-in, sign-out, password-recovery, token-refresh, and user-update events. Provider calls must not be awaited inside its callback; application work is deferred to avoid a documented client deadlock.
- A stored browser session can be read locally, but `getUser()` performs a server request and returns an authentic current user. CalorieCheck validates a restored session before showing protected content.
- JavaScript signout defaults to all sessions. Passing `{ scope: "local" }` ends only the current browser session, which matches the product's Log Out control.
- Confirmation and recovery `redirectTo` values must match the provider allow list. Wildcards are appropriate for local/preview use, while exact deployed callback URLs are preferred for stable remote origins.
- Supabase recommends a minimum password length of at least eight characters. Leaked-password protection is a paid-plan feature, so it is unavailable for the confirmed free staging project.
- Supabase's hosted test sender is best effort and limited. Local Mailpit captures messages without external delivery; a production SMTP sender remains required before production release.

**Implementation consequence**

Require confirmations and an eight-character minimum locally and on staging. Build confirmation/recovery URLs only from the current application origin, sanitize all provider errors, defer auth events, validate restored identities, use current-session logout, and keep the calculator hidden until authentication resolves. Real staging confirmation and reset emails, callbacks, session restoration, logout, and changed-password login passed human verification. A later repeated reset request reached the expected hosted test-sender rate limit after the required flow had succeeded.

## R-020 — V2-P3 migration and row-authorization recheck

**Status:** Verified and implemented locally on 2026-10-03 and on staging on 2026-10-05.

**Official sources**

- Supabase, [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [Managing user data](https://supabase.com/docs/guides/auth/managing-user-data), and [Testing overview](https://supabase.com/docs/guides/local-development/testing/overview).
- Supabase, [Database migrations](https://supabase.com/docs/guides/deployment/database-migrations) and [CLI local workflow](https://supabase.com/docs/guides/local-development/cli-workflows).
- PostgreSQL, [Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html), [`pg_timezone_names`](https://www.postgresql.org/docs/current/view-pg-timezone-names.html), and [Range Types](https://www.postgresql.org/docs/current/rangetypes.html).

**Finding**

- Table grants and RLS policies are separate authorization checks. Exposed private tables should revoke broad client grants, grant only required operations, enable RLS, and use a separate policy for each operation. Updates require a matching select policy and should use both `USING` and `WITH CHECK` when ownership must remain stable.
- `auth.uid()` identifies the authenticated owner and returns null without an authenticated identity. Owner policies therefore use an explicit non-null check and equality with `user_id`.
- Application tables should reference the managed `auth.users` primary key and use `ON DELETE CASCADE` where account deletion must remove owned data.
- Versioned migrations should be recreated locally with `supabase db reset`; remote changes should be reviewed with `supabase db push --dry-run` and applied through migration history rather than dashboard-only edits.
- PostgreSQL stores `timestamptz` values as unambiguous instants and exposes recognized IANA names through `pg_timezone_names`. Range exclusion constraints are appropriate for rejecting overlapping effective target periods.

**Implementation consequence**

Create migration-owned `profiles`, `calorie_targets`, and `food_logs` tables. Validate canonical values, recognized timezone names, stable log dates, positive serving amounts, nonnegative available nutrients, JSON snapshot shapes, and effective target ranges. Preserve missing nutrients as null. Use a partial unique current-target index plus a GiST exclusion constraint for non-overlapping target history. Give authenticated users table-level select plus only the insert/update columns each workflow needs; limit target updates to `effective_to`, allow food-log deletion, and give `anon` no table access. Test schema, grants, constraints, two-user isolation, anonymous denial, ownership reassignment, and auth-user cascades with pgTAP.

## R-021 — V2-P4 energy-target scientific gate recheck

**Status:** Maintenance verified and implemented; maintain-only Version 2 scope approved on 2026-10-05.

**Primary and official sources**

- National Academies of Sciences, Engineering, and Medicine, [Dietary Reference Intakes for Energy (2023), Summary tables S-2 and S-3](https://www.nationalacademies.org/read/26818/chapter/2), DOI `10.17226/26818`.
- National Academies, [Chapter 5: Development of Prediction Equations](https://www.nationalacademies.org/read/26818/chapter/7) and [Chapter 7: Applications](https://www.nationalacademies.org/read/26818/chapter/9).
- NIDDK, [Research Behind the Body Weight Planner](https://www.niddk.nih.gov/research-funding/at-niddk/labs-branches/laboratory-biological-modeling/integrative-physiology-section/research/body-weight-planner) and the linked peer-reviewed [Hall model appendix](https://www.niddk.nih.gov/-/media/Files/BWP/Hall_Lancet_Web_Appendix.pdf).
- Hall et al., [*Quantification of the effect of energy imbalance on bodyweight*](https://pubmed.ncbi.nlm.nih.gov/21872751/), *The Lancet* 378 (2011), DOI `10.1016/S0140-6736(11)60812-X`.
- NIDDK/NIH Technology Transfer, [Body Weight Simulator, E-160-2012-0](https://www.techtransfer.nih.gov/tech/tab-2436).
- NIDDK, [Body Weight Planner](https://www.niddk.nih.gov/bwp).

All sources were accessed on 2026-10-05. The NIDDK research and simulator pages were last reviewed by the provider in February 2025.

**Maintenance findings**

- Tables S-2 and S-3 publish eight equations for age 14–18.99 and eight for age 19+, covering male/female source categories and inactive, low active, active, and very active PAL categories.
- Version 2 eligibility begins at age 18. Values from age 18 through values below 19 use S-2 plus the 20 kcal/day growth allowance. Values at age 19 and above use S-3.
- The report uses age in years, height in centimeters, and weight in kilograms. The engine rejects unitless strings and non-finite or non-positive canonical values.
- The official application chapter's 22-year-old low-active woman example independently confirms 2,275.37 kcal/day before display rounding and 2,275 kcal/day when rounded for presentation.
- Published RMSE values are retained as structured uncertainty metadata: 259 kcal/day for adolescent males, 237 for adolescent females, 339 for adult males, and 246 for adult females.
- PAL selection is approximate. The report states that actual requirements vary materially among people with the same equation inputs and recommends monitoring weight over time rather than treating EER as an exact prescription.

**Weight-change feasibility findings**

- The Hall model is a coupled dynamic simulation rather than a fixed calorie adjustment. It models glycogen and associated water, extracellular fluid and sodium, fat and lean tissue, thermic effect of food, adaptive thermogenesis, and activity-related expenditure.
- The public planner requires current weight, sex, age, height, physical activity, goal weight, and goal time. Its advanced controls add uncertainty, carbohydrate share, sodium, body-fat percentage, resting metabolic rate, and activity changes.
- The official planner enforces additional product rules, including a 1,000 kcal/day floor and BMI warnings. Those rules are not part of the National Academies maintenance equations and cannot be imported without separate product justification.
- NIH describes the simulator as an invention with a licensing contact. The peer-reviewed equations are published, but the official tool does not provide a reusable software license that would support copying its implementation or assets.
- Published validation and official product language focus on adult weight loss and maintenance. The sources reviewed do not provide adequate independent consumer target vectors for intentional weight gain.

**Implementation consequence**

Implement deterministic National Academies maintenance EER with structured success, invalid, ineligible, and unavailable outcomes. Preserve full calculation precision and round only in a separate presentation helper. Keep the nonpersistent life-stage confirmation out of the returned input snapshot. Return maintenance with `targetKcal = null` and `GOAL_METHOD_UNAVAILABLE` for `LOSE` and `GAIN`; do not implement a fixed deficit, fixed surplus, or partial Hall approximation. The user approved this maintain-only Version 2 scope on 2026-10-05.

## R-022 — V2-P5 onboarding persistence and timezone recheck

**Status:** Implemented and verified locally and on staging on 2026-10-06.

**Official sources**

- Supabase, [Database Functions](https://supabase.com/docs/guides/database/functions) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
- PostgreSQL, [`pg_timezone_names`](https://www.postgresql.org/docs/current/view-pg-timezone-names.html).
- MDN, [`Intl.DateTimeFormat.prototype.resolvedOptions()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions).
- National Academies, [Dietary Reference Intakes for Energy, Chapter 5](https://www.nationalacademies.org/read/26818/chapter/7).
- W3C Web Accessibility Initiative, [Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/) and [Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/).

All sources were accessed on 2026-10-06.

**Finding**

- A PostgreSQL function can perform the profile upsert and first target creation inside one database transaction. A `security definer` function must constrain its search path, derive ownership from the authenticated identity, and expose execution only to the intended role.
- RLS remains necessary for reads and other table operations. The onboarding write path can further reduce browser privileges by revoking direct mutations and exposing only the validated RPC.
- Browsers can suggest an IANA timezone, while PostgreSQL's `pg_timezone_names` provides authoritative server-side validation before persistence.
- The National Academies activity categories are source terminology. The interface should explain them without implying precision beyond the selected PAL category.
- Accessible forms need explicit labels and groups, useful validation text, programmatic error association, and focus movement to the first invalid field.

**Implementation consequence**

Use one authenticated, idempotent `complete_profile_onboarding` RPC with an empty function search path. It validates canonical profile and target payloads, obtains the user from `auth.uid()`, writes the profile and first effective target atomically, and returns both rows. Keep eligibility confirmation out of persistence, validate the browser-suggested timezone again in PostgreSQL, and retain operation-specific RLS for private reads. The deployed staging migration, linked schema checks, and signed-in staging onboarding flow passed.

## R-023 — V2-P6 food-log persistence and retry recheck

**Status:** Implemented and verified locally and on staging on 2026-10-07.

**Official sources**

- Supabase JavaScript, [`insert()`](https://supabase.com/docs/reference/javascript/insert) and [`select()` after mutations](https://supabase.com/docs/reference/javascript/using-modifiers-select).
- Supabase, [Database Functions](https://supabase.com/docs/guides/database/functions) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
- MDN, [`Intl.DateTimeFormat.prototype.formatToParts()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts).
- PostgreSQL, [`pg_timezone_names`](https://www.postgresql.org/docs/current/view-pg-timezone-names.html).

All sources were accessed on 2026-10-07.

**Finding**

- Supabase mutations do not return modified rows by default; callers normally chain `.select()` when they need returned rows. A database function can instead validate, mutate, and return one structured result within the database boundary.
- Supabase recommends an empty search path and fully qualified objects for `security definer` functions. Function execution must be revoked from broad roles and granted deliberately.
- `auth.uid()` returns the authenticated caller ID and returns null for an unauthenticated request. The food-log creation API therefore does not need or accept a user ID.
- Client-side pending state prevents concurrent clicks, but a stable request ID is still required when a response is lost after the transaction commits. Repeating the same ID and payload can safely return the existing row.
- `Intl.DateTimeFormat` can derive calendar parts in a named timezone without changing the stored instant. PostgreSQL remains authoritative by validating the IANA timezone and the resulting local date.

**Implementation consequence**

Map a successful frozen V1 result to versioned scalar and JSON snapshots, generate one UUID when the save action begins, and retain that complete command for network retries. Persist through `create_food_log`, which derives ownership, rejects conflicting reuse, and returns an idempotent success for an identical retry. Keep unavailable nutrients as null, publish only a minimal saved-log event, and do not introduce automatic logging or an offline queue.

## R-024 — V2-P7 daily tracker query, aggregation, and accessibility recheck

**Status:** Implemented and verified locally and on staging on 2026-10-07.

**Official sources**

- Supabase JavaScript, [`eq()` filtering](https://supabase.com/docs/reference/javascript/using-filters-eq) and [`range()` pagination](https://supabase.com/docs/reference/javascript/using-modifiers-range).
- PostgreSQL, [Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html).
- MDN, [`Intl.DateTimeFormat.prototype.formatToParts()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts).
- W3C Web Accessibility Initiative, [Meter Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/meter/).
- WHATWG, [The `meter` element](https://html.spec.whatwg.org/dev/form-elements.html#the-meter-element).

All sources were accessed on 2026-10-07.

**Finding**

- Supabase equality filters map cleanly to the indexed owner and `local_date` query. Ordered range pagination avoids silently relying on the service's default row cap.
- PostgreSQL aggregates ignore null inputs and, except for count, return null when no rows are selected. A nutrition dashboard must therefore decide explicitly whether it is presenting a complete total, a known partial total, or no available value.
- `Intl.DateTimeFormat` with a named timezone can derive stable calendar parts for current-day and effective-target selection without using the device or server default timezone.
- A calorie value compared with an estimated target is a scalar measurement with a known range, so native `meter` semantics fit better than task-progress semantics. Its value must stay within its declared range and needs a useful text equivalent.
- Neutral comparison language can state the arithmetic outcome as calories remaining or calories above target without labeling the day or user as good, bad, successful, or failing.

**Implementation consequence**

Query owner-filtered daily logs and effective target history, aggregate them in a pure null-aware module, and keep display rounding in the view. Clamp the visual meter at its target maximum while preserving the full above-target amount in visible and accessible text. Keep empty, missing-target, session, and network states separate, paginate ordered reads, and refresh only when a confirmed saved-log event matches the selected date.

## R-025 — V2-P8 weekly boundary, query, average, and accessibility recheck

**Status:** Implemented and verified locally and on staging on 2026-10-07.

**Official sources**

- Supabase JavaScript, [`gte()` filtering](https://supabase.com/docs/reference/javascript/using-filters-gte), [`lte()` filtering](https://supabase.com/docs/reference/javascript/using-filters-lte), [`order()`](https://supabase.com/docs/reference/javascript/using-modifiers-order), and [`range()` pagination](https://supabase.com/docs/reference/javascript/using-modifiers-range).
- Ecma International, [ECMAScript Date Objects](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date-objects).
- W3C Web Accessibility Initiative, [Page Structure — Content Structure](https://www.w3.org/WAI/tutorials/page-structure/content/), [Understanding Reflow](https://www.w3.org/WAI/WCAG21/Understanding/reflow), and [Understanding Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color).

All sources were accessed on 2026-10-07.

**Finding**

- Supabase supports an owner filter combined with inclusive local-date bounds, deterministic ordering, and explicit range pagination. This supports a bounded weekly query without relying on the provider's default row cap.
- ISO calendar strings can be advanced safely with UTC date arithmetic after the profile timezone has supplied the current local date. A fixed numeric weekday calculation keeps Monday as the first day without depending on the browser locale or server timezone.
- A current-week average must exclude future dates. Intake still includes elapsed zero-log dates so empty completed days do not disappear from the result. Target averages use only elapsed dates with an applicable numeric target and disclose incomplete coverage.
- A semantic ordered list can carry the complete seven-day comparison without a chart. Visible text communicates consumed, target, remaining or above, missing target, zero-log, and upcoming states without requiring color perception.

**Implementation consequence**

Query the authenticated owner's logs and target history for one Monday-through-Sunday interval, then build exactly seven rows in a pure summary module. Use elapsed dates as the current-week intake denominator and all seven dates for completed weeks. Use only target-bearing eligible dates for the target denominator and expose coverage text. Render the canonical result as a reflowing ordered list; defer any optional chart to the approved design revision instead of adding a second information source or dependency now.

## R-026 — V2-P9 settings, correction, and account-deletion recheck

**Status:** Implemented and verified locally and on staging on 2026-10-07.

**Official sources**

- Supabase JavaScript, [`signInWithPassword()`](https://supabase.com/docs/reference/javascript/auth-signinwithpassword), [`getUser()`](https://supabase.com/docs/reference/javascript/auth-getuser), and [`deleteUser()`](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser).
- Supabase, [Securing Edge Functions](https://supabase.com/docs/guides/functions/auth), [Auth context in Edge Functions](https://supabase.com/docs/guides/functions/auth-headers), [Environment variables and secrets](https://supabase.com/docs/guides/functions/secrets), and [Managing user data](https://supabase.com/docs/guides/auth/managing-user-data).
- Supabase, [Database Functions](https://supabase.com/docs/guides/database/functions) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

All sources were accessed on 2026-10-07.

**Finding**

- A target-history replacement belongs in one PostgreSQL function so the profile update, closure of the current target, and creation of its successor either all commit or all roll back. The function must derive ownership from `auth.uid()` and retain a locked, empty search path.
- Existing food-log provenance should remain immutable. A serving correction can be reproduced from the saved reference and conversion metadata, while direct table updates would allow a browser to substitute unrelated food or dataset values.
- An Edge Function can validate the bearer token against Supabase Auth with `getUser()`. A separate `signInWithPassword()` request verifies the current password without trusting a client assertion.
- Admin user deletion is a server-only operation. A project service-role or secret credential must remain in the managed function environment because it bypasses Row Level Security. Hard deletion of the managed auth user triggers the reviewed `ON DELETE CASCADE` relationships for application data.
- Deleting a user does not itself revoke every already-issued JWT immediately. The application therefore validates the caller before deletion, performs the hard delete, clears local session state after success, and relies on subsequent server-side identity checks and token expiry. Full integrated session hardening remains part of V2-P10.

**Implementation consequence**

Use `update_profile_settings` for atomic canonical profile and target-history changes, and use `update_food_log` for owner-scoped captured-snapshot recalculation. Keep log deletion under owner RLS. Deploy `delete-account` with gateway JWT verification, server-side `getUser()`, current-password sign-in, and an admin hard delete. Do not store or expose a privileged key in frontend code or Vercel `VITE_*` variables. Require a disposable staging-account test before marking V2-P9 complete.

## R-027 — V2-S0 public-exposure security recheck

**Status:** COMPLETE - research snapshot recorded 2026-10-19; its dashboard gates subsequently passed in S0. Provider settings and hosted acceptance were reconfirmed during P10 on 2026-12-11; see `V2_P10_SECURITY_VERIFICATION.md`. Historical source findings below are retained.

**Official sources**

- Supabase, [Production Checklist](https://supabase.com/docs/guides/deployment/going-into-prod), [Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits), [CAPTCHA protection](https://supabase.com/docs/guides/auth/auth-captcha), and [Edge Function CORS](https://supabase.com/docs/guides/functions/cors).
- Cloudflare, [Turnstile widget management](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/), [widget configuration](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/), and [hostname management](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/).
- Vercel, [Firewall](https://vercel.com/docs/vercel-firewall), [WAF custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/custom-rules), and [Deployment Protection](https://vercel.com/docs/deployment-protection).
- GitHub, [ruleset rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), [security settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository), and [secure Actions use](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).
- Vite, [environment variables](https://vite.dev/guide/env-and-mode) and [build source maps](https://vite.dev/config/build-options.html#build-sourcemap).

**Finding**

- Auth applies documented endpoint and IP buckets, but a public low-traffic demo still benefits from CAPTCHA on signup, password login, and recovery. Turnstile tokens are short-lived and single-use; the public site key belongs in the browser and the secret belongs only in Supabase's server-side CAPTCHA setting.
- Vercel provides platform DDoS protection and limited Hobby controls for requests that reach Vercel. It cannot protect direct browser-to-Supabase Auth, Data API, or Edge Function traffic.
- CORS is a browser boundary rather than authentication. The deletion endpoint therefore needs exact origins in addition to JWT validation, current-password reauthentication, strict input limits, and a durable atomic server-side throttle.
- Vite embeds `VITE_*` values. The Turnstile site key, Supabase URL, and Supabase publishable key are public; every privileged value must stay outside the Vite environment.
- The dependency baseline contained a high-severity `source-map-js` development-chain denial-of-service advisory. A compatible lockfile update to 1.2.2 removes the finding without changing the selected direct dependencies.
- Free plans omit some advanced WAF, password, backup, recovery, logging, and availability controls. Synthetic staging data, monitoring, bounded public testing, and documented incident actions are required compensating controls.

**Implementation consequence**

V2-S0 adds enforced response headers and CSP, Turnstile-aware Auth requests, a fail-closed remote configuration, exact-origin and bounded account deletion, a five-attempt/15-minute migration-backed throttle, bounded dashboard retrieval, automated audit/secret/security tests, Dependabot, CodeQL, private vulnerability reporting, and provider/incident runbooks. Human dashboard actions and controlled staging checks remain completion blockers.

## R-028 — V2-G0 Lose/Gain methodology recheck

**Status:** SUPERSEDED BY R-029 AND V2-ADR-032 ON 2026-11-03

**Authoritative and primary sources**

- National Academies, [Dietary Reference Intakes for Energy, Chapter 5](https://www.nationalacademies.org/read/26818/chapter/7).
- CDC, [Adult BMI Categories](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html), [BMI FAQ](https://www.cdc.gov/bmi/faq/), and [Steps for Losing Weight](https://www.cdc.gov/healthy-weight-growth/losing-weight/).
- NIDDK, [Research Behind the Body Weight Planner](https://www.niddk.nih.gov/research-funding/at-niddk/labs-branches/laboratory-biological-modeling/integrative-physiology-section/research/body-weight-planner), [Dynamic Mathematical Model appendix](https://www.niddk.nih.gov/-/media/Files/BWP/Hall_Lancet_Web_Appendix.pdf), and [Body Weight Simulator licensing record](https://www.niddk.nih.gov/research-funding/technology-advancement-transfer/research-materials-licensing/body-weight-simulator-java-applet).
- Hall et al., [Quantification of the effect of energy imbalance on bodyweight](https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/) (2011).
- NHS, [Healthy ways to gain weight](https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/healthy-ways-to-gain-weight/) (supporting consumer guidance, not a model specification).

**Finding**

- Keep the verified National Academies EER as the explicit maintenance baseline.
- BMI is a screening calculation and may provide neutral current/goal context; it is not a calorie-target equation or diagnosis.
- General gradual-loss and gradual-gain guidance can inform warnings, but fixed deficit/surplus rules do not model changing energy expenditure and are insufficient as CalorieCheck's personalized engine.
- The published Hall adult model is the strongest current Lose candidate because it models dynamic adaptation and supports goal/timeframe planning.
- NIDDK limits its planner information to adults and excludes pregnancy and breastfeeding. CalorieCheck must retain those eligibility boundaries unless a different approved source expands them.
- The official simulator has a technology-transfer/licensing record. An implementation must be original, must not copy the NIDDK application, and requires a documented licensing position plus independently reproduced outputs.
- Positive energy imbalance exists in the published dynamics, but reviewed official validation and consumer guidance do not yet provide enough independent Gain acceptance vectors. Gain needs its own gate and may remain unavailable even if Lose proceeds.
- The Filipino-first audience creates a BMI-display policy question because some Asian-risk guidance uses additional/lower action points. The application must not infer ethnicity or silently present a population-specific threshold as a diagnosis.

**Implementation consequence**

This was the earlier research position before the two repository reports under `assets/reference/v2-goal-methodology/` identified the explicit NASEM Chapter 7 adult directional method. The Hall-model and licensing analysis remains useful history, but it is no longer the selected V2 implementation path. Prototype sample values remain prohibited as test or production evidence.

## R-029 — NASEM adult directional targets and safety contract

**Status:** REVIEWED — PRODUCT METHOD AUTHORIZED 2026-11-03; PROFESSIONAL REVIEW OUTSTANDING

**Primary evidence**

- National Academies of Sciences, Engineering, and Medicine, *Dietary Reference Intakes for Energy* (2023), Chapter 7, “Individuals Seeking to Lose or Gain Weight,” and Table 5-8. DOI: `10.17226/26818`.
- `assets/reference/v2-goal-methodology/CALORIECHECK_WEIGHT_CHANGE_METHOD_RESEARCH.md`.
- `assets/reference/v2-goal-methodology/CALORIECHECK_DIRECTIONAL_TARGET_SAFETY_RESEARCH.md`.
- NIDDK Diabetes Prevention Program low-intake guidance, NICE weight-management and nutrition-support guidance, and CDC adult BMI screening context as registered in the source reports.

**Finding**

- NASEM explicitly uses `EER − 1.96 × SEPV` and `EER + 1.96 × SEPV` as adult starting intakes for people seeking weight loss or gain.
- Adult SEPV is `342 kcal/day` for the male equation and `241 kcal/day` for the female equation, producing displacements of `670.32` and `472.36 kcal/day`.
- These are directional starting estimates, not predictions of a change rate, goal date, or body composition.
- Version 2 can use the existing EER inputs and does not need goal weight, goal date, desired rate, Hall-model simulation, or copied NIDDK implementation code.
- Age 18–18.99 remains Maintain-only; directional goals start at age 19.
- BMI is a safety screen only. Lose is unavailable below BMI `18.5`; both directional goals are unavailable below BMI `16` or when known risk circumstances are reported.
- A calculated Lose target below `1,200 kcal/day` is unavailable and is never clamped. This is a conservative CalorieCheck product policy, not a NASEM formula requirement or universal biological floor.
- The application cannot medically screen users. Non-persistent confirmations and referral language distinguish known inputs from unscreened circumstances.
- Raw calculation precision is retained internally and presentation rounding remains a UI concern.

**Governance consequence**

The product owner explicitly authorized implementation without treating licensed-professional signoff as a release gate. Professional review remains recommended and outstanding. No clinical validation or professional endorsement is claimed. V2-ADR-032 and `V2_LOSE_GAIN_TARGET_PLAN.md` are the controlling decision and execution artifacts.

## Research Gates by Phase

| Phase | Required recheck |
|---|---|
| V2-P1 | Current Vite/Node requirements, Vercel terms/limits, Supabase CLI setup, publishable-key terminology |
| V2-P2 | Supabase Auth SDK flow, email confirmation, redirect allow list, password policy, SMTP requirements |
| V2-P3 | Current grants/RLS recommendations, migration commands, pgTAP helpers |
| V2-P4 | All EER coefficients and test vectors; Hall model equations, licensing, domains, goal inputs, loss/gain acceptance |
| V2-P5 | Atomic Supabase/PostgreSQL RPC pattern, authenticated ownership, IANA timezone validation, PAL wording, accessible sensitive-field UX |
| V2-P6 | Mutation return behavior, idempotent retry boundary, owner-derived RPC, timezone-to-local-date derivation, sanitized snapshot shape |
| V2-P7 | Selected-date filtering and pagination, null-aware aggregation, timezone-safe target selection, meter semantics, neutral comparison language |
| V2-P8 | Inclusive date-range querying, fixed Monday/Sunday boundaries, average denominator policy, and a complete accessible weekly representation |
| V2-P9 | Current reauthentication and admin deletion guidance |
| V2-S0 | Auth/CAPTCHA rate controls, Edge Function CORS and throttling, Vercel/GitHub free security controls, CSP, dependency and secret scanning |
| V2-G0 | NASEM Chapter 7 directional method, adult SEPV constants, BMI/referral policy, low-intake boundary, raw precision, non-forecasting scope, and professional-review status |
| V2-P12 | Current provider plan limits, production SMTP, domain/DNS/HTTPS, exact redirects, backup/operational settings |


## R-030 - P10 integrated security recheck (2026-12-11)

Primary references reviewed:

- [Supabase secure data](https://supabase.com/docs/guides/database/secure-data) and [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security): publishable configuration is public; grants/RLS and validated bearer identity protect data; privileged keys stay server-side.
- [Supabase production security checklist](https://supabase.com/docs/guides/security/production-checklist), [Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits) and [password security](https://supabase.com/docs/guides/auth/password-security): recheck provider settings rather than assuming source files enforce hosted email, CAPTCHA, password or rate limits. Preserve free-tier scope; no paid leaked-password feature required.
- [Supabase backups](https://supabase.com/docs/guides/platform/backups) and [production checklist](https://supabase.com/docs/guides/deployment/going-into-prod): Free does not promise downloadable managed backups/PITR; logical export and tested restore are separate operations. A clean application-schema replay is not hosted data recovery.
- [Vercel deployment protection](https://vercel.com/docs/deployment-protection) and [security](https://vercel.com/security): provider/plan controls and application data-plane controls differ. Vercel protects frontend delivery, not direct Supabase Auth/REST traffic.
- [PostgreSQL default privileges](https://www.postgresql.org/docs/current/sql-alterdefaultprivileges.html): per-schema defaults add to global defaults; they cannot revoke implicit global PUBLIC function EXECUTE. P10 therefore removes that global default for future postgres-created routines while preserving existing explicit function grants.

Repository application: generation guards for stale private completions, explicit cleanup of private DOM fields, SDK version pin, accurate privacy notice, future-object ACL migration and direct local REST/replay checks. No scientific change. npm audit reported zero vulnerabilities at verification; this is time-specific, not an assurance about future advisories. See `V2_P10_SECURITY_VERIFICATION.md` for limits and completed gates: technical staging application passed and the user confirmed provider settings and hosted P10 acceptance on 2026-12-11. P11 and production-release gates remain separate.


## R-031 - Supported Turnstile layout options (2026-12-11)

[Cloudflare widget configuration](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/) documents flexible sizing at 100% width with a 300px minimum and 65px height, and compact sizing at 150px by 140px. Use supported render options and surrounding CSS rather than scaling/clipping the provider iframe or restyling its internals. Keep visible verification, existing keys/server validation and error/expiry behavior. Container resizing may replace the widget only across the size threshold; remove the old widget, invalidate its token and ignore obsolete callbacks. Hidden forms do not trigger replacement. No provider/dashboard change required.

Local layout checks use provider-size fixtures; they are not evidence of successful hosted CAPTCHA. Hosted review of these changes is separate from P10; the user subsequently reported both chores passed staging on 2026-12-11 (`be1522d`). This is human-reported acceptance, not agent-run live CAPTCHA certification.


## R-032 - P11 accessibility and browser verification (2026-12-11)

- [W3C Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow): preserve content/functionality at a 320 CSS-pixel equivalent; root-font scaling and layout resizing are distinct from native browser zoom.
- [W3C Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum): focused controls must not be entirely hidden by sticky/fixed application content. Native keyboard/modal and navigation checks supplement geometric tests.
- [W3C Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum): WCAG 2.2 AA defines a 24 CSS-pixel minimum with specified exceptions. CalorieCheck retains its more generous existing 44px control target; do not describe 44px as the AA minimum.
- [Playwright browsers](https://playwright.dev/docs/browsers): installed Chrome/Edge channels and managed Firefox/WebKit provide distinct automation targets. Managed WebKit is not a real iPhone/Safari device, and browser versions must be recorded from execution rather than assumed current.
- [W3C Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing): test user overrides for line height, paragraph, letter and word spacing without lost content/functionality.

Implementation: pinned test-only Playwright/axe adapter reuses the local auth/data journey, synthetic conditional views and existing keyboard/reflow checks. No runtime framework or source-data/scientific change. Findings and exact verified/remaining coverage are recorded in `V2_P11_ACCESSIBILITY_VERIFICATION.md`; automated axe/accessibility-tree checks do not replace human screen-reader or real-device review.


## R-033 - P12 release, email and free-plan recheck (2026-12-12)

**Historical proposal disposition:** Separate-production provisioning below was superseded by user-approved ADR-037 later on 2026-12-12. Current release retains existing hosted projects; R-034 and the P12 runbook control execution. Provider source findings are retained.

- [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp): built-in email restricts recipients to project-team addresses, currently two emails/hour; custom SMTP is required for the planned public email/password signup. A passing owner-account staging flow is not evidence of arbitrary-recipient delivery. No provider selected or guaranteed free sender route yet.
- [Supabase billing FAQ](https://supabase.com/docs/guides/platform/billing-faq): two active free projects, with owner/admin quota qualifications; paused projects do not count. Inventory identifies only the existing CalorieCheck staging backend; production provisioning remains pending, no upgrade authorized.
- [Supabase backups](https://supabase.com/docs/guides/platform/backups), [CLI recovery](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore), and [CLI dump reference](https://supabase.com/docs/reference/cli/supabase-db-dump): Free requires owner-managed off-site exports; managed Auth schemas/provider configuration require deliberate recovery treatment. No hosted recovery pass inferred from schema replay.
- [Vercel Node selection](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions): package engines override dashboard selection; an open-ended >= range can select a newer major. Align local, CI and deployment on 24.x after observed staging selected 26.
- [Vercel terms](https://vercel.com/legal/terms): Hobby remains personal/non-commercial. [Instant Rollback](https://vercel.com/docs/instant-rollback): Hobby can return to the immediately preceding eligible production deployment; secrets, database writes and migrations do not roll back with a frontend artifact.
- [Supabase exact redirects](https://supabase.com/docs/guides/auth/redirect-urls), [Turnstile hostnames](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/) and [Vercel domains](https://vercel.com/docs/domains/working-with-domains): verify and configure the actual chosen hostname; an unserved HTTP hostname is not proof that it is claimable. Staging and production continue to use separate targets.
- Free SMTP shortlist research only: [Brevo SMTP activation](https://help.brevo.com/hc/en-us/articles/115000188150-Troubleshooting-Issues-with-Brevo-SMTP), [sender replacement limitations](https://help.brevo.com/hc/en-us/articles/16045394674066-Troubleshooting-Domain-authentication), and [transactional free quota](https://www.brevo.com/products/transactional-email/) describe activation/domain requirements and limited free sending. These are not a selected provider, a promise of approved transactional access or proof that a sender without an owned domain will meet our release gate.

Execution/evidence and exact H1-H5 user actions are in `V2_P12_RELEASE_VERIFICATION.md`. No provider purchase, production project, final-domain reservation, remote migration or production smoke result is claimed.


## R-034 - Existing-project release and Gmail SMTP trial (2026-12-12)

The user approved retention of the existing Supabase/Vercel projects for initial V2 integration to main, deferring separate hosted staging until afterward (ADR-037). Current hosted previews therefore share live users, schema and quotas; Vercel [Preview/Production settings](https://vercel.com/docs/deployments/environments) do not themselves isolate a reused backend. No new production project or broad CSP change is required when retaining the exact existing backend. The website hostname does not replace Auth identities; browser sessions may need login again.

At the initial 2026-12-12 proposal, the user had no SMTP service/owned sender domain and had not created the proposed dedicated Gmail account. [Google App Passwords](https://support.google.com/accounts/answer/185833) require 2-Step Verification and may be unavailable under some account/security configurations. Google recommends modern sign-in where supported; Supabase's SMTP username/password path requires a supported credential, not enabling social Google login or using the ordinary account password. [Google SMTP settings](https://support.google.com/mail/answer/7104828) provide smtp.gmail.com / 587 STARTTLS. [Personal Gmail limits](https://support.google.com/mail/answer/22839) and anti-abuse restrictions prevent any delivery/capacity guarantee, especially for a new account. Trial this only for the approved low-volume hobby scope; retain CAPTCHA, rate caps and email confirmation.

[Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp) separates sender configuration from [email templates](https://supabase.com/docs/guides/auth/auth-email-templates). The native ConfirmationURL placeholder supports both existing signup and recovery flows without custom token handling. The [Free template policy](https://github.com/orgs/supabase/discussions/46599) requires custom SMTP for template customization on newer projects. Prepared local HTML is not installed or evidence of email-client rendering/delivery. Real external-recipient confirmation/recovery remains a user gate.

The owner reports four existing accounts and limited data. Preserve them; no account recreation/reset is required for a new frontend hostname. Protected backup/recovery and exact provider/domain/release checks remain gates despite the deliberate lack of separate hosted staging. See `V2_P12_RELEASE_VERIFICATION.md` for owner/agent actions and evidence boundaries.

**Execution update, 2026-12-15:** Protected export/local recovery passed on 2026-12-14 within the P12 report's exclusions; the owner confirmed archive encryption/test/off-device retention. The owner privately configured Gmail SMTP and subsequently accepted confirmation/recovery. The observed Gmail 535 rejection followed a generated Password Manager entry being used instead of a Google-issued App Password; no credential was received by the agent. Preview callbacks remain behind Vercel authentication, while final public callbacks must work without Vercel login.

H4 also found `VITE_APP_ENV=staging` on a Vercel record covering both Production and Preview. [Vercel env update](https://vercel.com/docs/cli/env#updating-environment-variables) changes every environment covered by that record; the supported correction narrowed the old record to Preview and created a separate Production=`production` record. Both values and unchanged other-variable metadata were verified. [Environment changes](https://vercel.com/docs/environment-variables/managing-environment-variables) affect new builds, not existing artifacts. The approved free `caloriecheck.vercel.app` project domain was added and verified while preserving the old alias; at that H4 checkpoint both still served the old Production artifact. Exact origins and final release were separate checks, not inferred from HTTP 200. Function origin configuration now includes new/old/preview and existing local defaults; five allowed and one rejected CORS preflight checks passed without authenticated writes. The connected Cloudflare account does not contain the CalorieCheck widget, so its hostname addition required the owner in the correct account.

The narrow Auth URL update used an isolated sparse CLI config, not the repository's full config or extracted management token. The [tagged CLI encoder](https://github.com/supabase/cli/blob/v2.118.0/apps/cli/src/commands/config/push/push.encoders.ts#L1150) and its [unit case](https://github.com/supabase/cli/blob/v2.118.0/apps/cli/src/commands/config/push/push.encoders.unit.test.ts#L485) verify declared URL-field mapping to the Management API. The guarded two-field application and independent read-back set the new Site URL and preserved all 10 existing redirects plus three exact new entries. Twenty-one unrelated remote-only properties were undeclared; no SMTP/CAPTCHA value was sent. Unrelated before/after value equality was not retained as evidence; no broader unchanged-settings claim is made. Final owner flows still verify actual behavior.

The owner subsequently confirmed the new Turnstile hostname saved in the correct CalorieCheck widget on 2026-12-15. This closes that configuration action by human report, not by agent dashboard inspection. Final public-origin challenge and Auth flows remain required after the approved V2 cutover.

H4 execution verified published source `8de95ad`: all five PR checks passed, and clean tracked-only upload produced a non-promoted Node 24 Production candidate with compiled `production`, alongside the matching Node 24 Preview with compiled `staging`. Protected root/module reads verified the redesigned shell, exact retained backend/public configuration and CSP/HSTS; no app-user journey was performed. At that checkpoint both public aliases still pointed to the preceding deployment; H5 approval and final public-origin acceptance were separate gates. Documentation closeout `dfbae29` was checked separately from the candidate source.

**H5 execution outcome, 2026-12-15:** After explicit owner approval, all five checks passed on exact head `dfbae290adbcb9c11f2c54f0d49eff48d461aa74`; PR #14 was marked ready and merged as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`. Automatic Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` serves canonical `https://caloriecheck.vercel.app/` and the preserved old public alias on Node 24 with compiled `production`. Security CI/CodeQL passed on that merge; local main fast-forwarded to origin/main. No direct main push or duplicate manual deployment. Public root/module/tokenless callback entry routes, exact backend and security headers passed read-only checks. Anonymous Chrome responsive checks passed 16 display states and 12 visible/unclipped widget frames, with no Supabase request or form submission; runner Cloudflare auxiliary DNS/challenge failures prevent a CAPTCHA completion claim.

Fresh read-only backend evidence matches all seven migration pairs and all 13 intended callbacks with zero pending declared URL changes. Live `delete-account` is ACTIVE v5/JWT enabled, superseding earlier P12 v4 labels. Its provider update timestamp is 2026-12-11, before H4/merge; read-only isolated download found index/handler byte-for-byte equal to reviewed main. No cause for the metadata-counter difference is inferred, and no release function redeploy occurred. The owner subsequently answered `All final production checks passed` on 2026-12-15, accepting the five-check final public-site checklist and controlled cleanup. This completes P12 based on combined technical evidence and human-reported journeys, not an agent-run hosted signup/CAPTCHA/mailbox test. Exact recipient/device identity and exhaustive coverage are not inferred. P13 initially passed on 2026-12-15, reopened for supplemental security/phone feedback, then completed following the approved 2026-12-16 PR #43 closeout; see `V2_P13_CLOSEOUT.md`. Local/browser/production checks and hosted metadata read-back passed after a transient maintenance gap; exact evidence/limits are in `V2_P13_FINAL_AUDIT.md`. P14 subsequently completed as a documentation-only freeze on 2026-12-16; see `V2_P14_FREEZE.md`. P12 evidence remains in the P12 report. No new scientific/provider policy decision is implied by these execution results.

## R-035 - Post-freeze Filipino catalog source revalidation (2026-12-16)

**Status:** OWNER-APPROVED 2026-12-16; 76-total pool, deferrals and indexed-evidence limits accepted before F2 implementation. F3 subsequently implements the 65 additions locally; see V2_F3_CATALOG_REVIEW.md.

The preserved November inventory and client requests are in [V2_FOOD_SOURCE_MATRIX.md](../catalog/V2_FOOD_SOURCE_MATRIX.md). [V2_F1_SOURCE_REVALIDATION.md](../catalog/V2_F1_SOURCE_REVALIDATION.md) contains the per-candidate factual observations, exact official URLs, missing values, preparation limits and review recommendation. Direct-origin reads failed in this environment; this research used indexed official text, not freshly downloaded/hash-verified source PDFs. The official report extracts identify PhilFCT release 1 December 2019. A search access date does not establish source-update recency.

Sources include the official [fried-rice report A021](https://i.fnri.dost.gov.ph/fct/library/report/2983), [fried-milkfish report G076](https://i.fnri.dost.gov.ph/fct/library/report/4056), [partial-nutrient siopao report R004](https://i.fnri.dost.gov.ph/fct/library/report/4424), [cured-pork report F245](https://i.fnri.dost.gov.ph/fct/library/report/3952) and [fruit category with exact E011 Lakatan and E089 Atis identities/fields](https://i.fnri.dost.gov.ph/fct/library/food_content/E). The report links all recovered candidate sources. No third-party transcription or AI-generated nutrient value was substituted.

The owner-provided FNRI reply permits non-commercial attributed website-information use; the owner already acknowledged it. This resolves the former missing-reply status within that scope, not commercial rights or nutrient/preparation evidence. Preserve its recommended citation and the access qualifications without publishing private email headers.

The proposed first release is 76 total: 11 original + 64 eligible original candidates + Lakatan. Defer G132/D074 for evidence gaps and F215/F245/F257 for preparation/cooking-state review; preserve all historical rows. Five retained partial entries require null rather than zero. New servings use grams of edible food only. The earlier exact generic Banana contract was explicitly superseded by owner-approved ADR-040 during F3: broad banana/saging offers raw generic, Saba and Lakatan choices; qualified searches remain exact and Turon stays separate.

**Current research/implementation gate:** Owner accepted F1/F2 and authorized F3. All 65 indexed source observations were reproduced and transcriptions compared before category insertion. F3 is owner-approved; F4 is owner-approved; F5 local verification passed, with 76 unchanged foods and five deferrals; verified staging publication and owner-reported F5 staging acceptance on 2026-12-17, followed by the explicitly approved and technically verified production release in PR #12. See [release evidence](../catalog/V2_F5_CLOSEOUT.md). No direct-origin/PDF success, live API or medical/rights guarantee is inferred. F4/F5 and catalog publication subsequently passed their separate gates; source-access limits remain. See [F3 implementation/review](../catalog/V2_F3_CATALOG_REVIEW.md).

## R-036 - F4 repository verification, 2026-12-16

No new nutrition research/source values were required. Reproduced parser/matcher defects against preserved pre-F4 modules: the A020 source/alias preparation mismatch, generic mung bean soup matching R077, and unparsed added preparation words. Applied source-specific constraints and bounded dictionary parsing; full source rows/values remain unchanged. Verified aliases, ordered candidates, food-specific quantities/conversions, nullable summaries/corrections and actual local calculator controls. This is code/test evidence, not new source-origin, authenticated hosted or physical-device research. See [F4 matching/serving verification](../catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md).

## R-037 - F5 build-tool advisory verification, 2026-12-17

The fresh dependency audit flagged Vite 8.3.4 under [official GitHub advisory GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7). The 8.3 line is affected below 8.3.7; pinned the patched 8.3.7 release and its locked Rolldown 1.2.19 dependency. Node engine requirements match the existing Node 24 setup. Fresh audit reports zero vulnerabilities. The advisory applies to network-exposed development servers; tests bind to loopback and this finding does not establish compromise of the static public deployment. No nutrition methodology, data values or target contract changed. F5 verification uses actual local database/services and disposable browser accounts; hosted/device acceptance remains separate. See [F5 report](../catalog/V2_F5_STAGING_VERIFICATION.md).

## R-038 - F6 canonical-domain and legacy callback compatibility, 2026-12-17

[Vercel static configuration](https://vercel.com/docs/project-configuration/vercel-json) documents temporary 307 rules, host/query conditions and the limitation that `has` does not run in local vercel dev. Therefore local configuration tests cannot certify deployed conditional routing. The candidate uses one exact old-host/root rule and Auth-query exclusions; it leaves assets at their original origin to keep legacy callback modules loadable.

[Supabase implicit flow](https://supabase.com/docs/guides/auth/sessions/implicit-flow) receives tokens in fragments, which browsers do not send to servers. The installed client defaults to implicit flow; no production flow change is proposed. [HTTP Location semantics](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2) defines inherited fragments when a redirect target omits one. Seven real loopback Chrome 307 cases confirmed fragment/query retention, actual callback parsing/cleanup and origin-storage separation with synthetic values, not live email/token exchange.

[Supabase redirect guidance](https://supabase.com/docs/guides/auth/redirect-urls) supports retaining exact old/new/Preview callbacks. Fresh read-only inspection confirms the GitHub Website is already canonical, both public domains are verified, and no provider domain redirect is configured. Hosted Auth configuration was not freshly read or changed in F6; P12 settings and owner public acceptance remain separately scoped evidence. [F6 runbook](../catalog/V2_F6_DOMAIN_REVIEW.md) records actual edge and human gates before completion. ADR-041 was subsequently approved and released; the execution outcome follows.

F6 execution outcome, 2026-12-17: owner-approved PR #48 merged as 84da452 after five exact-head gates passed at 0da5a0f. Actual read-only production checks verified temporary old-root/query redirects, sixteen callback exceptions, old assets remaining same-origin, canonical metadata/security headers and retained protected Preview. No real token exchange/email or hosted write was performed by the agent. Main CI/CodeQL passed; final owner public acceptance remains open. See [F6 production results](../catalog/V2_F6_CLOSEOUT.md).

F6 final acceptance, 2026-12-17: The owner reported "F6 production checks passed" on 2026-12-17 for the supplied public checklist: existing-account profile/goal/history, old bare-root redirection and controlled old-origin recovery/new-password login. This is owner-reported acceptance, not an agent-run login, real-email/token or physical-device test; no additional device/browser details are inferred. The owner explicitly approved PR #49 closeout merge after fresh gates, main synchronization and a stop before F7. This documents completed acceptance and that conditional publication authorization; it does not assert a merge before execution. Runtime, catalog, provider settings and hosted data are unchanged by this documentation-only closeout. See [F6 closeout](../catalog/V2_F6_CLOSEOUT.md).

## R-039 - F7 draft links and GitHub issue forms, 2026-12-17

[RFC 6068](https://www.rfc-editor.org/rfc/rfc6068) defines mailto subject/body percent encoding and the need for user control over message creation/sending. Use a fixed recipient and subject, reject controls in submitted fields and encode body values; opening a mail handler cannot certify sending or delivery. A 2,000-character application link budget provides a conservative copy fallback, not a claimed universal protocol limit.

[GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) supports declarative fields/checks; [issue creation query guidance](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue) supports prefilled title/body and custom field IDs, with server URL limits. [Template configuration guidance](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository) says templates become available after default-branch publication. Therefore the unmerged Preview uses a normal prefilled draft; native food/bug forms are locally structure-tested and selected by the production build only after approved release. Hosted form rendering remains unverified until that gate. Issues are enabled and main is default by fresh read-only repository metadata. No hosted email/issue is submitted in automated verification. See [F7 evidence and limits](../catalog/V2_F7_REQUEST_INTAKE_REVIEW.md).
