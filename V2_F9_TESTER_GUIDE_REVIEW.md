# V2-F9 - Public tester guide review

Date: 2026-12-22 (Asia/Manila).
Status: DONE / PUBLICATION VERIFIED - 2026-12-22. Owner staging accepted; approved publication/production/default-branch verification and main synchronization complete. Redesign NOT STARTED.

## Authority and deliverable

The owner approved preparing/verifying F9 locally and updating the trackers, then stopping for review before committing/pushing. No branch creation/switch, staging/publication, community invitation, redesign, backend or data change is authorized. Work remains on main; existing F8 post-release notes and user reference moves/uploads are preserved.

The public-facing deliverable is the **Public tester quick start** near the top of [README.md](README.md). Following owner feedback on 2026-12-22, it now opens with six simple steps: open, register/verify, navigate, report bugs, analyze/request foods, and check logged entries. Direct app/bug/food links are included. Existing detailed guidance is retained in an optional collapsed section. Further substantive guide updates wait until the remaining work is finished; no new feature is implied by this wording revision. The optional notes contain:

- Canonical app URL and account-access/email troubleshooting, without requiring developer infrastructure.
- Current 84-food scope, published recipe labels, food-specific mass/volume/count units, missing-nutrient interpretation and unsupported mixed munggo recipe.
- A short own-account phone/desktop checklist with expected outcomes for onboarding, analysis, explicit logging, corrections, daily/weekly history, Settings, reload/logout and accessibility.
- Ten reproducible calculator examples, including ambiguity, missing amount, unsupported units and invalid input.
- Optional controlled recovery/disposable deletion boundaries; no repeated automatic emails or mandatory deletion of a real account.
- Food/bug/contribution/private-security routes, required report fields, privacy guidance and truthful email-draft/copy behavior.
- A clear functional/usability scope and no authorization for attacks against production, the shared Preview backend or providers.

README's stale current 76/81-food statements, unsupported-Shanghai statement and old current-deployment reference were reconciled. Historical V1 and dated release evidence remain historical; no old test result is presented as a new F9 pass. The guide describes today's released interface, not the deferred redesign. It must be refreshed after that redesign before broad sharing.

## Verification and limitations

Local results: catalog validation passed at 84 records; all ten documented engine examples and six unavailable RecipeTin nutrients were verified. Existing issue/private-report destinations were checked against repository configuration. The focused catalog/matching, Shanghai estimate, weekly-summary and auth-foundation suites passed 263 tests, zero failures/skips. Local Markdown targets, synchronized final tracker sections and diff/scope checks were checked before handoff. Build, full-suite/dependency/security scans and hosted PR gates were not rerun for this prose-only scope. This phase does not perform new hosted login, signup, mail delivery, browser/device, deletion or security testing. Example engine calculations do not demonstrate a new real-user journey. No screenshots or new nutrition values are created.

## Remaining work, in recommended order

1. **F9 ongoing:** finish local verification and owner review of the guide. Then obtain explicit approval for a maintenance branch, separate pending F8 closeout/F9 documentation commits and staging-only publication. F9 staging/PR review and a separately authorized main publication remain gates; no publication is automatic.
2. **Redesign scope approval:** after F9 preparation/publication, approve the four-tab brief and its own proposed `feature/mobile-ui-redesign` branch. Reconcile the actual nested reference paths, protect private references from Git/build/serving, and preserve current user work. These are preparations, not new app features.
3. **Redesign implementation/review:** shared shell/header and Light/Dark/System, Today hierarchy, Analyze/recents, Week bars and Settings sheets/draft-review behavior; preserve all existing nutrition/auth/history contracts. Review locally or through separately approved staging publication, then separately approve production release and verify it. The earlier Today hero/header request belongs within this scope. Edit food/Back must be explicitly included if desired; it is not assumed implemented.
4. **Guide refresh:** revise F9 screenshots-free instructions/labels and expected states to match the released redesigned UI. Obtain review/publication approval before inviting a broad audience.
5. **F10 community sharing:** owner approves the audience, invitation and ordinary functional/usability scope, then shares the canonical URL. No automatic messages are sent by the agent. Active penetration testing requires separate targets/limits/authorization and isolated infrastructure first.
6. **Feedback triage:** reproduce and prioritize bugs, sanitize public reports, review fixes, and repeat staging/production gates. Review new food requests in bounded evidence-backed batches; there is no promise to add every food or a finite endpoint for all future requests.

### Separately pending product requests - require scope/priority approval

These are not additional prerequisites for finishing F9 or F10, and their order has not been approved:

- **Custom kcal/day target:** currently absent; review safeguards, labeling, server validation, effective history and return-to-calculated behavior before implementation.
- **Edit food/Back beside Calculate Nutrition:** pending amount-entry recovery action; preserve query/focus and confirm its scope within or outside the redesign.
- **Dedicated confirmation-success screen with return-to-login (NOT IMPLEMENTED; owner reconfirmed 2026-12-22):** desired journey is valid email confirmation -> Account confirmed -> Return to login -> manually enter credentials, without automatic entry to the private app. Current verification/login work and callbacks can authenticate directly. Review/test actual callback-session transitions, existing-session impact, expired links and separation from recovery; changing only the displayed route does not establish signed-out state. This is a separate proposed auth-UX scope, not an email-delivery failure or implementation approval.
- **Breakfast/lunch/dinner grouping and direct past-date entry:** meal categories and choosing a past date before a new Analyze save remain separate proposals. Existing log editing already supports permitted date/time corrections; do not describe all past-date support as absent.
- **Additional household units and simple/Advanced consistency:** the existing paths use food-specific supported metadata. Broader pieces/cups/servings need per-food evidence and cross-mode verification, not a universal conversion. Shanghai native counts have already shipped.
- **Exact kalabasa-shrimp-okra munggo and additional foods:** current ingredient/reference records are not the exact combined recipe. Complete recipe evidence and a separately reviewed estimation scope remain necessary. Future source corrections/additions go through F8 rules.
- **Home-screen install experience/PWA:** favicon/logo is already shipped. Installation metadata, standalone launch and any offline behavior need their own approved scope; no PWA/service worker is implemented by F9 or this redesign brief.
- **Physical-device/accessibility coverage (PARTIAL):** owner reports an actual user is using the app on an iPhone (2026-12-22). Model, iOS/browser and individual test outcomes were not supplied. Real iPhone usage is owner-confirmed; a complete iPhone/Safari flow/accessibility checklist remains unverified. Do not turn this report or automated WebKit into exhaustive device acceptance.
- **Operational/security follow-ups:** separate hosted staging remains deferred; any future active community security campaign needs isolated authorized targets. Continue ordinary dependency/provider/quota monitoring. The previous security audit and V2 freeze are completed records, not newly pending entire phases. Retained free Gmail has delivery/Spam limitations; no universal Inbox guarantee is promised.

The original Version 2 is already frozen. This post-freeze flow does not automatically start a new version or require claiming another freeze milestone. Any later version or release/freeze scope needs explicit agreement.

## Owner review and next approval

Read [README.md](README.md), especially the new quick start and the example/feedback tables. Confirm the scope and wording reflect the testers you intend to invite. No hosted test or account action is required to review these local Markdown changes.

Suggested next approval after review:

> Approve F9 locally. Create the maintenance branch while preserving existing work, commit F8 closeout and F9 documentation separately, exclude private references, and push for staging/PR review only. Do not merge, deploy production or start the redesign.

Suggested F9 commit message: `Document public tester workflow and reporting guide`.

## Local approval and staging-publication authority - 2026-12-22

The owner approved F9 locally and authorized creation of the maintenance branch, separate F8 closeout/F9 documentation commits, exclusion of private references and push for staging/PR review only. Branch `maintenance/f8-closeout-f9-guide` was created from synchronized main `bd98b8f`; F8 closeout is isolated in `6e6a0d0`. Existing user reference moves/uploads remain untouched. Earlier local-only instructions above describe the previous checkpoint. No merge, production deployment or redesign implementation is authorized.

### Owner staging/PR review

1. Open the draft PR supplied in the handoff and view README on its branch. Confirm the first section is six simple numbered steps with direct app, bug-report and food-request links, and that detailed notes are optional/collapsed.
2. Check the reporting links and food-request wording; avoid submitting real test issues or emails. Confirm the guide describes the currently released interface and does not imply that pending confirmation UX, dark mode, custom targets or PWA features have shipped.
3. The existing protected stable Preview URL will be supplied after technical checks. Use existing Vercel Preview access and your own CalorieCheck account if you choose to smoke-test it. No UI changes are expected; README is reviewed on GitHub, not as a new app screen.
4. Report `F9 staging passed` or exact wording/link/behavior issues. Staging acceptance does not authorize a production merge.

After staging passes, separately approve acceptance-document commit/push, marking the draft PR ready, fresh exact-head/review gates, conditional normal merge, default-branch README/production verification and main synchronization. Stop before the redesign, which needs its own scope/branch authorization. Refresh the guide after that approved redesign before broad F10 sharing.

### Fresh pre-push verification - 2026-12-22

`npm.cmd run check` passed: 84-food validation, 555 Node tests (zero failures/skips), production build, zero dependency vulnerabilities and credential scan across 310 tracked/build files. All ten guide examples, six quick-start steps, balanced optional details, 146 local Markdown links, identical final tracker sections and diff/scope checks passed. Runtime/data/backend/tests/workflows are unchanged. Hosted PR/Preview checks follow publication; no new hosted acceptance is inferred.

## Technical staging handoff - 2026-12-22

Separate F8 closeout `6e6a0d0` and F9 `b3dab03` commits were pushed to `maintenance/f8-closeout-f9-guide`. [PR #61](https://github.com/Reniel-Relearn/calorie-calculator/pull/61) is OPEN/draft. All five checks passed at exact implementation head `b3dab0351c9c3056d9516bf872cda1968f2d1ad9`. READY Preview `dpl_6XrkTu6pqFUAMmSy5sbsm7ZBFGVH` passed staging environment/84-food/dataset checks, unchanged public service configuration, eight security headers and protected stable-alias/content verification. Production aliases and main remain at `bd98b8f`; no production deployment or hosted account/backend/provider change occurred.

Review README on the PR branch, then optionally smoke-test the unchanged app:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

Private reference uploads and user reference moves remain unstaged. Detailed evidence is retained in ignored `.vercel/f9-publication/staging-verification.json`. The final documentation-only handoff receives fresh exact-head checks/Preview verification before delivery; final source/check links belong in PR #61. No physical-device/signed-in acceptance is inferred. Owner staging acceptance is PENDING; no merge/production release or redesign is authorized.

## F9 owner staging acceptance - 2026-12-22

Owner reported F9 staging passed for final handoff e06373756cda594e1112a9fbd28cb900e9dd057b and READY protected Preview dpl_C4zApFAQKzoNmpXhQbcpGHwStQVe in draft PR #61. All five exact-head checks and stable-alias/content/configuration verification had passed before handoff. This records owner acceptance of the supplied guide/unchanged-app checklist; no additional device, individual result or new agent-run hosted test is inferred.

F9 is OWNER STAGING ACCEPTED, not DONE or main-published. Acceptance notes remain local/uncommitted. Production publication requires separate explicit approval, fresh gates and post-merge/default-branch verification. No commit/push, merge, deployment, redesign or F10 action is authorized by this acceptance. See V2_F9_TESTER_GUIDE_REVIEW.md.

## F9 publication authority - 2026-12-22

The owner explicitly approved acceptance-document commit/push, marking PR #61 ready, rechecking all exact-head/review/Preview gates, merging only if they pass, verifying production and default-branch README, synchronizing main and stopping before the redesign. This supersedes the staging-only limits for this bounded documentation publication. Execution and post-merge verification are pending at this entry; no successful merge is inferred. No runtime, backend, provider, food-data, redesign or F10 invitation change is authorized.

## F9 publication and final verification - 2026-12-22

Acceptance commit 8d14b63 passed all five exact-head checks, branch/review rules, zero unresolved threads and exact-source READY Preview/runtime comparison. Owner-authorized normal PR #61 merge completed as c80c2050d2c4fff6fefc0543b3d7a08ec69c7897. READY Production dpl_GvKnVsAwH8gHi9toGkuTrGiFiquR serves that exact main source at both retained public aliases. Canonical/old-domain redirect, tokenless callback entry pages, eight security headers, unchanged logo/public service configuration, all 84 foods and runtime equivalence beyond declared build metadata/native-form flags passed read-only verification.

Default-branch README matches the reviewed bytes: six simple quick-start steps, direct feedback links and balanced optional details. CONTRIBUTING.md, the sole native PR template and F9 review are also published as reviewed. No real PR/issue was submitted; no signed-in rendering/device acceptance is inferred. Protected stable Preview and private-reference exclusions remain intact. No hosted account/email/backend/provider/data mutation occurred.

Post-merge main Security CI 50994274673 and CodeQL 50994274520 passed at the same source: 555 tests, zero failures/skips, production build, zero dependency vulnerabilities and credential scan. Merged tree equals reviewed head; local main is synchronized with origin/main. Existing user reference moves/uploads remain preserved. F9 is DONE within the approved documentation scope. Stop before the redesign and F10. These post-merge verification notes remain local/uncommitted for the next approved documentation workflow, not a direct main push.
