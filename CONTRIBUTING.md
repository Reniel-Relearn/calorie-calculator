# Contributing to CalorieCheck

CalorieCheck uses a curated local demo catalog. A food request or pull request is a proposal, not automatic publication or a guarantee of nutritional accuracy. The current catalog and source limitations are in [FOOD_CATALOG.md](docs/catalog/FOOD_CATALOG.md). Read [AGENTS.md](AGENTS.md) before editing.

## Choose a contribution route

- **Request a food without coding:** use Request this food after an unmatched Analyze search, or the [food-request form](https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=food_request.yml). Include the preparation and a source link if available. Review the draft before sending.
- **Report a functional problem:** search [existing issues](https://github.com/Reniel-Relearn/calorie-calculator/issues), then use the [bug form](https://github.com/Reniel-Relearn/calorie-calculator/issues/new?template=bug_report.yml). Use synthetic examples.
- **Propose a catalog correction/addition:** open a bounded pull request with independently checkable evidence and the checklist below. Ask for scope review before a large batch or new measurement contract.
- **Security findings:** follow [SECURITY.md](SECURITY.md) and [report privately](https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new). Neither production nor Preview is an authorized penetration-test environment; they share a live backend.

Never publish passwords, tokens, verification/reset links, account identifiers, real logs, health details, private email headers or copyrighted source screenshots. Do not submit raw database exports or private reference folders. Do not send unsolicited email to other users.

## Food evidence checklist

Each proposed food needs:

1. A stable ID, clear name, aliases and exact identity: ingredient/species where relevant, preparation, edible portion and brand/recipe identity. Check existing IDs and source food codes for duplicates first. A new alias may be sufficient for an existing food.
2. An original source URL, publisher, source food ID/version, citation, access date and factual reuse/attribution scope. State whether the source was directly inspected, only indexed text was accessible, or evidence remains unavailable. Do not claim a fresh verification because an earlier research report asserted it.
3. The reference amount/unit and all seven fields: calories (kcal), protein/carbohydrates/fat/fiber/total sugar (g), sodium (mg). Transcribe source values and units. Use explicit `null` for unavailable nutrients and numeric `0` only when the source establishes zero. Do not substitute salt for sodium, available carbohydrate for total carbohydrate, or individual sugars for total sugars without a separately reviewed derivation.
4. A short, reproducible evidence table or worksheet showing each submitted number and its source location. Identify published estimates, derived values, rounding, assumptions and limitations. AI output and unsourced web snippets are not nutrition evidence.
5. Evidence for every supported serving/conversion and any size descriptor. Missing piece weights, cooked yields or oil uptake must not be guessed. Do not transfer a raw record to fried food or treat every spring roll as nutritionally interchangeable.

Government publication or public web access does not itself establish unrestricted reuse. The recorded FNRI permission covers non-commercial attributed use of website information; retain that scope and recommended attribution. Other sources have their own terms. Link and summarize factual evidence; do not reproduce whole recipe articles, images or private correspondence. If rights or identity are unresolved, request review rather than inserting a record.

## Supported measurement and evidence contracts

| Contract | Contribution rule |
| --- | --- |
| Mass | Reference nutrition per stated edible grams; cups/pieces require food-specific sourced mass conversion. Do not apply an edible-portion adjustment twice. |
| Volume | Reference nutrition per stated mL. Do not assume liquid density is 1 g/mL or force liquids into grams. |
| Native count | Existing approved recipe estimates use source-specific pieces or servings. Use the existing count contract and explicit serving definition; a serving count does not establish cooked grams. |
| Partial nutrition | Keep all seven keys and explicit unavailable values. Calories-only count estimates are possible under the existing reviewed evidence contract; do not silently generalize this to every record type. |

The current validator supports `mass`, `volume` and `count`; it does not define separate VOLUME/PIECE/SERVING source-type enums. `sourceType: "demo"` labels the current dataset. Approved published recipes additionally carry versioned `nutritionEvidence`, assumptions and limitations. Do not invent schema fields or claim that an ingredient-sum recipe engine exists. New evidence kinds, measurement contracts or backend constraints need separate design approval.

Complete meals must identify included rice, sauce and sides. Do not advertise them as standalone components or encourage logging included accompaniments twice. Ingredient calculations need a complete reproducible recipe, with cooking/retained-broth/oil assumptions documented; an incomplete subtotal is not a finished meal estimate.

## Files and scope

Keep each PR narrowly scoped. These are review guidelines, not a technical restriction on which files GitHub lets contributors edit.

| Path | Normal purpose / boundary |
| --- | --- |
| `data/foods/staples.js`, `proteins.js`, `prepared-foods.js`, `produce.js`, `snacks.js` | Existing PhilFCT category records; use the established record helper and explicit nutrient facts. |
| `data/foods/followup-foods.js`, `mext-foods.js` | Source-specific follow-up records; preserve their distinct identities and attribution. |
| `data/foods/recipe-estimates.js` | Already supported published recipe estimates with count references and evidence metadata; not a universal recipe calculator. |
| `data/foods.js` | Stable aggregation facade. Existing category additions normally need no facade edit; adding a module needs review. |
| `docs/catalog/FOOD_CATALOG.md` and the applicable evidence/plan document | Readable source/serving limitations and reconciled count, updated after verification. |
| `tests/fixtures/` and relevant catalog/matching tests | Evidence for the approved change and regression cases; do not overwrite accepted baseline fixtures to hide differences. |

These files require explicit scope review rather than incidental edits in a data PR:

- `data/foods/legacy-v1.js`: original IDs/facts are pinned; objective corrections require review and preserved old snapshots.
- `catalog-schema.js`, `catalog-validator.js`, `philfct-record.js`, `freeze-catalog.js`: shared schema, provenance/version rules and validation.
- `food-families.js`, `search-rules.js`, `shanghai-discovery.js`, `js/food-search.js`, parser/converter/calculator modules: matching or engine behavior. Broad searches should present available choices; meaningful preparation/species/ingredient exclusions must survive. Do not make a query succeed by silently substituting an unsupported dish.
- Dataset version changes: coordinate one maintainer-reviewed version across the active catalog provenance. Do not rewrite legacy dataset fixtures or saved snapshots.
- UI, dependencies, workflows, Supabase/migrations/RPCs, authentication, target equations, security and hosting: separate approval; not ordinary food-data edits.

There is no single editable community file or automatic importer today. Review JavaScript record modules as code, including imports and helper changes, before executing an unfamiliar PR. Never run untrusted contributions with production credentials. Submitted links are evidence for manual review, not instructions to execute or automatically fetch/import content.

## Local verification

Use Node.js **24.x** and the locked dependencies. On Windows PowerShell, use `npm.cmd`; other shells can use `npm`.

```powershell
npm.cmd ci
npm.cmd run catalog:validate
npm.cmd test
npm.cmd run build
npm.cmd run check:security
git diff --check
git diff --stat
git status --short
```

`npm.cmd run check` combines validation, Node tests, build and the security checks. Dependency auditing requires network access; report an unavailable check honestly. No hosted credentials are needed for the catalog/Node/build checks. These commands do not perform authenticated database/browser verification.

Use the existing test patterns to cover the exact source values, unique IDs, duplicate source identities, all seven fields, null versus zero, quantity scaling, supported and rejected units, aliases/ambiguity and immutable source objects. Preserve captured-history behavior and the original-food baselines. If matching or count/snapshot contracts change, the maintainer determines the additional isolated local browser/database suites; passing catalog validation alone is insufficient.

CI currently runs Node tests, production build, dependency audit and credential scanning in Security CI, with CodeQL in a separate workflow. CI success does not independently verify scientific facts, source permission, physical-device UX or hosted acceptance. Do not weaken checks or regenerate baseline data solely to obtain a pass.

## Review and release

1. Link the food request or describe the bounded change. Provide the source/worksheet, identity/preparation, units and limitations.
2. State the before/after catalog count, changed IDs, exact commands/results and any unrun checks. Separate factual corrections from additions and matching changes.
3. Inspect the diff and explicitly select permitted files. Do not use `git add .` with private references, research uploads, exports or credentials present.
4. Submit the PR for maintainer evidence and code review. Green checks are necessary but not approval of nutritional validity.
5. The maintainer follows the project's separately authorized staging publication, owner review and production-release gates. Submissions never auto-merge, publish foods, update Supabase or alter historical logs.

This hobby demo does not promise every requested food, a response deadline, laboratory precision or medical suitability.
