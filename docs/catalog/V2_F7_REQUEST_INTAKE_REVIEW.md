# V2-F7 - Food-request and issue intake review

**Date:** 2026-12-17 (Asia/Manila).
**Status:** DONE / OWNER-ACCEPTED 2026-12-17. Owner reported "F7 production checks passed" for the final public/native-form checklist at released main 624a60c. Technical checks and main synchronization passed. Verification/acceptance documentation is local and uncommitted pending publication approval. F8 NOT STARTED.
**Branch:** `feature/v2-f7-food-requests`, from synchronized main `7b37486` (F6 DONE / owner-accepted; PR #49 merged).

## Implemented scope

- Food not found retains Edit Search and offers Request this food. The request opens inside Analyze, without a new destination, timed search reset or forced keyboard opening.
- An editable food/preparation seed uses the parsed food fields only, excluding raw query, quantity, account/profile/history/session information. A shortened seed is disclosed. Optional brand/variant, source/product URL and food context do not require guessed nutrients.
- Explicit privacy review precedes Prepare request. Field-level errors cover required food/consent, types, lengths, control/header injection, malformed Unicode and HTTP(S) source URLs without embedded credentials.
- Preparation produces reviewable details, a fixed-recipient email draft, and a fixed-repository GitHub alternative. Nothing sends automatically. Draft-request wording cannot confirm delivery. Clipboard success is acknowledged only after resolution; manual selection fallback remains available on denial/missing clipboard.
- Both copy buttons share the same outlined design and size. The activated button shows Copying… while pending and Copied with semantic success styling only after the clipboard resolves. It returns to its original label after two seconds; a repeat success renews its timer. Each live-region message identifies request details or email address. Pending repeat activations are suppressed without removing keyboard focus; failed/missing clipboard support returns to the original label and manual-selection guidance. Edits/cancel/reset clear feedback and timers, and stale completions are ignored.
- Editing invalidates the prepared links/details; cancel, new analysis and calculator/session initialization clear the draft. A late clipboard result cannot restore cleared feedback. No new storage, API, email service, analytics or failed-search collection.
- Settings includes a public bug-report action and private security-report alternative. Duplicate, privacy and source-review guidance accompanies intake.
- JSON-compatible YAML files define native GitHub food-request and bug-report forms plus private-security/duplicate links. They use standard YAML-compatible JSON to allow parsing/structural regression checks with built-in Node, without adding a dependency.
- Browser draft URLs have a conservative 2,000-character budget. Longer encodings retain full copyable details instead of silent truncation. This is a compatibility fallback, not a universal provider limit.

### Request states and lifecycle

`CLOSED -> EDITING -> VALIDATION ERROR or READY -> EMAIL/GITHUB DRAFT REQUESTED or COPIED/MANUAL COPY`.

Any edit returns to EDITING and removes the old links; cancel/new search/session reset returns to CLOSED. These are local component states under the existing NOT_FOUND state; all seven calculator states remain unchanged. There is no server submission, pending-send spinner or delivery-success state to imply a message was received.

### Staging versus native GitHub forms

GitHub templates become available from the default branch. Preview therefore opens a normal prefilled issue draft while the templates remain unmerged. The production build selects the matching native food/bug template only after the separately approved F7 release, with allowlisted field IDs. No labels, assignees or permissions are automatically assigned. GitHub Issues is enabled; main is the default branch, confirmed read-only.

Local tests verify file structure, draft encoding and production-form URL selection. They do **not** verify GitHub's hosted rendering of an unmerged template. That is a post-merge gate; do not merge merely to test during staging. Both email and GitHub require the user to review and submit externally.

## Verification and limitations

- Baseline before F7: 502 tests passed, zero failed/skipped; 76-food validation, 126-module build, audit zero vulnerabilities and credential-pattern scan passed.
- Final candidate project check: **518 tests passed, zero failed/skipped; 76-food validation passed; 129-module build passed; audit zero vulnerabilities; credential-pattern scan passed for 261 tracked/build paths**.
- Focused request tests cover field bounds/consent, private-field exclusion, fixed destinations, delimiter/header injection, Unicode, source schemes/credentials, literal Markdown treatment, long-link fallback, production template selection and issue-form structure.
- Real local calculator/controller/request UI: Chrome 159.0.8154.60, Edge 159.0.4402.55, Firefox 162.0 and WebKit 27.2; each passed 320/390/768/1280-pixel cases. Request validation/editing/preview, keyboard focus, draft/copy/manual fallback, late copy after reset, hostile text, cancel/Edit Search and original match/banana behavior passed. Zero external requests, page errors, overflow or axe violations; no incomplete request axe rules were reported. Clipboard and authenticated-shell visibility are synthetic fixtures, not a real login/device/mail-app test.
- An initial browser harness run retained its deliberately pending clipboard fixture between viewport cases; the fixture was reset per case and the full four-engine run subsequently passed. No application test expectation was weakened to conceal a failure.
- Four additional Chrome cases exercise the production native-form URL branch locally; draft navigation is intercepted. Four existing catalog-browser cases also passed serving/matching/null/context controls; axe has no violations, with its existing incomplete color-contrast review at 320/390 pixels retained.
- No database, migration, RLS/RPC, nutrition values, target logic, SMTP, Turnstile configuration, Auth origin or production alias change. Existing controller/service tests run in the project check; no new hosted account/email/data mutation is performed by automation.
- Pattern scanning and automated axe are bounded checks, not exhaustive security/accessibility claims. Owner staging acceptance is recorded below; automated checks do not establish additional physical-device, screen-reader or native mail-client coverage.

Ignored evidence: `.vercel/f7-review/check.log`, browser reports/screenshots and publication/provider metadata. Unsafe reference PDFs/screenshots and credentials stay excluded from commits and build inputs.

## Copy-button revision - owner review and staging-only approval

The owner reported the initial F7 staging functionality worked at `0d0266c`, then requested consistent Copy request details / Copy email address designs and direct Copied feedback. The behavior was reproduced locally: the first button was outlined, the second text-only, and only a shared message changed after successful copying. No implementation was changed during that review.

The owner subsequently approved implementation, verification, commit/push and staging publication of the copy-button revision only. This does not authorize production merge or complete final acceptance of the revised candidate. PR #50 remains draft/unmerged; F8 remains NOT STARTED.

**Revision verification:** 518 tests passed, zero failed/skipped; 76-food validation, 129-module build, audit zero vulnerabilities and 261-path tracked/build credential-pattern scan passed. The final Chrome/Edge/Firefox/WebKit matrix passed all 16 viewport cases, including matching idle/success styles and dimensions, per-button states/accessibility names, renewed live-region updates, repeated copy/timer expiry, denied/missing clipboard, duplicate pending guard and edit/cancel/session-reset cleanup. Zero external requests, page errors, overflow or automated axe violations. Initial harness assumptions about subpixel geometry and mouse focus were corrected to a 0.01 CSS-pixel comparison and explicit keyboard activation; the final matrix passed without weakening the intended behavior. These remain local synthetic clipboard/shell checks, not physical screen-reader or native phone-clipboard acceptance. Evidence: .vercel/f7-review/copy-revision-browser-report.json and copy-revision-check.log.

## F7 owner staging acceptance - 2026-12-17

The owner reported "F7 staging passed" for revised candidate 06f4beb4b4066deb72633c8ea748f2981c1566a2 at the existing stable Preview. This records human acceptance of the supplied staging checklist and copy-button revision; no additional device coverage, real email/issue submission or physical assistive-technology test is inferred. Recorded local verification passed 518 tests and the 16-case Chrome/Edge/Firefox/WebKit matrix; all five PR #50 checks passed at that source. F7 is STAGING OWNER-ACCEPTED, not DONE. PR #50 remains draft/unmerged, and production release still requires explicit approval. Native GitHub food/bug form rendering and prefill remain a post-merge release gate, followed by owner public acceptance. No F8 work is authorized.

### Focused owner re-review - accepted checklist retained for reference

1. At the same stable Preview below, submit `100g boiled latundan`, open Request this food, confirm privacy and prepare the request.
2. Confirm both copy buttons have matching outlines, widths, heights and spacing.
3. Copy request details: the button should show Copied after success, then restore Copy request details after about two seconds. Paste into your own temporary note to confirm the intended text.
4. Copy the email address and paste it: confirm `support.caloriecheck@gmail.com`, the same Copied state and restored label. Repeat either copy before its feedback expires; the latest successful copy should restart the two-second interval.
5. Edit a field or cancel while Copied is showing: feedback should clear. Copying should retain button focus rather than intentionally opening an editable field. If your browser denies copying, expect manual-copy guidance, not Copied; automated denied/missing-API cases are separately verified locally.
6. Report **F7 staging passed** or describe a failing step. No email or GitHub issue needs to be sent, and the previously accepted initial flows need not be repeated solely for this copy-button revision.

## Original staging checklist - retained for reference

Use the existing stable review address after the verified handoff:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

1. Sign into Vercel if prompted, then CalorieCheck with your existing account. Preview shares the live backend; use controlled/synthetic examples.
2. In Analyze, submit `100g boiled latundan`. Confirm Food not found, Edit Search and Request this food.
3. Open Request this food. Confirm the food is editable and preparation is boiled; no automatic keyboard opening is required. Try Prepare request before checking the privacy box and with an empty food name: errors should be clear and no delivery action should appear.
4. Enter food/preparation, optional product/source details and tick the privacy box. Prepare request. Review exactly what will be shared; no account/profile/history data should be attached.
5. Tap Open email draft. If a mail app opens, confirm recipient `support.caloriecheck@gmail.com`, subject and details, then **discard the draft without sending**. If no mail app opens, use Copy request details/Copy email address or manually select the text. The app must never claim delivery.
6. Open the GitHub alternative. Confirm the fixed repository, draft contents and public/sign-in explanation. **Do not submit an issue for this review**. A normal draft rather than the unmerged native form is intentional in staging.
7. Return, edit a field and confirm prepared links disappear until prepared again. Cancel request; open it again, then use Edit Search. Verify a supported food such as `100g boiled egg` and broad `banana` still behave correctly.
8. In Settings, open Report a bug on GitHub. Confirm the draft asks for reproduction/expected/actual/device details without attaching private data. Return without submitting.
9. Check phone and desktop layout, text wrapping, focus and scrolling. In particular, on the Realme/Bing setup check that request open/prepare and normal food logging do not unexpectedly summon the keyboard.
10. Report **F7 staging passed**, or identify a failing step. No real request email/issue submission is required.

## F7 production release authorization - 2026-12-17

The owner explicitly approved committing/pushing staging acceptance documentation, marking PR #50 ready, rechecking every exact-head PR/review gate, merging only if all pass, verifying production and native GitHub forms, synchronizing main and stopping before F8. This supersedes the staging-only publication restriction for F7. Execution and final owner public acceptance remain pending at this record; no successful merge/deployment is inferred. No database/provider change, automatic email/issue submission or F8 work is authorized.

## F7 historical merge blocker - resolved by owner merge, 2026-12-17

Acceptance/authorization documentation was committed and pushed as 6b5eb64965922755d80c05a15d5d553da9f71418, and PR #50 was marked ready. All five exact-head checks, main branch/review rules, zero unresolved threads, the 21-file scope, clean tracked tree and unchanged production passed. Automatic approval review rejected both the combined gate/merge command and the subsequent direct SHA-locked merge, stating that it could not establish trusted current authorization for a production-impacting merge despite the owner's explicit release approval. No alternative merge/API/deployment route was attempted. At that checkpoint PR #50 remained OPEN/ready and production remained at main 7b37486. The owner subsequently completed the normal merge; the production verification record below supersedes this blocker.

**Historical human action (completed by owner):** Open https://github.com/Reniel-Relearn/calorie-calculator/pull/50, confirm the latest checks pass and the branch is up to date, click Merge pull request, then Confirm merge. Do not use any bypass/override or close the PR. If GitHub reports a blocking check or merge conflict, report it instead. After GitHub shows Merged, report "PR #50 merged; resume F7 production verification." The existing release approval still applies to the remaining verification/main synchronization; F8 is not authorized.

## F7 production verification - 2026-12-17

The owner reported completing the normal GitHub merge; read-only PR metadata confirms PR #50 MERGED at 624a60c3a07340514b47b55c3bd3ed222b6fe13c from reviewed head 8de302b. The earlier automatic-approval merge blocker is resolved by the owner action. READY Production dpl_5MnuBAYrPxVapxkowyK7DRLXr2AR serves that exact main source at both public aliases. Three old-root/query redirect cases, sixteen legacy callback-query exceptions, two canonical callback pages, same-origin legacy modules/CSS/logo, canonical metadata and all eight security headers passed. The unchanged 76-food dataset and Supabase/Turnstile public service configuration, anonymous Auth-health 200 and retained protected stable Preview passed. No hosted data, provider settings, real emails or issues were changed by verification.

The strict deployed-bundle comparison initially detected the intended environment-dependent native-form selection. Inspection found exactly two false-to-true useIssueForms flags (bug report and food request) between accepted Preview and production. The corrected verifier requires precisely those two approved changes plus declared build-environment differences; all other normalized runtime bytes match. Main Security CI run 50075271793 passed 518 tests, zero failures/skips, 129-module build and audit zero vulnerabilities; CodeQL run 50075272233 passed at the same merge source. Local main was fast-forwarded to 624a60c and matches origin/main.

All three native issue-form/configuration files were read from main and match the reviewed bytes; required privacy checks and private-report configuration are present. Private vulnerability reporting is enabled. Generated food-field/template links and all four food/bug/chooser/private-report login handoffs preserve their destination. Actual signed-in GitHub form rendering/prefill remains UNVERIFIED: unauthenticated requests redirect to GitHub login, and the empty GraphQL issueTemplates list is not used as evidence of form availability or absence. Owner final public acceptance is required before F7 DONE. F8-F10 remain NOT STARTED. Evidence is retained under ignored .vercel/f7-review/release-production-verification.json, native-form-publication-verification.json and production-ci-summary.json; no credentials are included in these tracked notes.

## Final owner public checklist - accepted; retained for reference

Use https://caloriecheck.vercel.app/ and sign into GitHub in the same browser when prompted. Use synthetic food information; discard drafts without sending or submitting.

1. Sign into CalorieCheck with your existing account; confirm Today/profile/history still appear as expected.
2. Analyze `100g boiled latundan`, open Request this food, review/edit the food/preparation and any synthetic optional fields, confirm privacy and prepare the request. Confirm both matching copy buttons show Copied only after copying and paste the expected details/address into a temporary note. Open the email draft if available, check the support recipient, then discard it.
3. Open the GitHub alternative. After GitHub login, confirm the native **Food request** form appears with separate fields (not a generic blank editor or template error), and food/preparation/optional values match your request. The required privacy/duplicate checkbox should remain for your review. Do not submit.
4. In Settings, open Report a bug on GitHub. Confirm the native **Bug report** form contains Affected screen, Steps to reproduce, Expected result, Actual result, Phone/computer and browser, and the privacy/duplicate checkbox. Close without submitting.
5. Open https://github.com/Reniel-Relearn/calorie-calculator/issues/new/choose while signed into GitHub. Confirm Food request, Bug report, Search existing issues and the private security-report link are available. Do not create a security report for this check.
6. Return to Analyze, cancel/edit the request and confirm `100g boiled egg` and broad `banana` still produce their supported result/choices. Confirm no request has inserted a new food automatically. Report **F7 production checks passed**, or the exact failing step.

The owner subsequently reported "F7 production checks passed", accepting this checklist; see the final acceptance record below. F8 implementation requires separate approval. These notes remain local/uncommitted pending documentation publication approval.

## F7 final owner production acceptance - 2026-12-17

The owner reported "F7 production checks passed" for the supplied final public checklist at https://caloriecheck.vercel.app/ on released main 624a60c3a07340514b47b55c3bd3ed222b6fe13c. This closes the owner gate for existing-account/core-flow checks, request/copy/email-draft behavior, signed-in native Food request rendering/prefill, native Bug report rendering and chooser/private-security links. These are human-reported checklist results, not agent-run authenticated browser tests. No additional device/browser coverage, actual email/issue submission or penetration test is inferred. Recorded technical production verification, main Security CI (518 passed, zero failures/skips), CodeQL and local main synchronization remain the release evidence.

V2-F7 is DONE / OWNER-ACCEPTED within the reviewed scope. No F7 functional or review blocker remains. Verification/acceptance documentation is local and uncommitted; its checked documentation publication requires separate branch/commit/push/PR approval. F8 contribution instructions, F9 tester preparation and F10 sharing remain NOT STARTED and require separate phase approval. This acceptance does not authorize a new branch, commit, push, merge, deployment or F8 implementation.

## Release boundary and final acceptance

Owner production release approval is recorded above. Reconcile acceptance docs and recheck every exact-head PR/review gate; merge only if all pass. Post-release: verify both public addresses retain F6 behavior, canonical core flows remain available, native food/bug forms render from main with expected field prefill and private-report link, then obtain bounded owner public acceptance. Do not create a real public issue or send email automatically.

F8 contribution documentation, F9 public tester guide and F10 community sharing remain NOT STARTED and separately gated. Request intake never publishes food values or authorizes penetration testing.

## Changed-file map

- `index.html`, `css/food-requests.css`: inline request/review/fallback UI and Settings help, existing mobile design tokens.
- `js/app.js`, `js/ui.js`: pass parsed unmatched food into the separated request view and reset it with the existing lifecycle.
- `js/food-requests/request-links.js`, `request-view.js`: pure bounded draft construction and local DOM/clipboard interaction.
- `.github/ISSUE_TEMPLATE/food_request.yml`, `bug_report.yml`, `config.yml`: public intake forms and private-report links, no privileged workflow.
- `tests/food-requests.test.js`, `tests/integration/food-requests-browser.mjs`: security/lifecycle/destination and real local UI regression checks.
- `README.md`, `SECURITY.md`, `TESTING.md`, current V2 plan/status/spec/decisions/research and this report: scope, evidence, limitations and owner gates. No F8/F9 implementation.
