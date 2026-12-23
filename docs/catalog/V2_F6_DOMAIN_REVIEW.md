# V2-F6 - Canonical domain correction

**Date:** 2026-12-17 (Asia/Manila).

**Status:** DONE / OWNER-ACCEPTED 2026-12-17. PR #48 production/edge verification and owner final public acceptance passed. PR #49 documentation closeout merge and main synchronization are authorized after fresh gates. F7 NOT STARTED.

**Authority:** Owner reported Catalog production smoke passed, approved PR #46 closeout merge after fresh gates, and authorized domain correction preparation for review. Owner subsequently approved F6 commit/push for staging review only on 2026-12-17. The owner subsequently approved production release; PR #48 merged as 84da452 after fresh gates and actual production checks passed. No provider configuration change occurred. Request intake and later phases remain unstarted.

## Completed baseline and actual inspection

- PR #46 synchronized with favicon main f31ed29; acceptance documentation fd2802f passed all five current-head checks, effective branch rules and resolved-thread checks. Merged without bypass as `97deb1acc39d01891b88adc52ce2439f9b0f6632` at `2026-12-17T05:05:28Z` (13:05:28 Asia/Manila). Local main synchronized.
- Main Security CI and CodeQL passed at that source. READY Production `dpl_5qVyb8VeWHLqSF9T85kQikooKRpL` verified at both public aliases. Eight tokenless root, callback and Today entry GETs returned 200. No F6 canonical tag or redirect is deployed.
- Fresh GitHub Website read-back is already `https://caloriecheck.vercel.app/`. No settings edit is needed there.
- Both public project domains are verified; provider domain-level redirect fields are empty. Existing stable Preview is retained.
- Auth service creates same-origin `?auth=confirm` and `?auth=recovery` links. The installed client defaults to implicit flow; it detects tokens in URL fragments. Existing old/new/Preview allow-list entries were recorded in P12. F6 has not freshly read or changed hosted Auth secrets/configuration; owner public acceptance and fresh tokenless checks are separate evidence.

The owner's production smoke pass accepts the supplied existing-account/history and controlled food-log checklist by human report. It is not an agent-run phone test or an additional email/physical-device pass.

## Prepared changes

1. `index.html`: add one absolute canonical link, `https://caloriecheck.vercel.app/`. It contains no private view, date, email, token or query state. Preserve the released logo/favicon.
2. `vercel.json`: propose a **307 temporary** redirect for the old hostname's **root document only**, to the fixed canonical root. This is a repository-owned rule, not a project-wide provider redirect.
3. Match only `calorie-calculator-gamma-ten.vercel.app`; canonical, Preview, local and unrelated hosts do not match. No caller-supplied destination is accepted.
4. Leave requests carrying any supported Auth callback query parameter on the old origin. Exceptions include auth intent, authorization code/flow ID, tokens, type/expiry and provider errors. Existing links can complete their original-origin flow.
5. Keep `/assets/...` and other paths on the old origin. Redirecting modules/CSS/images while the callback HTML remains there could break cross-origin module loading. Unsupported paths retain their existing behavior; this is not a new path router.
6. For root URLs containing only a fragment, HTTP redirects inherit that fragment when Location has none. The local browser test exercises that behavior and actual callback parsing/cleanup. No token is copied into a server-visible query.
7. Preserve same-origin Auth generation and existing provider allow lists, widget hostnames, backend, accounts and data. No session-transfer mechanism is added. An old-origin saved session is not copied to the new origin; a user may need to log in again with their existing account.

307 is deliberate for this transition; no permanent browser-cached 308 is proposed before acceptance. Query retention and actual conditional matching remain deployment gates. Vercel documents that `has` conditions are not evaluated by `vercel dev`, so a local Vite/dev test cannot certify this routing rule.

## Local verification

| Check | Result and scope |
| --- | --- |
| `npm.cmd run check` | 502 Node tests passed, zero failed/skipped; 76-food validation; 126-module production build; zero dependency vulnerabilities; credential-pattern scan passed for 249 source/build paths at that checkpoint |
| Domain configuration regression | Three tests: exact host/root/fixed destination/temporary rule and callback exceptions; one absolute public canonical; existing callback parsing/cleanup across old/new/Preview origins |
| `node tests/integration/domain-redirect-browser.mjs` | Chrome 159.0.8154.60; seven actual loopback HTTP 307 cases; query/fragment retention, callback intent/cleanup, no origin-storage transfer, fragment tokens absent from HTTP requests |
| Provider/public baseline | Read-only PR #46 exact-source Production, two verified domains, correct GitHub Website, eight HTTP 200 tokenless entry routes; no F6 publication |
| Build artifact | Canonical and released logo/favicon retained; no application-module change required |

### Changed files

- Runtime configuration: `index.html`, `vercel.json`.
- Regression/protocol verification: `tests/domain-configuration.test.js`, `tests/integration/domain-redirect-browser.mjs`.
- Documentation and phase handoff: this file, `TESTING.md`, `V2_DECISIONS.md`, `V2_F5_CLOSEOUT.md`, `V2_FOOD_CATALOG_PLAN.md`, `V2_MASTER_SPEC.md`, `V2_PLAN.md`, `V2_RESEARCH.md`, `V2_STATUS.md`.

The final documentation-inclusive credential scan passed for 251 source/build paths. Earlier 249 is the project-check checkpoint before all new report/test paths existed. Both are scoped pattern scans, not exhaustive secret-detection claims.

The browser harness uses synthetic values and two loopback origins, with external requests blocked. It tests browser protocol behavior and the actual existing callback module, **not** Vercel's edge matcher, real token exchange, email delivery, CAPTCHA or a physical phone. No hosted account write, email or database operation was performed.

Ignored evidence: `.vercel/f6-review/provider-preflight.json`, `browser-protocol.json`, `.vercel/f6-project-check.log` and PR #46 gate/merge records. Reference PDFs and captured assets remain excluded.

## Verified staging publication - 2026-12-17

Owner approved F6 local preparation and staging-only commit/push on 2026-12-17. Implementation 88a6a5d3096f23fa34498a305ab5c7c9ef9b1205 passed all five exact-head checks in OPEN/draft PR #48. READY Preview dpl_49fzrNLHuNhnqPcPEq7J3HvHYHJY, correct project and maintenance/v2-f6-domain branch, passed authenticated static root/module/icon verification. The existing configured stable review alias was deliberately reassigned/read back to that deployment; no new hostname or provider setting was needed. Canonical metadata, all eight security headers, staging environment, unchanged 76-food runtime/public service configuration and unchanged logo bytes passed. Both public aliases remain on dpl_5qVyb8VeWHLqSF9T85kQikooKRpL / 97deb1a. Preview protection stays enabled; the authenticated CLI did not disable it. The documentation-only handoff is verified again at its final exact head before the owner review. Human staging acceptance and real old-host edge matching remain pending; no merge, production release, provider key, database or F7 change.

### Owner staging checklist

1. Open the stable review URL below on your phone and desktop; complete the existing Vercel login if prompted, then use your original CalorieCheck credentials.
2. Confirm the address remains the Preview origin during navigation and refresh; it must not redirect to the public domain. Verify the logo/favicon and prior profile/history.
3. Analyze a supported food, add only a test log, edit/refresh it and delete that entry. Confirm normal Today/Analyze/Week/Settings behavior.
4. Check a controlled recovery/confirmation journey if requested; keep tokens and email links private. No new account or hostname setting is required.
5. Report **F6 staging passed** or the failing action/device. The old public address will not redirect yet: F6 production publication is not approved.

## Owner staging acceptance - 2026-12-17

The owner reported "F6 staging passed" on 2026-12-17 after the stable review handoff at ca3ade3013c3520a9d5529f721d6dda66cfc7373 / READY Preview dpl_HS649C7N6sxHyZgZGoSsJmwSFm4d. This is owner-reported acceptance of the supplied checklist, not an agent-run physical-device test. No additional device/browser versions or specific real-email journeys were supplied and none are inferred. Fresh read-only GitHub checks confirm PR #48 remains OPEN/draft at the same head with all five checks passing; main remains 97deb1a. F6 remains open for explicit production release approval, actual old-host edge verification and final public acceptance. No new commit, push, merge, deployment, provider setting, database change or F7 work is authorized by staging acceptance alone.

## Production release authorization - 2026-12-17

Owner explicitly approved F6 production release on 2026-12-17: commit/push staging acceptance docs, mark PR #48 ready, recheck every gate, merge only if all pass, verify actual old-domain redirect/callback/asset/Preview behavior, synchronize main, and stop before F7. This supersedes earlier staging-only restrictions for this release. Execution and final public acceptance remain pending at this authorization record; no successful deployment is inferred. No tag, migration, provider-key change or F7 implementation is authorized.

## Exact remaining F6 checklist

- [x] Record F5 public acceptance; update and merge PR #46 after fresh gates; verify production and synchronize main.
- [x] Inspect actual repository/domain state; recognize that GitHub Website is already correct.
- [x] Prepare canonical metadata and the bounded temporary redirect with callback/asset protection.
- [x] Run local regression/build/security and browser protocol checks; document their limits.
- [x] Owner reviewed local preparation and explicitly approved staging-only commit/push on 2026-12-17.
- [x] Approved implementation committed/pushed as 88a6a5d; draft PR #48 has five passing checks; exact-source Ready Preview and the configured stable alias verified. No merge/production release. Final documentation-only head is rechecked at handoff.
- [x] Owner reported F6 staging passed on 2026-12-17 for the supplied review checklist at ca3ade3. Additional device/email coverage is not inferred.
- [x] Owner explicitly approved production release on 2026-12-17, conditional on every fresh PR/review gate passing. Execution and verification follow; final public acceptance remains open.
- [x] Actual deployed edge verification passed at 84da452: three root/query redirects, sixteen callback exceptions, canonical no-loop, same-origin old module/CSS/logo, eight headers, unchanged backend/runtime and retained protected Preview. See V2_F6_CLOSEOUT.md.
- [x] Owner reported "F6 production checks passed" on 2026-12-17 for existing login/history on canonical and a controlled old-origin recovery flow. Still-valid previously issued callback links should retain their callback path; expired/used tokens are not promised to become valid. Do not delete an existing account to test a hostname change.
- [x] Final acceptance recorded in documentation closeout PR #49; owner authorized its merge through fresh gates and main synchronization. F6 DONE / OWNER-ACCEPTED; GitHub records publication execution. Stop before F7.

**Rollback:** If actual edge matching or Auth compatibility fails, remove/revert only the new redirect rule through a reviewed corrective release. Keep both aliases, callback allow lists, existing backend and canonical link. Use the preceding main deployment only under explicit rollback approval; never repair this by deleting users, removing callbacks or weakening CAPTCHA/CSP. A temporary redirect avoids introducing a permanent cached migration before verification.

## Exact approval language

Completed approval:

> Approve F6 local preparation. Commit and push F6 for staging review only. Do not merge or deploy production yet.

The owner granted the release approval below and execution passed. The final public checklist was subsequently accepted; [F6 closeout](V2_F6_CLOSEOUT.md) records that acceptance and PR #49 publication authorization:

> Approve F6 production release. Commit/push the staging acceptance docs, mark PR #48 ready, recheck every gate, merge if they pass, verify the actual old-domain redirect and callbacks, synchronize main, and stop before F7.

The stable review address remains:

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

The review address serves the verified F6 Preview. Existing Vercel protection is retained: sign into your Vercel account if prompted, then into CalorieCheck with your original password. Use only your own controlled test entries because Preview shares the live backend. Because that hostname intentionally does not match the redirect's old-public-host condition, Preview cannot alone prove the production-host redirect. Controlled exact-source edge verification is required after approved release.

## Production release verified - 2026-12-17

Approved F6 release passed technical production verification on 2026-12-17. Acceptance commit 0da5a0f passed all five exact-head checks and review/branch gates; PR #48 merged without bypass as 84da452f73e2bde925981a317006b2115890b4e7. READY Production dpl_xsr8ZpNrHcKs9bxGPW8fsMuYEKv6 serves that main source at both aliases. Three actual old-root redirect cases, sixteen callback-query exceptions, canonical/no-loop/query retention, old same-origin modules/CSS/logo, eight security headers, unchanged runtime/catalog/service configuration and retained protected Preview passed. Main Security CI (502 tests, zero failures/skips, audit zero findings, credential scan 249 CI paths) and CodeQL passed; local main synchronized. Final owner public login/history and controlled old-origin recovery acceptance remains pending. F7 NOT STARTED. See [F6 release results and exact owner steps](V2_F6_CLOSEOUT.md). The old bare public address now redirects; earlier staging-only notes describe their dated checkpoint. No provider-wide redirect was introduced.

## Final owner acceptance - 2026-12-17

The owner reported "F6 production checks passed" on 2026-12-17 for the supplied public checklist: existing-account profile/goal/history, old bare-root redirection and controlled old-origin recovery/new-password login. This is owner-reported acceptance, not an agent-run login, real-email/token or physical-device test; no additional device/browser details are inferred. The owner explicitly approved PR #49 closeout merge after fresh gates, main synchronization and a stop before F7. This documents completed acceptance and that conditional publication authorization; it does not assert a merge before execution. Runtime, catalog, provider settings and hosted data are unchanged by this documentation-only closeout.

## Following phase: V2-F7 - Food request and issue intake

Only after F6 completion and separate approval:

1. Add Request this food to Food not found, retaining Edit Search.
2. Provide an accessible editable request review: food name/preparation, optional brand/source/context; no required nutrition values or private profile/log data.
3. Open an explicitly labelled email draft to `support.caloriecheck@gmail.com`; distinguish draft-opened from actually sent. Provide copy-address/details fallback when no mail app is configured.
4. Add GitHub food-request and bug-report issue forms plus the technical-user alternative from the request flow; explain GitHub login requirements and public visibility.
5. Add privacy, duplicate/spam and private security-reporting guidance. No SMTP secret, automatic mailbox reply, direct backend submission or automatic food insertion.
6. Verify field bounds, safe URL encoding, malicious input rendering, keyboard/mobile states and existing calculator/Auth flows. Update trackers and stop for review/publication approval.

V2-F8 documents sourced community contributions and validation/review gates. V2-F9 prepares the public tester README/checklist. V2-F10 covers owner-approved sharing, triage and follow-up decisions. These names label the already planned sequence; none of those implementations is approved by F6 authorization.

## Primary references

- [Vercel static configuration](https://vercel.com/docs/project-configuration/vercel-json): host/query conditions, temporary 307 and local `has` limitation.
- [Supabase implicit flow](https://supabase.com/docs/guides/auth/sessions/implicit-flow): client-side fragment tokens; fragments are not sent to the server.
- [Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls): exact redirect allow lists and Site URL.
- [HTTP Semantics, Location section](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2): fragment inheritance on redirects.
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls): absolute canonical preference for duplicate public content.
