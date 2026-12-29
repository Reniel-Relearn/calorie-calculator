# CalorieCheck Version 2 — Data Contracts

This document records implemented persistence contracts that later Version 2 phases consume. Database column constraints remain authoritative.

**Approved local extension (2026-12-19):** Native count references and evidence snapshot `1.1.0` are implemented and locally verified. The owner-authorized migration 20261219090000 is now applied and verified on the shared hosted backend. Earlier logs retain their existing snapshots; see [local Shanghai implementation and verification](../catalog/V2_SHANGHAI_LOCAL_VERIFICATION.md).

## Energy Target Contract — Version 1.1.0

The profile stores one selected goal: `maintain`, `lose`, or `gain`. Every current target is immutable after creation except for closing its effective range; an explicit target-affecting profile update appends one successor row.

### Calculation methods

- Maintain, age 18+: methodology `nasem-dri-energy-2023-eer`, version `1.0.0`; target equals the raw EER.
- Lose, age 19+: methodology `nasem-dri-energy-2023-directional-sepv`, version `1.0.0`; target equals raw EER minus `1.96 ×` the applicable adult SEPV.
- Gain, age 19+: the same directional methodology; target equals raw EER plus `1.96 ×` adult SEPV.
- Adult SEPV is `241 kcal/day` for the female equation and `342 kcal/day` for the male equation.

The target snapshot includes canonical age, equation category, height, weight, activity, goal, and—for directional targets—a `directionalAdjustment` object with the method, SEPV, multiplier, displacement, direction, and safety-policy version. Life-stage and directional-safety confirmations are never persisted.

### Safety and precision

- Age 18–18.99 supports Maintain only.
- Lose is unavailable below BMI `18.5`.
- Both directional goals are unavailable below BMI `16` or when the non-persistent safety confirmation is not satisfied.
- A Lose result below the CalorieCheck `1,200 kcal/day` safety boundary is unavailable and is not clamped.
- Goal weight, goal date, desired rate, and forecast data are absent from the contract.
- Core results retain raw calculation precision. Display rounding remains a view concern.

The trusted onboarding/settings RPC boundary validates the selected goal, age, method/version, canonical snapshot, SEPV metadata, displacement arithmetic, BMI policy, and Lose floor. RPC signatures, authenticated ownership, RLS, and historical target selection remain unchanged.

### P13 supplemental validation — hosted application verified 2026-12-16

The additive migration `20261215090000_bound_private_numeric_payloads.sql` rejects non-finite numeric measurements/energy/nutrition, non-finite profile birth dates and food consumption times/dates. Existing finite-value precision and lower bounds are unchanged. Unknown nutrients and unavailable targets remain nullable; known nutrient zero remains valid. The aggregate serialized `input_snapshot`, `assumptions` and `warnings` text is limited to 65,536 bytes per target. This is a storage/validation bound, not a scientific change or new API field/version. Existing food snapshot limits remain intact.

Validated constraints deliberately stop application if existing rows violate them. No automatic repair, value clamp or history rewrite is authorized. Local replay and RPC tests pass. After explicit approval, this eighth migration was applied to the shared hosted backend on 2026-12-16: compatibility violations zero, dry run restricted to this file, eight matching ledger pairs and all six constraints validated. RLS/grant/RPC fingerprints and aggregate row counts are unchanged. This is read-back evidence, not a production adversarial test; the owner reported "Post-migration staging passed" on 2026-12-16 for the requested normal save/edit/delete checklist. This is human-reported acceptance, not an agent-run signed-in test. See [security audit](../security/SECURITY_AUDIT.md).

## Food Log Contract — Version 1.0.0

V2-P6 maps one immutable successful calculator result to one explicit food-log command. An analysis or recalculation does not write data. Persistence begins only when the user activates **Add to Today's Log**.

### Identity and retry

- `requestId` is a browser-generated UUID and becomes the food-log primary key.
- The browser never sends a user ID.
- `create_food_log` derives the owner from `auth.uid()`.
- An identical retry with the same request ID returns the existing row with `idempotent: true`.
- Reusing a request ID with a different payload fails.
- Direct authenticated inserts are revoked; the RPC is the initial-log creation boundary.

### Time fields

- `consumedAt` is the instant when the user first activates the save action.
- `timezoneAtEntry` is copied from the completed profile.
- `localDate` is derived from that instant in `timezoneAtEntry`.
- PostgreSQL validates that the timezone is recognized and that `localDate` matches the instant and timezone.
- A network retry reuses the same instant, timezone, and local date.

### Scalar fields

| Command field | Database column | Meaning |
|---|---|---|
| `requestId` | `id` | Idempotent request and log identifier |
| derived by RPC | `user_id` | Authenticated owner |
| `consumedAt` | `consumed_at` | Unambiguous consumed instant |
| `timezoneAtEntry` | `timezone_at_entry` | Profile IANA timezone captured at entry |
| `localDate` | `local_date` | Stable reporting date |
| `foodId` | `food_id` | Canonical local food ID |
| `foodNameSnapshot` | `food_name_snapshot` | Display name at save time |
| `enteredQuantity` | `entered_quantity` | Quantity shown in the result |
| `enteredUnit` | `entered_unit` | `grams`, `cups`, `milliliters`, or `pieces` |
| `enteredDescriptor` | `entered_descriptor` | Food-specific descriptor or `null` |
| `normalizedAmount` | `normalized_amount` | Calculated mass or volume amount |
| `normalizedUnit` | `normalized_unit` | `g` or `ml` |
| nutrient values | nutrient columns | Unrounded calculation outputs within database precision |
| `nutritionDatasetVersion` | `nutrition_dataset_version` | `v1-demo-2026-09-25` |
| `sourceReference` | `source_reference` | Nutrition source reference captured at save time |
| `calculationSnapshot` | `calculation_snapshot` | Versioned edit and provenance snapshot |

Unavailable nutrients remain `null`. A numeric zero is stored only when the calculation source reports zero.

### Calculation snapshot

The `calculation_snapshot` object uses `schemaVersion: "1.0.0"` and contains:

- `dataset`: display label and immutable dataset version;
- `food`: canonical ID, name, preparation, type, measurement basis, and source metadata;
- `reference`: source reference amount, unit, and nutrition values;
- `serving`: entered and normalized serving values, conversion type, and the specific conversion metadata used;
- `calculation`: scale factor and calculated nutrient values.

The snapshot deliberately omits account data, profile values, aliases, authentication values, and UI state. Its captured reference and conversion metadata allow a later serving edit to recalculate from the saved historical basis without reading current `foods.js` values.

### Save event

After a confirmed save, the private application publishes `caloriecheck:food-log-saved` with only the log ID and stable local date. The daily and weekly controllers use this event to refresh only when the saved date belongs to their current selection. No nutrient or profile data is placed in the event.

## Daily Tracker Contract — Version 1.0.0

V2-P7 queries one owner's food logs for one stored `local_date` and calculates the view on demand. Browser filters reduce the query to the authenticated user and selected date; database grants and Row Level Security remain the authorization boundary.

### Selected date

- The default date is derived from the current instant in the completed profile's IANA timezone.
- Date navigation uses calendar-day arithmetic and does not derive a day from server timezone.
- Previous-day, next-day, direct-date, and Today controls do not navigate later than the user's current local date.
- Existing log `local_date` values remain stable even if a profile timezone changes in a later phase.

### Effective target

- For today, the view selects the latest target whose `effective_from` is no later than the current instant.
- For a completed date, the view selects the latest target that became effective by the end of that calendar date in the profile timezone.
- A missing or null target remains unavailable. The tracker does not substitute maintenance calories or another target.

### Aggregation

- Calories sum every logged `calories_kcal` snapshot for the selected date.
- Each other nutrient is returned as `{ value, availability }`.
- `complete` means every entry has a numeric value, including explicit zero.
- `partial` means the displayed value is the sum of known entries and at least one entry is unavailable. The UI labels it as a known partial total.
- `unavailable` means no entry provides that nutrient; its value remains `null`.
- An empty day has zero logged calories and a separate **No food logged for this day** state. It does not turn absent nutrient evidence into zero.
- Core totals retain calculation precision; display rounding remains in the view layer.

### Refresh and display

- A matching `caloriecheck:food-log-saved` event reloads the selected date after a confirmed write.
- Food rows show the saved name, original serving, normalized serving when useful, local entry time, and calorie snapshot.
- Target comparison uses neutral **remaining** or **above target** wording.
- The target comparison uses a labeled native `meter`; its accessible text states consumed calories and the remaining/above amount.
- Loading, empty, unavailable-target, session-expired, and retryable network states remain distinct.

## Weekly Tracker Contract — Version 1.0.0

V2-P8 queries one owner's logs for one inclusive seven-date range and calculates weekly rows and averages on demand. Database grants and Row Level Security remain the authorization boundary.

### Week boundaries and navigation

- A week always starts Monday and ends Sunday.
- The current week is derived from the current instant in the completed profile's IANA timezone.
- Calendar-date arithmetic uses validated ISO dates and does not depend on the device locale, server timezone, or elapsed 24-hour intervals across daylight-saving transitions.
- Previous-week, next-week, and Current week controls do not navigate later than the user's current local week.
- Every selected week returns exactly seven ordered dates, including elapsed dates with no logs and upcoming dates in the current week.

### Daily rows

- Logs are grouped by their stored `local_date`; existing dates are not recalculated from the current profile timezone.
- Each elapsed day shows calories consumed, the target effective for that date when available, and neutral remaining/above-target text.
- An elapsed date with no logs shows zero consumed calories. This is separate from missing nutrient or target data.
- A future date in the current week is labeled upcoming and is excluded from intake comparison and averages.
- Historical targets resolve independently for each date using the Daily Tracker Contract.

### Average policy

- A completed week divides total intake by seven, including elapsed zero-log dates.
- The current week divides total intake by the number of elapsed dates from Monday through today; future dates are excluded.
- Average target uses only those same elapsed dates that have an applicable numeric target.
- The UI reports how many elapsed dates contribute and labels target coverage as complete, partial, or unavailable.
- Display rounding remains in the view; the summary retains six-decimal calculation precision.

### Presentation and refresh

- The canonical weekly representation is a semantic ordered list with one labeled item per date and text for every value and state.
- No chart is included in V2-P8 because the seven textual day records already communicate the required values without adding mobile density or duplicate interaction. A later chart remains optional only if it adds comprehension and retains full semantic equivalence.
- A matching confirmed save event reloads the selected week without a full page refresh.
- No-history, partial-target, unavailable-target, session-expired, retryable network, current-week, and completed-week states remain distinct.

## Settings and Data-Control Contract — Version 1.0.0

V2-P9 adds authenticated corrections without rewriting provenance or effective history.

### Profile and target settings

- Editable canonical profile fields are display name, date of birth, equation sex, height in centimeters, weight in kilograms, activity category, selected calorie goal, and IANA timezone.
- A display-name-only change updates the profile and keeps the current target row open.
- A change to date of birth, equation sex, height, weight, activity, goal, or timezone requires a newly calculated target payload.
- `update_profile_settings` locks the current profile and target, validates the caller and canonical payload, updates the profile, closes the current target, and creates exactly one successor in one transaction.
- A failed validation or insert rolls back the entire operation. Historical target rows are never overwritten.
- A timezone change affects future day boundaries and new logs. Existing `timezone_at_entry` and `local_date` values remain unchanged.

### Food-log correction

- An edit accepts a positive serving quantity plus an explicit local date and time.
- The editable log's saved calculation snapshot is the only nutrition and serving-conversion source. Current `foods.js` data is not consulted.
- The saved entered unit, descriptor, normalized unit, food identity, dataset identity, reference nutrition, conversion type, and conversion metadata remain immutable.
- The pure editor recalculates normalized amount and nutrients while preserving null nutrients as null and explicit zero as zero.
- `update_food_log` derives ownership from `auth.uid()`, validates the new scalars against the updated snapshot, and returns both the updated log and its prior local date.
- Confirmed edits and deletes refresh the selected daily and weekly ranges affected by the mutation. Canceling deletion performs no write.
- Direct authenticated updates to food-log calculation columns are revoked; delete remains owner-scoped through RLS.

### Account deletion

- The browser sends the current password, exact `DELETE` confirmation, and short-lived CAPTCHA token only to the protected `delete-account` Edge Function.
- The function validates the bearer token with Supabase Auth, rechecks the current password, and performs a hard auth-user deletion with a server-only privileged client.
- The function accepts only exact approved origins, `POST` JSON no larger than 4 KiB, and the three reviewed fields. It consumes one atomic per-user attempt before CAPTCHA-backed password verification; five attempts are allowed in a 15-minute window and later attempts return `429` with `Retry-After`.
- Throttle state is private, callable only through a `service_role` RPC, stores only the user ID, window start, and count, and cascades with auth-user deletion.
- The privileged credential is supplied by the managed Edge Function environment and is never exposed to frontend code or a `VITE_*` variable.
- Deleting `auth.users` cascades the profile, calorie-target history, and food logs through reviewed foreign keys.
- On confirmed success, the browser clears its local session and private application state. Ordinary validation/authentication failures leave the account and data intact and return safe user-facing errors.

## Local native count and published recipe contract - 2026-12-19

- New solid count foods use reference `piece` or `serving`, with direct entered `pieces` or `servings`. Cross-count conversions require positive finite `countPerUnit`, matching `nativeUnit`, source reference and optional boolean `approximate`. They never establish grams/mL/cups.
- `nutritionEvidence` records publisher estimate kind/version/access date/citation/serving definition/assumptions/limitations. A source count reference must carry this evidence. Dataset candidate: `v2-recipe-demo-2026-12-19`, 84 foods.
- Mass/volume logs continue to emit `1.0.0`. Count logs emit `1.1.0`, capturing evidence under `food.nutritionEvidence`, the reference nutrition and conversion metadata. Edits preserve source, reference, evidence, units, conversion and schema version, and recalculate solely from the saved reference.
- The additive migration candidate expands entered units with `servings`, normalized units with `piece`/`serving`, and validates new count snapshot structure/arithmetic/all seven nutrient scalars. Existing RPC signatures, RLS, idempotency, finite values and payload limits remain intact. It has passed disposable local replay only; no hosted contract has changed.
- Known recipe calories contribute to daily/weekly energy. Null nutrients remain unavailable; mixed totals show known partial totals. Approximate portions and published estimates remain identified in UI/history.

## Hosted count-contract application - 2026-12-19

Only the reviewed 20261219090000 migration was applied after fresh protected application backup/restore and compatibility checks. The nine-version ledger, source-identical validator/RPC bodies, execute privileges/search paths and validated constraints passed read-back; RLS, earlier constraints and table grants are preserved. The schema supports both legacy and count snapshots; public frontend release remains separate. See [hosted verification](../catalog/V2_SHANGHAI_HOSTED_PREFLIGHT.md).

## Release notices under ADR 053

One optional `public.app_releases` row per configured environment carries the build UUID, revision, enabled state and announcement time. Only private bound publisher functions may change it on behalf of operators. Repeating an enabled build is idempotent. Disable checks the expected build. Anonymous clients have no read access. Signed-in reads resolve exclusively to staging for enrolled tester UUIDs and production otherwise. Private membership cascades on account deletion. No nutrition, target, snapshot or existing application RPC contract changes. See [operator gates](../releases/DEPLOYMENT_UPDATES.md#shared-supabase-staging).
