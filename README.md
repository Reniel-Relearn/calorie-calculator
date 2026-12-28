# CalorieCheck

## Public tester quick start

1. **Open CalorieCheck** at https://caloriecheck.vercel.app/
2. **Create an account**, verify your email and complete your profile. Already registered? Log in.
3. **Explore Today, Analyze, Week and Settings.** Try switching between Light, Dark and System in Settings → Appearance.
4. **Found a bug?** [Report it here](https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=bug_report.yml) or open Settings → Report a problem. Tell us what you tried and what happened.
5. **Try Analyze.** Enter `100g cooked white rice` and check for **129 kcal**. If your own food has no match, tap **Request this food** or [request it here](https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=food_request.yml).
6. **Add the rice to today's log** once. Tap **View today's log**, then check the entry in Today and the day's total in Week.

Use your own account. Keep personal data, passwords and email links out of public reports. [Report security concerns privately](SECURITY.md).

<details>
<summary>Optional detailed tester notes</summary>


You do not need Docker, Supabase dashboard access, a GitHub checkout or the developer's laptop to use the hosted app. GitHub login is needed only if you choose to submit a GitHub report. Use your own CalorieCheck account; never use another person's credentials or data.

This guide covers everyday use and usability feedback. The live app and hosted Preview share a backend. Please limit testing to your own data and normal app actions.

### What the app supports

- Four destinations: **Today, Analyze, Week, Settings**.
- **84 curated local demo foods**, with source details and serving limitations in the [complete catalog](docs/catalog/FOOD_CATALOG.md). This is not an exhaustive food database, live nutrition API, AI parser or medical service.
- Single-food analysis with an amount, deterministic matching, explicit choices where needed and explicit confirmation before logging.
- Food-specific grams, mL and supported household/count units. A unit appearing for one food does not establish that unit for another food.
- Daily logs, weekly summaries, profile settings, historical targets and captured nutrition snapshots.

Three Shanghai/spring-roll records are **published recipe estimates**, not one universal value: Ajinomoto pork, Panlasang Pinoy chicken and a separately identified RecipeTin pork/vegetable alternative. Their pieces/servings are source-specific; they do not support grams. Missing nutrients remain unavailable. Related recipes are not interchangeable.

The exact munggo recipe containing kalabasa, shrimp and okra remains unsupported as a combined dish. Separate ingredient records and a sourced mung bean soup with shrimp are available, but neither establishes that household recipe. Do not log a different dish merely to obtain a number.

### A short phone or desktop test

Use a small number of clearly identifiable test entries in your own account; remove them afterward if they would confuse your personal tracking. Do not use a test profile's calorie estimate as health advice. Only enter profile information and eligibility confirmations you can truthfully provide; stop if you are outside supported eligibility.

| Step | Action | Expected result |
| --- | --- | --- |
| 1. Account access | Log in with an existing account. If new, sign up once with an unused email, complete Turnstile and follow the confirmation email. | Private screens require an authenticated session. Reusing an existing email does not create a second account. Check Inbox and Spam/Junk; request success alone does not prove delivery. |
| 2. Onboarding | Complete the required profile fields and applicable confirmations, if your account needs onboarding. | Invalid/incomplete input is rejected; an eligible estimated target explains its limitations. There is no custom kcal/day field. |
| 3. Edit a search | In Analyze, enter `fried pork belly` without an amount. Choose **Edit Food** beside **Calculate Nutrition**. | The search field regains focus with your original text. Nothing was logged. |
| 4. Try Advanced input | Enter `chicken breast`, choose grilled preparation and analyze. Try **Edit Food**, submit again, enter 100 g and calculate. Try **Change Amount** on the result. | The search keeps your food and preparation. The amount screen lets you correct the serving. Check that the button stays in place while you press it. |
| 5. Log once | Tap **Add to today's log** once, then **View today's log**. Check calories and nutrition totals. | One entry appears. Browsing an older day does not backdate a new save. If **Recently logged** appears in Analyze, picking a suggestion lets you review it before saving again. |
| 6. Correct a log | Use **Edit** on your test entry to change its amount or permitted date and time. Save and check the affected dates. | Totals reflect the edit. The entry keeps its original nutrition reference. Delete only test entries you intend to remove. |
| 7. Explore Week | Select a chart column to inspect the day. Open a past day from **Daily breakdown**, then tap the **Today** tab. | The breakdown opens that date. Today returns to the current date in your profile timezone. Weeks start Monday. Current-week averages include elapsed days with no logs and exclude future days. |
| 8. Check appearance | Use the header appearance button or **Settings → Appearance**. Try Light, Dark and System. Reload the page. | The logo changes with the palette. System follows your device. The choice persists in this browser when local storage is available. |
| 9. Review Settings | Inspect your profile and target history. If you have a genuine measurement update, use **Apply**, then **Review changes**. | Review before saving with **Confirm changes**, or use **Discard** to abandon pending edits. Earlier target history remains available. Sign out and back in to check saved data. |
| 10. Check accessibility | Try landscape, larger text, keyboard navigation or a screen reader. | Report hidden controls, lost focus, unexpected keyboard opening, clipped totals or unreadable chart details. Include the device, browser and affected tab. |

### Account email checks

Check Inbox and Spam/Junk. A confirmation link may sign you in automatically. If the public link asks for a Vercel login, report where it happened without including the link. Delivery time and inbox placement can vary.

If testing recovery, request one reset for your own account, follow the newest email and try your new password. Never share links or email headers. Account deletion permanently removes your profile, logs and target history. Skip it in routine testing.

### Repeatable Analyze examples

The numbers below are deterministic checks of the bundled references, not nutrition claims about every real-world meal. Display rounding may differ from the unrounded engine value.

| Input | Expected behavior |
| --- | --- |
| `100g cooked white rice` | Successful calculation: 129 kcal. |
| `1 cup cooked white rice` | This food's sourced cup is 158 g: 203.82 kcal before display rounding. |
| `250ml whole milk` | Volume calculation: 155.05 kcal before display rounding; no generic gram conversion. |
| `100g banana` | Ask for generic/unspecified, Saba or Lakatan selection; do not silently choose a variety. |
| `shanghai` | Show identified pork, chicken and related spring-roll choices. Selecting a choice/serving is required; no universal Shanghai value. |
| `1 piece recipetin spring roll` | Successful source-specific estimate: 176 kcal. The other six nutrients are unavailable, not zero. |
| `grilled chicken breast` | Ask how much was eaten; do not invent an amount. |
| `1 cup boiled okra` | Reject unsupported cup conversion and offer a supported measurement; grams are supported. |
| `100g munggo with pumpkin shrimp and okra` | No supported exact mixed recipe; retain the request/recovery path. |
| `0g cooked white rice` | Reject the invalid amount; no food is logged. |

Advanced Input uses the selected food's supported measurement metadata too. Do not expect every food to offer cups, pieces or servings. For a calorie-only entry, daily/weekly calories still count; unavailable nutrient contributions mean nutrient totals are incomplete, not confirmed zero intake.

### Send useful feedback

1. Search existing issues: https://github.com/Reniel-Relearn/calorie-calculator/issues
2. For a missing food, use **Request this food** after an unmatched search or the food form: https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=food_request.yml
3. For a functional/usability defect, use **Settings → Report a problem** or the bug form: https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=bug_report.yml
4. For a security concern, follow [SECURITY.md](SECURITY.md) and report privately: https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new

Include the affected screen, a synthetic food input, exact reproduction steps, expected versus actual result, sanitized error wording and phone/browser name. One reproducible problem or food per report is easier to review. Do not include email addresses, health/profile/log details, passwords, tokens, Auth callback URLs, full network captures or private correspondence. If you choose to attach an image, remove private content first. Text-only reports are welcome.

The food-request interface can prepare an email draft to `support.caloriecheck@gmail.com`; you review and send it yourself. Copy fallback does not mean an email was sent. Requests and PRs require source/serving evidence and maintainer approval; submission does not add a food automatically. Never send credentials to support.

There is no general authorization for scanning, brute force, load testing, accessing other accounts, bypassing controls or testing third-party infrastructure. Any active security test needs separately agreed scope and an isolated environment. Ordinary bug reports do not require those activities.

</details>

## Contributions

See [CONTRIBUTING.md](CONTRIBUTING.md) for source-backed catalog proposals, permitted file scope, local verification and maintainer review. Security reports use the private channel in [SECURITY.md](SECURITY.md). The sections below cover release history and developer setup.

**Current food catalog:** 84 foods released through PR #53 at `9a38cc1`, including three labeled Shanghai/spring-roll recipe estimates with source-specific pieces/servings. Production technical verification and final owner public smoke passed on 2026-12-19. See [release evidence and checklist](docs/catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

## Version Status

The released four-tab interface includes Edit Food, recently logged suggestions, a weekly chart, profile review and Light, Dark and System appearance. PR #63 added the dark header logo and corrected Analyze button movement in WebKit. See [interface verification](docs/design/V2_MOBILE_UI_REDESIGN_REVIEW.md).

**Version 1 is complete and frozen for the validated demo scope.**

The release proves the core workflow:

food + amount → deterministic match → serving normalization → nutrition calculation → result

**Version 2 COMPLETE / FROZEN — 2026-12-16.** See [freeze record](docs/releases/V2_P14_FREEZE.md). V2-P2 through V2-P9 and V2-S0 are complete and verified locally and on staging, covering authentication, private persistence, onboarding, explicit food logging, daily and weekly history, profile settings, target history, captured-snapshot log correction, protected account deletion, Turnstile, abuse throttling, deployment headers, and repository security controls. V2-D0 closed with visual approval on 2026-11-03. V2-G0 now authorizes Maintain plus adult NASEM directional Lose/Gain starting estimates; G1 through G3 pass local unit, database/RLS, lint, browser, build, and security verification. The reviewed staging migration is applied; the full G3 staging checklist passed per user confirmation on 2026-11-23. V2-D1 is user-approved and pushed; V2-D2 visual foundations passed local/staging user review on 2026-11-23. V2-D3 navigation passed staging per user confirmation on 2026-12-01. V2-D4 primary flows passed staging per user confirmation on 2026-12-03. V2-D5 adds the weekly visual, grouped Settings, owner-only read-only target history, and revised edit/delete/account controls; staging passed per user confirmation on 2026-12-05 (`d9f020d`). V2-D6 passed final staging per user confirmation on 2026-12-11 (`6610cee`). V2-P10 is DONE: local/technical staging security/privacy/RLS verification passed and the user confirmed hosted staging acceptance on 2026-12-11 (`a6a5bb5`); see [V2_P10_SECURITY_VERIFICATION.md](docs/security/V2_P10_SECURITY_VERIFICATION.md).

Both post-P10 chores (responsive Turnstile placement and Today-tab current-date reset) passed staging per user confirmation on 2026-12-11 (`be1522d`). **V2-P11 is DONE: the user reported staging review passed on 2026-12-12; iPhone/Safari was unavailable and remains unverified on a physical device.** See [P11 evidence and human checklist](docs/releases/V2_P11_ACCESSIBILITY_VERIFICATION.md).

P12 protected backup/recovery passed within its recorded scope, and the owner accepted hosted confirmation/recovery on 2026-12-15. H4 configured the saved application environments, domain, function origins and exact Auth URLs; the correct-widget Turnstile hostname is owner-confirmed. After final approval, PR #14 merged to `main` as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4` on 2026-12-15 at 07:42:41 UTC. READY Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` now serves **[caloriecheck.vercel.app](https://caloriecheck.vercel.app/)** and the retained old public alias; main Security CI and CodeQL passed. **P12 is DONE: the owner reported all five final production checks passed on 2026-12-15.** This is human-reported acceptance of the final public journeys, not an agent-run authenticated test. Existing hosted projects remain under ADR-037; separate hosted staging is a pending post-integration follow-up. See [P12 release checklist](docs/releases/V2_P12_RELEASE_VERIFICATION.md). P13 closeout passed on 2026-12-16. PR #43 merged as `2832ba460034d8d66fcb5b477e69fb9e85abcc8b` after all five checks passed at `75dd52f` and no unresolved review threads remained. READY Production `dpl_9m9P1nFuzmUBVNpc3rZu7gdgBy5v` serves both public aliases at that exact main source; post-merge Security CI/CodeQL and read-only production checks passed. The eight-migration hosted schema and owner-reported staging acceptance remain verified within their recorded scope. See [P13 closeout evidence](docs/security/V2_P13_CLOSEOUT.md). Version 2 COMPLETE / FROZEN on 2026-12-16. PR #44 merged as `e18bb35902b40f7aac7c609939dffe6486c45816` after five exact-head checks passed. That exact source is verified on READY Production `dpl_GK5KWrLq7M37cwbh5GU4NiTxh8kd` at both public addresses; main Security CI/CodeQL and fresh local checks pass. V2-P14 is DONE; the owner approved freeze documentation publication through the checked PR workflow on 2026-12-16. No tag or later implementation is authorized. See [freeze record](docs/releases/V2_P14_FREEZE.md). Current post-freeze scope and review gates are tracked in [V2_STATUS.md](docs/planning/V2_STATUS.md); no additional phase starts automatically.

Version 2 planning and operational documents:

- [Master specification](docs/product/V2_MASTER_SPEC.md)
- [Phase plan](docs/planning/V2_PLAN.md)
- [Current status](docs/planning/V2_STATUS.md)
- [Frozen release and handoff](docs/releases/V2_P14_FREEZE.md)
- [Architecture decisions](docs/engineering/V2_DECISIONS.md)
- [Research record](docs/product/V2_RESEARCH.md)
- [Lose/Gain target methodology plan](docs/product/V2_LOSE_GAIN_TARGET_PLAN.md)
- [Design revision audit](docs/design/V2_DESIGN_REVISION_AUDIT.md)
- [Design revision plan](docs/design/V2_DESIGN_REVISION_PLAN_PROPOSAL.md)
- [Design reference register](docs/design/V2_DESIGN_REFERENCES.md)
- [D1 interface traceability and implementation slices](docs/design/V2_DESIGN_TRACEABILITY.md)
- [D2 visual foundations and component review](docs/design/V2_VISUAL_FOUNDATIONS.md)
- [D3 navigation and local review](docs/design/V2_NAVIGATION_REVISION.md)
- [D4 primary flows, review, and temporary Windows local-port workaround](docs/design/V2_PRIMARY_FLOWS_REVISION.md)
- [D5 Week, Settings, target history, and data-control review](docs/design/V2_HISTORY_SETTINGS_REVISION.md)
- [Low-fidelity wireframe baseline](docs/design/V2_DESIGN_WIREFRAMES.md)

## Core Functionality

- Natural food-and-amount input
- Optional Advanced Input form
- Deterministic food matching and preparation-aware aliases
- Ambiguous-match selection
- Missing-amount collection
- Food-specific serving normalization
- Calories, protein, carbohydrates, fat, fiber, sugar, and sodium
- Direct serving edits with decrement and increment controls
- Analyze Another and error-recovery flows
- Seven explicit states: IDLE, ANALYZING, AMBIGUOUS, NEEDS_AMOUNT, SUCCESS, NOT_FOUND, and INVALID
- Mobile-first layouts with tablet and desktop enhancements

Version 2 currently adds email/password signup, required email confirmation, login, logout, session restoration, password reset, a protected application shell, private profile/target/log tables, calculated Maintain, Lose and Gain estimates for eligible profiles, mobile-first profile onboarding and settings, atomic target history, explicit retry-safe food logging, captured-snapshot log correction and deletion, daily and weekly tracking, and protected hard account deletion.

## Food follow-up release

The 81-food reconciliation was released through PR #52, then PR #53 added three approved source-specific Shanghai/spring-roll estimates for **84 foods**. The five preceding ingredient/reference additions are plain boiled green mung beans, boiled okra, named boiled suwahe shrimp, kalabasa with unspecified preparation, and separate MEXT boiled winter squash (Japan Reference). G120 retains explicit source fiber/sugar zeros and sodium 94 mg; D225 remains preparation unspecified. The exact mixed munggo home recipe remains unsupported. No universal cup/piece weights or frying factors are implied. See [ingredient reconciliation](docs/catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md) and [released Shanghai scope](docs/catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

## Food requests and bug reports

CalorieCheck offers **Request this food** after an unmatched Analyze search. Review/edit the food name, preparation and optional product/source details, confirm the privacy check, then choose **Prepare request**. It prepares an email draft for `support.caloriecheck@gmail.com` or a GitHub issue draft; it never sends a message or adds nutrition automatically. Copyable details and the email address remain available if no mail app opens or clipboard access fails. Editing a field invalidates the prepared draft. Drafts remain in the current page only and are cleared on calculator/session reset.

GitHub reports are public and require a GitHub account. Check existing issues and send one request per food or one report per reproducible bug. Include food information or synthetic examples only; omit email addresses, private profile/log data, passwords, tokens and reset links. Open **Settings → Report a problem** to find the GitHub reporting option. Report security vulnerabilities through the [private security channel](https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new), not public issues.

The owner accepted the revised staging candidate on 2026-12-17. F7 is released through PR #50 at 624a60c; technical production checks passed and the owner reported "F7 production checks passed" on 2026-12-17. Preview uses normal prefilled GitHub drafts; production selects the published native food/bug form files. The final public/native-form checklist is owner-accepted; signed-in rendering/prefill results are human-reported. Requested foods still require source, permission, identity, serving and maintainer review. See [F7 scope, evidence and owner checklist](docs/catalog/V2_F7_REQUEST_INTAKE_REVIEW.md). No public testing/penetration campaign is authorized by this feature.

For account email, use the exact address registered with CalorieCheck and check Inbox and Spam/Junk. Creating an account again with an already registered address does not create a second account or guarantee another confirmation email. A successful request response does not certify delivery. Current investigation and review gates: [Auth email delivery incident](docs/security/AUTH_EMAIL_DELIVERY_INCIDENT.md).

## Measurement Model

- Solid foods use grams.
- Compatible solid foods may use a food-specific sourced cup conversion.
- Liquid foods use milliliters.
- Pieces and size descriptors are optional and available only when the matched record contains sourced metadata.

Mass and volume remain separate measurement bases. Version 1 does not convert every food to grams and does not impose an arbitrary gram or milliliter maximum.

Serving adjustment steps are 10g, 0.25 cup, 10mL, and 1 for supported discrete servings. Manual amounts are not snapped to these increments.

## Demo Food Catalog

Version 1 contains 11 curated local demo records:

1. Grilled Chicken Breast
2. Fried Chicken
3. Roasted Chicken Thigh
4. Fried Egg
5. Boiled Egg
6. Cooked White Rice
7. Banana
8. Saba Banana
9. Cheeseburger
10. Whole Milk
11. Orange Juice

Nine records use mass references in grams. Whole Milk and Orange Juice use volume references in milliliters. Cooked White Rice defines the sourced food-specific conversion `1 cup = 158g`.

Nutrition values are stored locally with provenance from sources including USDA FoodData Central and the DOST-FNRI Philippine Food Composition Table. The interface identifies the catalog as a **Demo nutrition dataset** because it is a curated local subset rather than a live production nutrition service.

The current catalog contains **84 foods**, dataset `v2-recipe-demo-2026-12-19`: 11 original, 65 initial Filipino-first additions, five later ingredients/references and three published recipe estimates. Earlier 76-food [F5 release evidence](docs/catalog/V2_F5_CLOSEOUT.md) is historical. The [complete current food list](docs/catalog/FOOD_CATALOG.md) and [current tracker](docs/planning/V2_STATUS.md) describe later releases. The 70 mass-based additions accept grams only; the three recipe estimates use source-specific pieces/servings. Original source-backed cups/descriptors and liquid mL support remain. Unavailable nutrients stay null. Broad banana/saging requires variety selection; Turon remains separate. Munggo and related ingredient choices do not establish arbitrary mixed recipes. FNRI-derived use is non-commercial with attribution and recorded indexed-source access limits. See [F4 matching verification](docs/catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md) and [Shanghai release evidence](docs/catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md).

## Run Locally

For the optional deployment notification review, run `npm run review:updates` and follow the [synthetic review steps](docs/releases/DEPLOYMENT_UPDATES.md). This separate lab uses loopback and mock data.

### Local four-tab design review

With Docker Desktop running and Node 24 dependencies installed, run `npm.cmd run review:local`. The command starts an isolated Supabase project with local mail and serves the app on http://127.0.0.1:5173/. Use a disposable local account. Read [the review notes](docs/design/V2_MOBILE_UI_REDESIGN_REVIEW.md) before testing. Stop Vite with Ctrl+C, then use `npm.cmd run review:stop` to stop that local project.

### Standard setup

The supported Version 2 development workflow requires Node.js 24.x and npm. The release build and Security CI use the same Node major; minor/patch security updates remain permitted. The interface remains vanilla HTML, CSS, and JavaScript; Vite supplies the development server and static production build.

```powershell
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://127.0.0.1:5173/` or `http://localhost:5173/`.

Run the automated regression checks and production build with:

```powershell
npm run check
```

Preview the built `dist` artifact with:

```powershell
npm run preview
```

On Windows systems where PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm`.

For the D2 shared-component review, open `/prototypes/v2-foundations/` on the Vite server. This specimen requires no account or running Supabase stack. After building, the same path is included in `dist` and can be served by `npm run preview` or a Vercel preview.

With the local server running, `npm run test:design:local` checks component reflow, contrast, semantics, keyboard behavior, reduced motion, and assets in isolated Chrome/Chromium. See [visual foundations](docs/design/V2_VISUAL_FOUNDATIONS.md) for the complete review and verification record.

### Public environment configuration

Version 1 calculation logic remains local, while Version 2 account access requires Supabase configuration. The application fails safely when its public provider configuration is missing or malformed.

1. Copy `.env.example` to `.env.local`.
2. Keep `VITE_APP_ENV=local` for local development.
3. Set the local Supabase URL and current `sb_publishable_...` key printed by the local CLI.

Local development may leave `VITE_TURNSTILE_SITE_KEY` blank. Staging and production must set it to the public site key from a Cloudflare Turnstile Free widget; remote authentication fails closed when it is missing. The matching Turnstile secret belongs only in Supabase Auth CAPTCHA settings.

Every `VITE_*` value is embedded in the browser bundle. Never put a Supabase secret key, legacy `service_role` key, database password, SMTP credential, or Vercel token in `.env.local`, frontend code, or a Vercel variable whose name starts with `VITE_`.

### Local Supabase stack

Docker Desktop must be installed and its Linux container engine must be running. Then use:

```powershell
npm run supabase:start
npm run supabase:status
```

The version-controlled configuration is in `supabase/config.toml`. Local email confirmation is required, passwords have an eight-character minimum, and callback URLs are limited to the local Vite origins. V2 database changes live in `supabase/migrations/` and must be applied from a clean local database before staging:

```powershell
npm run supabase:db:reset
npm run test:db
```

The database tests cover schema shape, constraints, grants, RLS ownership, anonymous denial, target-history invariants, missing nutrients, and auth-user cascades. Stop the local stack with `npm run supabase:stop`.

Local confirmation and password-reset emails are captured by Mailpit at `http://127.0.0.1:55324/`; they are not delivered to the internet. With the Supabase stack and Vite server running, execute the browser integration flow with:

```powershell
npm run test:auth:local
```

The integration script uses an isolated headless Chrome profile and synthetic local accounts. Set `AUTH_TEST_CHROME_PATH` only when Chrome is installed outside the common platform locations.

### Hosted Preview and Production

The initial V2 release retains the existing Supabase and Vercel projects under ADR-037. Hosted Preview and Production share the backend and real accounts; separate hosted staging remains a pending post-integration follow-up. Destructive/security/database suites run only against local Docker. Provider values remain in Vercel environment settings and are intentionally absent from the repository.

The canonical public address is **https://caloriecheck.vercel.app/**. The old `https://calorie-calculator-gamma-ten.vercel.app/` root redirects to the canonical address, with reviewed Auth callback/asset exceptions. The latest F8 documentation publication is verified at main `bd98b8f`, READY Production `dpl_CFoSmq5VvJT1KE4NPaVyp1EksT77`; runtime/84-food data are unchanged from the Shanghai release. The stable Preview remains protected and shares the live backend. See [current operational status](docs/planning/V2_STATUS.md).

Saved Vercel configuration has `VITE_APP_ENV=production` for Production and `VITE_APP_ENV=staging` for Preview. The released Node 24 artifact compiles `production` and uses the retained `refqjrqxtgwfgxdbbcgw.supabase.co` backend, a current publishable-key shape and a configured Turnstile site key. The new public root, its confirmation/recovery query entry routes and the old public root returned HTTP 200 without Vercel login, with the expected security headers. Static entry checks do not verify an actual email callback or authenticated session.

The function's deployed origin override preserves the three defaults and adds the new hostname and stable preview; all five allowed preflights passed and an unrelated origin returned 403. Fresh H5 readback found `delete-account` ACTIVE v5 with JWT verification enabled; its `index.ts` and `handler.js` are byte-equal to reviewed main source. Its update timestamp is 2026-12-11; no function redeployment occurred in this release. Seven migration entries match. A sparse two-field Supabase CLI update set Auth Site URL to `https://caloriecheck.vercel.app/` and added its exact root/confirmation/recovery redirects, retaining all ten earlier entries (13 total). Unrelated remote Auth fields were omitted; before/after equality of their values was not verified. The owner confirmed `caloriecheck.vercel.app` was added to the correct existing Turnstile widget on 2026-12-15. The agent did not inspect that widget; no unrelated connected widget was changed.

Current canonical confirmation/recovery callbacks, with the ten earlier entries retained:

- `https://caloriecheck.vercel.app/?auth=confirm`
- `https://caloriecheck.vercel.app/?auth=recovery`

Remote email confirmation must remain enabled and the remote minimum password length must be at least eight characters. The owner configured dedicated Gmail SMTP on the retained shared backend and accepted confirmation/recovery on 2026-12-15, including the final public-origin sender/callback checks in the five-part H5 acceptance. This is a low-volume hobby sender with no delivery guarantee; the owner-confirmed Auth email cap is 10/hour and the per-user interval is 60 seconds. Hosted Preview and Production share these quotas. Wait for the provider quota to reset after a rate-limit error instead of repeatedly requesting messages. Human evidence and its limits are recorded in the P12 report; current phase status is maintained in `docs/planning/V2_STATUS.md`.

V2-S0 adds Turnstile, deployment headers, one database throttle migration, and a hardened `delete-account` Edge Function. Follow `docs/security/V2_SECURITY_OPERATIONS.md` before applying remote changes. Reproduce reviewed database/function deployment to a linked environment with:

```powershell
npx.cmd supabase db push --linked
npx.cmd supabase functions deploy delete-account
```

Supabase supplies the function's project URL and privileged server credential in its managed runtime. Never copy that credential into the repository, `.env.local`, Vercel, browser code, or any `VITE_*` variable. Hosted deletion smoke uses only an explicitly controlled disposable account; preserve all pre-existing users and records.

## Architecture

- `data/foods.js` — stable catalog facade and public validation entry point
- `data/foods/` — unchanged legacy records, five sourced categories, schema/provenance, banana-family metadata, validation and recursive immutability
- `js/search-normalization.js` — shared phrase normalization for matching and catalog collision checks
- `js/input-parser.js` — deterministic input parsing
- `js/food-search.js` — food matching
- `js/serving-converter.js` — measurement validation and normalization
- `js/nutrition-calculator.js` — proportional nutrient scaling
- `js/state.js` — application states
- `js/app.js` — application orchestration
- `js/ui.js` — DOM rendering and interaction binding
- `js/main.js` — authentication-first browser bootstrap
- `js/auth/` — auth validation, redirects, service calls, session state, controller, and accessible view binding
- `js/auth/auth-captcha.js` — explicit Turnstile rendering and single-use token handling with a local-only test adapter
- `js/config/environment.js` — validated public runtime configuration
- `js/services/supabase-client.js` — persistent Supabase browser client construction
- `js/targets/eer-equations.js` — verified National Academies 2023 EER coefficients and equation evaluation
- `js/targets/energy-target.js` — pure target eligibility, validation, methodology, and outcome orchestration
- `js/targets/target-format.js` — presentation-only whole-kcal rounding
- `js/profile/` — onboarding validation, persistence service, controller, and accessible view binding
- `js/settings/` — profile/target settings, validation, protected deletion service, controller, and view binding
- `js/logs/` — pure result-to-log mapping, idempotent persistence, captured-snapshot editing, deletion, controllers, and view binding
- `js/dashboard/` — shared paginated data access, null-aware daily and weekly aggregation, target resolution, controllers, and accessible rendering
- `js/private-app.js` — incomplete-profile routing and authenticated home/calculator coordination
- `css/auth.css` — mobile-first account and protected-shell presentation
- `css/profile.css` — mobile-first onboarding and target-summary presentation
- `css/dashboard.css` — mobile-first daily and weekly trackers, totals, date/week navigation, states, and saved-food lists
- `css/settings.css` — mobile-first settings and consequential-action presentation
- `css/` — mobile-first components and progressive responsive enhancements
- `supabase/config.toml` — reproducible local Supabase service configuration
- `supabase/migrations/` — versioned private-data schema, constraints, grants, and RLS policies
- `supabase/functions/delete-account/` — authenticated current-password verification and server-only hard deletion
- `vercel.json` — enforced browser security headers and cache policy
- `.github/` — Security CI, CodeQL, and Dependabot configuration
- `docs/security/V2_SECURITY_THREAT_MODEL.md` and `docs/security/V2_SECURITY_OPERATIONS.md` — public-exposure risks, provider controls, incident actions, and human blockers
- `supabase/tests/database/` — pgTAP schema, constraint, ownership, and cascade checks
- `tests/` — auth unit/integration checks plus environment and frozen V1 regressions

The production output remains a static Vite build. Supabase handles account sessions; food parsing and nutrition calculations remain local and use the frozen demo dataset.

## Validation Status

Version 1 passed functional, dataset, calculation, state, responsive, reflow, accessibility, console, network, and repository-hygiene checks.

V2-P2 passes signup validation, confirmation, existing/new signup response parity, valid/invalid login, logout, refresh restoration, expired-session rejection, password request/update, bad-link recovery, mobile overflow, keyboard focus, protected-view boundaries, and frozen V1 regressions. Local Mailpit and real staging confirmation/reset delivery and callbacks were verified.

V2-P3 is implemented and verified locally and on staging. Its migration creates private profiles, effective target history, and food-log snapshots with least-privilege grants and owner-only RLS. The repository and staging migration histories match, the linked schema linter reports no errors, and no seed data was applied.

V2-P4 maintenance calculations pass fixed references for all 16 supported age/sex/activity branches plus the National Academies worked example. Exact age 18/19 routing, canonical finite inputs, life-stage exclusions, unsupported categories, nonmutation, determinism, source uncertainty, and separate display rounding are covered. P4's original Maintain-only restriction was subsequently superseded by the approved V2-G0-G3 directional Lose/Gain method and safeguards; see `docs/product/V2_LOSE_GAIN_TARGET_PLAN.md`.

V2-P5 passes 55 Node tests, the production build, 115 local pgTAP assertions, and the local authenticated browser flow. These checks cover RPC atomicity, idempotence, snapshots, grants, owner isolation, rollback, onboarding, and session restoration. The reviewed migration is applied to staging, local and remote migration histories match, the linked schema linter reports no errors, and the signed-in staging onboarding, refresh, and login-restoration flow passed human verification.

V2-P6 passes 69 Node tests, the production build, 131 local pgTAP assertions, and the local authenticated browser flow. Explicit logging preserves the frozen V1 result, source, dataset, serving conversion, timezone-safe date, and nullable nutrition values. The owner-derived RPC and stable request ID prevent spoofed ownership and duplicate retry rows. Its reviewed migration is applied to staging, local and remote migration histories match, the linked schema linter reports no errors, and representative grams, cup, and milliliter saves passed signed-in staging verification. The visible daily log belongs to V2-P7.

V2-P7 passes 81 Node tests, the production build, 131 database authorization assertions, local schema lint, and the authenticated browser flow. The daily tracker uses profile-timezone dates, effective target history, null-aware on-demand totals, neutral comparison language, accessible meter text, serving context, date navigation, and immediate refresh after a confirmed save. The required deployed phone-size staging review passed on 2026-10-07.

V2-P8 passes 94 Node tests, the production build, 131 database authorization assertions, local schema lint, and the authenticated browser flow. The weekly dashboard uses fixed Monday-through-Sunday local dates, exactly seven semantic rows, historical target resolution, disclosed current/completed-week average denominators, zero-log and upcoming states, and previous/next/current-week navigation. The required deployed phone-size information-density and language review passed on 2026-10-07.

The phase-specific counts above are historical checkpoints. Current P11 local browser automation covers installed Chrome 159/Edge 158 and managed Firefox 162/WebKit 27.2; full versions and evidence boundaries are in `docs/releases/V2_P11_ACCESSIBILITY_VERIFICATION.md`. The owner accepted available staging checks on 2026-12-12. A physical iPhone/Safari was unavailable; automated WebKit is not an iPhone pass. Exact human device/screen-reader combinations were not supplied. The project does not claim formal WCAG certification or exhaustive assistive-technology certification.

The released canonical site passed 16 anonymous Chrome checks covering landing, login, signup and recovery displays at 320/390/768/1280px: no page overflow, visible keyboard focus, labeled controls, comfortable targets and unclipped challenge frames. No forms were submitted and no Supabase requests were made. Auxiliary Cloudflare DNS requests failed in the runner; iframe presence does not verify challenge completion or clean third-party networking. Separately, the owner reported all five final public production checks passed on 2026-12-15, closing H5/P12 with human-reported signed-in, email/CAPTCHA, core-flow and disposable-account deletion acceptance.

## Known Limitations

- The public catalog has 84 curated demo foods; it is not an exhaustive/live food database. Recipe estimates retain source-specific assumptions and may have unavailable nutrients.
- Matching is deterministic and limited to supported names, aliases, and preparations.
- Optional piece and descriptor metadata varies by food.
- Generic `2 fried eggs` is unsupported because the record requires the sourced `large` descriptor for piece-based conversion.
- No production nutrition API is connected.
- Monthly or yearly analytics, barcode scanning, image recognition, restaurant search, and AI nutrition generation are not included. Profile settings and captured-snapshot log editing/deletion are implemented.
- Approved directional Lose/Gain starting estimates are available only for eligible adults under the implemented safeguards. They are approximate intake estimates, not a weight-change forecast or clinical prescription; see `docs/product/V2_LOSE_GAIN_TARGET_PLAN.md` for exclusions.
- Dedicated Gmail SMTP confirmation/recovery and final public-origin delivery/callback checks passed owner review on 2026-12-15. This is human-reported acceptance; free email delivery and capacity are not guaranteed.

## Project Documentation

[Browse the documentation index](docs/README.md) for current work, engineering guides, release evidence and the former root filenames.

- [Project](docs/product/PROJECT.md) — product requirements and frozen Version 1 scope
- [Roadmap](docs/planning/ROADMAP.md) — completed Version 1 and future versions
- [Design](docs/design/DESIGN.md) — mobile-first interface requirements
- [Architecture](docs/engineering/ARCHITECTURE.md) — technical boundaries and data flow
- [Decisions](docs/engineering/DECISIONS.md) — architecture and product decision records
- [Testing](docs/engineering/TESTING.md) — maintained acceptance criteria and freeze status
- [Prompts](docs/history/PROMPTS.md) — implementation history
- [V2 data contracts](docs/engineering/V2_DATA_CONTRACTS.md) — implemented Version 2 persistence and snapshot contracts
- `assets/reference/approved-responsive-notes.md` — approved responsive interpretation

Later work is documented in `docs/planning/ROADMAP.md` and requires the applicable phase authorization. P12, P13 and P14 are DONE; Version 2 COMPLETE / FROZEN. Current post-freeze scope and review gates are tracked in [V2_STATUS.md](docs/planning/V2_STATUS.md); no additional phase starts automatically.
