# Shanghai estimates — staging review

**Date:** 2026-12-19 (Asia/Manila).
**Status:** OWNER STAGING ACCEPTED — 2026-12-19; production technical release verified at `9a38cc1`. Final owner public smoke passed on 2026-12-19.
**Branch / PR:** `feature/shanghai-recipe-estimates`; [draft PR #53](https://github.com/Reniel-Relearn/calorie-calculator/pull/53).

Copy-paste review URL:

```text
https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app/
```

Use the existing Vercel Preview access and your existing CalorieCheck account. This is the same stable hostname already configured for Supabase/Turnstile. No new hostname or provider-setting action is required. Production frontend release is not approved.

## Technical verification

- Separate commits: `ddc5687` records the accepted 81-food production closeout; `65df441` implements the 84-food count/recipe candidate and reviewed evidence. This handoff document is a later documentation-only commit; its final exact-head checks must pass again before handing off. The verified final source/check links are recorded in PR #53 and ignored `.vercel/shanghai/publication/staging-handoff.json`.
- All five initial implementation-head checks passed at `65df441b53ce97e595b97c6681f990a92a8e2378`: verify, Analyze JavaScript and TypeScript, CodeQL, Vercel and Vercel Preview Comments.
- Exact-source READY Preview `dpl_De21PEp5e6mT1XMpJ39owpYmFRQf` was verified as staging with 84 compiled foods, the three approved recipe nutrient references, unique R077, correct current dataset, eight security headers and the existing logo. Public Supabase/Turnstile settings match the previously accepted Preview.
- The stable Preview alias was assigned only after those checks passed. Its application HTML matches the candidate after excluding the exact provider-injected Preview toolbar; unauthenticated Vercel protection remains enabled.
- Main and both public frontend aliases stayed at the previously accepted 81-food source `4665abc`. The shared backend has only the separately owner-approved count migration applied; its backup, compatibility, ledger, RPC and constraint read-back passed. See [hosted evidence](V2_SHANGHAI_HOSTED_PREFLIGHT.md).
- Fresh local `npm.cmd run check` passed 555 tests, production build, zero-vulnerability dependency audit and credential scan. Earlier local evidence includes 279 pgTAP checks, all-84 real local SQL save/retry/edit and four-width calculator/axe checks. No physical-phone or signed-in hosted acceptance is inferred.
- Reference uploads/PDFs, backups, credentials and diagnostic outputs are excluded. The applied migration retains its reviewed byte content, including harmless trailing blank lines; it was not rewritten after application.

## Owner phone/desktop checklist

Use your own account and create only controlled test entries. Existing totals may already contain other foods; compare changes rather than expecting a blank day.

1. Submit **shanghai**. Confirm pork and chicken appear in the Filipino group and RecipeTin appears separately as a related, different recipe. Each requires explicit selection. Try **pork shanghai** and **chicken shanghai**; the opposite filling must not appear.
2. Choose pork and calculate **2 pieces**: **261 kcal**. Confirm **1 serving** means those two recipe pieces. Check the estimate/source note and unavailable sugar. Grams/cups/mL must not be offered as invented conversions.
3. Choose chicken and calculate **1 serving**: **241 kcal**. Check the approximately-five-roll definition; **1 piece** is approximately **48.2 kcal** internally (display rounds to **48 kcal**). The serving plus/minus controls use **0.25** steps.
4. Choose the related RecipeTin reference and calculate **1 piece**: **176 kcal**. Verify its Chinese-style recipe identity, larger piece and unavailable non-calorie nutrients. It must not claim to be a universal Shanghai profile. The source disclosure retains the publisher's oil assumption.
5. Add each controlled entry once. View Today and Week; verify the calories and source-specific portions. These three stated portions total **678 kcal** added to the existing day. After adding the calorie-only entry, nutrient totals must say partial/known totals when other entries supply those nutrients; unavailable values must not silently become zero.
6. Edit only your controlled recipe entry's amount and confirm the recalculation. Reload, verify older entries still render/edit using their captured reference, then remove only your test entries if desired. No existing account/profile/target should need recreation.
7. Check small-screen layout, grouped-list scrolling, touch controls and source disclosure. Check an earlier food (for example boiled okra or rice) still works. Unsupported exclusions such as **shanghai without pork** must not silently calculate a contradictory recipe.

Report **Shanghai staging passed**, or the exact input/selection, expected result, actual result and phone/browser for any issue. Do not share passwords, tokens, reset/confirmation links or private account information.

## Next gate

Stop for owner staging acceptance. After acceptance, production requires a separate explicit release approval, fresh PR/Preview gates, merge and public verification. No further migration is part of that approval unless separately reviewed. F8 and unrelated backlog features remain pending.

## Final technical handoff and owner acceptance - 2026-12-19

The final documentation head `f4f866f45ca6dff08d1b5dea36587408c2d46bcd` passed all five exact-head checks. READY Preview `dpl_7FYatX63rLYki2KF3vnozTbReDtC` was verified with 84 foods and assigned to the same protected stable hostname. Its content/protection, unchanged public frontend aliases/main and clean tracked tree were verified before handoff; draft PR #53 contains the final check links.

The owner subsequently reported **“Shanghai staging passed”**. This completes the human staging gate within the supplied checklist. Acceptance is owner-reported; no additional device/browser, individual test result or agent-run signed-in coverage is inferred.

The approved count migration is already applied and verified. No further migration is needed for the planned frontend release. Acceptance documentation is local and uncommitted, awaiting explicit production-release/publication approval. PR #53 remains draft; no merge, production frontend deployment or F8 work is authorized by staging acceptance alone.

## Shanghai production release authorization - 2026-12-19

The owner explicitly approved committing/pushing the staging acceptance documentation, marking PR #53 ready, rechecking every exact-head/review/Preview gate, merging only if all pass, verifying the 84-food production release and synchronizing main, then stopping before F8. This supersedes staging-only publication limits for this bounded release. Execution is pending at this entry; no successful merge or public acceptance is inferred. The existing count migration is already applied/verified; no further SQL, provider change or unrelated work is authorized.

## Subsequent technical production release

PR #53 merged as `9a38cc1` after the approved release gates passed. Exact-source 84-food production verification, post-merge Security CI/CodeQL and main synchronization passed. See [production evidence and final owner checklist](V2_SHANGHAI_PRODUCTION_VERIFICATION.md). No final public acceptance is inferred from the earlier staging report.
