# Four-tab mobile redesign - sequencing and compatibility review

## Local, staging and production reviews passed (2026-12-22)

The owner approved the authenticated four-tab redesign including Edit Food on `feature/mobile-ui-redesign`. The owner accepted the protected Preview for draft PR #62 at `41668e1`. All five checks passed at staging handoff. The Preview used the staging configuration and retained all 84 foods. Private references were excluded. Device-specific results were not reported. The owner approved publication of acceptance notes and a merge only after fresh checks on the final commit. Acceptance commit 7b84111 passed all five checks. PR #62 merged at dcbe190. Production verification, main synchronization, Security CI, CodeQL and owner production review passed. Confirmation-to-login remains separate.

### Header and WebKit maintenance released

The header uses the supplied sprout recolor in Dark and in System when the device prefers dark. Light palettes and the favicon retain the original. Check live system changes and reload.

In WebKit a press on Analyze focused the panel and scrolled the button away before release. Focus clearance now skips the panel itself while protecting individual controls. The fixture holds the pointer down across animation frames and checks that the button stays under it, submits and reaches amount entry. Two WebKit runs and Chrome, Edge and Firefox passed locally. The owner accepted staging at `0fbb8f5`. All five checks passed at `d79dee3`. PR #63 merged at `330bde9`. Both production logo files matched the supplied assets, main CI and CodeQL passed, and the owner confirmed production on 2026-12-23. Device-specific coverage was not reported.

### Start and stop

Use Node 24 and Docker Desktop in Linux container mode. With dependencies installed, run `npm.cmd run review:local` in the repository. Open http://127.0.0.1:5173/ and sign up with a synthetic unused address such as reviewer01@example.com and a unique test password. Open http://127.0.0.1:55324/ for local confirmation. Use the same browser for the confirmation link. Log in if prompted and complete onboarding. Hosted credentials and records are separate. Use synthetic data only.

The launcher copies the existing migration and SQL test files into an ignored, unlinked Docker project under .vercel/mobile-local. It selects local Auth and Mailpit and excludes the Edge runtime. It does not reset any data or require hosted environment values. Stop Vite with Ctrl+C and stop the review project with `npm.cmd run review:stop`. Local test data can persist between runs. The older local stack on port 56321 was left intact.

### Owner review checklist

- [ ] Review at phone widths and desktop. Check sticky header, selected navigation, keyboard focus, scrolling, wrapping, light and dark contrast. Select System, change device appearance and reload.
- [ ] Today should show the profile greeting and date. Move back, pick a date, return to today and check the forward limit. Compare logged kcal, the meter, remaining or overage and nutrient availability. Expand more nutrients. Edit and cancel removal of a test entry.
- [ ] Search for fried pork belly without an amount. Enter 20 g, choose Edit Food and check that the query is focused and unchanged. Change foods and verify the old amount is gone. Repeat with Advanced input and a preparation. Check the outlined secondary action beside Calculate Nutrition and the stacked layout at 320 px.
- [ ] Analyze 100g cooked white rice, verify 129 kcal, adjust it and log once. Check focus after save and View today’s log. Select a recent food and confirm it only opens review. Test Advanced input, Shanghai choices, source-specific portions, an unmatched search and the request form without sending anything.
- [ ] Compare Week totals with Today, select a column, check averages and historical target coverage, visit a prior week and open a day. Return using Back. Check empty and future dates.
- [ ] Settings should mask the email and show saved goal, effective method and history. Apply a measurement, cancel another sheet, change tabs, save only a name and verify pending measurements remain unsaved. Discard, revert and review target edits separately. Check confirmations reset. Use only appropriate eligibility statements.
- [ ] Open support, estimate information, account and deletion dialogs. Cancel destructive actions. No real submissions or deletion are needed.

### Verification scope

Local results on 2026-12-22

- Edit Food follow-up passed in Chrome, Edge, Firefox and WebKit. Simple and Advanced drafts regained focus, the previous serving cleared, Enter still calculated the replacement food and the edit sequence produced no service writes. Controls stacked at 320 px and shared a row with equal heights at the six tested widths from 360 to 1440 px. Chrome axe checked the amount screen in Light and Dark. The repository check passed again.

- Catalog validation passed for 84 records. Node passed 559 tests with no failures or skips. The production build, dependency audit and project security scan passed.
- All 279 local pgTAP assertions passed across 13 files on the dedicated local project through migration 20261219090000.
- Chrome, Edge, Firefox and WebKit passed the final DOM suite at 320, 360, 390, 430, 768, 1024 and 1440 CSS px. The suite includes CSS zoom and larger text. A dark-mode contrast failure in food rows was corrected. Early WebKit timing failures prompted explicit scroll and focus settling between test clicks. No physical device test was performed.
- Vite returned 403 for the private Today image and the distribution contains no reference package. The signup screen opened using the isolated local API, and local Auth settings, mail viewer and root responded successfully. No signup, email transmission or hosted write was performed by the checks.


The functional test harness uses synthetic sessions and mocked services with the application views, controllers and calculator. Browser checks include seven widths from 320 through 1440, short heights, enlarged text, long names, navigation, recent review, a simulated save failure and retry, confirmation guards, cancel and account cleanup. Chrome axe checks cover both themes on the four tabs plus selected result and settings states. These do not establish visual acceptance, full accessibility conformance, physical iOS/Android behavior or real hosted transactions. No screenshots, traces, videos or private images are generated.

The existing 84-food catalog, snapshot formats, account policies and calculation modules remain unchanged. The three recent suggestions use the newest 50 owner-filtered entries and current catalog IDs. There may be fewer than three distinct foods in that window. Chart columns can be narrower than 44 px on very small phones to retain all seven dates. The list below offers full-width rows. Dark styling is inferred from the written palette. The old capture-based integration journeys were excluded from this review. Browser tests use mocked account actions and local SQL tests use disposable fixtures.

### Changes by area

- Shared shell and appearance in index.html, public/appearance.js, css/mobile*.css, existing color-token consumers, js/sheets.js and navigation.
- Daily and weekly views in js/dashboard with profile greeting, private application integration, food log recents, calculator and UI event handling.
- Settings overview, editor, view and controller, plus logout confirmation in the auth view.
- Local launcher, npm scripts, Vite and Git/deploy exclusions, focused Node and browser tests, status, plan, decisions and review documentation.

## Historical planning review — 2026-12-19

The following notes record the original assessment before implementation.

## Recommendation and execution order

1. Publish the accepted Shanghai production closeout documentation through the separately approved documentation workflow. The 84-food release itself is complete and owner-accepted.
2. Complete F8 community contribution rules and F9 tester-guide preparation, each with its normal review/publication gates. These phases remain NOT STARTED; this review does not authorize their execution.
3. Before broad F10 community sharing, obtain explicit approval for this bounded redesign and create its own implementation branch, suggested name `feature/mobile-ui-redesign`. Preserve and reconcile existing uncommitted documentation and user reference moves before switching branches; do not carry unrelated work into the implementation accidentally.
4. Implement and verify the supplied four-tab brief, then obtain owner staging acceptance and separate production-release approval. Refresh any F9 instructions changed by the new interface before F10 sharing.

This is a recommended sequencing change for owner review, not a claim that the existing F8-F10 phases are complete. Unrelated custom-target, food-research and other backlog features are not prerequisites to this redesign. The Today hero/header backlog should be reviewed within this larger scope rather than implemented twice. The pending Edit food/Back action needs explicit inclusion if desired; it is not automatically completed by restyling Analyze.

## Inputs inspected

The pasted execution prompt and the complete supplied `IMPLEMENTATION.md` were read. All six supplied PNGs were visually inspected. Week and Settings each have two scroll positions of one destination, not separate screens.

Actual local document:

`CalorieCheck-Mobile-UI/assets/reference/v2-ui/approved-mobile/IMPLEMENTATION.md`

Accompanying files: `today.png`, `analyze.png`, `week-overview.png`, `week-daily-breakdown.png`, `settings-overview.png`, `settings-preferences-account.png`.

The prompt's shorter `assets/reference/v2-ui/approved-mobile/` path does not currently match the supplied nested directory. Update execution paths or agree a private reference location before implementation. No files were moved or cleaned during this review.

## Scope and compatibility assessment

The direction fits Vite, semantic HTML, custom CSS, local SVGs and modular vanilla JavaScript. It does not require React, Tailwind, a chart library or generated imagery. Implement real components; never embed the reference screens into the app.

This is larger than a CSS refresh:

- Shared sticky header/navigation, design tokens and Light/Dark/System device-local appearance preference.
- Today hierarchy, date controls, progress and expandable nutrition with existing log actions retained.
- Analyze search/advanced layout and owner-only recent-food review, including stale-food handling and account/session cleanup.
- Week vertical bars, equivalent accessible text, day selection and return navigation context, preserving existing averaging and historical-target semantics.
- Settings overview, accessible editing sheets, isolated target drafts, dirty-state dismissal, review/confirm and the existing atomic save operation.

These are plausible frontend changes with the existing services. No database migration or target-methodology change is inherently required by the visual brief. Compatibility of each interaction, especially recent-entry retrieval and independent name/target saves, must still be established during implementation; this planning review does not certify every contract or test.

Preserve the released 84-food catalog, source-specific Shanghai pieces/servings, partial nutrition, explicit zeros, provenance, historical snapshots and legacy records. New recents and summaries must not invent gram conversions or present unavailable nutrients as zero. Preserve all authentication, deletion, eligibility and effective-target safeguards.

## Execution-prompt corrections and approval boundaries

- The latest request asks for analysis and conditional backlog recording. The embedded instruction to implement immediately is not executed.
- Current branch is `main`. Replace "stay on the current branch" with an explicitly approved branch-creation/switch instruction before future execution. No implementation on main is recommended.
- Dark mode was previously deferred. Record a new scoped decision when implementation is approved; preserve the historical deferral rather than rewriting it.
- Keep nutritional formulas, custom calorie targets, additional foods, meal classification, PWA/offline work and provider/backend changes outside this redesign unless separately approved.
- Preserve the brief's no-new-screenshot, video, trace-image or mockup restriction. Future verification should use interaction tests, accessibility checks and computed layout at the stated widths, plus the owner's rendered staging review. Do not claim pixel-perfect verification.
- The supplied six references cover light mode. Dark mode, sheets, drafts and recovery states require the written contracts and accessibility checks; they are not visually evidenced by those six images.

## Private-reference and working-tree handling

The nested reference directory is currently untracked. Existing image-ignore patterns cover root `assets/reference/v2-ui/`, not this nested wrapper. No `.vercelignore` exists. Vite has explicit HTML entry points and no reference-copy rule in its current configuration, but that alone is not proof that every development/deployment path excludes these files.

Before any publication, establish narrowly scoped Git, deployment and serving exclusions or place private inputs outside the served project root; verify actual build/deployment contents. Do not publish reference PNGs or personal values from them. No ignore/deployment configuration was changed during this planning review.

The working tree also includes pre-existing closeout documentation, a deleted root reference `links.txt`, and untracked `assets/reference/old/` plus other research uploads. Preserve these user changes and review them explicitly before any publication or cleanup. Do not use a blanket `git add .`.

## Verification performed for this review

Read the supplied instructions/references, current operational trackers, architecture overview, relevant frontend save/draft references, Git status, ignore rules and Vite build configuration. This is a planning/documentation change only; no functional tests, build, hosted requests, account actions or implementation verification are claimed.

## Suggested later authorization

After closeout and F8/F9 preparation, the owner can say:

> Approve the four-tab mobile redesign scope. Create `feature/mobile-ui-redesign` after preserving the existing work, use the supplied IMPLEMENTATION.md and six private references, and implement locally with the reviewed compatibility safeguards. Do not take screenshots, change Supabase, commit, push or deploy. Stop for implementation review.

Staging publication and production release remain separately approved steps.
