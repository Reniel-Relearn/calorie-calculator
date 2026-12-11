# V2-D6 Integrated Design Verification

**Date:** 2026-12-05 (Asia/Manila)
**Status:** DONE - final staging passed per user confirmation on 2026-12-11 at follow-up commit `6610cee`. Hosted acceptance is human-reported; P10 authorized. Earlier local-review handoffs below are historical.
**Prerequisite:** The user confirmed D5 staging passed and authorized D6 on 2026-12-05. D5 commit: `d9f020d`.

## Scope and conformance

The controlling baseline is [V2_DESIGN_TRACEABILITY.md](V2_DESIGN_TRACEABILITY.md), the approved [wireframes](V2_DESIGN_WIREFRAMES.md), [reference principles](V2_DESIGN_REFERENCES.md), and the isolated `prototypes/v2-ui/` reference. D2-D5 accepted implementations translate that baseline to real authenticated data. The prototype is not a second production application or an authoritative source of nutrition or target values.

| D1 mapped group | Approved artifact / principle | Implementation and verification |
| --- | --- | --- |
| 5.1 Authentication/access | Auth wireframes and prototype auth/system states; CalorieCheck requirements fill reference gaps | Existing auth controller/UI; signed-out, login, signup, forgot, confirmation pending, reset requested, update password and invalid-link panels exercised in the real local journey. Session-checking presentation also inspected through a render fixture. Pending, validation and recovery remain existing contracts. Hosted CAPTCHA remains a staging check. |
| 5.2 Profile/onboarding | Five progressive stages and final review; no intermediate permanent saves | Existing profile controller/view and pure target engine; all five stages, validation, Back/Continue, final review, failed save/retry and successful completion exercised. Profile loading/error and an actual ineligible engine outcome rendered separately. No goal weight/date, forecasting or per-step writes added. |
| 5.3 Analyze/logging | V1 calculator continuity; submitted choices, centered amount controls, nutrition hierarchy and saved-log action | Existing calculator/log controllers and UI; all seven calculator panels covered, including render-only ANALYZING. Real matching, missing amount, serving validation, logging retry, saved feedback and View today's log retained. Missing nutrient rendering uses an explicit presentation fixture; no source record changed. |
| 5.4 Today/Week | Consumed of target dominates; remaining secondary; exact values and semantic seven-day list accompany bars | Existing daily/weekly summaries and views. Real empty/populated/loading/error/navigation/refresh paths plus clearly labeled render-only partial/missing/at-target/above-target/session variants. D5 dense/partial/upcoming-week evidence remains applicable. Bars are supplementary, not a second aggregation. |
| 5.5 Settings/destructive | Grouped personal data, effective target history, separate safe destructive confirmations | Existing settings/history/log-management views. Real Maintain/Lose/Gain changes, required confirmation gating, name-only history preservation, history retry, log edit/delete, cancel/return focus, pending guards, simulated 429, wrong password and disposable-account deletion. D5 empty/long/session-required history rendering evidence retained. |
| 5.6 Cross-application | Four persistent labeled destinations, safe query-state navigation, mobile-first reflow | Real navigation, refresh, Back/Forward and guarded access. Layout checks span phone/tablet/desktop and enlarged text; native keyboard traversal, focus outlines, bottom-navigation exposure, modal background inertness and reduced motion checked. |

### Accepted translations retained

- D1 already reconciles obsolete prototype goal weights/dates and sample targets with G3's approved production contract. Those examples are not implemented.
- Real auth/CAPTCHA, atomic saves, sourced food units, target safeguards and safe failures take precedence over static prototype examples.
- D5's approved grouped Settings form and inline read-only target history replace sample profile/history dialogs. Account and log destructive actions retain native dialogs.
- Lose It! informs consumed-first hierarchy and clear food lists; Apple Fitness informs whitespace/glanceability; Cronometer informs nutrition/data hierarchy. CalorieCheck retains its own brand, colors, assets and semantic controls. No branded imagery, proprietary rings or new reference assets were copied.
- Mobile uses bottom navigation; wider screens use the same four destinations across the top and restrained two-column content. There is no separate desktop dashboard or sidebar.

## Narrow defects fixed

| File | Verified issue and correction |
| --- | --- |
| `css/primary-flows.css` | Today grid/header intrinsic widths overflowed at 400% root text. Allow the content/header to shrink and wrap while retaining the dominant metric on small phones. Amount controls now retain a usable numeric field and at least a 44px button target at enlarged text/small widths. |
| `css/history-settings.css` | Week's minimum navigation tracks and header could overflow with enlarged text. Use shrinkable tracks and bounded navigation. Settings choice/confirmation text now wraps inside its card. |
| `css/navigation.css` | Native disclosure keyboard focus could be fully covered by the bottom navigation at the short 320px layout. Include `summary` in the existing focus scroll-margin rule. |

The two existing dialog views also set `closedby="none"` while pending and restore `closerequest` afterward, with a pending Escape-key fallback and existing cancel/controller guards retained. Repeated native Escape exposed the browser's user-activation restriction on cancel prevention. This corrects presentation lifecycle behavior; it does not cancel or alter the server operation. Non-pending Cancel/Escape and return focus remain available. Browser back-gesture behavior on platforms without `closedby` still needs P11 device verification.

No change to food records, calculation methods, services, RPCs, migrations, provider settings, dependencies or security policy.

## Verification method and boundaries

The opt-in audit in `tests/integration/integrated-design-audit.mjs` runs inside the existing real local auth journey. `design-state-fixtures.mjs` separately renders otherwise transient/conditional states through actual view modules in development only, after the real disposable-account journey. Fixtures have no persistence handlers and are followed by a reload. They do not prove service success or alter the dataset.

Each audited checkpoint checks:

- 320x568, 360x800, 390x844, 430x932; 768x1024, 820x1180, 1024x768; 1280x800, 1440x900, 1920x1080 and 1280x600.
- Additional 390/1280 layouts at 200% root text, 1280 at 400% root text, and 640x400 / 320x200 reflow layouts.
- No page/open-modal horizontal overflow, comfortable enabled form/button/navigation/disclosure targets, valid labels/ARIA references/unique IDs, one visible main and no positive tabindex.
- Actual text contrast on measurable solid backgrounds, supplemented by D2 token/role tests. Gradients/images are deliberately excluded from that numerical check; screenshots and final human review cover visual context. This is not a full WCAG certification.
- Reduced-motion suppression of visible spinners/skeleton animations and button transitions.
- Enter/Tab navigation at phone, short reflow and desktop sizes; visible outlines and no fully obscured focused controls; native modal forward/reverse navigation, safe cancellation and inert application background.

Root-text scaling and layout equivalents are deliberately labeled separately from actual browser zoom. Final staging review must also use native browser 200%/400% zoom. Real-phone keyboards/notches, dedicated assistive technology and the full cross-browser matrix remain P11 work; comprehensive security/privacy QA remains P10.

Native cancellation also has [HTML user-activation restrictions](https://html.spec.whatwg.org/multipage/interaction.html#the-closewatcher-interface); [Chrome dialog guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog) recommends choosing `closedby` deliberately and not relying on cancel prevention for repeated Escape.

Native `<dialog>` permits focus to reach browser chrome. The harness allows that browser boundary while independently checking that the application background is inert. It does not add a redundant production focus trap. See [W3C native dialog technique H102](https://www.w3.org/WAI/WCAG22/Techniques/html/H102), [W3C Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum).

### Evidence

Local evidence and exact final run counts are recorded in `V2_STATUS.md`. Machine-readable layout/keyboard records and screenshots remain ignored under `.vercel/d6-design-review/` and `.vercel/navigation-review/`; they are local artifacts, not published reference assets.

- `npm.cmd run check`: 153 tests, 113-module build, dependency audit and repository security scan passed.
- Existing local database suite: 10 files / 189 pgTAP database, RPC and RLS tests passed without resetting the database.
- D2 shared-foundations suite: all 16 grouped checks passed.
- Real development journey plus conditional rendering audit: 60 checkpoints, 960 layout checks and 18 keyboard checks passed. Solid-background contrast checked 2,519 text samples, minimum 4.839:1.
- Real compiled-artifact journey without development fixtures: 42 checkpoints, 672 layout checks and 18 keyboard checks passed, including account deletion and repeated pending Escape protection.
- Maintained phone/desktop captures inspected alongside the approved prototype and D1 reconciliations. Focus outlines in captures are intentional, not borders to remove.

The preserved alternate-port local stack is used (API 56321, database 56432, mail 56324). Docker and the local Edge Runtime were restarted as needed; tracked configuration and environment files were not changed. No remote operation or production deployment occurred.

## Changed files

- Presentation: `css/primary-flows.css`, `css/history-settings.css`, `css/navigation.css`.
- Existing dialog lifecycle views: `js/logs/log-management-view.js`, `js/settings/settings-view.js`.
- Verification: `tests/integration/auth-local.mjs`; new `tests/integration/integrated-design-audit.mjs` and `tests/integration/design-state-fixtures.mjs`.
- Documentation: new `V2_DESIGN_VERIFICATION.md`; `V2_STATUS.md`, `V2_PLAN.md`, `V2_DESIGN_TRACEABILITY.md`, `V2_HISTORY_SETTINGS_REVISION.md`, `TESTING.md`, `README.md`, `ROADMAP.md`.

Git review: D6 commit/push on `feature/v2-design-revision` is explicitly authorized for staging review on 2026-12-06; `git diff --check` passes. The two pre-existing untracked goal-methodology research PDFs remain untouched and excluded. This handoff does not approve merging or production deployment.

## Local review and handoff

http://localhost:5173/

http://localhost:5173/?view=today

http://localhost:5173/?view=analyze

http://localhost:5173/?view=week

http://localhost:5173/?view=settings

Local confirmation/recovery mail:

http://127.0.0.1:56324/

1. Use a local disposable account; hosted accounts are separate. Review onboarding, all four destinations, amount controls, missing/zero nutrition, logging and View today's log, Week, Settings/history and safe dialog cancellation.
2. Check a small phone layout and desktop; use keyboard Tab/Shift+Tab and native browser 200%/400% zoom. Confirm text remains readable, controls remain usable and focused controls are not covered by navigation.
3. The user authorized **Commit and push D6 for staging review** on 2026-12-06 to enable phone review. Commit message: `Complete V2 interface revision verification`. Unsafe reference PDFs and ignored evidence remain excluded.
4. After passing PR checks and a Ready preview, repeat the integrated check on the stable branch URL below, including hosted login/CAPTCHA and phone/desktop behavior. Verify that the Ready preview matches the pushed D6 commit before reviewing.

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

5. Explicitly confirm **D6 staging passed. Proceed with V2-P10.** Only then close D6 and start the planned security/privacy/data-integrity/RLS QA phase. No merge or production rollout is included in this handoff.


## D6 staging-review revisions - 2026-12-07

The user approved the proposed revisions after reviewing preview commit `04baa95`:

- Correct the malformed local home SVG outline. No icon library or external asset.
- Today document order is Consumed, Nutrition totals, Logged foods, Current goal. Desktop keeps restrained columns with Goal below the main data; no CSS-only reading-order workaround.
- Logged foods always offers **Analyze another food**, including populated logs. A short note explains that new entries go to today even while inspecting a past day. The four-destination navigation remains the persistent global action; no floating overlay added.
- A confirmed save returns Analyze to IDLE with a blank input. The independent confirmation and **View today's log** remain available above the input until the next analysis/reset. No five-second timer, automatic navigation or page reload.
- Failed/pending saves preserve the current result and request identity. A later success cannot clear a newer unsaved analysis or republish private feedback after an owner reset. New food logging requires a new explicit action. Background-tab navigation preserves unsaved work; full reload still starts a fresh calculator. Browser tab restoration is not equated with a reload.
- Focus moves to the ready input only when the saved analysis is still current and Analyze is visible. A completion in another destination does not move focus into hidden content.

### Revised verification

- `npm.cmd run check`: 156 tests passed, 113-module build passed, dependency audit 0 vulnerabilities, security scan passed.
- Full real local journey plus render audit: 60 checkpoints / 960 layout checks / 18 keyboard checks passed. Browser assertions cover fresh IDLE/input/focus after save, retained success/View action, populated-log action, card document order and unsaved-result preservation across destinations.
- Three added lifecycle tests cover failed-save preservation plus consecutive explicit saves/request identity; stale owner completion; and late success with a newer unsaved analysis.
- Revised Today and saved/ready Analyze captures inspected. The house outline is corrected at navigation size. Layout/keyboard matrix remains the same as above. Earlier compiled-artifact and database results above describe the preceding D6 baseline, not a rerun of this follow-up.
- Docker/local Edge Runtime and the local development server were restarted without database reset or tracked environment changes. No remote mutation, new dependency, schema, dataset or scientific change.

Changed files in this follow-up: `assets/icons/interface.svg`, `index.html`, `css/primary-flows.css`, `js/app.js`, `js/ui.js`, `js/logs/food-log-controller.js`, `tests/food-log-controller.test.js`, `tests/integration/auth-local.mjs`, plus `V2_DECISIONS.md`, `V2_DESIGN_TRACEABILITY.md`, `V2_PLAN.md`, `V2_STATUS.md`, `TESTING.md`, `README.md` and this report.

Review locally at http://localhost:5173/ . Local email is at http://127.0.0.1:56324/ . Use a local account; hosted accounts are separate. Review the corrected icon, Today order, persistent log action and repeated Analyze/save flow. The user explicitly authorized commit/push for phone review on 2026-12-07. After that push and passing checks/Ready preview, review the same stable branch URL listed above. No local visual approval is inferred. Final staged acceptance is still required before P10.

Suggested follow-up commit: `Refine Today hierarchy and consecutive food logging`.


## Final D6 acceptance - 2026-12-11

The user confirmed **D6 staging passed. Proceed with V2-P10.** Follow-up commit `6610cee` was previously pushed with five passing PR checks and Ready preview. This closes D6; it does not imply P10 security completion, production launch or P11 browser certification. Active handoff: `V2_P10_SECURITY_VERIFICATION.md`.
