# V2-P12 Existing-Project Release Verification

**Date:** 2026-12-12 (Asia/Manila)
**Readiness update:** 2026-12-15 - H1-H4 complete within their recorded limits. Explicit H5 approval received; PR #14 merged as `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4` and V2 is live on Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY`. All five checks passed on approved head `dfbae29`; Security CI/CodeQL passed on main. Both public aliases, production artifact/headers/backend and bounded anonymous responsive checks passed; local main synchronized.
**Status:** DONE - PRODUCTION ACCEPTED 2026-12-15. The owner reported `All final production checks passed` for the five final public-site checks, completing H5 within the limits below. Documentation closeout subsequently merged through PR #42 as `63c0d41`; the owner authorized P13 on 2026-12-15. P13 and P14 subsequently completed on 2026-12-16; see `V2_P14_FREEZE.md` for the current frozen release.
**Current decision:** V2-ADR-037, user-approved 2026-12-12. Retain existing Supabase and Vercel projects for this V2 release. Separate hosted staging follows after integration to main, not before this release.
**Authorization:** Standing phase commit/push authority governed H4 publication/configuration and this documentation closeout. The owner answered `Approve H5 merge and production release` on 2026-12-15; the exact approved head was checked and PR #14 merged/released without bypass or direct main push. The owner then reported all five final production checks passed. No existing-account deletion, data reset, purchase or P13 execution is authorized by that acceptance.

## 1. Retained resources and users

| Resource | Current release use |
| --- | --- |
| Supabase `calorie-calculator`, `refqjrqxtgwfgxdbbcgw` | Existing shared backend; treat as production and preserve users/records |
| Existing Vercel `calorie-calculator` | Production public site plus feature-branch previews; same backend, not isolated staging |
| Local Docker Supabase | Isolated disposable-user/database/security/destructive checks only |
| Separate hosted staging projects | Deferred until after V2 integration to main; pending follow-up, not DONE or a P12 provisioning blocker |

The user reports four accounts: two theirs and two other people. This count/data description is human-reported, not a fresh agent query of personal data. Limited use does not authorize deleting any account or record. Existing credentials remain valid when the website hostname changes; browser sessions may require login again. Failed login should be diagnosed or recovered, not treated as a reason to duplicate signup with the same email.

Accepted P11 code: `dc191c8`; reconciliation: `91e8492`. P11 hosted review passed per user confirmation, except physical iPhone/Safari, unavailable. Exact device/browser/reader names were not supplied. Accepted preview deployment `dpl_9pMcMNuYLwPi5p4VdCDPeHAmZqBG` was Ready with all five checks and HTTP/module/header smoke passed. PR #14 later included preparation `8de95ad` and documentation closeout `dfbae29`; H5 merge/release is recorded below.

Preserved old public address (now serves the same V2 release):

https://calorie-calculator-gamma-ten.vercel.app/

Existing stable branch preview (unchanged; shares the live backend):

https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/

Canonical public address, live on the reviewed V2 merge on 2026-12-15:

https://caloriecheck.vercel.app/

Both public addresses serve Ready Production `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY`, merge `a04f601`. Owner final production acceptance subsequently completed H5. Public routing/artifact evidence remains distinct from those human-reported signup/recovery/core journeys.

## 2. Preparation and boundaries

- Reconciled the master spec, ADR-004/005, P12 and operational controls with ADR-037. Historical staging evidence remains historical, not proof of currently separate infrastructure.
- Approved preferred hostname `caloriecheck.vercel.app` was successfully attached to the existing project and verified on 2026-12-15. Earlier read-only 404 probes were not availability evidence. The old public alias remains attached; no project rename, forced transfer, redirect or purchase occurred.
- Existing CSP already restricts connections to the retained backend. A second-backend CSP generator/change is no longer required for this release. Do not broaden it or change project URL/keys merely because the frontend hostname changes.
- Package/root-lockfile/.nvmrc/Security CI alignment uses Node 24.x after Vercel selected 26 from the old open-ended engine. Third-party dependency versions are unchanged; Node 24 verification passed on matching candidates and the live H5 Production artifact.
- Prepared reviewable `supabase/templates/confirmation.html` and `recovery.html`, retaining native `{{ .ConfirmationURL }}` placeholders. Hosted confirmation/recovery success was owner-confirmed on 2026-12-15; exact deployed HTML/source equality and sender presentation were not independently inspected. Local Auth configuration was not changed.
- Sender account `support.caloriecheck@gmail.com`, name `Calorie Check Support`, was owner-reported on 2026-12-14. A Password Manager entry was initially mistaken for an App Password; Gmail rejected it with 535. After guidance to use Google's actual App Password feature, the owner confirmed both email flows working on 2026-12-15. No credential received/stored. Gmail remains an accepted low-volume hobby route with no delivery guarantee or paid service.
- Approved backup destination: `C:\Users\galan\CalorieCheckBackups`, outside the repository. Read-only hosted logical export and isolated local restore passed. Actual archive encryption/test and off-device encrypted copy are owner-confirmed on 2026-12-14, along with C: encryption/recovery-key readiness; no independent agent archive decryption or remote-copy inspection claimed. No password/key or private records were printed or stored in this repository.

## 3. Verified local evidence

| Check | Result |
| --- | --- |
| Node | 24.18.0 locally; release/CI configured for major 24 |
| `npm.cmd run check` | 165 tests, 113-module build, 0 dependency vulnerabilities, source/build scan passed for 201 files in the initial preparation run; final existing-project run passed for 204 files |
| `npm.cmd run test:migrations:local` | 7 migrations replayed in a random disposable database; 11 suites / 211 pgTAP checks passed; temporary database removed |
| `npm.cmd run test:security:local` | 12 grouped checks passed with two disposable local users; grants/RLS, spoofing, malformed input, replay, deletion/cascade checked; users cleaned up |
| Historical preparation backend baseline | All 7 local/remote migration entries matched through `20261211090000`; linked schema lint clean; earlier evidence labeled `delete-account` ACTIVE v4/JWT. H5 fresh read-back below supersedes that version label with verified v5 and source equality. |

Ignored evidence: `.vercel/p12-review/check.log`, `migration-replay.log`, `rest-security.log`, `staging-ledger.log`, `staging-lint.log`, `staging-functions.json`; project inventory under `.vercel/p11-review/p12-*.json`. Never commit credentials or raw provider dumps.

The REST rehearsal initially lacked its old local credential file. After obtaining local-only credentials, PowerShell UTF-16 output was normalized and the API URL corrected to the observed Docker binding `56321` (CLI config reports `55321`). The corrected run passed; the repository port configuration was not silently rewritten. Database and mail bindings remain those of the preserved local stack. Do not infer running ports solely from a config file.

Migration replay uses only the local Auth/extension schema baseline, not user rows. It is not a hosted backup/restore drill, SMTP test, final production build, production deployment or physical-device test. No such pass is claimed.

### Email-template verification (local only)

Both source bodies passed native placeholder/link checks and rejection of script/form/tracker/remote asset elements. Local headless Chrome rendered confirmation/recovery at 320, 390, 600 and 1280 CSS pixels: eight renders, no horizontal overflow, one h1/English document and at least 44px primary link height. Representative 320px confirmation and 600px recovery captures were visually inspected. All URLs were synthetic and browser network requests were blocked. Evidence: ignored `.vercel/p12-review/email-layout/checks.json` and PNGs. This local check sent no email or installed template. Later hosted email success is owner-reported under H3; exact source equality, email-client presentation and final-origin behavior remain H5 checks.

## 4. Exact actions - owner and agent

### H1 - Dedicated Gmail sender (readiness confirmed 2026-12-14)

**Current outcome:** User-reported account `support.caloriecheck@gmail.com`, name `Calorie Check Support`, App Password ready and secured. Steps below are retained for repeat setup. No credential received/stored by the agent. H3 SMTP application and functional confirmation/recovery were subsequently owner-accepted on 2026-12-15.

1. Create a new personal Gmail account for CalorieCheck, using an available address. Suggested names are proposals only; no account has been created by the agent.
2. Save its login privately. Set recovery information so one broken phone does not remove access.
3. Open Google Account > Security > 2-Step Verification; enable it and securely store recovery codes outside this repository.
4. Open Google's App Passwords page while signed into that dedicated account. Create an App Password named `CalorieCheck Supabase`. Google may hide this option for certain account/security configurations. If unavailable, report that fact; do not disable 2-Step Verification or use a normal Google password as a workaround.
5. Keep the App Password private. Send the agent only the new Gmail address and confirmation that App Password setup is available. Never paste the Google password, App Password or recovery codes into chat, Git, `.env`, frontend or Vercel variables.

The agent can inspect/prepare repository and provider configuration, but cannot create your personal Google account or complete its verification/recovery steps for you. No new Supabase or Vercel project is required now.

### H2 - Protected backup and recovery (DONE 2026-12-14)

**Readiness, 2026-12-14:** Owner confirmed C: encryption On, Windows recovery key secured and test-archive checks passed. Agent verified the local Docker volume and Docker disk files under C:. Windows denied direct encryption-status inspection even outside the sandbox, so encryption/key readiness remains explicitly owner-confirmed. Keep both recovery secrets private.

**Export/recovery PASS, 2026-12-14:** Restricted directory `C:\Users\galan\CalorieCheckBackups\p12-2026-12-14T04-32-52-933Z` permits the owner, SYSTEM and Administrators. Linked project was checked against `refqjrqxtgwfgxdbbcgw`. CLI 2.118.0 exported roles and selected public/private/Auth/Storage/migration schema/data; an unfiltered schema export supplied the required global default-privilege supplement. Local PostgreSQL 17.6 restored the authoritative inputs into a random temporary database. Every one of the 40 exported COPY tables matched by private row-hash comparison; 11 existing suites / 211 pgTAP checks passed as the migration-owner role. Temporary databases were removed. Hosted records and the existing local application database were not modified.

**Recovery findings:** Use local `supabase_admin` to restore managed ownership, a temporary database owned by `postgres`, and the required `btree_gist` extension. Schema-filtered dumps omit global default ACLs: without the separately captured PUBLIC-function revoke, future-object tests failed. The corrected drill passed without weakening the exported policies. Earlier incomplete-scope files are marked superseded. Recovery instructions, local-only helper, manifest and seven-file SHA-256 inventory are in the private backup folder; the helper/evidence under `.vercel/p12-review/` remain ignored.

**Evidence limits:** These are separate logical exports, not one shared snapshot/PITR backup. Auth rows including identities/password hashes were compared, but actual login against a cloned Auth service was not tested. Roles were captured for reference, not applied to the shared local cluster. Storage buckets/objects were empty in the restored snapshot. Provider Auth/SMTP/CAPTCHA settings, signing/encryption keys, function deployment/secrets and Storage bytes require separate recovery; SQL alone does not clone the hosted service. Real archive encryption/test and off-device encrypted retention are owner-confirmed, not agent-tested; no secret/location collected. No scheduled backup automation is claimed.

**Bounded release gate:** Complete one pre-release protected export and isolated restore with recorded exclusions. Scheduled backup automation is not implemented and is not being added in this step. H3 SMTP review/setup can progress independently while H2 is pending; H2 must pass before final H5 cutover approval.

1. Choose an encrypted, access-controlled backup destination outside this Git repository, and identify who retains access/recovery information. Provide only its path/storage choice, not any encryption secret.
2. Review the proposed policy: export before each migration and daily while real users are active; retain seven encrypted daily copies and the pre-change copy until verification. This is an owner-operated proposal, not implemented backup automation or a durability guarantee.
3. After the destination is approved and accessible, the agent prepares/runs the supported export and isolated restore drill with explicit target checks. Capture required schema/data/Auth identities/migration state and separate provider/function configuration. A default CLI dump may omit managed Auth schemas; public tables alone do not recover accounts. No private dump may be written to this workspace or published.
4. Rehearse restore into an isolated approved local target; verify records/provenance, grants/RLS/RPCs and account-recovery implications. Keep hosted configuration/password/signing-key limitations explicit. Never restore over the retained live backend automatically.
5. Record owner, tested commands/versions, exclusions, results and rollback before real cutover. Existing schema replay is not a data-recovery test. Verify there is no Storage feature/bucket requiring object recovery.

Current result: H2 DONE within the limits above. Owner confirmed actual archive encrypted, test passed and off-device copy saved on 2026-12-14. The archived manifest may retain its pre-encryption PENDING marker; this dated human confirmation records completion without modifying the verified archive. No hosted restore or existing-user change occurred. Continue to H3; no further backup tooling is required for this checkpoint.

### H3 - SMTP and email-flow verification (DONE - OWNER ACCEPTED 2026-12-15)

**Accepted outcome, 2026-12-15:** Owner explicitly confirmed password recovery and confirmation email working after the protected-preview callback explanation. This is owner-reported hosted acceptance, not an agent-run email/login journey. Earlier Gmail 535 rejection was explained by using a generated Password Manager entry rather than a Google-issued App Password. The owner performed SMTP entry and app-account tests; the agent made no SMTP/provider mutation and received no credential. No existing account was deleted. Exact sender/body presentation, non-team recipient status and final public-origin behavior remain H5 evidence items; they are not invented from this confirmation.

**Callback distinction retained:** Supabase can confirm email before redirecting to the app. The agent verified preview root and `/?auth=confirm` return 302 to vercel.com without authorization, while the public root returns 200. Preview access therefore requires an authorized browser; current recovery requires the callback session and password-update form. The owner subsequently confirmed recovery working, closing that preview functional gate. Final-domain confirmation/recovery must still pass for regular users without a Vercel account. No real callback token was fetched/replayed by the agent and deployment protection was not disabled.

In the existing project `calorie-calculator` / `refqjrqxtgwfgxdbbcgw`:

1. Open Authentication > Emails > SMTP Settings (the current Custom SMTP panel).
2. Enter the following, using the actual dedicated Gmail address:

| Field | Value |
| --- | --- |
| Sender email address | `support.caloriecheck@gmail.com` |
| Sender name | `Calorie Check Support` |
| Host | `smtp.gmail.com` |
| Port | `587` (STARTTLS) |
| Username | `support.caloriecheck@gmail.com` |
| Password | Its Google App Password, entered privately in Supabase only |

3. Keep email confirmation enabled. Do not change Turnstile enforcement or weaken password requirements to make SMTP work.
4. Review Auth > Rate Limits after saving. Conservative starting email limit for this small hobby release: 10 emails/hour project-wide and at least 60 seconds between messages to the same recipient, where supported; keep other accepted endpoint controls. This is an application cap, not Google's promised sending capacity. Do not raise quotas to bypass failed tests. New accounts may be more restricted; stop if Gmail rejects delivery.
5. In Authentication > Emails > Templates, review/apply the repository HTML files and subjects below, preserving every `{{ .ConfirmationURL }}` placeholder:

| Template | Subject | Repository body |
| --- | --- | --- |
| Confirm signup | `Confirm your CalorieCheck email` | `supabase/templates/confirmation.html` |
| Reset password | `Reset your CalorieCheck password` | `supabase/templates/recovery.html` |

SMTP sets the sender; it does not automatically restyle the body. HTML files are reviewed originals but are not proof of Gmail/Outlook rendering or successful delivery. Local Auth templates are not changed just to simulate hosted acceptance.

6. The agent guides one controlled disposable-recipient confirmation and recovery test outside the Supabase project team. Check sender, subject, body, destination and completion. Avoid repeated email floods; delete only the specifically created disposable account after verification.

Success: both external-recipient delivery flows work with required verification and the dedicated sender. If App Password authentication or delivery cannot meet the gate, remain blocked and review another free sender route; no purchase or disabled confirmation is authorized.

### H4 - Reviewed code, domain and provider configuration

The following readiness/execution/candidate observations are historical pre-merge checkpoints. Current release state is in H5 below; old-artifact, draft-PR and v4 statements here are superseded there.

**Readiness recheck, 2026-12-15:** PR #14 remains draft/open, MERGEABLE/CLEAN at `dc191c8`, with all five existing checks passed; pending P12 changes are not yet in those checks. Final `npm.cmd run check` passed (165 tests, 113-module build, audit 0, 204-file scan), after rerunning outside the sandbox because sandbox child-process spawning was denied. All seven linked migration entries still match; `delete-account` remains ACTIVE v4/JWT verification enabled. No schema/function delta requires application. Vercel project is Vite/Node 24.x; existing public domain verified, protection is `all_except_custom_domains`, and four required public variables are configured for Preview/Production (metadata inspected, values not printed). Current production is Ready `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`, commit `bb863dda0597ffa4cd1da0fe15213da5d19d9b39`; it is the rollback baseline, not the reviewed V2 candidate. Sanitized evidence is ignored under `.vercel/p12-review/*20261215*`.

**H4 execution, 2026-12-15:**

- P11 acceptance documents committed separately as `2a05312` (`Record V2-P11 staging acceptance`). P12 uses an explicit file allowlist; reference PDFs/private evidence remain excluded. No direct main push or merge.
- The saved `VITE_APP_ENV` had value `staging` and covered both Production and Preview. Narrowed that original record to Preview and created a distinct Production=`production` record; read-back verified both values and unchanged metadata for every other variable. These edits affect new builds only. Do not use ordinary `env update` on a shared record: it changes both environments. If repeating the non-atomic split, serialize it with no deployment in flight; restore original targets if creation fails.
- Added `caloriecheck.vercel.app` through the existing project-domain API, without force/project rename/removing the old alias. It is verified, Production-bound, and HTTP 200; the old public alias also remains verified/HTTP 200. Both serve the existing artifact. Adding a domain is a public provider mutation, not a reservation or promotion of the reviewed V2 candidate.
- Before correction, function OPTIONS returned 403 for new/preview origins and 204 for the old public origin. No hosted ALLOWED_ORIGINS override existed. Set its exact union to the three source defaults plus the new and stable-preview origins. Read-back preflight checks passed: five exact origins returned 204 with matching CORS; an unrelated origin returned 403 without CORS. No authenticated delete request, code change, JWT change, throttle change or function redeploy occurred.
- Applied the reviewed sparse Supabase Auth URL plan: Site URL is `https://caloriecheck.vercel.app/`; all 10 existing callbacks are preserved and exactly three additions cover the new root, `/?auth=confirm` and `/?auth=recovery` (13 total, no removals). The isolated ignored config declares only those two URL properties; the pre-push plan contained exactly two declared updates and read-back shows zero pending declared changes. Twenty-one unrelated remote-only properties were left undeclared, including SMTP/CAPTCHA; the full repository config was not pushed. No unrelated-value before/after equality claim is made because the wrapper's in-memory baseline was lost; independent read-back verified the URL fields without retrying the successful push. Sanitized evidence: ignored `.vercel/p12-auth-config/auth-url-update-20261215.json`.
- Cloudflare MCP is connected to an account containing only an unrelated widget, not CalorieCheck; the agent changed no Cloudflare resource. The owner subsequently confirmed `caloriecheck.vercel.app` was added/saved in the correct existing widget on 2026-12-15, retaining old public/preview hostnames. This is owner-reported configuration acceptance, not agent dashboard inspection or final-origin CAPTCHA journey evidence. No key rotation or secret sharing occurred.
- Sanitized H4 evidence is ignored under `.vercel/p12-review/h4-*-20261215.json`. Production rebuild/candidate verification and remaining provider checks are still required.

**H4 publication and candidate verification PASS, 2026-12-15:**

| Item | Verified outcome |
| --- | --- |
| P11 acceptance publication | `2a05312` - `Record V2-P11 staging acceptance` |
| P12 source/configuration publication | `8de95ad` - `Prepare V2 release on existing hosted projects`; pushed to the existing feature branch/PR #14 |
| PR gates for that source | Five SUCCESS; MERGEABLE/CLEAN; PR remains draft until final release approval |
| Source upload boundary | Detached clean source at `8de95ad`; dry run listed 191 tracked files, zero unsafe/untracked paths; no PDFs, private evidence, credentials or local environment files uploaded |
| Ready Preview | `dpl_H5PFQ3LKSkFDQDP254Fd8VARwmXQ`; source `8de95ad`, Node 24.x, compiled application environment `staging` |
| Ready staged Production | `dpl_8oMyvnmfwffy1VbyDnDzrqKq9de6`; same source, Node 24.x, compiled application environment `production`; created with `--prod --skip-domain`, without moving public traffic |
| Artifact reads | Authenticated Vercel CLI GET of root/module on both artifacts: 200; redesigned navigation/private shell, CSP/HSTS, exact retained backend, public-key shape and configured public Turnstile key verified; no key/token value printed |
| Public domains after staging | Both new/old aliases still map to rollback baseline `dpl_EirkaSeS6fxozXobKVKEscbxTNwv`; no redesigned V2 promotion |
| Remaining boundary | No hosted app login, email delivery, CAPTCHA solve or deletion journey performed by agent; these remain H5 on the final public origin |

The artifact verifier initially assumed ordinary quote delimiters; Vite emitted backtick literals. The corrected parser verified fresh module GETs successfully without changing a deployment. Sanitized results: ignored `.vercel/p12-review/candidate-verification-20261215.json`, `production-inputs-20261215.json`, and deployment metadata. Verification closeout is a documentation-only commit after `8de95ad`; it changes no application source, dependencies, runtime values or bundler configuration and must receive its own current PR checks before merge. Candidate source and final PR-head identity must not be conflated.

Agent actions after the preceding gates/review:

1. DONE: reviewed phase commits pushed to `feature/v2-design-revision`, with five source gates passed and matching Ready Preview. Check the documentation closeout head separately before any final merge. No direct main push.
2. DONE: compiled Production environment is `production`, Preview is `staging`; exact retained backend/public-key shape/site-key configuration verified. Preview intentionally shares the backend, not isolated staging.
3. DONE: approved free domain attached/verified with old public alias preserved. No rename, force, purchase or V2 candidate promotion.
4. Auth URL configuration DONE as recorded above; Turnstile hostname addition DONE, OWNER-CONFIRMED 2026-12-15. Old/preview coverage and stable preview remain. Actual CAPTCHA/auth journeys on the final origin remain H5.
5. DONE: exact function origin union applied and preflights verified; JWT/throttle unchanged. Existing CSP stays narrow to `refqjrqxtgwfgxdbbcgw`; backend keys did not change. Staged Production rebuild/verification passed after the public environment correction; public promotion still requires H5 approval.
6. Seven migration entries matched at preparation. H5 fresh read-back verifies live function v5/JWT/source equality; this corrects earlier v4 metadata labels without inferring a cause for the counter difference. No pending migration/function source change requires application; do not redeploy solely for a checklist. Review any new difference separately because it affects live users immediately.

Owner actions: enter any inaccessible dashboard-only values privately, verify available-domain choice and actual email/device flows. No custom domain purchase, paid service or public cutover without the applicable approval.

### H5 - Merge, production cutover and final verification

1. Agent prepares the exact production artifact/configuration and rollback without assigning public traffic before approval. Hosted Preview shares live data: only controlled disposable-account smoke is allowed, never the local destructive/security/database suites.
2. Owner reviews the matching preview, backup/recovery evidence, email tests and exact final URL; then explicitly authorizes merge/production cutover. Changing Google/Supabase settings or merging the PR can affect users even before a domain change; sequence these actions deliberately.
3. Agent verifies every required PR gate, performs the authorized merge/deployment, checks final commit/domain/HTTPS/headers/backend configuration and confirms reviewed migrations/function versions. No unapproved main push.
4. Owner and agent verify signup/external email confirmation/login/recovery, onboarding/goals/history, grams/cups/mL analysis, explicit logging, Today/Week, edit/delete and protected disposable-account deletion. Preserve the four pre-existing accounts and their records; existing users log in using original credentials, with password recovery if needed. Do not recreate them for a new hostname.
5. Remove only newly created release-test accounts/data and record version/deployment/rollback evidence. P12 closes only when all remaining gates pass; P13 then requires review/authorization.

Rollback is frontend and backend aware: Vercel Hobby supports the immediately preceding eligible production artifact; it does not revert database writes, migrations, SMTP, secrets or URL settings. Verify a rollback artifact still has the correct retained backend/configuration. Never drop tables or overwrite live data as automatic rollback.

### H5 execution - merge and production verification PASS, 2026-12-15

| Item | Verified outcome |
| --- | --- |
| Explicit release approval | Owner answered `Approve H5 merge and production release`; no approval inferred from elapsed time or an earlier provider edit. |
| Exact source gates | Approved head `dfbae290adbcb9c11f2c54f0d49eff48d461aa74`: all five checks SUCCESS, PR MERGEABLE/CLEAN. Marked ready, then guarded merge with matching head; no bypass. |
| Merge | PR #14 MERGED at `2026-12-15T07:42:41Z` (15:42:41 Asia/Manila), merge `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4`. |
| Main synchronization | Local `main` fast-forwarded to `origin/main`; both equal the merge SHA. No direct main push. |
| Production deployment | Automatic Git build `dpl_HUBuXF4cTUsA8hLriwjeXexsrCiY`, READY, target production, source main/merge SHA, Node 24.x. No duplicate manual promotion/deployment. |
| Domains | `caloriecheck.vercel.app` is canonical; it and preserved `calorie-calculator-gamma-ten.vercel.app` both map to that deployment. Stable branch preview retained. |
| Public reads | New root, tokenless `/?auth=confirm`, tokenless `/?auth=recovery`, old root: HTTP 200 at the requested URL without Vercel login. These are entry-route checks, not real Auth-token acceptance. |
| Actual public module | `/assets/app-COagssGQ.js` HTTP 200; compiled application environment `production`, exact retained backend `https://refqjrqxtgwfgxdbbcgw.supabase.co`, valid public-key shape and configured public Turnstile key, no privileged-key prefix found. No values printed. |
| Security/display | Redesigned navigation/private shell and CSP/HSTS/nosniff/frame denial verified. No CSP broadening or backend switch. |
| Post-merge gates | [Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49490429560) and [CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49490429404) SUCCESS on exact main merge. |
| Backend read-only | All seven migration pairs match; Site URL new root; all ten old redirects plus three exact new entries remain (13); sparse declared pending changes zero. Twenty-one unrelated remote-only settings undeclared; no SMTP/CAPTCHA before/after equality claim. |
| Live function baseline correction | `delete-account` ACTIVE v5, JWT verification true. Provider `updated_at` is `2026-12-11T12:42:32.179Z`, before H4/merge. Read-only download into ignored isolated workdir found `index.ts` and `handler.js` byte-for-byte equal to reviewed main. Earlier v4 evidence is superseded; no reason for counter difference is inferred. No H5 function redeploy. |

Sanitized ignored evidence: `.vercel/p12-review/h5-public-production-20261215.json` and `h5-backend-state-20261215.json`; live-function download is isolated under `.vercel/p12-h5-function-check`, never over the reviewed root source. No SQL application, account-row query, app-user mutation or hosted destructive suite was used.

**Anonymous real-browser display check:** Chrome 159, fresh contexts at 320/390/768/1280px, landing/login/signup/recovery: 16/16 display states passed, 12/12 Turnstile frames present/unclipped, no page overflow, first-party asset failures or CSP violations. Labels/focus/44px important controls checked; representative captures inspected. Zero Supabase requests and no form submission, credential, email or challenge solving. Cloudflare auxiliary `brunhild.challenges.cloudflare.com` DNS failure/challenge navigation aborts occurred in the runner; successful CAPTCHA completion and clean third-party networking are not claimed. Evidence: ignored `.vercel/p12-review/public-anonymous-ui-20261215/checks.json` and 16 PNGs.

### Final owner checklist - PASSED, OWNER-CONFIRMED 2026-12-15

The owner answered `All final production checks passed` to the five-check final public-site question. This closes H5, including existing-account data, disposable signup/confirmation, onboarding/core flows, recovery/new-password login and disposable deletion/cleanup. The checklist below records the accepted scope, including CAPTCHA, external-recipient delivery and public callbacks without Vercel login. These are human-reported results; the agent did not access a mailbox, submit hosted credentials or inspect account rows. Exact recipient/device names, deployed template-source equality and exhaustive email-client/iPhone coverage are not inferred.

Use the **new public address**, not the protected feature preview:

https://caloriecheck.vercel.app/

1. Log in with an existing account/original password. Confirm its profile, target history and recorded foods remain; log out. Do not recreate or delete it.
2. Create one disposable account using a previously unused email address you control that is **not a Supabase project-team address**. Both confirmation and recovery must reach this external recipient. Complete Turnstile; inspect sender/subject/body and the confirmation email. Its link must return to the new public address without a Vercel login. Never share passwords or tokenized email links here.
3. Complete onboarding and test eligible goals, Analyze/serving changes/logging, Today, Week, Settings, historical targets and food-log edit/delete. Confirm private data belong to that disposable account. Use only controlled test data.
4. Request one reset for that disposable account. Follow its real email link, choose a new password and verify login with it on the new public site. Observe the existing email cap/interval; do not repeatedly resend.
5. Delete only that disposable account through Settings; confirm its former credentials no longer log in. Keep every pre-existing user/account intact.

**Disposition:** All five checks are owner-accepted; P12 is DONE. Documentation closeout merged through PR #42 as `63c0d41` after five checks passed and explicit merge approval. The owner then authorized P13. P14 subsequently completed on 2026-12-16; food expansion remains separately gated. Later regressions must be reported and investigated; acceptance is not a guarantee against future failures.

## 5. Deferred staging and release limitations

- After V2 integration to main, review/create separate Supabase/Vercel staging projects and point future test configuration there. This remains PENDING operational work, not a future-version feature or a provisioning blocker for initial P12.
- Until then, previews and production share user data, schema, Auth/CAPTCHA/email quotas and functions. RLS isolates users; it does not isolate environments. Local suites remain local; real-user tables are not test fixtures.
- Revisit isolated staging before subsequent high-impact remote schema/security experiments. Food expansion remains after P13/P14 freeze and source gates; this release does not add foods.
- Physical iPhone/Safari review remains unavailable from P11. Local layout/email-template checks are not real email delivery or exhaustive email-client certification.
- H2 recovery, H3 email flows, H4 configuration/source/candidate checks and H5 merge/public release/final owner acceptance are complete within their limits. The agent performed no app-user authenticated write/reset, existing-account deletion, purchase, remote SQL application or function redeploy during H5. Final public journeys and owned test-account cleanup are owner-reported; no agent-run hosted credential/CAPTCHA journey is claimed.
- Reference PDFs and local evidence remain excluded. Docker/local services started earlier remain available; stop them when no local work is needed.

## 6. Changed-file inventory

- Release configuration: `package.json`, `package-lock.json`, `.github/workflows/security-ci.yml`, `.nvmrc`, `.env.example` documentation.
- Current requirements/decision/status: `README.md`, `ROADMAP.md`, `V2_MASTER_SPEC.md`, `V2_PLAN.md`, `V2_STATUS.md`, `V2_DECISIONS.md`, `V2_RESEARCH.md`, `TESTING.md`, `V2_SECURITY_THREAT_MODEL.md`.
- Accepted phase handoffs: `V2_P11_ACCESSIBILITY_VERIFICATION.md`, `V2_DESIGN_TRACEABILITY.md`, `V2_LOSE_GAIN_TARGET_PLAN.md`, `V2_SECURITY_OPERATIONS.md`.
- New P12 report and unapplied email bodies: `V2_P12_RELEASE_VERIFICATION.md`, `supabase/templates/confirmation.html`, `supabase/templates/recovery.html`.

No application UI/calculation, nutrition dataset, SQL migration or function source changed. H4 Git publication/evidence follows the reviewed allowlist; P11 acceptance has its separate commit above.

## 7. Current authoritative references (2026-12-12)

- [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [email templates](https://supabase.com/docs/guides/auth/auth-email-templates), [template customization change](https://github.com/orgs/supabase/discussions/46599) and [exact redirects](https://supabase.com/docs/guides/auth/redirect-urls).
- [Google App Passwords](https://support.google.com/accounts/answer/185833), [Gmail SMTP settings](https://support.google.com/mail/answer/7104828), and [sending limits](https://support.google.com/mail/answer/22839). App Password availability and limited sending are not guaranteed by a proposed free account.
- [Supabase backups](https://supabase.com/docs/guides/platform/backups) and [CLI recovery](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore): Auth/data/provider recovery exclusions must be deliberate.
- [Vercel environments](https://vercel.com/docs/deployments/environments), [Node selection](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [domains](https://vercel.com/docs/domains/working-with-domains), [Instant Rollback](https://vercel.com/docs/instant-rollback), and [Turnstile hostname format](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/).

P12 source preparation is committed as `8de95ad` (`Prepare V2 release on existing hosted projects`); pre-merge verification documentation as `dfbae29` (`Record V2 release candidate verification`). PR #14 is merged and V2 is live. Final owner acceptance closes P12 on 2026-12-15; this documentation-only closeout merged through PR #42 as `63c0d41`, without direct main push. P13 initially passed, reopened for supplemental security/phone feedback, then completed after the approved PR #43 production closeout on 2026-12-16; see `V2_P13_CLOSEOUT.md`. P14 subsequently completed on 2026-12-16; see `V2_P14_FREEZE.md`. Separate staging provisioning remains pending.
