# Version 2 COMPLETE / FROZEN

**Freeze date:** 2026-12-16 (Asia/Manila).
**Phase:** V2-P14 DONE; owner reviewed and approved freeze documentation publication on 2026-12-16.
**Next implementation phase:** None. No Version 3, catalog implementation or provider setup starts automatically.

## Frozen release baseline

| Item | Recorded baseline |
| --- | --- |
| Initial V2 public release | 2026-12-15; PR #14, `a04f6011f1b44b113b4d04c99bbfc4171e13e4d4` |
| Security/mobile closeout | PR #43, `2832ba460034d8d66fcb5b477e69fb9e85abcc8b` |
| Approved P13 documentation closeout | PR #44, `e18bb35902b40f7aac7c609939dffe6486c45816`; merged 2026-12-16 at 17:52:36 Asia/Manila |
| Verified main/production source at the freeze check | `e18bb35902b40f7aac7c609939dffe6486c45816` |
| READY Production deployment at the freeze check | `dpl_GK5KWrLq7M37cwbh5GU4NiTxh8kd`, target `production`, branch `main` |
| Canonical public address | `https://caloriecheck.vercel.app/` |
| Retained public address | `https://calorie-calculator-gamma-ten.vercel.app/` |
| Hosted backend | Existing Supabase `calorie-calculator`, `refqjrqxtgwfgxdbbcgw`; shared with Preview under ADR-037 |
| Hosted schema | Eight matched migration pairs through `20261215090000_bound_private_numeric_payloads.sql`, verified during the approved 2026-12-16 application |
| Deletion function | `delete-account` ACTIVE v5, JWT verification enabled, reviewed source unchanged at hosted security read-back |
| Runtime/build boundary | Vite, Node 24.x, semantic HTML, custom CSS and modular vanilla JavaScript; no framework migration |
| Package metadata | Manifest remains `2.0.0-dev`; this documentation phase does not publish an npm package or alter runtime metadata |

All five PR #44 checks passed at exact head `d54b148cb18e00e264b55e48a01ca80a9fa65ab0`; no unresolved review thread or admin bypass. Main [Security CI](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49768623394) and [CodeQL](https://github.com/Reniel-Relearn/calorie-calculator/actions/runs/49768623434) passed at `e18bb35`. Local main was fast-forwarded to the same origin/main source. The existing feature branch was aligned to that baseline for the reviewed freeze documents.

PR #44 changes documentation only relative to `2832ba4`; the accepted runtime code, dataset and migrations remain unchanged. This freeze publication also changes documentation only. The owner approved committing/pushing, opening a PR, checking every gate, merging only if they pass and synchronizing main. The publication identity and merge/check results are recorded in that PR and Git history; the table above pins the runtime baseline verified before publication. No tag or further work is authorized.

## Methodology and dataset versions

- Maintenance: `nasem-dri-energy-2023-eer`, version `1.0.0`; NASEM 2023 equations, age 18+ with the separate 18-to-18.99 branch.
- Lose/Gain: `nasem-dri-energy-2023-directional-sepv`, version `1.0.0`; directional safety policy `1.0.0`. Age 19+ uses raw EER minus/plus `1.96 × SEPV` (male-equation SEPV 342 kcal/day, female-equation SEPV 241 kcal/day), subject to the accepted safeguards.
- Safeguards include the non-persistent life-stage/directional confirmations, BMI boundaries, and an unavailable Lose result below the product's 1,200 kcal/day boundary rather than clamping. No goal weight, goal date, desired rate or forecast.
- Nutrition: 11 curated local demo records, `v1-demo-2026-09-25`; food-log snapshot schema `1.0.0`. Source-specific servings, mass/volume separation, missing nutrients and captured historical snapshots remain authoritative.
- The frozen V1 calculator baseline remains `ee81f9d`. V2 adds private tracking around its deterministic calculation path, not a second nutrition calculator.

This records the accepted product method, not a new scientific review, prescription, professional endorsement or clinical validation. See [V2 decisions](../engineering/V2_DECISIONS.md), [research](../product/V2_RESEARCH.md) and [contracts](../engineering/V2_DATA_CONTRACTS.md).

## P14 verification

| Gate | Result and evidence boundary |
| --- | --- |
| P13 approval/current evidence | PASS: explicit owner approval of PR #44 merge and P14; [P13 closeout](../security/V2_P13_CLOSEOUT.md), [security audit](../security/SECURITY_AUDIT.md) and [test report](../security/SECURITY_TEST_REPORT.md) retained |
| Fresh local checks | PASS: 165 tests, 165 passed, zero failed/skipped; Vite build 113 modules; dependency audit zero vulnerabilities; source/build credential-pattern scan passed 214 files |
| Production source/aliases | PASS at 2026-12-16 17:53:21 Asia/Manila: both public aliases point to the exact READY `e18bb35` deployment |
| Public artifact/health | PASS: both roots, app module `/assets/app-ClDFnLqQ.js`, logo, tokenless confirmation/recovery entry routes and anonymous Auth health return HTTP 200 |
| Production configuration | PASS within read-only artifact scope: compiled `production`, retained backend/public-key shape, configured Turnstile, published View today's log focus and expected CSP/HSTS/nosniff/frame-denial headers |
| Scope preservation | PASS: no application, dataset, dependency, migration, provider or private-data change in P14 |
| Documentation/worktree | PASS: 40 root Markdown documents / 163 local links / zero missing; frozen boundaries verified in 13 controlling documents; no next phase assigned. Whitespace and final diff/status checked; only freeze documentation changes and two pre-existing untracked PDFs remain |

Earlier local evidence remains 234 pgTAP assertions in 12 suites; 12 existing and 7 supplemental direct-API groups; final Chrome 60 checkpoints, 1,080 layout checks, 18 keyboard groups and 72 axe scans with zero violations. Those suites were not rerun for this documentation-only phase. Earlier four-engine tests remain historical baseline, not a four-engine retest of the later logo/focus revision.

Owner-reported P12 public flows, logo/keyboard staging and post-migration normal-write acceptance remain human evidence. P14 did not log into a real user's account, send email, complete CAPTCHA, test physical devices, export private rows, load-test production or apply SQL. Raw P14 output is ignored under `.vercel/p13-review/p14-local-check.log`, `pr44-merge.json` and `pr44-production.json`.

## Known limits retained at freeze

- A small demo catalog, not broad/live food search or medical-grade nutrition data; missing source values are not zero.
- Population-based energy estimates, imprecise activity selection and source sex categories; pregnancy/breastfeeding excluded; professional review remains outstanding and no endorsement is claimed.
- Preview and Production share live schema/users/quotas. RLS isolates owners, not environments. Adversarial/destructive suites remain local; separate staging must be revisited before later high-impact remote experiments.
- No per-user quota for distinct authenticated own writes, no unlimited availability/capacity guarantee, and no exhaustive provider-internal penetration-test coverage. Category-specific NEEDS VERIFICATION labels remain in the security audit.
- Gmail delivery and free-provider capacity remain operational dependencies. Protected backups do not capture every provider setting/credential or prove every Auth recovery path.
- Physical iPhone/Safari and dedicated assistive-technology combinations remain unverified where recorded. No new pass is inferred from responsive automation.
- No PWA/offline synchronization, native wrapper, AI parser, barcode/photo feature or broad food catalog was added by the freeze.

## Operational ownership

Reniel Galang remains the maintainer and owner of the GitHub, Vercel, Supabase, Cloudflare and support-mailbox configuration and recovery access. Credentials/recovery keys stay outside the repository. Maintain protected off-device backups, provider access/MFA recovery and the [security monitoring/incident routine](../security/V2_SECURITY_OPERATIONS.md). GitHub CI, CodeQL and Dependabot support review; green checks do not authorize automatic dependency merges.

Report reproducible vulnerabilities through the procedure in [SECURITY.md](../../SECURITY.md); prioritize confirmed release blockers, use isolated tests and reviewed fixes, and obtain explicit approval before hosted migrations or production rollout. A frontend rollback does not undo shared schema/data changes. No further provider setup or backup exercise is required solely to publish this documentation freeze.

## Deferred work and publication handoff

1. The owner reviewed the freeze documents and approved publication on 2026-12-16. Publish as `Freeze CalorieCheck Version 2` through a PR, merge only after all checks pass, synchronize main and stop.
2. The owner explicitly prohibited tagging during publication. No tag is created or pushed. `e18bb35` is the verified runtime baseline; the publication merge identity remains available in Git history.
3. Resume the Filipino catalog branch only with separate authorization: synchronize it with the release baseline, reconcile F1 source availability and FNRI's non-commercial attribution permission, then review F2-F5 toward 60–100 total sourced records. Do not invent missing values or treat permission as nutrient verification.
4. Separate hosted staging remains pending; review it before high-impact future remote schema/security work. No project is created automatically.
5. Home-screen shortcut/PWA, further UI refinements, additional physical-device/assistive checks and reviewed abuse-quota work remain separate backlog items. No automatic Version 3 begins.

The frozen release stays available at its existing public addresses during documentation publication. No next implementation phase is assigned in `V2_STATUS.md`.
