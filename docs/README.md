# CalorieCheck documentation

See the [PR #76 infrastructure preflight](releases/PR76_INFRASTRUCTURE_PREFLIGHT.md) for the current Preview and migration gates.

[Public tester quick start](../README.md#public-tester-quick-start) · [Run locally](../README.md#run-locally) · [Report a bug](https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=bug_report.yml) · [Report security concerns privately](../SECURITY.md)

## Where to start

For manual release notices, see [local review](releases/DEPLOYMENT_UPDATES.md#try-the-synthetic-review) and [shared Supabase staging](releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging).

| Task | First stop | Follow up |
|---|---|---|
| Find current work | [Live checklist](planning/V2_STATUS.md#current-overall-progress-checklist---through-community-testing) | [Phase 2 scope and approvals](planning/PHASE_2_USER_REQUESTED_FEATURES.md) and [execution plan](planning/V2_PLAN.md) |
| Make a change | [Repository instructions](../AGENTS.md) | [Architecture](engineering/ARCHITECTURE.md), [decisions](engineering/V2_DECISIONS.md) and [testing](engineering/TESTING.md) |
| Understand a calculation | [Product specification](product/V2_MASTER_SPEC.md) | [Target methodology](product/V2_LOSE_GAIN_TARGET_PLAN.md) and [data contracts](engineering/V2_DATA_CONTRACTS.md) |
| Check or propose a food | [Catalog and limitations](catalog/FOOD_CATALOG.md) | [Source matrix](catalog/V2_FOOD_SOURCE_MATRIX.md), [serving evidence](catalog/V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md) and [contribution guide](../CONTRIBUTING.md) |
| Review the mobile interface | [Four-tab redesign](design/V2_MOBILE_UI_REDESIGN_REVIEW.md) | [Accessibility verification](releases/V2_P11_ACCESSIBILITY_VERIFICATION.md) |
| Understand release boundaries | [V2 freeze](releases/V2_P14_FREEZE.md) | [Security operations](security/V2_SECURITY_OPERATIONS.md) and [release verification](releases/V2_P12_RELEASE_VERIFICATION.md) |

The status tracker records what has been accepted. The plan describes the work and the decision log explains why. Dated reports preserve the behavior and test results at their own revisions. Use the live checklist for later changes.

## Trace a food log

1. [Analyze](../js/app.js) combines [input parsing](../js/input-parser.js) and [food matching](../js/food-search.js) against the [catalog](../data/foods.js).
2. [Serving conversion](../js/serving-converter.js) checks the selected amount and unit. [Nutrition calculation](../js/nutrition-calculator.js) scales the available nutrients.
3. The [save controller](../js/logs/food-log-controller.js) prepares a [snapshot](../js/logs/food-log-mapper.js). The [service](../js/logs/food-log-service.js) calls `create_food_log`. Check the [count-reference migration](../supabase/migrations/20261219090000_add_recipe_count_references.sql) for the database contract.
4. [Today](../js/dashboard/daily-summary.js) and [Week](../js/dashboard/weekly-summary.js) summarize saved entries. Check [retry behavior](../tests/food-log-controller.test.js) and [snapshot handling](../tests/log-row-contract.test.js) before changing this flow.

Run `npm run check:paths` and `npm run check` from the repository root. See [browser regression instructions](engineering/TESTING.md#webkit-focus-regression) for the separate mobile fixture.

## Former root paths

Search this page for an old filename. Each link goes to its current location under `docs/`. Paths in historical commands, reports and evidence may describe an earlier checkout. For old bookmarks, replace the filename after `blob/main/` with the new repository path. Commit-specific links still identify their original revision.

### Planning

| Former root file | Current path |
|---|---|
| `PHASE_2_USER_REQUESTED_FEATURES.md` | [docs/planning/PHASE_2_USER_REQUESTED_FEATURES.md](planning/PHASE_2_USER_REQUESTED_FEATURES.md) |
| `ROADMAP.md` | [docs/planning/ROADMAP.md](planning/ROADMAP.md) |
| `V2_PLAN.md` | [docs/planning/V2_PLAN.md](planning/V2_PLAN.md) |
| `V2_STATUS.md` | [docs/planning/V2_STATUS.md](planning/V2_STATUS.md) |

### Product and research

| Former root file | Current path |
|---|---|
| `PROJECT.md` | [docs/product/PROJECT.md](product/PROJECT.md) |
| `V2_LOSE_GAIN_TARGET_PLAN.md` | [docs/product/V2_LOSE_GAIN_TARGET_PLAN.md](product/V2_LOSE_GAIN_TARGET_PLAN.md) |
| `V2_MASTER_SPEC.md` | [docs/product/V2_MASTER_SPEC.md](product/V2_MASTER_SPEC.md) |
| `V2_RESEARCH.md` | [docs/product/V2_RESEARCH.md](product/V2_RESEARCH.md) |

### Engineering and testing

| Former root file | Current path |
|---|---|
| `ARCHITECTURE.md` | [docs/engineering/ARCHITECTURE.md](engineering/ARCHITECTURE.md) |
| `DECISIONS.md` | [docs/engineering/DECISIONS.md](engineering/DECISIONS.md) |
| `TESTING.md` | [docs/engineering/TESTING.md](engineering/TESTING.md) |
| `V2_DATA_CONTRACTS.md` | [docs/engineering/V2_DATA_CONTRACTS.md](engineering/V2_DATA_CONTRACTS.md) |
| `V2_DECISIONS.md` | [docs/engineering/V2_DECISIONS.md](engineering/V2_DECISIONS.md) |

### Catalog and food evidence

| Former root file | Current path |
|---|---|
| `FOOD_CATALOG.md` | [docs/catalog/FOOD_CATALOG.md](catalog/FOOD_CATALOG.md) |
| `V2_F1_SOURCE_REVALIDATION.md` | [docs/catalog/V2_F1_SOURCE_REVALIDATION.md](catalog/V2_F1_SOURCE_REVALIDATION.md) |
| `V2_F2_CATALOG_FOUNDATION.md` | [docs/catalog/V2_F2_CATALOG_FOUNDATION.md](catalog/V2_F2_CATALOG_FOUNDATION.md) |
| `V2_F3_CATALOG_REVIEW.md` | [docs/catalog/V2_F3_CATALOG_REVIEW.md](catalog/V2_F3_CATALOG_REVIEW.md) |
| `V2_F4_MATCHING_SERVING_VERIFICATION.md` | [docs/catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md](catalog/V2_F4_MATCHING_SERVING_VERIFICATION.md) |
| `V2_F5_CLOSEOUT.md` | [docs/catalog/V2_F5_CLOSEOUT.md](catalog/V2_F5_CLOSEOUT.md) |
| `V2_F5_STAGING_VERIFICATION.md` | [docs/catalog/V2_F5_STAGING_VERIFICATION.md](catalog/V2_F5_STAGING_VERIFICATION.md) |
| `V2_F6_CLOSEOUT.md` | [docs/catalog/V2_F6_CLOSEOUT.md](catalog/V2_F6_CLOSEOUT.md) |
| `V2_F6_DOMAIN_REVIEW.md` | [docs/catalog/V2_F6_DOMAIN_REVIEW.md](catalog/V2_F6_DOMAIN_REVIEW.md) |
| `V2_F7_REQUEST_INTAKE_REVIEW.md` | [docs/catalog/V2_F7_REQUEST_INTAKE_REVIEW.md](catalog/V2_F7_REQUEST_INTAKE_REVIEW.md) |
| `V2_F8_CONTRIBUTION_REVIEW.md` | [docs/catalog/V2_F8_CONTRIBUTION_REVIEW.md](catalog/V2_F8_CONTRIBUTION_REVIEW.md) |
| `V2_F9_TESTER_GUIDE_REVIEW.md` | [docs/catalog/V2_F9_TESTER_GUIDE_REVIEW.md](catalog/V2_F9_TESTER_GUIDE_REVIEW.md) |
| `V2_FOOD_CATALOG_PLAN.md` | [docs/catalog/V2_FOOD_CATALOG_PLAN.md](catalog/V2_FOOD_CATALOG_PLAN.md) |
| `V2_FOOD_FOLLOWUP_STAGING_REVIEW.md` | [docs/catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md](catalog/V2_FOOD_FOLLOWUP_STAGING_REVIEW.md) |
| `V2_FOOD_SOURCE_MATRIX.md` | [docs/catalog/V2_FOOD_SOURCE_MATRIX.md](catalog/V2_FOOD_SOURCE_MATRIX.md) |
| `V2_SHANGHAI_HOSTED_PREFLIGHT.md` | [docs/catalog/V2_SHANGHAI_HOSTED_PREFLIGHT.md](catalog/V2_SHANGHAI_HOSTED_PREFLIGHT.md) |
| `V2_SHANGHAI_LOCAL_VERIFICATION.md` | [docs/catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md](catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md) |
| `V2_SHANGHAI_PRODUCTION_VERIFICATION.md` | [docs/catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md](catalog/V2_SHANGHAI_PRODUCTION_VERIFICATION.md) |
| `V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md` | [docs/catalog/V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md](catalog/V2_SHANGHAI_REFERENCE_CONTRACT_REVIEW.md) |
| `V2_SHANGHAI_STAGING_REVIEW.md` | [docs/catalog/V2_SHANGHAI_STAGING_REVIEW.md](catalog/V2_SHANGHAI_STAGING_REVIEW.md) |

### Design and interface reviews

| Former root file | Current path |
|---|---|
| `DESIGN.md` | [docs/design/DESIGN.md](design/DESIGN.md) |
| `V2_DESIGN_REFERENCES.md` | [docs/design/V2_DESIGN_REFERENCES.md](design/V2_DESIGN_REFERENCES.md) |
| `V2_DESIGN_REVISION_AUDIT.md` | [docs/design/V2_DESIGN_REVISION_AUDIT.md](design/V2_DESIGN_REVISION_AUDIT.md) |
| `V2_DESIGN_REVISION_PLAN_PROPOSAL.md` | [docs/design/V2_DESIGN_REVISION_PLAN_PROPOSAL.md](design/V2_DESIGN_REVISION_PLAN_PROPOSAL.md) |
| `V2_DESIGN_TRACEABILITY.md` | [docs/design/V2_DESIGN_TRACEABILITY.md](design/V2_DESIGN_TRACEABILITY.md) |
| `V2_DESIGN_VERIFICATION.md` | [docs/design/V2_DESIGN_VERIFICATION.md](design/V2_DESIGN_VERIFICATION.md) |
| `V2_DESIGN_WIREFRAMES.md` | [docs/design/V2_DESIGN_WIREFRAMES.md](design/V2_DESIGN_WIREFRAMES.md) |
| `V2_HISTORY_SETTINGS_REVISION.md` | [docs/design/V2_HISTORY_SETTINGS_REVISION.md](design/V2_HISTORY_SETTINGS_REVISION.md) |
| `V2_MOBILE_UI_REDESIGN_REVIEW.md` | [docs/design/V2_MOBILE_UI_REDESIGN_REVIEW.md](design/V2_MOBILE_UI_REDESIGN_REVIEW.md) |
| `V2_NAVIGATION_REVISION.md` | [docs/design/V2_NAVIGATION_REVISION.md](design/V2_NAVIGATION_REVISION.md) |
| `V2_PRIMARY_FLOWS_REVISION.md` | [docs/design/V2_PRIMARY_FLOWS_REVISION.md](design/V2_PRIMARY_FLOWS_REVISION.md) |
| `V2_VISUAL_FOUNDATIONS.md` | [docs/design/V2_VISUAL_FOUNDATIONS.md](design/V2_VISUAL_FOUNDATIONS.md) |

### Security and operations

| Former root file | Current path |
|---|---|
| `AUTH_EMAIL_DELIVERY_INCIDENT.md` | [docs/security/AUTH_EMAIL_DELIVERY_INCIDENT.md](security/AUTH_EMAIL_DELIVERY_INCIDENT.md) |
| `SECURITY_AUDIT.md` | [docs/security/SECURITY_AUDIT.md](security/SECURITY_AUDIT.md) |
| `SECURITY_TEST_REPORT.md` | [docs/security/SECURITY_TEST_REPORT.md](security/SECURITY_TEST_REPORT.md) |
| `V2_P10_SECURITY_VERIFICATION.md` | [docs/security/V2_P10_SECURITY_VERIFICATION.md](security/V2_P10_SECURITY_VERIFICATION.md) |
| `V2_P13_CLOSEOUT.md` | [docs/security/V2_P13_CLOSEOUT.md](security/V2_P13_CLOSEOUT.md) |
| `V2_P13_FINAL_AUDIT.md` | [docs/security/V2_P13_FINAL_AUDIT.md](security/V2_P13_FINAL_AUDIT.md) |
| `V2_PUBLIC_SECURITY_HARDENING_PLAN.md` | [docs/security/V2_PUBLIC_SECURITY_HARDENING_PLAN.md](security/V2_PUBLIC_SECURITY_HARDENING_PLAN.md) |
| `V2_SECURITY_OPERATIONS.md` | [docs/security/V2_SECURITY_OPERATIONS.md](security/V2_SECURITY_OPERATIONS.md) |
| `V2_SECURITY_THREAT_MODEL.md` | [docs/security/V2_SECURITY_THREAT_MODEL.md](security/V2_SECURITY_THREAT_MODEL.md) |

### Release records

| Former root file | Current path |
|---|---|
| `V2_G3_STAGING_VERIFICATION.md` | [docs/releases/V2_G3_STAGING_VERIFICATION.md](releases/V2_G3_STAGING_VERIFICATION.md) |
| `V2_P11_ACCESSIBILITY_VERIFICATION.md` | [docs/releases/V2_P11_ACCESSIBILITY_VERIFICATION.md](releases/V2_P11_ACCESSIBILITY_VERIFICATION.md) |
| `V2_P12_RELEASE_VERIFICATION.md` | [docs/releases/V2_P12_RELEASE_VERIFICATION.md](releases/V2_P12_RELEASE_VERIFICATION.md) |
| `V2_P14_FREEZE.md` | [docs/releases/V2_P14_FREEZE.md](releases/V2_P14_FREEZE.md) |

### Historical prompts

| Former root file | Current path |
|---|---|
| `PROMPTS.md` | [docs/history/PROMPTS.md](history/PROMPTS.md) |
| `UI_REFERENCE_PROMPT.md` | [docs/history/UI_REFERENCE_PROMPT.md](history/UI_REFERENCE_PROMPT.md) |
