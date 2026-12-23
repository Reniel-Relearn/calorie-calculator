# Authentication email delivery incident — 2026-12-18

**Status:** FUNCTIONAL EMAIL WORKING BY OWNER REPORT; local feedback fix STAGING OWNER-ACCEPTED; DONE / OWNER PRODUCTION-ACCEPTED at 945cbdc. On 2026-12-18 the owner reported "it's working" after the account/recovery test instructions, then approved proceeding with closeout preparation. The report did not itemize the laptop-off condition, mailbox folder, other user's account status or each test outcome; none is inferred. Retain free Gmail. Spam placement remains a known delivery limitation, not a fixed Inbox guarantee. No reproducible ongoing delivery failure is currently reported.

**Authorization:** Owner explicitly approved committing/pushing acceptance docs, marking PR #51 ready, rechecking all exact-head PR/review gates, merging only if all pass, verifying production, synchronizing main and stopping before F8. This supersedes the earlier staging-only restriction. F7 documentation is isolated in ad4a7d3; runtime fix in b91df5c. No SMTP/DNS, credential, schema or food-data change is authorized.

## Findings and evidence

| Finding | Evidence | Conclusion / limit |
| --- | --- | --- |
| Production does not use the developer laptop as its email server | Live Auth configuration points to `smtp.gmail.com:587`; Send Email hook is disabled; public Supabase project and canonical callbacks are configured | Hosted Supabase connects to Gmail. Local Docker/Supabase is not required for this path. Hosted delivery is independent of the laptop; no itemized physical laptop-off test result is inferred from the owner's later general success report |
| F7 request drafts do not send Auth emails | Reviewed F7 commit range has no changes in `js/auth`, the Supabase browser-client module, local Auth configuration or email templates. Request links only prepare `mailto:`/GitHub drafts and copyable text | No SMTP coupling or Auth-mail regression was found in F7 |
| Two signup attempts were for an existing confirmed account | Today at 08:48:15 and 08:49:48 Philippine time: `/signup`, HTTP 200, `user_repeated_signup` | Supabase intentionally returns a generic response; another confirmation message is not expected for these attempts |
| Not every recovery 200 means an email was sent | Today at 09:20:43: `/recover` HTTP 200 without the recovery-request audit action. Official Auth source returns this response for an unknown address | Consistent with the generic unknown-address path; the exact submitted address was not inspected, so no specific typo/account conclusion is asserted |
| Other recovery requests entered the send path | Today at 08:53:25 and 09:16:31: `/recover`, HTTP 200, `user_recovery_requested`; no SMTP-rejection or email-quota error in the retrieved window | No provider handoff failure is recorded for those requests. This is not proof of recipient Inbox placement or confirmation that they correspond to the owner's missing test message |
| A genuinely new signup works now, but reaches Spam | At 12:00:29 Philippine time: `/signup`, HTTP 200, `user_confirmation_requested`. Owner then reported the fresh message present in sender and recipient mailboxes at the same time, with recipient delivery in Spam | Current sending/delivery is demonstrated by the controlled owner test. Spam placement is confirmed. The later 12:11 screenshot records similarity to previously classified spam; the specific filtering signals remain unverified |
| Signup feedback falsely claimed delivery | The released HTML said “We sent” for the same generic response used for duplicate signup | Confirmed application feedback defect, fixed locally below |

No raw recipient addresses, actor IDs, IP addresses, passwords, confirmation links or tokens are included here. Initial owner reports about messages in Sent were clarified: the messages first inspected were dated December 15. Those older messages are not evidence of today's delivery. The later controlled fresh-signup result is separate evidence.

### Live configuration checked read-only

- Email login/signup enabled; email confirmation enabled.
- Sender is the existing public support Gmail address; SMTP username matches that sender.
- Host `smtp.gmail.com`, port `587`; SMTP credential configured.
- Project Auth email cap: **10 emails/hour**; per-user minimum interval: **60 seconds**. Preview and Production share this project.
- No Send Email hook or local/ngrok email handler is enabled.
- Site URL is `https://caloriecheck.vercel.app/`; exact canonical confirmation and recovery callbacks are allowlisted.
- No hosted configuration, credentials, quota, Auth confirmation requirement or CAPTCHA setting was changed.

The read-only CLI comparison also includes normal differences between development and hosted configuration. Those differences were not pushed and are not classified as email defects merely because a diff exists.

## Fix implemented locally

- `index.html`: replace “We sent” with conditional confirmation guidance, explain existing-account login/recovery, and mention Inbox/Spam. Recovery guidance asks users to check the exact account address rather than guaranteeing delivery from a generic response.
- `js/auth/auth-controller.js`: match accessible announcements to the conditional guidance. Successful unknown/registered responses remain indistinguishable; no account-enumeration behavior is introduced.
- `js/auth/auth-errors.js`: email-rate-limit feedback no longer suggests that a project-wide hourly cap necessarily clears in a few minutes. Other endpoint throttling retains its existing handling.
- `tests/auth-foundation.test.js`: verify identical conditional feedback for new/existing signup, conditional recovery feedback for registered/unknown addresses, and provider failures/quotas remaining errors rather than success states.

**These changes are not deployed.** They correct misleading feedback; they cannot change a recipient provider's Spam decision.

### Verification performed

Closeout recheck on 2026-12-18: the first sandboxed attempt could not start Node subprocesses (spawn EPERM). The authorized rerun outside that restriction completed successfully: 520 passed, zero failed/skipped; 129-module build, 76-food validation, dependency audit (zero vulnerabilities) and credential-pattern scan (262 files) passed. No application code or test expectation changed to obtain that result.

- `npm.cmd run check`: **520 tests passed**, zero failures/skips; 76-food catalog validation and 129-module build passed; dependency audit reported zero vulnerabilities; tracked/build credential-pattern scan passed for 261 paths.
- Focused real local controller/UI checks in Chrome 159.0.8154.110 at 320/390/768/1280 pixels: new/duplicate conditional signup, recovery feedback, provider-error/quota states, no page overflow or automated axe violations, zero external requests and page errors.
- Browser service/CAPTCHA responses were synthetic; no live email, login or database mutation was generated by these tests. An initial harness attempt needed an explicit browser context for axe; the corrected run passed without changing application expectations.
- Live configuration and recent log evidence were read through the existing authorized project session. Only allowlisted settings and sanitized timestamp/path/status/action summaries were retained under ignored `.vercel/email-incident/`.
- A separate authentication-only SMTP probe was inconclusive: the Management API returned an opaque 64-character hexadecimal SMTP value, not a validated original Gmail App Password. Attempting that value returned 535; this is **not** evidence that the actual hosted credential is invalid. No password rotation is justified by that diagnostic. The owner's successful fresh delivery is stronger operational evidence. No diagnostic message was sent.

## Why Spam cannot be diagnosed from HTTP 200 alone

Supabase cannot certify final delivery after the email provider accepts a message. Recipient filtering may depend on authentication, reputation, message content and recipient history. Gmail's sender guidance recommends authenticated sending. The owner's 12:11 PM Philippine-time screenshot on 2026-12-18 shows delivery after one second, SPF PASS, DKIM PASS for gmail.com and DMARC PASS. Gmail's stated reason is similarity to messages identified as spam in the past. Authentication failure is not demonstrated for this message. The warning does not isolate a particular template, URL, sender reputation or recipient-history cause; changing SMTP credentials or promising Inbox placement is unsupported.

Google controls `gmail.com` authentication for the current sender. The owner cannot publish app-specific DNS records for `gmail.com`, or treat the free `caloriecheck.vercel.app` website hostname as an owned email domain. A verified custom sending domain gives the project control over authentication and sender identity; it improves the delivery setup but does not guarantee every recipient's Inbox.

## Functional acceptance and remaining publication review

### 1. Authentication evidence and functional acceptance received

The 12:11 PM message screenshot confirms all three authentication checks PASS and one-second delivery, with Spam classification based on similarity to past spam. No further full headers are required. Recipient addresses, message IDs and IPs visible in the screenshots are not copied into this report.

1. For that legitimate message, use **Report not spam** and optionally add the known sender to contacts. This helps the individual mailbox; it is not a global delivery fix.
2. Privately inspect the other user's exact address in Supabase Authentication > Users. If present and confirmed, have them log in with their existing password or use Forgot password once. A signup attempt is not evidence that a confirmed existing account should receive another confirmation. If present but unconfirmed, inspect the Auth event for that single attempt before selecting a resend path. Do not delete/recreate the account or manually bypass confirmation.
3. For the laptop-off test, shut down the developer laptop/Docker, then open https://caloriecheck.vercel.app/ in the phone's normal browser (outside Messenger). Use a genuinely unused address/alias and submit signup once. Record the time, Inbox/Spam location and whether confirmation completes.
4. After confirming that account, log out and request recovery once using that exact address, including any alias. Record the time and folder, then open only the newest reset message and verify new-password login. Respect the existing 60-second per-user interval and shared 10-emails/hour cap; repeated tests can exhaust it.
5. If a message is absent from both recipient folders, correlate its exact test time with support Gmail Sent/All Mail and Supabase Auth logs. Report only time, operation, folder and success/error; keep recipient addresses, tokens and links private.

Laptop-off delivery and Inbox placement are separate results. A delivered Spam message still proves hosted sending worked while the laptop was off. An Inbox result in one mailbox does not guarantee other users' Inbox placement. The owner subsequently reported "it's working". This is general functional acceptance; exact other-user account status and laptop-off recovery details were not supplied. The steps above are a reproduction checklist if a failure recurs, not a requirement to keep repeating successful requests.

### 2. Sender direction — owner chose free Gmail

On 2026-12-18 the owner selected **Keep the current free Gmail sender for now**. Retain the existing SMTP setup; no domain purchase, provider account, credential reset or SMTP/DNS change is required by this decision. The transactional-provider path below is an unapproved future option, not a pending requirement for this incident.

**Recommended:** an owned sending domain plus a transactional provider such as Resend. The website may remain at `caloriecheck.vercel.app`; no account/database/domain migration is required. The existing Gmail support mailbox and F7 request recipient can remain available.

Resend currently lists a free transactional tier of 3,000 emails/month and 100/day; an owned domain is still required and may have its own purchase/renewal cost. No purchase or provider signup is authorized automatically.

If the owner chooses this path:

1. Owner supplies an already owned domain with DNS access, or purchases an approved domain; availability/pricing must be checked before purchase. No domain has been selected or checked.
2. Owner creates/logs into the transactional provider account and verifies account requirements.
3. Add the chosen sending domain/subdomain. Use the provider's actual SPF/return-path and DKIM records; never invent DNS values or create duplicate SPF records for the same hostname. Add/review aligned DMARC policy with the actual domain owner.
4. Verify the domain in the provider. Keep open/click tracking disabled for authentication links.
5. Review sender address/name, provider quota and existing Supabase email cap. Store SMTP credentials only in Supabase's SMTP settings or another approved server-side secret store, never frontend variables, Git, chat or screenshots.
6. After explicit review of the concrete settings, switch only the SMTP sender/provider fields. For Resend's documented integration: host `smtp.resend.com`, port `465`, username `resend`, password is a private provider API key. The From address must use the actual verified domain; none is invented here.
7. Test one fresh signup/confirmation and recovery for an exact confirmed-account address. Verify recipient Inbox/Spam, received authentication results and provider send/delivery/bounce events; a provider “delivered” event still does not certify Inbox placement.
8. Verify on Gmail and one other available recipient provider using controlled accounts. On a phone using mobile data, repeat a bounded recovery test with the developer laptop/Docker off. Report actual results and failures; no untested cross-provider or laptop-off success is implied.
9. Retain a rollback route to the previous sender until acceptance. Do not disable confirmation, expose secrets or raise rate limits simply to make tests pass.

**Zero-cost interim option:** retain Gmail, improve truthful guidance and recipient instructions, and monitor controlled results. No claim that code can force universal Inbox placement is acceptable.

### 3. Publish the application feedback fix separately

The owner explicitly approved the maintenance branch, separate phase commits and staging-only push. Publish the concrete reviewed file set below, verify PR gates and Preview, and stop for owner staging review. Preserve the pending F7 closeout documentation and exclude reference assets/ignored diagnostics. Review staged auth screens on the stable Preview, then use the separately approved checked production-release workflow. Do not start F8 while the owner is resolving this priority incident.

## Closeout publication candidate - 2026-12-18

- Runtime scope: conditional signup/recovery guidance, accessible announcements and accurate email-quota error text. No SMTP, DNS, credentials, confirmation policy, CAPTCHA, data or nutrition change.
- Runtime/test files: index.html; js/auth/auth-controller.js; js/auth/auth-errors.js; tests/auth-foundation.test.js.
- Maintenance documentation: this incident report; TESTING.md; README.md; V2_PLAN.md; V2_STATUS.md.
- F7 acceptance notes are isolated in documentation commit ad4a7d3: V2_F7_REQUEST_INTAKE_REVIEW.md; V2_FOOD_CATALOG_PLAN.md; V2_MASTER_SPEC.md; V2_DECISIONS.md and relevant README/PLAN/STATUS closeout edits. Mixed-document changes require reviewed staging of hunks or an explicitly reviewed combined documentation snapshot; do not discard them.
- Exclude both untracked research PDFs, third-party reference assets, all .vercel diagnostics, environment files and credentials.
- Suggested maintenance commit: Fix authentication email feedback and document delivery findings.
- After approved staging publication, verify the exact PR head, every PR check and the stable Preview deployment. Keep main/production unchanged until staging review and the separate release gate pass.

### Staging owner review checklist

1. Open the established stable Preview link in the approved phone/desktop browser. Existing Preview protection and email callbacks may require Vercel login; this maintenance does not remove it.
2. Check signup's conditional confirmation and existing-account login/recovery guidance. Use a bounded controlled test only if needed; Preview and Production share the hosted Auth quota.
3. Check Forgot password's conditional Inbox/Spam guidance. Do not interpret the generic success screen as recipient delivery evidence.
4. Confirm existing-account login remains usable. No repeat quota-exhaustion tests or intentionally broken SMTP are required on the shared backend; those states are covered locally with synthetic services.
5. Report staging passed or the precise visible problem. Production release requires separate checked approval; F8 stays NOT STARTED during this maintenance handoff.

## Staging publication and owner acceptance - 2026-12-18

- F7 documentation commit: ad4a7d3; email-maintenance commit: b91df5cba74054ce047b5dedcbca6156ea00d6ee. Both pushed to maintenance/auth-email-feedback.
- Draft PR #51: https://github.com/Reniel-Relearn/calorie-calculator/pull/51. All five checks PASS at the accepted head.
- READY Preview: dpl_C1Uyy8Bjp5oPvUEsFJqfDT572BSc. Stable review URL: https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/.
- Exact-source staging configuration, updated guidance, unchanged public service values, eight security headers, logo and stable alias verified. The stable HTML comparison excludes only the exact provider-injected toolbar script; application HTML matches. Preview protection, main and both production aliases remained unchanged.
- Owner explicitly reported "Email maintenance staging passed". This records acceptance of the supplied checklist without inventing further browser/device/email results.
- Acceptance documentation remains local until a separately authorized commit/push. Next gate: explicit production-release approval, fresh exact-head checks/review gates, normal merge, production verification and main synchronization. Stop before F8. No SMTP or provider change is needed.

## Production release authorization - 2026-12-18

Owner approved acceptance-document publication, readying PR #51, fresh exact-head checks/review gates, merge only on success, production verification, main synchronization and stop before F8. The staged runtime accepted at b91df5c is unchanged by this documentation update. Execution and final production verification remain pending here; no SMTP/DNS change or new email tests are authorized or required by this release.

## Email maintenance production verification - 2026-12-18

Acceptance/release-authority commit c715383 passed all five exact-head PR #51 checks, branch/review rules and zero unresolved review threads. The owner-approved normal SHA-locked merge completed as 945cbdc08e5d6f9ed53b6ff38f7b0dd5d815e519 with no bypass. READY Production dpl_GDXThSB9eSmWrJR4eVcTjCmcgR6g serves that main source at both public aliases. Updated conditional signup/recovery guidance and quota feedback are live; the canonical page, two old-root redirects/query preservation, four canonical/old-origin confirmation/recovery entry pages, callback assets, eight security headers, logo, 76-food catalog, public service values and anonymous Auth health all passed bounded read-only checks. Production runtime matches the staging-accepted bundle beyond declared build metadata and exactly two approved native-GitHub-form environment flags. Preview alias and protection remain intact. No live emails, real-token exchange, private-data writes, SMTP/DNS or schema change was performed.

Post-merge Security CI run 50252270787 and CodeQL run 50252270773 both passed at the same source. Local main fast-forwarded to 945cbdc08e5d6f9ed53b6ff38f7b0dd5d815e519 and matches origin/main. F7 closeout documentation is now published through PR #51. Owner final production review of the maintenance remains pending; staging acceptance is not relabeled as a post-deployment test. This release evidence is local/uncommitted pending review; no follow-up branch/publication or F8 work was started.

## Email maintenance final production acceptance - 2026-12-18

Owner reported "Email maintenance production passed" after the public review handoff. Email maintenance is DONE / OWNER-ACCEPTED within the released feedback scope at 945cbdc; recorded technical production checks and main synchronization remain authoritative. This human acceptance does not imply universal Inbox placement, a new sender configuration or unreported physical-device coverage. Gmail is retained with the documented Spam-placement limitation. Release/acceptance notes remain local for reviewed documentation closeout.

The owner then requested organization and verification of proposed foods, a confirmation-success screen, dark mode, meal categories, easier past-date logging and measurement-unit parity. This authorizes analysis only; no new implementation phase, food record, migration, branch, commit, push or deployment is started. Clarify food identities/recipe scope and review a bounded implementation plan before executing those changes. F8 remains NOT STARTED.

## Sources checked 2026-12-18

- [Supabase SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp): hosted Auth delivery/provider configuration.
- [Supabase missing-email troubleshooting](https://supabase.com/kb/troubleshooting/not-receiving-auth-emails-from-the-supabase-project-OFSNzw): distinguish provider handoff from later delivery.
- [Supabase Auth recovery source](https://github.com/supabase/auth/blob/master/internal/api/recover.go), [signup source](https://github.com/supabase/auth/blob/master/internal/api/signup.go), [mail source](https://github.com/supabase/auth/blob/master/internal/api/mail.go): generic recovery response, duplicate signup and sending/error behavior. Source inspection explains the observed events; it is not proof that the hosted binary exactly matches the repository's latest master revision.
- [Gmail sender guidelines](https://support.google.com/mail/answer/81126): authentication and sender practices; no universal Inbox guarantee.
- [Gmail full-header instructions](https://support.google.com/mail/answer/29436?hl=en): browser message menu beside Reply, then Show original.
- [Resend verified domains](https://resend.com/docs/dashboard/domains/introduction), [Supabase SMTP integration](https://resend.com/docs/send-with-supabase-smtp), [current pricing](https://resend.com/pricing): domain prerequisites, SMTP fields and free-tier limits.
