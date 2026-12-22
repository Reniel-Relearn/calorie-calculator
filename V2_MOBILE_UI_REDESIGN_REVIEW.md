# Four-tab mobile redesign - sequencing and compatibility review

Date: 2026-12-19 (Asia/Manila).
Status: PENDING / DEFERRED; planning only. No implementation branch created.

## Recommendation and execution order

1. Publish the accepted Shanghai production closeout documentation through the separately approved documentation workflow. The 84-food release itself is complete and owner-accepted.
2. Complete F8 community contribution rules and F9 tester-guide preparation, each with its normal review/publication gates. These phases remain NOT STARTED; this review does not authorize their execution.
3. Before broad F10 community sharing, obtain explicit approval for this bounded redesign and create its own implementation branch, suggested name `feature/mobile-ui-redesign`. Preserve and reconcile existing uncommitted documentation and user reference moves before switching branches; do not carry unrelated work into the implementation accidentally.
4. Implement and verify the supplied four-tab brief, then obtain owner staging acceptance and separate production-release approval. Refresh any F9 instructions changed by the new interface before F10 sharing.

This is a recommended sequencing change for owner review, not a claim that the existing F8-F10 phases are complete. Unrelated custom-target, food-research and other backlog features are not prerequisites to this redesign. The Today hero/header backlog should be reviewed within this larger scope rather than implemented twice. The pending Edit food/Back action needs explicit inclusion if desired; it is not automatically completed by restyling Analyze.

## Inputs inspected

The pasted execution prompt and the complete supplied `IMPLEMENTATION.md` were read. All six supplied PNGs were visually inspected. Week and Settings each have two scroll positions of one destination, not separate screens.

Actual local document:

`CalorieCheck-Mobile-UI/assets/reference/v2-ui/approved-mobile/IMPLEMENTATION.md`

Accompanying files: `today.png`, `analyze.png`, `week-overview.png`, `week-daily-breakdown.png`, `settings-overview.png`, `settings-preferences-account.png`.

The prompt's shorter `assets/reference/v2-ui/approved-mobile/` path does not currently match the supplied nested directory. Update execution paths or agree a private reference location before implementation. No files were moved or cleaned during this review.

## Scope and compatibility assessment

The direction fits Vite, semantic HTML, custom CSS, local SVGs and modular vanilla JavaScript. It does not require React, Tailwind, a chart library or generated imagery. Implement real components; never embed the reference screens into the app.

This is larger than a CSS refresh:

- Shared sticky header/navigation, design tokens and Light/Dark/System device-local appearance preference.
- Today hierarchy, date controls, progress and expandable nutrition with existing log actions retained.
- Analyze search/advanced layout and owner-only recent-food review, including stale-food handling and account/session cleanup.
- Week vertical bars, equivalent accessible text, day selection and return navigation context, preserving existing averaging and historical-target semantics.
- Settings overview, accessible editing sheets, isolated target drafts, dirty-state dismissal, review/confirm and the existing atomic save operation.

These are plausible frontend changes with the existing services. No database migration or target-methodology change is inherently required by the visual brief. Compatibility of each interaction, especially recent-entry retrieval and independent name/target saves, must still be established during implementation; this planning review does not certify every contract or test.

Preserve the released 84-food catalog, source-specific Shanghai pieces/servings, partial nutrition, explicit zeros, provenance, historical snapshots and legacy records. New recents and summaries must not invent gram conversions or present unavailable nutrients as zero. Preserve all authentication, deletion, eligibility and effective-target safeguards.

## Execution-prompt corrections and approval boundaries

- The latest request asks for analysis and conditional backlog recording. The embedded instruction to implement immediately is not executed.
- Current branch is `main`. Replace "stay on the current branch" with an explicitly approved branch-creation/switch instruction before future execution. No implementation on main is recommended.
- Dark mode was previously deferred. Record a new scoped decision when implementation is approved; preserve the historical deferral rather than rewriting it.
- Keep nutritional formulas, custom calorie targets, additional foods, meal classification, PWA/offline work and provider/backend changes outside this redesign unless separately approved.
- Preserve the brief's no-new-screenshot, video, trace-image or mockup restriction. Future verification should use interaction tests, accessibility checks and computed layout at the stated widths, plus the owner's rendered staging review. Do not claim pixel-perfect verification.
- The supplied six references cover light mode. Dark mode, sheets, drafts and recovery states require the written contracts and accessibility checks; they are not visually evidenced by those six images.

## Private-reference and working-tree handling

The nested reference directory is currently untracked. Existing image-ignore patterns cover root `assets/reference/v2-ui/`, not this nested wrapper. No `.vercelignore` exists. Vite has explicit HTML entry points and no reference-copy rule in its current configuration, but that alone is not proof that every development/deployment path excludes these files.

Before any publication, establish narrowly scoped Git, deployment and serving exclusions or place private inputs outside the served project root; verify actual build/deployment contents. Do not publish reference PNGs or personal values from them. No ignore/deployment configuration was changed during this planning review.

The working tree also includes pre-existing closeout documentation, a deleted root reference `links.txt`, and untracked `assets/reference/old/` plus other research uploads. Preserve these user changes and review them explicitly before any publication or cleanup. Do not use a blanket `git add .`.

## Verification performed for this review

Read the supplied instructions/references, current operational trackers, architecture overview, relevant frontend save/draft references, Git status, ignore rules and Vite build configuration. This is a planning/documentation change only; no functional tests, build, hosted requests, account actions or implementation verification are claimed.

## Suggested later authorization

After closeout and F8/F9 preparation, the owner can say:

> Approve the four-tab mobile redesign scope. Create `feature/mobile-ui-redesign` after preserving the existing work, use the supplied IMPLEMENTATION.md and six private references, and implement locally with the reviewed compatibility safeguards. Do not take screenshots, change Supabase, commit, push or deploy. Stop for implementation review.

Staging publication and production release remain separately approved steps.
