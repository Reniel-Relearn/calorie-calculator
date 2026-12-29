# Calorie Calculator — Codex Repository Instructions

## Purpose

This repository contains a mobile-first food calorie and nutrition calculator.

The product is being developed incrementally in clearly defined versions.

Before making meaningful changes, consult the [documentation index](docs/README.md). Resolve instruction paths from the repository root.

## Required Reading

Read these files before implementing substantial changes:

1. docs/product/PROJECT.md
2. docs/planning/ROADMAP.md
3. docs/design/DESIGN.md
4. docs/engineering/ARCHITECTURE.md
5. docs/engineering/DECISIONS.md
6. docs/engineering/TESTING.md
7. README.md

Use docs/history/PROMPTS.md when continuing the implementation sequence.

Use docs/history/UI_REFERENCE_PROMPT.md only for understanding how the approved visual reference was intended to be generated.

## Current Scope

CURRENT VERSION: Version 2 COMPLETE / FROZEN (2026-12-16)

Version 1 and Version 2 are complete and frozen within their recorded scopes. Read docs/releases/V2_P14_FREEZE.md for the verified release and deferred work. No later version starts automatically.

No implementation phase is currently assigned. Implement only explicitly authorized maintenance or a separately approved post-freeze phase recorded in `docs/planning/V2_STATUS.md` and its applicable plan. Do not start catalog expansion, provider setup or a later version automatically.

## Primary User

The primary user accesses the website from a smartphone.

MOBILE-FIRST IS MANDATORY.

Do not create a desktop-first interface and later shrink it for phones.

Start with the mobile layout and progressively enhance it for larger screens.

If mobile and desktop requirements conflict, prioritize the mobile experience unless explicitly instructed otherwise.

## Version 1 Technology

Prefer:

- semantic HTML
- custom CSS
- vanilla JavaScript

Do not add Bootstrap, Tailwind, React, Vue, or another UI framework unless the user explicitly approves the architectural change.

Avoid unnecessary dependencies.

## Coding Principles

Keep responsibilities separated.

Do not place the entire application in one giant file.

Separate:

- food data
- food matching/search
- serving conversion
- nutrition calculation
- UI rendering
- application state

Avoid duplicated logic.

Use clear names.

Preserve working unrelated code when making changes.

### Engineering standards and change checklist

Apply these checks to each change. Explain deliberate exceptions during review.

- **Readability and KISS.** Use domain names, explicit units and timezone semantics, short cohesive functions and direct control flow. Explain why constraints matter. Prefer existing vanilla JS and tools. Introduce an abstraction only for a demonstrated need.
- **DRY.** Identify one owner for each shared business rule. Reuse it across controls and messages. Preserve independent server validation, independent expected test values and intentional differences in error handling.
- **Single responsibility.** Separate parsing, calculation, storage, orchestration and rendering by reason to change. Avoid mechanical splits based on line count.
- **Open/closed.** Extend existing verified metadata or strategies for established variation. Keep food-specific rules out of unrelated screens.
- **Liskov substitution.** Document observable results, failures, retries and side effects. Check real adapters and test doubles against the same expectations.
- **Interface segregation.** Pass the smallest useful set of service and view operations to each consumer.
- **Dependency inversion.** Keep core rules independent of the DOM, Supabase and system clock. Supply external services and time where workflows are assembled.
- **Review.** Trace the affected flow, characterize behavior before refactoring, and test success, failure and boundary cases. Check mobile layout, keyboard focus, touch and accessibility. Keep structural moves separate from behavior changes.
- **Navigation.** Keep AGENTS.md at the root. Update required reading, incoming and outgoing links, scripts, tests and fixtures in the same change as any approved move. Run `npm run check:paths` and the applicable regression checks. Review historical references and external bookmarks manually.

### File and folder names

- Prefer lowercase kebab-case for project-owned folders, JavaScript, CSS, tests and assets. Name the domain and purpose, for example `food-log-mapper.js` or `food-log-mapper.test.js`. Use the existing extension and runner convention.
- Name visual variants for their intended use. The Light and Dark logo suffixes describe the surrounding theme. System selects the matching file. Keep the light logo as the favicon.
- Preserve recognized entry points, existing documentation filenames, GitHub templates, SQL naming conventions, applied migration timestamps, fixture identifiers and original evidence. Avoid renaming for style alone when a path has an external contract.
- Check exact case, callers, tests, documentation and built URLs together. Verify unchanged asset bytes for name-only moves. Keep dated records at their historical revision and provide a current path map when names change.

## Nutrition Data Rules

Do not use AI to invent nutrition values.

Version 1 uses a clearly identified local DEMO nutrition dataset.

Never present Version 1 demo nutrition values as live API data or guaranteed medical-grade values.

Version 2 retains the curated local demo dataset unless the user explicitly approves a nutrition-source scope change. Production nutrition search is deferred to a future version.

## Serving Rules

Nutrition calculations must scale according to the consumed quantity.

Version 1 distinguishes measurement bases:

- solid foods normalize mass to grams
- liquid foods normalize volume to milliliters
- compatible solid foods may use cups only through a food-specific sourced conversion to grams

Do not force liquid foods through grams unless a specific source-backed cross-basis conversion is explicitly defined.

Conversions such as:

- pieces
- cups
- servings

must be defined per food.

Do not assume that one cup, one piece, or one serving has a universal gram weight.

Pieces and size descriptors are optional Version 1 conveniences. Preserve reliable food-specific support, but prioritize grams, compatible cups, and mL.

## Security

Never expose production API secrets in frontend JavaScript.

Do not commit `.env`.

Use `.env.example` only as documentation until environment variables are actually needed.

### Mandatory database migration gates

Staging and production currently share one Supabase project behind separate Vercel environments. Every hosted schema, policy, RPC or grant change reaches live users immediately. A Preview deployment does not isolate the database. Establish a separate staging database before starting F10 community testing.

1. Inspect migration history and dependencies. Add a forward migration for any change to applied SQL. Review locks, timeouts, nulls, bounds, constraints, role grants, search paths, RLS, data preservation and compatibility with open tabs and the previous frontend. Prefer additive changes. Require a separate reviewed backfill or removal plan for breaking changes.
2. Use local Docker, synthetic identities and disposable fixtures. Replay from a clean schema and test the upgrade from the prior relevant state. Run `npm run test:migrations:local`, the applicable Auth, security and integration suites, and `npm run check`. Test owner, non-owner, anonymous and publisher permissions as applicable. Verify snapshots, historical targets, retries, failures and rollback compatibility. Require the GitHub migration check for publication once available.
3. Before hosted work obtain explicit authorization for the named target and preflight. Verify project identity, ledger, source hashes, existing row compatibility with aggregate-only checks, current encrypted backup and restore evidence, and a recovery owner and plan. Review the exact pending list with a dry run. A dry run alone does not execute or validate SQL. Stop on drift, unexpected files, unsafe locks, failed checks or missing recovery evidence.
4. Report results and obtain explicit application approval for the exact migration set. Repeat the ledger, hash and dry-run checks immediately before applying. Never reset a hosted database, automatically apply migrations from CI or expose credentials or real rows in logs.
5. Verify the ledger, grants, policies, schema lint, preservation counts and approved smoke checks. Record outcomes and unresolved risks. On failure halt rollout, preserve evidence and propose a reviewed forward fix or approved restore. A frontend rollback does not undo SQL. Migration, deployment and release announcement are separate approvals.

## Accessibility

Use semantic HTML.

Provide accessible labels.

Maintain visible keyboard focus.

Use adequate contrast.

Use touch-friendly controls.

Important controls must not depend on hover.

## Responsive Requirements

The application must work at minimum on:

- small smartphones
- standard smartphones
- tablets
- desktop screens

There must be no page-level horizontal overflow.

Touch targets should remain comfortable on phones.

## Roadmap reporting

End every user-facing response for this repository, including brief answers and progress updates, with an overall roadmap table. Use the exact column names and order shown below.

| Phase | Scope | Activity | Status |
|---|---|---|---|

Use the current plan, tracker, explicit owner decisions and verified results. Include completed, active, pending and deferred phases. Group unchanged phases for brevity and distinguish work awaiting review from accepted work.

## Documentation Update Rule

For Version 2 phases, `docs/planning/V2_STATUS.md` is the operational tracker and `docs/planning/V2_PLAN.md` is the executable roadmap. Update the applicable V2 documents after each phase. `docs/history/PROMPTS.md` remains the Version 1 historical prompt tracker unless the user explicitly changes its role.

After completing a planned implementation prompt:

1. Update docs/history/PROMPTS.md:
   - mark the completed prompt as DONE
   - preserve future prompts as NOT SENT
   - do not mark future work complete

2. Update README.md only if:
   - implemented features changed
   - setup instructions changed
   - project status changed

3. Update docs/planning/ROADMAP.md only when:
   - a milestone changes status
   - Version 1 is formally completed
   - the user explicitly approves movement to a later version

4. Update docs/engineering/DECISIONS.md only when:
   - a new architectural/product decision is made
   - an existing accepted decision changes

5. Update docs/engineering/TESTING.md only when:
   - acceptance criteria change
   - a newly required test case is introduced

Do not rewrite documentation unnecessarily.
Do not mark work complete unless it was actually implemented and verified.

## Git Workflow

Do not automatically create Git commits after implementation tasks.

After completing a task:

1. make the requested changes
2. run the relevant checks/tests
3. inspect git diff and git status
4. report the changed files
5. stop and wait for user review

Only create a Git commit when the user explicitly asks you to commit.

Do not push to a remote repository unless explicitly instructed.

Do not create branches unless explicitly instructed.

## Important Restrictions

Do not:

- implement future versions without approval
- invent nutritional data dynamically
- add authentication in Version 1
- add meal tracking in Version 1
- add barcode scanning in Version 1
- add photo recognition in Version 1
- add an AI chatbot in Version 1
- expose API secrets
- introduce frameworks unnecessarily
- create nonfunctional buttons that pretend a feature exists

Prioritize:

1. correctness
2. mobile usability
3. clarity
4. maintainability
5. accessibility
6. future extensibility

## VERSION 2 AUTONOMOUS PHASE WORKFLOW

Whenever the user says **“Proceed with the next V2 phase.”** or an equivalent instruction:

1. Read `AGENTS.md`.
2. Read `docs/product/V2_MASTER_SPEC.md`.
3. Read `docs/planning/V2_PLAN.md`.
4. Read `docs/planning/V2_STATUS.md`.
5. Read `docs/engineering/V2_DECISIONS.md`.
6. Read the relevant entries in `docs/product/V2_RESEARCH.md`.
7. Determine the next unfinished phase from `docs/planning/V2_STATUS.md` and `docs/planning/V2_PLAN.md`.
8. Execute only that phase.
9. Perform required research when the phase calls for it, using current authoritative sources.
10. Implement the phase scope.
11. Run the phase's required tests.
12. Fix failures within phase scope.
13. Update the relevant documentation.
14. Mark the phase `DONE` only after every acceptance criterion passes.
15. Update `docs/planning/V2_STATUS.md` with the completed phase, next phase, blockers, human actions, verified tests, and next intended action.
16. Inspect git status and the relevant diff.
17. Report the phase results and changed files.
18. Recommend one commit message; do not commit, push, tag, merge, or create a branch unless the user explicitly asks.
19. Stop for human review. Do not begin the next phase in the same turn unless the active phase explicitly requires it.

The user does not need to provide the detailed phase prompt again. `docs/planning/V2_PLAN.md` is the executable phase specification.

At the end of a successful phase, state the next planned phase and tell the user they can say **“Proceed with the next V2 phase.”** after review and any desired commit/push.

If a mandatory external action is genuinely required, complete all independent work first, then set the phase to `BLOCKED — USER ACTION REQUIRED` in `docs/planning/V2_STATUS.md`. Provide exact beginner-friendly instructions, including where to click, what non-secret value belongs in each field, what must never be exposed, and what successful completion looks like. Never invent provider IDs, keys, URLs, credentials, or deployment values.
