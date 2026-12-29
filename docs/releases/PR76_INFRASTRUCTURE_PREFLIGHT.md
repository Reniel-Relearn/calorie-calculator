# PR 76 infrastructure preparation

Updated 2026-12-29. Local preparation accepted; owner subsequently approved separate commits and push for PR review only. Hosted configuration, migration application, merge and announcement remain unauthorized. Branch remains `maintenance/deployment-update-detection`. Previously pushed draft PR head: `7311687`. Private references and unrelated owner changes preserved.

## Repeated hosted checks

- Nine hosted versions match the local ledger through `20261219090000`.
- Dry run selects exactly `20261224090000_release_announcements.sql`, `20261224120000_scope_shared_release_announcements.sql`, and `20261228090000_bound_account_delete_retry.sql`. No seeds or roles selected. A dry run does not validate SQL execution.
- Release schema/table and publisher roles remain absent; Realtime publication exists. Zero unvalidated public/private constraints.
- Existing deletion function body matches the reviewed original migration after line-ending normalization. Service role has execution; anonymous/authenticated roles do not. No application data or schema changes were made by these checks. CLI initializes its temporary connection role internally.
- New SQL remains unchanged in this preparation. Local clean replay passed 12 migrations / 14 suites / 310 of 310 SQL assertions, zero failures. All 84 foods passed persistence/retry/edit checks with historical targets preserved.

## Fresh encrypted backup

Created in the existing folder on 2026-12-29:

```text
C:\Users\galan\CalorieCheckBackups\pr76-pre-20261229T025657Z\application-pre-migration.dpapi
```

The adjacent `manifest.json` records encryption and isolated restore results. Windows DPAPI CurrentUser encryption passed decryption/hash verification. Nine baseline migrations were replayed in a disposable local database; exported profiles, food logs, historical calorie targets and private deletion-attempt counters restored with matching row hashes: **4/4 tables passed**. No private records were printed or plaintext export files written. Disposable database removed afterward. The first attempt failed because Docker was stopped; the successful retry followed Docker startup.

Scope: application public/private schema and data. This is not a complete hosted Auth/provider recovery drill. Foreign-key triggers were disabled during the bounded restore because Auth users were not cloned. The schema and data exports are separate snapshots. No hosted restore was attempted. The archive requires this Windows user/profile; copying it alone to another computer does not make it portable. The older owner-encrypted December archive is retained.

**Hosted application remains blocked pending a fresh portable encrypted off-device copy and its recovery evidence.** Prepare it privately with the owner; never request an archive password in chat. Recovery owner is the product owner. Preserve backups and baseline function definitions; halt on partial migration failure and review a forward repair. Do not reset or restore the shared database automatically.

## Protected metadata solution

- Browser checks use same-origin cookies for `/version.json`, no-store and redirect rejection. No automation secret is shipped to the browser.
- Node publisher can attach `x-vercel-protection-bypass` only to the hardcoded staging URL. It never sends it to production or follows redirects. Build UUID and exact JSON validation remain required. Failures do not announce or reload.
- GitHub `release-staging` needs a private environment secret named `VERCEL_AUTOMATION_BYPASS_SECRET` after separate configuration approval. Existing November creation date does not establish validity or expiry; verify the existing credential privately. Do not put it in repository secrets, Vite variables, URLs or logs. Keep production environment without this secret.
- Vercel Authentication remains enabled. The provider credential is project-wide, not path-scoped; our publisher restricts its destination. [Provider documentation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
- Actual hosted authenticated metadata and bypass credential validation remain unverified until authorized configuration. Local success is not hosted acceptance.

## Staging alias preparation ? not executed

Established staging address:

```text
https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/
```

The git-main address is production and must not become staging. The origin map already uses the established staging address, avoiding another Auth/Turnstile hostname change.

Read-only inspection found the current PR Preview Ready at deployment `dpl_HHKNuqM2cz8RWsreSazTQUt3T3Sj`, immutable hostname `calorie-calculator-4nsrifj7a-reniel-relearn-qg-x-plai.vercel.app`. This is the previously pushed candidate, not the newly reviewed metadata changes. After approved publication, obtain the **new** Ready immutable deployment and verify its source SHA before reassignment:

```powershell
vercel.cmd alias set <new-reviewed-immutable-preview-hostname> calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app --scope reniel-relearn-qg-x-plai
```

Do not execute the placeholder command now. Record the alias's then-current deployment before reassignment for rollback. Previous inspected target was `calorie-calculator-clojwa14e-reniel-relearn-qg-x-plai.vercel.app`. Reassignment does not enable notices. Subsequent releases must deliberately retain this alias; a push to its original feature branch may reclaim it, so inspect ownership before each rehearsal.

## Verification and next approvals

- `npm.cmd run check`: 596/596 Node tests passed, zero failed/cancelled/skipped; 84-food validation, repository paths/checklist equality and production build passed; dependency audit zero vulnerabilities; selected-pattern scan 357 tracked/build files passed. This is not proof of absence of all secrets.
- Focused metadata/controller tests: 14/14 passed, zero failed/skipped (included in the 596).
- Chrome and WebKit loopback protection fixtures each passed 3/3 checks (6/6 total, zero failed/skipped). Setup failures and retry evidence are recorded in the testing document. No hosted secret used.
- Full historical Auth/security/mobile matrices are not claimed as rerun for this small metadata transport change. No UI layout or nutrition calculation changes.

Review this report, [operator guide](DEPLOYMENT_UPDATES.md), source/test/workflow diff, and [trackers](../planning/V2_STATUS.md). Owner approved separate logical commits and pushing PR #76 with hosted notices still disabled. New exact-head CI results must be verified after publication. Portable recovery evidence, exact migration application, alias/settings changes, publisher provisioning, staging announcement and production release each remain separate gates. Keep P2-00.6 pending and F10 deferred.

Repeat immediately before any later application:

```powershell
node_modules\.bin\supabase.cmd migration list --linked
node_modules\.bin\supabase.cmd db push --linked --dry-run
```

Stop on drift or any unexpected migration. Do not remove `--dry-run` without exact application approval.
