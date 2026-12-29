# CalorieCheck - Post-Freeze Food Expansion and Community Flow

**Updated:** 2026-12-29 (Asia/Manila).
**Original Version 2 baseline:** COMPLETE / FROZEN at f6292f1.
**Current phase:** Manual deployment notices on `maintenance/deployment-update-detection` before P2-00.6.
**Current status:** PR #76 draft published previously. Owner approved preparation on 2026-12-29. Protected metadata access is implemented locally; backup and repeated verification results are in the preflight report. Preparation accepted locally; commit/push for PR review authorized. Hosted configuration unchanged.
**Accepted catalog scope:** Original 81 facts preserved; three approved publisher recipe estimates use source-specific count references. Grams-only earlier additions and zero/null distinctions remain intact.
**Application catalog now:** 84 production records at https://caloriecheck.vercel.app/; dataset v2-recipe-demo-2026-12-19. Earlier saved snapshots retain their original facts/versions.
**Next action:** Review the [PR #76 preparation evidence](../releases/PR76_INFRASTRUCTURE_PREFLIGHT.md): protected metadata access implemented locally; established staging alias reassignment prepared; fresh backup and repeated migration verification recorded there. Owner approved separate commits and pushing this preparation for PR review with hosted notices disabled. Verify the new PR checks, then stop before hosted changes. Complete portable off-device recovery evidence before hosted migration approval. P2-00.6 remains pending and F10 deferred.
**Authorization limit:** Reviewed preparation may be committed and pushed for PR review. No hosted settings, migration application, merge or announcements.

## Review Files

- [README quick start](../../README.md#public-tester-quick-start), [13b review](../catalog/V2_F9_TESTER_GUIDE_REVIEW.md), [interface release](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md) and [current progress checklist](#current-overall-progress-checklist---through-community-testing)

The dated phase records below preserve earlier decisions. Use the final checklist for open work.

- [Priority email delivery incident, evidence and remaining human actions](../security/AUTH_EMAIL_DELIVERY_INCIDENT.md)

- [F7 intake implementation, evidence and staging checklist](../catalog/V2_F7_REQUEST_INTAKE_REVIEW.md)

- [F5 integrated verification and staging checklist](../catalog/V2_F5_STAGING_VERIFICATION.md)
- [Accepted F4 matching/serving verification](../catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md)
- [Complete food list](../catalog/FOOD_CATALOG.md), [55-case query matrix](../../tests/fixtures/catalog-matching-matrix.json) and [F4 tests](../../tests/catalog-matching-serving.test.js)
- [Accepted F3 checkpoint](../catalog/V2_F3_CATALOG_REVIEW.md), [F2 checkpoint](../catalog/V2_F2_CATALOG_FOUNDATION.md), [catalog plan](../catalog/V2_FOOD_CATALOG_PLAN.md) and [overall roadmap](V2_PLAN.md)

## Historical F5 branch and Git history

Former F5 branch: feature/v2-filipino-catalog-expansion. Approved frozen-main synchronization committed as 3327915, followed by separate F2, three F3 batch, F4 and Vite repair commits. The complete reviewed working candidate was preserved before publication. Exact staged intermediate trees passed their Node tests/catalog validation: 208 tests at F2/36-food/65-food checkpoints, 282 at completed F3, 499 at F4 and the Vite repair. The earlier F2 report retains its original 207-test historical run; the reconstructed publication checkpoint also includes the later source-reference validation case. PR #12 subsequently merged after explicit release approval and every gate passed. Retain safety stash/backups; both reference PDFs and third-party screenshots remain excluded. F5 implementation/evidence committed and pushed as dfc0187; all five checks passed and deployment dpl_4ySN6YYjxGQb4sYJbSHwEa6ac5bq was Ready at that source. The stable review alias now serves the catalog candidate. This documentation-only handoff is published afterward; its exact PR head/Preview is verified through provider metadata and identical runtime code/data after excluding generated public Vercel build metadata. The separately approved merge/production closeout subsequently passed; see V2_F5_CLOSEOUT.md.

## F5 completion record

- Owner reported F5 staging acceptance on 2026-12-17 for the supplied review checklist at 5642a26; see the separate human-evidence attribution in the F5 report. No production release approval is implied.

- Accepted F4 and progressed F5 local integration without adding foods or changing nutrition values, servings, snapshots, targets or database schema.
- All 76 foods passed real local service/RPC create, reload, replay, captured-snapshot edit and delete. Eleven synthetic legacy-version rows and 65 current rows retained their versions; five partial foods retained nulls. Target history and source catalog stayed unchanged.
- Eight migrations replayed in a disposable local database: 12 suites / 234 assertions. Preserved local database: 12 rollback-only suites / 234 assertions. Developer database was not reset. Existing direct and supplemental API suites passed 12 + seven grouped checks using disposable local identities.
- Fixed the fresh Vite dependency finding with exact patched 8.3.7 and its locked build-tool dependencies. No force upgrade, security bypass or framework change. See the advisory, actual scope and evidence in the F5 report.

## Verification

Fresh project check: 499 tests passed, zero failed/skipped; 76-food validation; 126-module build; zero dependency vulnerabilities; credential-pattern scan 247 source/build paths. History scan: non-shallow, 995 text blobs, zero selected-pattern findings, with binary/unreachable/unknown-format limits.

Chrome 159.0.8154.60, Edge 159.0.4402.55, Firefox 162.0 and WebKit 27.2 all passed the complete local authenticated journey plus catalog save/edit/Week/delete and banana selection/save/delete. Each: 63 screen checkpoints, 1,134 layouts, 18 keyboard checks and 75 axe scans with zero reported violations. Color-contrast incomplete results remain. Do not infer hosted, physical-phone or iPhone/Safari acceptance. Earlier F4 presentation-only evidence remains in its accepted report; F5 uses real local Auth, Mailpit and Supabase services. No real email or hosted account test was sent by the agent. The owner subsequently reported the F5 staging checklist passed on 2026-12-17; specific device/browser coverage beyond that report is not inferred.

Final hygiene: 16 documents / 172 local links / zero missing; identical final PLAN/STATUS checklists; all 76 food fingerprints and 125 historical source-matrix lines preserved; excluded PDFs unchanged; no unresolved merge entries and whitespace clean against origin/main.

## Historical F5 handoff

The owner accepted staging and public smoke; approved catalog release and PR #46 closeout/main synchronization passed. Next: F6 local candidate review and staging-only publication approval. No migration, provider key change or tag is required. After release, the owner verifies an existing account/history and representative new-food flow on the public site; no existing-user credential or extra device pass is assumed.

F5 implementation/evidence commit: **dfc0187 - Verify integrated Filipino catalog persistence and staging readiness**. Vite repair remains separate at a44d878.

## Frozen Release Status Record

<details>
<summary>Completed V2 release record preserved from frozen main</summary>

# CalorieCheck Version 2 Status

**Current Version:** Version 2 COMPLETE / FROZEN (2026-12-16)

**Current Program:** V2-P14 - Version 2 Freeze - DONE

**Current Status:** FROZEN. Version 2 COMPLETE / FROZEN on 2026-12-16 after approved PR #44 merge and P14 verification. The owner approved freeze documentation publication through the checked PR workflow on 2026-12-16. No tag or further implementation is authorized. See `V2_P14_FREEZE.md`.
**Active Phase:** None. P14 is complete for the verified release at `e18bb35902b40f7aac7c609939dffe6486c45816`, served by READY Production `dpl_GK5KWrLq7M37cwbh5GU4NiTxh8kd`. The documentation-only freeze publication preserves this runtime baseline; publication identity and merge verification are recorded by its GitHub PR and commit history.
**Next Phase:** None assigned. Any later maintenance/catalog phase requires a new explicit authorization; no automatic next version.

## Completed Baseline

- V2-P1 through V2-P9 are complete and staging-verified.
- V2-S0 public-exposure security hardening is complete and production-verified.
- V2-D0 design planning, references, wireframes, and isolated prototype were approved on 2026-11-03.
- V2-D1 through V2-D6 are DONE; final D6 staging acceptance was confirmed by the user on 2026-12-11 at `6610cee`.
- V2-G0 scientific/product methodology was authorized by the product owner on 2026-11-03.
- V2-G1 through V2-G3 are complete for staging; the user confirmed the full G3 staging checklist passed on 2026-11-23. Evidence and its attribution are in `V2_G3_STAGING_VERIFICATION.md`.

- V2-P11 DONE: user confirmed all available staging checks passed at `dc191c8` on 2026-12-12. Physical iPhone/Safari unavailable; no device pass claimed.
- V2-P12 DONE: reviewed release is live; owner confirmed all five final public-site checks passed on 2026-12-15. No physical iPhone pass or exhaustive email-client/device coverage is inferred.
- V2-P13 initial audit passed 2026-12-15, reopened for supplemental security/phone feedback, then completed after approved remediation, staging acceptance and PR #43 production closeout on 2026-12-16. See `V2_P13_CLOSEOUT.md`.

## V2-G0 Decision

- Maintain uses the existing 2023 NASEM EER from age 18.
- Lose uses raw `EER − 1.96 × adult SEPV` from age 19.
- Gain uses raw `EER + 1.96 × adult SEPV` from age 19.
- Adult SEPV is `342 kcal/day` for the male equation and `241 kcal/day` for the female equation.
- These are starting estimates, not rate/date/body-composition predictions.
- Goal weight, goal date, desired rate, and forecasting are excluded.
- Lose is unavailable below BMI `18.5`; both directional goals are unavailable below BMI `16` or when the non-persistent safety confirmation is not satisfied.
- Lose below the CalorieCheck `1,200 kcal/day` safety boundary is unavailable and is never clamped.
- Professional review remains recommended and outstanding. It is not a product-owner release prerequisite, and no professional endorsement or clinical validation is claimed.

The controlling records are V2-ADR-032, R-029, and `V2_LOSE_GAIN_TARGET_PLAN.md`.

## Local Implementation Evidence

Implemented:

- shared pure BMI and Maintain/Lose/Gain target engine;
- structured age, life-stage, safety-confirmation, BMI, low-intake, unsupported, and non-finite outcomes;
- versioned directional methodology and reproducibility snapshot;
- raw calculation precision with display-only rounding;
- onboarding and Settings goal selection and non-persistent safety confirmations;
- exact bottommost Settings disclaimer;
- existing profile/settings services and effective target history integration;
- additive migration `20261103090000_enable_directional_energy_targets.sql`;
- database-side goal/age/method/snapshot/SEPV/arithmetic/BMI/floor validation;
- pgTAP directional onboarding/settings cases;
- unit, controller, UI-contract, boundary, security, and regression tests.

Verified locally on 2026-11-03:

- `npm.cmd run check` — 140 tests passed; the 101-module production build passed; dependency audit reported 0 vulnerabilities; repository security scan passed.
- `npm.cmd run supabase:db:reset` — all six migrations applied cleanly, including `20261103090000_enable_directional_energy_targets.sql`.
- `npm.cmd run test:db` — 10 pgTAP files and 189 database/RPC/RLS tests passed.
- `npx.cmd supabase db lint --local --level warning` — no schema errors found.
- `npm.cmd run test:auth:local` — full browser integration passed, including real Maintain/Lose/Gain Settings target changes.

Verified on staging infrastructure on 2026-11-03:

- `20261103090000_enable_directional_energy_targets.sql` was the only pending linked migration and was applied successfully after explicit approval;
- linked local and remote migration ledgers match through `20261103090000`;
- `npx.cmd supabase db lint --linked --level warning` reported no schema errors;
- Vercel preview deployment `dpl_2BG7ntErw59QvJH4KAHBegau93UJ` reached `READY` without promoting to production;
- authenticated Vercel preview smoke returned HTTP 200 with the expected security headers and the Lose/Gain controls and Settings estimate disclaimer in the built HTML.

Verified on 2026-11-23:

- Remote migration ledger, schema lint, RLS/ownership/grants, Security Advisor findings, matching preview smoke, and five existing PR checks were inspected by the agent.
- Provider callback/hostname configuration was confirmed by the user. Login was resolved using the original account password; attempting signup with the existing email had not replaced that password.
- The full hosted browser checklist was reported passed by the user. This is human-reported acceptance, not an agent-run hosted browser test.
- Controlled production deployment remains outside this closeout and has not been performed.

## Historical freeze blockers and human actions

P12, P13 and P14 are complete within their recorded scope. PR #44 merged after explicit approval; production and fresh local checks pass. No current release blocker remains. The owner explicitly approved freeze publication, all PR checks, conditional merge and main synchronization on 2026-12-16. No additional human setup is required for that operation. No additional provider setup, credential sharing, backup exercise, food records or branch switch is required. Frozen limitations and future scope gates remain in `V2_P14_FREEZE.md`.

1. **H1 - Gmail sender READY:** `support.caloriecheck@gmail.com`, account/display name `Calorie Check Support`. Account readiness was owner-confirmed on 2026-12-14; actual SMTP entry and functional confirmation/recovery passed owner review on 2026-12-15 under H3. No credential was received/stored by the agent.
2. **H2 - backup/recovery DONE (2026-12-14):** C: encryption On and Windows recovery key secured per owner; Docker disk files located under C:. Restricted read-only hosted export is under `C:\Users\galan\CalorieCheckBackups\p12-2026-12-14T04-32-52-933Z`. Corrected isolated restore passed all 40 exported table comparisons and 11 suites / 211 pgTAP checks; temporary databases removed. Global default ACL supplement is required alongside scoped schema/data. Owner confirmed actual archive encrypted, archive test passed and off-device encrypted copy saved; passphrase/location not collected or independently tested by agent. Provider settings/keys and cloned Auth login are outside the SQL drill; see the report. Existing hosted/local application records were not modified.
3. **H3 - email flows DONE, OWNER ACCEPTED (2026-12-15):** Owner confirmed confirmation/recovery after private SMTP correction; H5 subsequently accepted the final public-origin email journeys. Hosted acceptance is human-reported, not an agent-run journey. Preview Vercel authentication remains enabled. No credential was received by the agent; exact deployed template-source equality and exhaustive mail-client presentation are not claimed.
4. **H4/H5 DONE - final owner acceptance received:** PR #14 merged after five checks passed at approved head `dfbae29`. Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` serves merge `a04f601` on both public addresses, Node 24/compiled `production`. Read-only backend checks passed. The owner reported all five final checks passed: existing-account data, disposable signup/confirmation, onboarding/core flows, recovery/new-password login and disposable deletion. This accepts the final checklist including CAPTCHA/public callbacks and owned test-account cleanup; no specific device/recipient identity or agent-hosted journey is inferred.
5. **Deferred staging:** Separate hosted Supabase/Vercel staging is a post-main-integration follow-up, not a P12 blocker. Current previews share the live backend; destructive/database/security suites remain Docker-only. No real-user tables as test fixtures.
6. P12 acceptance commit `2242f6e` merged through approved PR #42 as `63c0d41` on 2026-12-15 at 14:06:27 UTC. All five PR checks passed on its exact head; main Security CI/CodeQL subsequently passed. No direct main push. P13 supplemental publication is now authorized for branch-preview review; reference PDFs/private evidence remain excluded.

## V2-P12 H5 Release Evidence - 2026-12-15

- Explicit owner H5 approval received. PR #14 marked ready and merged at `2026-12-15T07:42:41Z` after all five required checks passed on exact head `dfbae290adbcb9c11f2c54f0d49eff48d461aa74`. Merge/main: `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`; no bypass or direct main push.
- Automatic Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY` is source `main`/`a04f601`, Node 24.x. New canonical `https://caloriecheck.vercel.app/` and retained `https://calorie-calculator-gamma-ten.vercel.app/` both resolve to it. No duplicate manual deployment was needed. Security CI and CodeQL passed on that merge.
- Public root, tokenless confirmation/recovery URLs and old root returned HTTP 200 without Vercel login; `/assets/app-COagssGQ.js` returned 200 with compiled `production`, exact retained backend and expected public configuration. Redesigned navigation/shell, CSP/HSTS/nosniff/frame denial passed. Tokenless URL checks do not prove a real email callback.
- Anonymous Chrome 159 checks: landing/login/signup/recovery at 320/390/768/1280px, 16/16 display states and 12/12 visible/unclipped Turnstile frames passed; no overflow, first-party failures or CSP violations. No Supabase request, credential, submission or CAPTCHA solve. Cloudflare auxiliary DNS/challenge failures in the runner mean actual verification remains owner acceptance. Evidence: ignored `.vercel/p12-review/public-anonymous-ui-20261215/`.
- Fresh backend read-back: all seven migration pairs match; Auth Site URL is the new root, all ten old redirects plus three exact new callbacks remain, sparse declared pending changes zero. Twenty-one unrelated remote-only settings were undeclared; no SMTP/CAPTCHA value-equality claim.
- Baseline correction: fresh live `delete-account` is ACTIVE **v5**, JWT verification enabled; downloaded `index.ts`/`handler.js` are byte-for-byte equal to reviewed main. Provider update timestamp is `2026-12-11T12:42:32.179Z`, before H4/merge. This supersedes earlier P12 v4 labels below; no cause for the counter difference is inferred, and H5 did not redeploy it. Sanitized metadata/source comparisons: ignored `.vercel/p12-review/h5-backend-state-20261215.json`.
- Artifact/alias evidence: ignored `.vercel/p12-review/h5-public-production-20261215.json`. The owner subsequently answered `All final production checks passed` on 2026-12-15, accepting the five-check final public-site checklist and controlled cleanup. P12 is DONE based on combined agent technical evidence and human-reported journeys. No extra device coverage or exact recipient identity is inferred. P13/P14 had not started at that P12 checkpoint; later P13 results are below.

## V2-P13 Final Audit Evidence - 2026-12-15

- PR #42 approved merge `63c0d413df4adc3f410d8ac72abd166ac5277bb1`; local main and existing feature branch synchronized. The ten-file merge diff from accepted application `a04f601` is Markdown only. Main Security CI/CodeQL passed; live production artifact/configuration/aliases/headers verified read-only.
- Clean locked install; 165 application/V1/controller tests, 113-module build, audit zero vulnerabilities and initial 204-path source/build scan passed. GitHub open code-scanning and Dependabot alerts were both empty at read time.
- Seven-migration isolated replay and preserved local rollback suites each passed eleven suites / 211 pgTAP checks; schema lint clean. Twelve grouped REST/RPC/RLS checks passed with disposable local users; sixteen component-foundation groups passed.
- Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 162.0 and WebKit 27.2 each passed 60 screen checkpoints, 1,080 layouts, 18 keyboard groups and 72 axe scans with zero violations. Totals: 240 checkpoints / 4,320 layouts / 72 keyboard groups / 288 axe scans. These are not physical iPhone, native zoom or full screen-reader certification.
- Fresh anonymous public UI: sixteen states/twelve widget frames, no first-party asset failures or app CSP/page errors, zero Supabase requests attempted. Cloudflare auxiliary DNS/aborted requests occurred; successful CAPTCHA is covered by prior owner acceptance, not this display test. Anonymous Auth health returned 200.
- Missing local function service caused the initial browser deletion failure; restored the reviewed local service with JWT checks, then all four journeys passed and deleted their accounts. The one failed-run synthetic account was removed by exact prefix/timestamp match. Final local check found zero remaining audit-window synthetic accounts. No hosted user/account mutation.
- Initial hosted metadata requests returned scheduled maintenance. Recovery read-back finalized at 14:30:21 UTC: seven migration pairs match; ACTIVE v5/JWT/source archive unchanged; sparse Auth URL pending changes zero, thirteen redirects matched. Twenty-one unrelated Auth fields were undeclared, not value-compared. Fresh handler is byte-identical; downloaded thin entrypoint differs only by verified type erasure/formatting, not claimed byte-equal. No remote migration/configuration/function deployment.
- Documentation findings corrected: stale D0 blocker, incorrectly versioned future nutrition-search architecture, current/historical handoffs and two conversation-only research export links. All 27 DoD items traced in `V2_P13_FINAL_AUDIT.md`; P14 formal freeze remains separately authorized. Private evidence/credentials and two untracked reference PDFs remain excluded.

## V2-P12 Preparation Evidence - Historical H4 Checkpoints

These dated preparation/candidate observations precede the H5 release above. Earlier v4 metadata labels and old public artifact/draft PR statements are superseded by fresh H5 read-back and release evidence.

- Read-only provider inventory: retained CalorieCheck backend ACTIVE_HEALTHY; originally labeled staging, now treated as the shared production backend under ADR-037. All seven local/remote migration entries match through `20261211090000`, linked lint clean; `delete-account` ACTIVE v4/JWT enabled. No provider mutations.
- P11 preview `dc191c8` Ready at `dpl_9pMcMNuYLwPi5p4VdCDPeHAmZqBG`; all five checks and hosted HTTP/module/header smoke passed before user acceptance. Physical iPhone unavailable; exact manual device/browser/reader names not supplied.
- Release configuration aligns package/lockfile/.nvmrc/Security CI on Node 24.x after Vercel had selected 26 from the old open-ended range. Local Node 24.18.0: 165 tests, 113-module build, 0 dependency vulnerabilities, source/build scan passed for 201 files in the initial run; the final existing-project check passed for 204 files. Both prepared email templates passed source/native-placeholder and eight local Chrome layout checks; representative captures were inspected. Local checks sent no email; later hosted flow success is owner-reported under H3.
- Clean local replay: 7 migrations, 11 suites / 211 pgTAP checks passed in a random disposable database; original database preserved. Two-disposable-user local REST suite: all 12 grouped isolation/RPC/replay/cascade checks passed; users cleaned up. Not a hosted restore or production deployment.
- Local credential-file/encoding and observed Docker-port mismatches were corrected in ignored test configuration before the successful REST run. Actual API/mail ports are 56321/56324; repository CLI configuration still reports 55321. No environment keys printed or committed.
- Existing CSP already targets the retained backend; no new backend/project/CSP generator is required for this release. Prepared confirmation/recovery HTML with native ConfirmationURL placeholders; exact deployed-source equality was not inspected. H2 recovery and H3 owner-confirmed email-flow gates passed within their recorded scope; final-origin settings and release gates remain open. See the P12 report for evidence boundaries and current authoritative sources.
- 2026-12-15 refresh: H3 owner accepted; final local check passed (165 tests, 113-module build, audit 0, 204-file scan). Seven remote/local migration pairs match; delete-account ACTIVE v4/JWT enabled. PR #14 draft/open, mergeable and five existing checks passed at `dc191c8`; uncommitted P12 changes still require a reviewed push/new checks. Vercel Vite/Node 24.x and required public-variable metadata verified. Current Ready production baseline is `dpl_EirkaSeS6fxozXobKVKEscbxTNwv` / `bb863dda0597ffa4cd1da0fe15213da5d19d9b39`. No redeploy/migration required merely to repeat a checklist.
- Subsequent H4 execution on 2026-12-15: P11 acceptance commit `2a05312`; separate Production=`production` and Preview=`staging` records verified with other-variable metadata unchanged. New free project domain `caloriecheck.vercel.app` attached/verified, old public domain retained; both HTTP 200/CSP/HSTS, still the old Production artifact. Deletion origin override now preserves local/old origins plus new/preview; five allowed OPTIONS checks and one unrelated-origin rejection passed. No function source/JWT/throttle change or authenticated deletion. Correct Turnstile account is inaccessible through the current connection; owner hostname action is pending.
- H4 Auth URL application/read-back: Site URL `https://caloriecheck.vercel.app/`, 13 redirects preserving all 10 existing entries and adding only exact new root/confirmation/recovery URLs. Isolated config declared only two URL fields; pre-push guard passed and declared read-back changes are zero. Twenty-one unrelated remote-only settings were undeclared; SMTP/CAPTCHA were not included in the payload. No unrelated-value equality comparison is claimed; see the P12 evidence limitation. The full repository config was not pushed.
- Subsequent owner acceptance on 2026-12-15 closes the Turnstile hostname configuration step: `caloriecheck.vercel.app` added/saved in the correct existing widget. This is human-reported configuration, not final-origin CAPTCHA journey verification or agent dashboard inspection.
- H4 source/candidate PASS: `8de95ad` pushed; PR #14 MERGEABLE/CLEAN with five source checks SUCCESS. Clean upload: 191 tracked files, zero unsafe/untracked paths. Preview `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ` and staged Production `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6` are Ready on Node 24, compiled `staging`/`production`, with root/module 200, redesigned shell/nav, CSP/HSTS and exact retained backend/public configuration. Both public aliases remain on `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`; no V2 public promotion. Closeout after this source is documentation only and needs its own current checks before merge; full evidence boundaries are in the P12 report.

## Approved release and catalog order - 2026-12-12

1. P11 hosted/assistive acceptance DONE 2026-12-12; physical iPhone unavailable.
2. P12 DONE: domain/provider configuration, authorized merge/release and owner final public-origin acceptance completed at `https://caloriecheck.vercel.app/`; old address and preview remain. Preview shares the live backend under ADR-037.
3. P13 final audit and P14 V2 freeze DONE on 2026-12-16; freeze documentation publication was explicitly approved.
4. Only after separate authorization, resume `feature/v2-filipino-catalog-expansion`, synchronize with the release baseline and reconcile F1 source/permission blockers using the FNRI reply and verified source records before F2-F5. Approved target: 60-100 total foods including the existing 11. No unsourced values or automatic expansion.

The exact service checklist and catalog handoff are in `V2_PLAN.md`. The new domain is live on the reviewed V2 merge; H1-H5 passed within their recorded scope, including owner final acceptance. Food catalog implementation has not begun; source-matrix review remains a separate post-freeze handoff.

## V2-P11 Local Evidence

- Reconciliation of 38 existing Markdown documents completed before P11; stale phase-list/current handoffs corrected, no missing local link targets. The new P11 report is additional documentation.
- Full real local journey in Chrome 159.0.8154.58, Edge 158.0.4370.61, Firefox 162.0 and managed WebKit 27.2: 60 screen/state checkpoints, 1,080 responsive layout checks, 18 keyboard groups, 60 user text-spacing checks and 72 axe scans with zero violations per engine.
- Final focus guard additionally verified by keyboard fixtures in Chrome/Edge at 390/320/1280px; included in full WebKit/Firefox journeys. Compiled artifact, no source fixtures: 42 checkpoints / 672 layout checks / 18 keyboard groups and real auth-to-delete journey passed using retained CDP adapter.
- Fixed semantic group/definition-list errors, long-text and enlarged-header wrapping, WebKit fieldset layout and focused controls obscured by navigation. Existing data/science/services/provider contracts unchanged.
- Pinned test-only Playwright/axe development tooling; no app-bundle dependency/framework. Opaque-background contrast minimum 4.839:1; gradients/images and axe incomplete checks not certified. Accessibility-tree snapshots inspected but not equivalent to screen-reader listening.
- Completed test accounts deleted themselves. Nine remaining owned synthetic accounts from interrupted runs were cleaned using exact timestamp-verified identifiers on the preserved local stack; no unrelated/hosted account targeted. Compiled test complete and dev server restored.
- Final test/build/audit/scan and exact changed-file inventory are in the P11 report. No database migration/reset, hosted database/provider mutation, merge or production deployment in P11. Separate reconciliation/P11 commits and a preview push were authorized on 2026-12-12.

## Approved post-P10 chores

- Center Turnstile, use flexible sizing with at least 300px available and compact sizing below that, adapt on container resize and remove clipping. Keep verification/token enforcement unchanged; a size replacement invalidates the old token.
- An explicit Today destination tap resets to the current profile-timezone date and refreshes data, including repeated taps. History traversal, profile refresh and other destinations do not request that reset. Keep the upper Today shortcut and historical date controls.
- Verification: 165 unit/regression tests, 113-module build, npm audit (0 vulnerabilities), and 197-file source/build security scan passed. Full real local auth-to-delete browser journey passed with Today-tab date reset. Its name-only Settings retry wait now requires the completed profile reload before reopening Settings.
- Isolated real-browser layout fixture (local placeholder iframe, not Cloudflare verification): centered and unclipped at 320/390/768/1280px and a return to 320px. Compact 140px height on narrow containers; flexible 65px height where at least 300px fits. Hosted chore acceptance was subsequently reported passed by the user on 2026-12-11.
- Pushed commits: `36c8b01` (Turnstile), `5c441ef` (Today) and `be1522d` (P10 acceptance/status). All five PR checks passed; preview `dpl_ADq8XjzUNkNFxo3Fa9ucpoYB531e` Ready with HTTP 200 and both chore changes confirmed in the hosted bundle. User subsequently confirmed both chores passed staging. PR #14 was draft/open at that historical checkpoint; H5 above records the later merge/release.

## V2-P10 Local Evidence

- 162 unit/controller/V1 tests; 113-module build; npm audit 0 vulnerabilities; source/build pattern secret scan passed.
- 11 local pgTAP suites / 211 checks passed, including 22 new current/future object privilege tests. Seven application migrations replayed cleanly in a disposable local database with the same 211 checks; original local database preserved, no user rows copied.
- Two-disposable-user direct REST/RPC suite: 12 grouped isolation/bypass/malformed/replay/cascade checks passed. Accounts cleaned up. No hosted attack/load test.
- Full real local browser auth-to-delete journey passed, including private name/form clearing on logout and all existing goals/logging/settings/history flows.
- Fixed stale completions across Auth/onboarding/Settings/log mutation lifecycle resets; private hidden form/summary remnants cleared. Six new regression cases; Settings browser waits now require completed profile reload instead of stale hidden text.
- Pinned Edge SDK to the audited frontend version; added truthful provider/session/retention/deletion/privacy notice. No food or target formula change.
- Read-only staging: six existing migration ledgers match, schema lint clean, RLS/owner/RPC grants inspected, Ready D6 preview HTTP 200/security headers. Seventh migration subsequently applied after approval; ledgers match, lint and schema-only grant inspection passed. Function ACTIVE v4/JWT enabled, five PR checks and Ready P10 preview HTTP/security/privacy smoke passed. Hosted P10 acceptance subsequently passed per user confirmation on 2026-12-11 (`a6a5bb5`).
- See `V2_P10_SECURITY_VERIFICATION.md` for trust model, findings, changes, methodology, residual risks and exact human steps. No compliance/pentest/absolute-security claim.

## V2-D6 Evidence

- `npm.cmd run check`: 153 tests passed, 113-module build passed, npm audit 0 vulnerabilities and repository security scan passed (192 tracked/build files).
- Existing local database regression: 10 files / 189 pgTAP tests passed; no reset.
- D2 shared-foundations browser suite: all 16 grouped checks passed.
- Full real development journey plus conditional view fixtures: 60 checkpoints / 960 layout checks / 18 keyboard checks passed.
- Full real compiled-artifact journey without source fixtures: 42 checkpoints / 672 layout checks / 18 keyboard checks passed.
- Layouts include 320/360/390/430 phones, maintained tablet/desktop sizes, 200%/400% root text and short 640/320 reflow equivalents. No page/modal horizontal overflow in checked states. Native browser zoom remains a human staging check, not an automated claim.
- Solid-background text contrast passed across 2,519 development samples, minimum 4.839:1; gradients/images excluded from numerical certification. Semantics, reduced motion, keyboard focus and inert dialog backgrounds passed. Representative phone/desktop and error/fixture captures inspected.
- Fixed enlarged-text Today/Week/Settings overflow, amount-control width and bottom-navigation disclosure focus. Repeated native Escape exposed pending native-dialog cancellation bypass; two existing views now set explicit pending close behavior and retain an Escape fallback. No persistence, target/food algorithm, dataset, dependency or provider change.
- Local test infrastructure and ignored evidence only; no merge, remote database operation or production deployment. Commit/push was subsequently authorized for staging review. Unsafe reference PDFs remain untracked.

See `V2_DESIGN_VERIFICATION.md` for mapped artifact/state groups, accepted D1/D5 translations, exact methodology and remaining human review.

## V2-D5 Evidence

- Weekly CSS bars derive from the same semantic seven-day summary, with a common scale, non-color target mark, exact text, no future-day bars and preserved partial/missing-target/average semantics.
- Grouped Settings/current estimate, explicit read-only effective target history with owner-filtered, stable ordered, five-page bounded reads; loading/empty/error/retry/session states and stale-response invalidation. No history mutation, private IDs or input snapshots displayed.
- Required fields/confirmations gate Settings Save. Existing atomic name-only versus target-affecting save rules, failed-save input retention and bottommost estimate disclaimer remain intact.
- Existing edit/delete dialogs retain captured context, failure/retry and both-date refresh. Explicit return-focus targets and durable Today fallback handle removed/rerendered rows.
- Separate account-deletion dialog has safe initial focus/cancel, pending guards and cleared password/confirmation on exit. Exact confirmation, current password, hosted CAPTCHA, protected deletion, server throttle and signed-out completion remain authoritative.
- `npm.cmd run check`: 153 tests passed; 113-module build passed; npm audit 0 vulnerabilities; security scan passed. Five new tests cover bar semantics and bounded/owner-scoped history/error/stale-response behavior.
- Full real local browser journey passed against both development and the compiled Vite artifact, including settings/history failures and retry, name-only history preservation, edit/delete validation/pending/cancel/failure/refresh, focus return, account-dialog cancellation, simulated HTTP 429 guidance, wrong password and real disposable-account deletion.
- Development-only synthetic rendering fixtures passed for dense/partial/above-target/upcoming weeks and empty/session-required/unavailable/long escaped history. These fixtures are never persisted. Page and open-dialog content reflow passed 320/390/768/1280 widths and 200% root text scaling; ignored phone/desktop captures inspected.
- Hosted D5 acceptance passed per user confirmation on 2026-12-05. Real-device soft keyboards/notches, dedicated assistive technology, full browser certification and live throttle/load testing are not claimed. Integrated design coverage remains D6; P10/P11 retain security/browser QA.
- No food/target algorithm, nutrition data, dependency, schema/RPC/policy or remote provider change. Exact file list/review instructions: [V2_HISTORY_SETTINGS_REVISION.md](../design/V2_HISTORY_SETTINGS_REVISION.md).

## V2-D4 Evidence

- Five-stage, memory-only onboarding with Back/Continue/progress, field-associated errors, disabled incomplete progression/Save, real authoritative target review and the existing atomic final save. No new fields, formula, forecast or partial server write.
- Updated existing auth/recovery surfaces; Today consumed-of-estimated-target hierarchy, current-goal context, actual food list and date/error/missing-target states; Analyze/result/nutrition/source/serving and padded saved-log feedback.
- View today's log appears after confirmed save only, selects the current profile-local day and focuses refreshed log/error context. Captured-date differences have explicit explanatory text.
- `npm.cmd run check`: 148 tests passed, 110-module build passed, npm audit zero vulnerabilities, security scan passed. D2 specimen browser suite: all 16 grouped checks passed.
- Real local browser journey passed: five-stage progression, no intermediate onboarding RPC, failed final Save and retry, all calculator states, serving and Advanced Input, log-write failure/retry, View today's log, Today failure/retry/missing target and prior auth/navigation/settings/edit/delete/account-deletion regressions.
- The same full journey passed against the compiled Vite artifact locally. D4 subsequently shipped to the branch preview as `b77b3a3`; all five checks and hosted smoke passed, and the user confirmed staging acceptance on 2026-12-03.
- Onboarding stages and match/amount/result panels passed four responsive widths and 200% root text scaling. Small-phone first-view consumed-calorie visibility and dominance were asserted. Local settled screenshots were inspected; hosted D4 acceptance is user-reported; real-device/assistive technology, actual midnight and Firefox/Safari are not claimed.
- Week/Settings detail and management revision remain D5; integrated design QA remains D6. No domain engine, dataset, service, migration, provider or dependency changes.

## V2-D3 Evidence

- User-requested onboarding correction implemented and browser-verified: Save Profile and Calculate stays disabled for incomplete/invalid required fields, missing applicable confirmations and pending submission. Associated helper text explains availability; existing controller/server validation remains authoritative.

- Guarded Today/Analyze/Week/Settings navigation; allowlisted same-document `?view=` hints, destination-only history state, Back/Forward, refresh, titles, focus/skip links and current-page semantics.
- Existing controller/service/view and calculator state boundaries preserved. Settings is now a destination; logout moves into it for complete profiles and remains in the lifecycle header during loading/incomplete setup. Only one destination and main are displayed.
- Mobile bottom bar, safe-area padding and tablet/desktop horizontal row; original local icons and text labels. No sidebar, framework or new dependency.
- `npm.cmd run check`: 144 JavaScript tests, 108-module build, npm audit zero vulnerabilities and security scan passed. D2 specimen suite: 16 grouped browser checks passed.
- Real local authentication/navigation integration verifies owner/session/profile guards, four destination reflow/touch areas, history, keyboard activation, refresh, calculator-result preservation and existing auth/settings/logging/deletion journeys. Exact final result and limitations are recorded in `V2_NAVIGATION_REVISION.md`.
- Local screenshots are ignored under `.vercel/navigation-review/`. D3 hosted acceptance passed per user confirmation on 2026-12-01; agent-run hosted journey, real-device safe areas, Firefox/Safari and dedicated assistive technology are not claimed.

## V2-D2 Evidence

- Shared runtime color/type/space/control/focus/elevation/motion tokens, standardized buttons/fields/status/surfaces, and ten original local SVG symbols implemented. No controller/service/domain/data/migration changes.
- Added a functioning review-only specimen at `prototypes/v2-foundations/`, included as a second Vite build entry. Existing screen layouts and navigation stay assigned to D3–D5.
- `npm.cmd run check` passed: 140 JavaScript tests, two-entry Vite build, npm audit 0 vulnerabilities, security scan.
- `npm.cmd run test:design:local` passed against development and built-artifact servers: eleven viewport/short-height checks, visible important control dimensions, semantics, local assets, twelve contrast pairs, keyboard/dialog/validation interactions, reduced motion, and scaling/reflow. Lowest checked normal-text contrast: 4.839:1.
- Existing `npm.cmd run test:auth:local` passed against confirmed local Supabase, including onboarding, all goals, log edit/delete, Today/Week, recovery, deletion, and session restoration.
- Phone/desktop screenshots inspected locally in ignored `.vercel/design-review/`. D2 hosted acceptance is user-reported. Agent-run hosted browser testing, Firefox/Safari, real touch/soft-keyboard and dedicated assistive technology are not claimed.
- Local Supabase and the build-preview server were stopped after verification. Vite development server remained available on 127.0.0.1:5173 for that D2 review; D3 subsequently restarted local Supabase for authenticated navigation checks.

## V2-D1 Evidence

- Read the canonical product, design, architecture, decisions, research, and testing documents; audited runtime markup, view/controller/service boundaries, CSS, and isolated prototype sources.
- Mapped all 10 auth states, all 7 calculator states, profile/onboarding/target outcomes, daily/weekly variants, logging/management/settings/deletion states, and cross-application feedback.
- Defined component ownership, allowed query/history behavior, responsive/asset rules, concrete D2–D6 slices/tests, catalog checkpoint, and regression risks in `V2_DESIGN_TRACEABILITY.md`.
- Reconciled prototype goal weight/date/BMI/sample data against ADR-032; no new formula, data field, or product feature approved.
- Source/anchor/prototype inventory checks, referenced-file checks, and whitespace checks passed. D1 changed documentation only; no new runtime, database, visual, or hosted acceptance test is claimed.

## Ordered Roadmap

1. V2-P1 through V2-P9 — **DONE**
2. V2-S0 — **DONE**
3. V2-D0 — **DONE — APPROVED 2026-11-03**
4. V2-G0 — **DONE — APPROVED 2026-11-03**
5. V2-G1 — **DONE LOCALLY; UNIT/REGRESSION VERIFIED**
6. V2-G2 — **STAGING MIGRATION APPLIED; LOCAL/REMOTE LEDGERS MATCH; REMOTE LINT PASSED**
7. V2-G3 — **DONE — STAGING CHECKLIST PASSED, USER-CONFIRMED 2026-11-23**
8. V2-D1 — **DONE — USER-APPROVED/PUSHED**; V2-D2 **DONE - STAGING PASSED**; V2-D3 **DONE - STAGING PASSED**; V2-D4 **DONE - STAGING PASSED**; V2-D5 **DONE - STAGING PASSED**; V2-D6 **DONE - STAGING PASSED 2026-12-11**
9. V2-P10 - **DONE - STAGING PASSED 2026-12-11** (`a6a5bb5`)
10. Post-P10 Turnstile/Today chores - **DONE - STAGING PASSED 2026-12-11** (`be1522d`)
11. V2-P11 - **DONE - STAGING ACCEPTED 2026-12-12; IPHONE UNAVAILABLE**
12. V2-P12 - **DONE - PRODUCTION ACCEPTED, USER-CONFIRMED 2026-12-15**
13. V2-P13 - **DONE - READY FOR FREEZE**
14. V2-P14 - **DONE - COMPLETE / FROZEN**

## Historical intended action

Stop after the approved freeze publication and main synchronization. No next implementation phase, tag or further work is authorized; the publication PR/commit history records completion without changing the frozen runtime scope.

## P13 supplemental evidence - 2026-12-15

- Eight migrations / twelve suites / 234 pgTAP checks pass clean disposable replay and preserved local rollback-only execution. New 23-case finite/metadata suite demonstrates before/after failures and remediation; no hosted database test or reset.
- Existing direct API suite: twelve groups passed; supplemental suite: seven groups passed, including bounded concurrency, owner collision, fake role metadata and hardened RPC inputs. Disposable users cleaned.
- History scan: 847 reachable text blobs, four nontext blobs excluded, no pattern findings; six public sensitive-path GETs all 404. Baseline 165 Node tests/build/dependency audit passed; no dependency upgrade.
- Supplied logo moved unchanged to `assets/brand/caloriecheck-logo.png`. Successful logging resets the query and focuses View today's log instead of requesting input focus. Chrome final UI journey passed sixty checkpoints / 1,080 layouts / eighteen keyboard groups; owner-reported logo/keyboard staging acceptance received 2026-12-16. Earlier four-engine evidence is retained as baseline, not relabeled a retest of these later edits.
- New constraints were initially verified locally, then explicitly approved and applied to the shared hosted backend on 2026-12-16. All eight ledger pairs match; six constraints are validated. S13-01/02 technical remediation is complete; owner post-migration normal-write acceptance was received on 2026-12-16; PR/production closeout subsequently passed. Logo/keyboard staging acceptance is complete.
- Final candidate: 165/165 Node tests, 113-module build, npm audit zero vulnerabilities, source/build scan 213 paths; 43 Markdown files / 128 local links / zero missing and whitespace check pass. Final Chrome includes 72 axe scans with zero violations. Owner authorized separate security/UI commits and branch-preview publication, then only the reviewed hosted SQL migration. Production frontend closeout was subsequently approved on 2026-12-16, conditional on all PR gates passing. P14 remains excluded. Two pre-existing reference PDFs remain excluded.

## Hosted security application - 2026-12-16

- Explicit owner authorization: compatibility preflight, dry run, apply only `20261215090000` if both pass, verify; do not merge PR #43.
- Count-only preflight: zero violations in profiles/targets/logs; dry run listed only the approved file. Published-source equality and linked project guards passed. Applied with `--linked --skip-vault --yes`, no roles/seeds/Auth config or function redeployment.
- Technical read-back at 15:30:44 Asia/Manila: all eight ledger pairs match; all six constraints present/validated; aggregate row counts, RLS, grants, policies and RPC fingerprints unchanged. Counts are not a byte-for-byte row-content comparison. No personal row values were queried/exported.
- Linked lint passed with no schema errors on a sequential retry after one temporary CLI-role authentication failure; no new credentials/provider changes. Anonymous public root/module/Auth health returned 200. `delete-account` ACTIVE v5/JWT/archive unchanged.
- PR #43 remains OPEN/DRAFT/unmerged at `449c6f5`. Public frontend stays `63c0d41`; the shared database now has the approved eighth migration. Do not reset/repair history merely to make the older main checkout match.
- Owner post-migration acceptance COMPLETE: the owner reported "Post-migration staging passed" on 2026-12-16 for the requested stable-preview normal save/edit/delete checklist. This is distinct from the accepted logo/keyboard review and is human-reported, not agent-run. The owner subsequently approved documentation publication, conditional PR merge, production verification and main synchronization; P14 remains not started.
- Detailed evidence is ignored under `.vercel/p13-review/hosted-security-*`; reviewed summaries are in `SECURITY_AUDIT.md` and `SECURITY_TEST_REPORT.md`. Documentation updates remain local for review; no new commit/push or merge was requested by this migration-only authorization.

Documentation reconciliation (verified 2026-12-11; committed as `91e8492` on 2026-12-12): all 38 pre-existing repository Markdown documents inspected; current plan/status/roadmap/security handoffs reconciled and historical evidence retained. New P11 evidence is in [V2_P11_ACCESSIBILITY_VERIFICATION.md](../releases/V2_P11_ACCESSIBILITY_VERIFICATION.md).

## P13 closeout authorization - 2026-12-16

The owner explicitly approved committing/pushing the reviewed documentation, verifying every PR #43 check at the new head, merging only if all gates pass, verifying production and synchronizing main. This supersedes the earlier migration-only prohibition on merging PR #43. Execution remains pending at this record; do not declare P13 DONE until production verification passes. Stop before V2-P14; no freeze, catalog expansion, new staging project or PWA is authorized.

## P13 production closeout COMPLETE - 2026-12-16

P13 closeout passed on 2026-12-16. PR #43 merged as `2832ba460034d8d66fcb5b477e69fb9e85abcc8b` after all five checks passed at `75dd52f` and no unresolved review threads remained. READY Production `dpl_9m9P1nFuzmUBVNpc3rZu7gdgBy5v` serves both public aliases at that exact main source; post-merge Security CI/CodeQL and read-only production checks passed. The eight-migration hosted schema and owner-reported staging acceptance remain verified within their recorded scope. See [P13 closeout evidence](../security/V2_P13_CLOSEOUT.md). P14 remains NOT STARTED; V2 is READY FOR FREEZE, not frozen.

Earlier pending/authorization-only statements in the dated application notes above describe the sequence at that time; this completion record and `V2_P13_CLOSEOUT.md` control the current state. No new production database or provider change occurred during this closeout.

## V2-P14 COMPLETE / FROZEN - 2026-12-16

Version 2 COMPLETE / FROZEN on 2026-12-16. PR #44 merged as `e18bb35902b40f7aac7c609939dffe6486c45816` after five exact-head checks passed. That exact source is verified on READY Production `dpl_GK5KWrLq7M37cwbh5GU4NiTxh8kd` at both public addresses; main Security CI/CodeQL and fresh local checks pass. V2-P14 is DONE; the owner approved freeze documentation publication through the checked PR workflow on 2026-12-16. No tag or later implementation is authorized. See [freeze record](../releases/V2_P14_FREEZE.md). No next implementation phase is assigned. Fresh local check: 165/165 tests, zero failed/skipped; 113-module build; dependency audit zero vulnerabilities; credential-pattern scan 214 tracked/build files. Earlier dated statements that P14 was unstarted are historical. This record and `V2_P14_FREEZE.md` control the current status. No application code, dataset, provider or private data changed.

</details>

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

READY FOR PUBLICATION REVIEW: owner reported "it's working" and explicitly approved maintenance branch creation, two separate commits and staging-only push. Do not infer an itemized laptop-off/recipient-folder result or request repeated successful tests. SPF/DKIM/DMARC PASS and Gmail's similarity-based Spam explanation are recorded. Owner chose to retain free Gmail; no provider/domain switch is authorized. A laptop-off phone test and production acceptance are separate human checks. [Incident findings, implemented fix and exact provider gates](../security/AUTH_EMAIL_DELIVERY_INCIDENT.md) control this priority task. F7 acceptance stays recorded; F8 remains NOT STARTED.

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
