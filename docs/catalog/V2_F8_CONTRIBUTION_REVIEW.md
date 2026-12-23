# V2-F8 - Community contribution instructions review

Date: 2026-12-19 (Asia/Manila).
Status: DONE / PUBLICATION VERIFIED 2026-12-22. Owner staging accepted; approved merge/default-branch/production verification and main synchronization complete. F9 NOT STARTED.

## Scope and authority

The owner asked to proceed with pending work after reviewing the recommended closeout/F8/F9/redesign sequence. Shanghai's 84-food production release remains owner-accepted. Its prepared closeout documentation is still local/uncommitted; no new explicit commit/push/branch/merge authority was supplied. Independent F8 local preparation is complete without publishing the closeout or carrying out F9, F10 or the redesign.

The current branch remains `main`, with the existing uncommitted notes and user reference moves preserved. No runtime, food record, source value, test, schema, workflow, migration, provider or deployment setting changed in this phase.

## Deliverables

- [CONTRIBUTING.md](../../CONTRIBUTING.md): nontechnical request route, bounded catalog PR route, source/identity/preparation/attribution rules, seven nutrients and zero/null handling, mass/volume/count contracts, approved estimate metadata, incomplete-recipe exclusions, actual file map and maintainer-only scope boundaries.
- [.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md): scope/evidence/verification/privacy checklist. It becomes the default native PR template only after approved default-branch publication; no hosted rendering is claimed.
- [README.md](../../README.md): contribution-document discovery and truthful local/publication status. F9's complete public tester guide is not implemented by this short section.
- [V2_FOOD_CATALOG_PLAN.md](V2_FOOD_CATALOG_PLAN.md), [V2_PLAN.md](../planning/V2_PLAN.md) and [V2_STATUS.md](../planning/V2_STATUS.md): current local preparation, human review/publication gates and unchanged deferred redesign.

File guidance is explicitly advisory: GitHub still allows a contributor to propose other file changes. No path-enforcement CI or automatic importer exists. Green checks cannot certify scientific accuracy or source rights. No new source permissions or nutrition facts were inferred, and no new external research was required for this repository-specific documentation phase.

## Verification actually performed

| Check | Result / limits |
| --- | --- |
| Repository instructions, plan, catalog contracts and workflow inspection | Guide checked against actual category modules, provenance validator, count/evidence rules, package commands and current CI definitions. |
| `npm.cmd run catalog:validate` | PASS: 84 foods; `v2-recipe-demo-2026-12-19`. No catalog edits. |
| `npm.cmd test` | Initial sandbox run could not spawn child processes (`EPERM`). Retried with permitted unsandboxed execution: 555 passed, 0 failed, 0 skipped. |
| Local Markdown targets / referenced code paths / final tracker equality | Checked locally before handoff; no remote form/link or hosted rendering test is inferred. |
| `git diff --check` and working-tree scope | Checked before handoff; existing unrelated changes preserved. |

No new automated tests were added for prose. Build, dependency audit, Docker/database/browser suites and hosted PR/Preview gates were not rerun for this documentation-only scope. No screenshots, account actions, real emails or issue submissions occurred. Previous production evidence is not presented as a new F8 test run.

## Exact review and next actions

1. Review the contribution rules, especially the source/evidence requirements, permitted paths and serving/piece limitations. Review the PR checklist.
2. If approved, explicitly authorize preservation of current work and a maintenance branch, separate Shanghai closeout and F8 documentation commits, and staging-only push/PR checks. Exclude all private reference uploads; do not use blanket staging. No production merge is implied.
3. After publication checks/review and separate merge approval, verify the documents and native PR-template availability on the default branch. A documentation-only change does not require pretending there is a new UI to inspect.
4. Accept/close F8, then separately proceed with F9's full public tester guide. Keep the four-tab redesign deferred to its own approved branch before broad F10 sharing, as recommended in [the redesign review](../design/V2_MOBILE_UI_REDESIGN_REVIEW.md).

Suggested approval prompt:

> Approve F8 documentation locally. Create the maintenance branch while preserving existing work; commit the Shanghai closeout and F8 documentation separately, exclude private reference assets, and push for staging/PR review only. Do not merge or deploy production.

Suggested F8 commit message: `Document food catalog contribution and review requirements`.

## Owner approval and staging publication - 2026-12-22

The owner explicitly approved F8 locally, maintenance branch creation, separate Shanghai closeout/F8 documentation commits and push for staging/PR review only. No merge or production deployment is authorized. Branch `maintenance/shanghai-closeout-f8-docs` was created from synchronized main `9a38cc1`; Shanghai closeout is isolated in `823a952`. Existing user reference moves/uploads remain untouched and excluded from staging. The earlier local-only restrictions above describe the prior checkpoint, not the current publication authority.

### Owner staging review

1. Open the draft PR supplied in the final handoff. Confirm the changed files are documentation and the PR template only; no food facts, application code, migrations, credentials or reference PNG/PDF uploads.
2. Read CONTRIBUTING.md and .github/PULL_REQUEST_TEMPLATE.md from the PR branch. Check food request/bug/private-security routes, source/preparation rules, null/zero handling, supported serving bases, permitted files and the maintainer approval boundary. Do not send a real request or create a test PR merely to inspect the template.
3. Open the existing stable Preview URL supplied in the handoff. Vercel may require its existing Preview-access login, then CalorieCheck uses your normal account. Confirm the app still loads and existing food choices and Today/Week/Settings work. No visible redesign is expected: this candidate changes documentation only.
4. The native default PR template and the contribution link targeting main are not active until an approved merge. Review the candidate files through this PR's Files changed or branch file view; do not treat current main's missing new document as a failed candidate.
5. Report `F8 staging passed` or exact problems. Do not include passwords, private logs or confirmation/recovery links.

### After staging passes

Record acceptance, then obtain separate approval to commit/push acceptance notes, mark the draft PR ready, recheck every exact-head CI/review gate, merge only if they pass, verify production/default-branch documents and template, and synchronize main. That approval is not supplied by a staging pass alone. After final publication acceptance closes F8, obtain approval to proceed with F9. The redesign remains deferred; no F9 or F10 work starts automatically.

### Fresh pre-push verification - 2026-12-22

`npm.cmd run check` passed: 84-food validation, 555 Node tests (zero failures/skips), production build, dependency audit with zero findings and credential scan across 309 staged/tracked/build files. The exact eight-file F8 staging allowlist, local document links, final tracker equality and `git diff --check` passed. Runtime/data/backend/tests/workflows match the production baseline. Hosted PR and Preview checks follow publication; no hosted pass is claimed at this checkpoint.

### Technical staging handoff - 2026-12-22

Closeout commit `823a952` and F8 commit `7b6f976` were pushed to the approved maintenance branch. Draft [PR #60](https://github.com/Reniel-Relearn/calorie-calculator/pull/60) is OPEN/unmerged. All five checks passed at exact implementation head `7b6f976473f9c64536816cbdcb1504569d0cd893`. Its READY Preview `dpl_5GfCWTmSrwWLgZqyGrz1H1RH6VSo` passed compiled staging/84-food/dataset checks, unchanged public service configuration, eight security headers and protected stable-alias content verification. Both production aliases and main remain at `9a38cc1`; no hosted mutation or production deployment was performed.

Review using the existing configured stable URL:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

Private references and user file moves remain unstaged. The branch diff contains Markdown only; no application/data/backend/tests/workflows changed. No owner signed-in, physical-device or new visual acceptance is inferred. Detailed technical evidence is retained in ignored `.vercel/f8-publication/staging-verification.json`. This documentation-only handoff receives fresh exact-head checks/Preview verification before delivery; the final head and evidence are recorded in PR #60. Owner staging acceptance is the next gate, not F9 or production release.

## Owner staging acceptance and publication authority - 2026-12-22

The owner reported `F8 staging passed` for final staging head `4bf88980d6883d38ab67466351d494cbe9c10163`, READY protected Preview `dpl_6SMyXNcWpUjb6Z9gpYWs6MkG2tNC` and draft PR #60. All five exact-head checks and stable-alias/content/configuration verification passed before handoff. This is owner-reported acceptance of the supplied documentation/unchanged-app review, not evidence of additional devices or agent-run signed-in testing.

The owner explicitly approved committing/pushing acceptance notes, marking PR #60 ready, rechecking every gate, merging only if they pass, verifying production/default-branch documents and the PR template, synchronizing main and stopping before F9. This supersedes the staging-only release limit for this bounded publication. No backend, provider, runtime, food-data, F9 or redesign change is authorized. Execution and post-merge verification are pending at this entry; no successful merge is inferred.

## F8 publication and final verification - 2026-12-22

Acceptance commit 94914c8 passed all five exact-head checks, normal review/branch rules, zero unresolved threads and the exact-source READY Preview/runtime comparison. Owner-authorized PR #60 merged without bypass as bd98b8f5282f5995e11b116121e69fa3a1aab023. READY Production dpl_CFoSmq5VvJT1KE4NPaVyp1EksT77 serves that exact main source at both retained public aliases. Canonical/old-domain redirect, tokenless callback entry pages, eight security headers, unchanged logo/public service configuration, all 84 foods and runtime equivalence beyond declared build metadata/native-form flags passed read-only verification.

CONTRIBUTING.md, README.md, F8 review and the sole .github/PULL_REQUEST_TEMPLATE.md were read from main and match the reviewed bytes. Native template publication/default path is verified; no real new PR form was submitted or signed-in template rendering exercised. Preview protection/stable alias remain intact and private reference uploads were excluded. No account/email/provider/backend/data mutation occurred.

Post-merge main Security CI 50978201079 and CodeQL 50978201197 passed at the same source: 555 tests, zero failures/skips, build, zero dependency vulnerabilities and credential scan. Merged tree equals reviewed head; local main is synchronized with origin/main. User reference moves/uploads remain preserved. F8 is DONE within the approved documentation scope; F9 NOT STARTED. These post-merge verification notes are local/uncommitted for the next approved documentation workflow, not a direct main push.

Next phase: F9 public tester-guide preparation only after separate owner authorization. No new human provider/account action is required for this completed publication.
