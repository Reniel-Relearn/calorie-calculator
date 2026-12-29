# Manual deployment updates

## Current gate

PR #76 is a draft at the previously pushed revision. On 2026-12-29 the owner authorized local protected-metadata preparation, a fresh encrypted backup, read-only migration preflight and staging alias preparation. The owner subsequently accepted preparation and approved separate commits and push for PR review. No hosted configuration, migration application, merge or announcement is authorized. Notices remain disabled. See the [current preflight](PR76_INFRASTRUCTURE_PREFLIGHT.md). Existing tabs predating the detector require one manual refresh.

## Try the synthetic review

Use Node 24 and the locked dependencies. Run `npm.cmd run review:updates` from the repository root. Open http://127.0.0.1:5197/publisher in a normal browser. Use synthetic values only. This separate loopback process builds three versions in memory. It uses the app shell with a mock account, event source and limited save adapter. No hosted project, Docker or login is needed. Production does not include the lab. Restart the command after source changes.

1. Choose **Reset to A** and **Open app**. Keep both tabs in the same browser profile. Reset changes the server and the lab data. Close old lab tabs before restarting a scenario.
2. Choose **Deploy B**. Return to the original app. It stays quiet. Choose **Announce live build**. Check the floating notice, the four tabs, scrolling and the theme shortcut. Change the device preference while System is selected. Open another app tab to see B without a notice.
3. Use **Reload** on a clean A. It should load B once, without confirmation. Deploy C and announce to repeat. Use **Withdraw** to remove an announcement.
4. Start fresh on A. Edit today's rice entry from 150 to 203 g. Deploy and announce B. Choose **Reload**, then **Keep editing** or Escape. The quantity remains 203. Repeat and choose **Discard and reload**. The saved quantity remains 150. Repeat with Save Changes first. The saved 203 remains after Reload.
5. Try Analyze with text, Advanced input or a calculated result. Change tabs before Reload. In Settings change weight and leave the review pending. Confirm that Reload asks before discarding either draft. Use the real save controls for supported fixture edits. The lab persists only synthetic quantity and weight for these demonstrations. It is not a general database emulator.
6. Choose ×. Switch tabs and return. Check **Settings → About CalorieCheck → Check for updates** to override dismissal. Otherwise the revision stays muted for 24 hours. Announce a different build to bypass the earlier dismissal.
7. With an active notice, select **Offline check** or **Failed metadata** in the publisher and try Reload. Keep the draft. Select **Normal** and check again. **8-second save** holds the next simulated write while selected. Try Reload during the save and verify that it needs a new click after settlement. **Failed save** keeps the editor open. Restore Normal before retrying.
8. With B still announced on an A tab, deploy C silently. A foreground check or Reload must withdraw the stale offer. Test a rollback by deploying and announcing A while B is running. The running ID is compared by equality only.

## Shared Supabase staging

Decision on 2026-12-24 under [ADR 053](../engineering/V2_DECISIONS.md#v2-adr-053---shared-project-release-isolation). Retain the existing Supabase project and separate Vercel Preview and Production settings. Auth, data, quotas, schema and functions remain live on both. Only announcement access is partitioned. Use disposable synthetic testers exclusively in Preview. Require an independent staging database, credentials and verified isolation before any F10 recruitment or testing.

### 1. Review now

Review [verification evidence](../engineering/TESTING.md#shared-project-regression), check the candidate Preview origin in Vercel → project → Deployments → intended branch → Domains. Record the stable hostname and its protection status only. The configured historical Preview alias may still follow an older branch. Confirm the same host can serve successive builds. Update the [origin map](../../js/updates/release-source.js) and its tests locally if the branch alias differs. Never put an immutable deployment URL or a public production alias in the staging slot.

Keep Vercel Authentication enabled. Browser `/version.json` requests use existing same-origin authentication cookies, no cache and no redirects. An expired protection session, login HTML, missing metadata or wrong UUID fails closed. Sign into Vercel separately before Preview review; no bypass credential enters the browser.

The Node publisher supplies `x-vercel-protection-bypass` only to the fixed staging metadata URL. Store the existing authorized automation secret as `VERCEL_AUTOMATION_BYPASS_SECRET` in the GitHub **release-staging environment only** after separate configuration approval. It is not a Vite variable, query parameter, cookie-setting request or production publisher header. Vercel's credential is project-wide, not path-scoped; the script limits its use to this endpoint and refuses redirects. Protect this credential accordingly. See [Vercel automation bypass documentation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).

Retain the established git-feature alias in the origin map. Reassignment to the reviewed immutable Preview is prepared in the preflight, not performed. Do not use git-main as staging.

### 2. Review and preflight gates

After separate authorization, publish a draft PR with notices disabled and verify every check including **Local migration and release isolation**. Require that check in branch rules once available. Inspect the workflow diff and SQL, review the preview build and confirm no lab or secret is shipped. Check exact Auth redirects for `/?auth=confirm` and `/?auth=recovery`, Turnstile hostnames, deletion function origins and HTTPS/WSS CSP for the existing project. Keep all current public settings intact.

Treat even the Preview migration as production work. Follow [migration safeguards](../../AGENTS.md). Obtain a fresh encrypted, off-device backup and successful isolated recovery evidence. With explicit read-only authorization verify the project reference, ledger, pending SQL, role grants, publication, existing objects and compatibility with the currently deployed client. Expect nine migrations ending at `20261219090000`. Inspect the dry run for exactly `20261224090000`, `20261224120000` and `20261228090000` in order. Stop on drift, unexpected grants or missing recovery evidence. Record checks without private values. Request explicit application approval naming each version, including the separately reviewed retry correction.

Apply only the approved versions in order during the approved window with notices disabled, empty scopes and no publisher grants. The first policy alone permits broader reads. Never provision on that intermediate state. Verify each ledger entry, final audience policy, private helper privileges, unique scopes, Realtime publication and old-client health before enabling anything. Stop on partial failure. Keep notices disabled and review a forward repair. No hosted destructive tests.

The third migration replaces only the existing deletion throttle function body. Verify the deployed signature, service-only grants, security definer and empty search path against the reviewed prior function before and after application. Preserve counters. Exercise contention and expiry only on disposable local records. A previous frontend remains compatible with the same JSON response. Hold publication for unexpected function drift.

### 3. Privileged provisioning after separate approval

In Supabase → Authentication → Users create a dedicated disposable confirmed tester with an owner-controlled login. Before first use enroll its UUID privately. Never enroll a real user or rely on editable profile metadata. Complete onboarding on Preview with synthetic data. An enrolled tester receives only staging rows. Other authenticated accounts receive only production rows. The app also requires a matching origin and environment. An account using the other website gets no notice there.

Example for a verified administrator in a private session, only after checking role names are unused. Configure staging first.

```sql
begin;
insert into release_control.staging_testers(user_id) values ('<disposable-tester-uuid>'::uuid);
insert into release_control.scope(environment) values ('staging');
create role release_staging login noinherit;
grant usage on schema release_control to release_staging;
grant execute on function release_control.publish_staging(uuid,boolean) to release_staging;
commit;
```

Use interactive `\password release_staging` in a verified TLS psql session. Confirm effective privileges, including inherited public grants, before use. No role memberships, direct table access, generic publish grant, other wrapper, service key or administrator password for a publisher. Keep release_control outside exposed API schemas. Retire testers by signing out and deleting only approved disposable accounts. The assignment cascades on deletion.

Only after separate production approval repeat the scope, role, password and grant steps with `production`, `release_production` and `publish_production`. Use a distinct random password. Omit tester enrollment. Confirm each login can invoke only its own wrapper.

### 4. Staging rehearsal

Vercel → Settings → Environment Variables. Scope `VITE_APP_ENV=staging` and `VITE_RELEASE_NOTICES=enabled` to the approved Preview branch only. Retain existing Supabase URL, publishable key and public Turnstile key. Keep production disabled. After approval build A, leave a signed-in tester tab open and deploy B to that same origin. Check the new build UUID and silence before announcement. Keep production tabs quiet.

The [manual workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) must exist on the default branch. Before merge, only with separate staging announcement approval, use the reviewed `node scripts/publish-release.mjs` from a trusted Linux terminal with Node 24, psql and system CA roots. Supply `RELEASE_TARGET=staging`, `RELEASE_ACTION=announce`, `RELEASE_BUILD` equal to the verified live UUID, and private process variables `PGHOST`, `PGUSER` and `PGPASSWORD` as mapped below. Never put passwords in arguments, shell history or Vite. For protected staging metadata also supply `VERCEL_AUTOMATION_BYPASS_SECRET` privately. Clear the session afterward. Test missed-event recovery, dismissal, draft and pending-save protection, clean reload, withdrawal and no cross-delivery. Record phone acceptance before publication.

### 5. Manual workflow and rollback

GitHub → Settings → Environments. Configure `release-staging` and later `release-production` separately. Restrict deployments to main, require review where supported and protect workflow changes. Under each environment set variables `RELEASE_POOL_HOST` (Supabase Connect → session pooler host, port 5432 implicit) and `RELEASE_POOL_USER` (`release_staging.<project-ref>` or `release_production.<project-ref>`). The database environment secret `RELEASE_PUBLISHER_PASSWORD` is the matching restricted role password. These map to PGHOST, PGUSER and PGPASSWORD respectively. Verify certificates and login before live use.

After approved merge, rehearse the workflow on staging first. Actions → Announce CalorieCheck Update → Run workflow → main → target → operation → exact verified stable build UUID. Only the repository owner may dispatch or rerun. Validate the row and recipient behavior after each action. Enabling production requires its own Vercel Production settings `VITE_APP_ENV=production` and `VITE_RELEASE_NOTICES=enabled` and approved redeployment. Verify https://caloriecheck.vercel.app/ before a separate explicit announce decision. Neither deploy nor merge announces.

Use `disable` for the matching live build. If the live UUID changed, the workflow refuses the stale request. Obtain separate administrator approval to withdraw the exact stored UUID with the scoped wrapper and false. Never delete published rows for withdrawal. On uncertainty stop announcements, revoke the affected wrapper grant and redeploy with the flag disabled after approval. A frontend rollback leaves the database intact. Verify any rollback build before explicitly announcing it.
