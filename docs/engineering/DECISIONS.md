# Calorie Calculator — Architecture Decision Record

# ADR-001 — Incremental Version Development

STATUS: ACCEPTED

## Decision

Build the product in defined versions rather than attempting the entire final application immediately.

## Reason

This reduces complexity and lets the core nutrition workflow be validated before advanced functionality is added.

---

# ADR-002 — Mobile-First Product Design

STATUS: ACCEPTED

## Decision

The phone experience is the primary design target.

CSS and UI architecture begin with mobile and progressively enhance for tablet and desktop.

## Reason

The expected primary user accesses the calorie calculator through a smartphone.

## Consequence

Desktop is not the source layout from which mobile is reduced.

When layouts conflict, mobile usability receives priority.

---

# ADR-003 — Vanilla Frontend for Version 1

STATUS: ACCEPTED

## Decision

Use semantic HTML, custom CSS, and vanilla JavaScript for Version 1.

## Reason

The current product does not require the complexity of a frontend framework.

This also keeps the first implementation easier to understand and debug.

## Reconsider When

The application becomes complex enough that a framework provides a clear architectural benefit.

---

# ADR-004 — Do Not Use Bootstrap by Default

STATUS: ACCEPTED

## Decision

Do not introduce Bootstrap for Version 1.

## Reason

Mobile-first responsive design does not require Bootstrap.

The project has a custom visual direction and can implement responsive behavior cleanly using custom CSS and media queries.

## Reconsider When

A future requirement creates a clear benefit that outweighs the additional framework dependency.

---

# ADR-005 — Local Demo Dataset First

STATUS: ACCEPTED

## Decision

Version 1 uses a small local nutrition dataset.

## Reason

This lets us build and verify:

- search
- food matching
- serving conversion
- calculation
- UI states

without coupling development to an external API.

## Consequence

The interface must identify this data as demo/local nutrition data.

---

# ADR-006 — Nutrition Must Be Source-Based

STATUS: ACCEPTED

## Decision

AI must not fabricate nutrition information.

Production nutrition values will come from trusted nutrition data sources.

## Reason

Nutrition values should be traceable to data rather than generated guesses.

---

# ADR-007 — No Backend in Version 1

STATUS: ACCEPTED

## Decision

Version 1 does not require a backend.

## Reason

The local demo dataset can run entirely in the browser.

## Future

A backend is expected when real external nutrition APIs and secret credentials are introduced.

---

# ADR-008 — Food-Specific Serving Conversion

STATUS: ACCEPTED

## Decision

Conversions for pieces, cups, and servings are food-specific.

## Reason

Household units do not correspond to universal gram weights.

## Consequence

Conversion metadata belongs with each food record.

---

# ADR-009 — No Authentication in Version 1

STATUS: ACCEPTED

## Decision

Do not implement Sign In, user accounts, or authentication.

## Reason

Authentication provides no value to the Version 1 core food-analysis workflow.

---

# ADR-010 — No Persistent Tracking in Version 1

STATUS: ACCEPTED

## Decision

Do not implement daily history, meal logging, saved meals, or nutrition goals.

## Reason

These features belong to later versions.

---

# ADR-011 — No Real `.env` Until Needed

STATUS: ACCEPTED

## Decision

Keep `.env.example` for future configuration documentation.

Do not create real secrets for Version 1.

## Reason

Version 1 uses no external private API credentials.

---

# ADR-012 — Honest Result Confidence

STATUS: ACCEPTED

## Decision

The product should communicate ambiguity instead of silently pretending every search has one exact answer.

## Reason

Foods such as:

chicken

burger

rice

can represent many nutritionally different foods.

The user should select a more specific match when necessary.

# ADR-013 — Missing Amount Requires User Input

STATUS: ACCEPTED

## Decision

Do not automatically assign a default serving amount when the user identifies a food without specifying quantity.

Instead transition to:

NEEDS_AMOUNT

## Reason

Food identification and consumed quantity are separate facts.

Automatically assuming 100 g or one serving could produce a misleading calorie result.

---

# ADR-014 — Demo Nutrition Records Require Provenance

STATUS: ACCEPTED

## Decision

Each Version 1 demo food record should contain source metadata describing where its reference nutrition information was curated from.

Suggested metadata:

- sourceType
- sourceName
- sourceReference

## Reason

Nutrition values should remain traceable even while Version 1 uses a small local demo catalog.

## UI Consequence

The application still displays:

Demo nutrition dataset

because it does not yet query a live production nutrition API.

---

# ADR-015 — Food-Specific Serving Descriptors

STATUS: ACCEPTED

## Decision

Descriptors such as:

- medium
- large
- slice

may be supported only when the matched food defines their conversion.

## Reason

These descriptors do not represent universal weights.

Example:

"1 medium banana"

is valid because the banana record may define what "medium" represents.

---

# ADR-016 — Version 1 Quantity Safety Limit

STATUS: SUPERSEDED BY ADR-023

## Decision

Version 1 limits normalized quantity to:

5,000 g equivalent per individual calculation.

## Reason

This prevents accidental extreme quantities from producing meaningless application output.

## Important

This is an application validation limit.

It is not a dietary, nutritional, or medical recommendation.

---

# ADR-017 — Client-Required Version 1 Measurement Model

STATUS: ACCEPTED

## Decision

Version 1 primary measurement support is:

- grams for solid foods
- cups for compatible solid foods with a source-backed conversion
- milliliters (mL) for liquid foods

The data model identifies whether a food is solid or liquid and whether its normalized measurement basis is mass or volume.

## Reason

The client clarified that mass and volume are distinct required product paths. Treating every consumed amount as a gram quantity cannot correctly represent volume-based nutrition references.

---

# ADR-018 — Mass and Volume Normalize Separately

STATUS: ACCEPTED; QUANTITY-LIMIT CLAUSE SUPERSEDED BY ADR-023

## Decision

Mass-based foods normalize to grams. Volume-based foods normalize to milliliters.

Nutrition scales using:

reference nutrient × consumed normalized amount / reference amount

The normalized amount unit must match the record's reference unit.

The existing 5,000 g safeguard applies to normalized mass. An appropriate mL safeguard must be explicitly decided before or during Prompt 6.1 and is not inferred from the mass limit.

The preceding quantity-limit rule is retained as decision history and is superseded by ADR-023. The separate mass and volume normalization decision remains accepted.

## Consequence

Food records need an explicit measurement basis, reference amount, and reference unit. Liquids are not converted through grams unless a future record supplies a source-backed cross-basis conversion.

---

# ADR-019 — Cups Remain Food-Specific

STATUS: ACCEPTED

## Decision

Cups are supported only for compatible solid foods whose records define a meaningful, sourced gram conversion.

## Reason

A cup is a household volume whose mass depends on the food. A universal cup-to-gram constant would produce incorrect nutrition results.

## Relationship

This decision reaffirms ADR-008 under the revised primary measurement model.

---

# ADR-020 — Pieces and Serving Descriptors Are Optional

STATUS: ACCEPTED

## Decision

Pieces, servings, and descriptors such as small, medium, and large are optional Version 1 conveniences rather than completion requirements.

Reliable existing support remains valid and must stay food-specific. Unsupported piece or descriptor inputs do not cause Version 1 acceptance to fail when the required grams, cups, and mL paths pass.

## Relationship

ADR-015 remains valid for any optional descriptor that is retained.

---

# ADR-021 — Unit-Aware Amount Adjustment

STATUS: ACCEPTED

## Decision

The Version 1 result control provides decrement, direct numeric entry, and increment actions.

Recommended steps are:

- 10 g for grams
- 0.25 cup for cups
- 10 mL for milliliters
- 1 piece when optional piece support is retained

Decrement must not produce zero or a negative quantity. All adjustment methods use the same validation and recalculation path.

## Reason

Users need both fast touch adjustment and precise direct entry on mobile.

---

# ADR-022 — Liquid Demo Coverage

STATUS: ACCEPTED

## Decision

Before Version 1 can be complete under the revised measurement requirements, the demo catalog must contain at least one sourced liquid record and exercise the mL pathway end to end. Two simple liquid records are preferred so the implementation is not hard-coded to one record.

Candidate records for Prompt 4.1 are Whole Milk and Orange Juice. Their inclusion and values require authoritative source verification.

## Consequence

Prompt R1 does not add food records. Dataset enrichment belongs to Prompt 4.1.

---

# ADR-023 — No Arbitrary Quantity Ceiling for Version 1 Nutrition Calculation

STATUS: ACCEPTED

## Decision

Version 1 validates normalized quantities by numeric correctness and measurement compatibility:

- normalized mass in grams must be numeric, finite, and greater than zero
- normalized volume in milliliters must be numeric, finite, and greater than zero
- calculation output must remain finite

Version 1 does not impose an arbitrary maximum gram or milliliter amount.

Food-specific cups, pieces, servings, and descriptors follow the same rule after their sourced conversion produces a normalized amount.

## Reason

Nutrition scales proportionally from the food record's authoritative reference amount. The project has no nutrition-data standard, product requirement, or technical constraint that justifies rejecting an otherwise valid amount solely because it exceeds a chosen serving-size ceiling.

Serving sizes are not maximum allowed quantities or health recommendations.

## Consequence

The application still rejects missing required amounts, malformed values, zero, negative values, NaN, Infinity, -Infinity, incompatible measurement bases, and non-finite calculation results.

Any future input limit introduced for UI, abuse prevention, API, database, or business reasons requires an explicit documented justification. It must not be presented as nutrition or health guidance.

## Supersedes

This decision supersedes ADR-016 and the quantity-limit clause in ADR-018 while preserving ADR-018's separate mass and volume normalization model.

---

# ADR-024 — Version 1 Frozen Scope

STATUS: ACCEPTED

## Decision

Freeze Version 1 as a static, mobile-first HTML/CSS/JavaScript application using an 11-record curated local demo nutrition dataset.

The frozen measurement model is:

- mass-based solids normalize to grams
- compatible solids may use a food-specific sourced cup conversion to grams
- volume-based liquids normalize to milliliters
- pieces and serving descriptors remain optional and food-specific

Nutrition scales from `referenceAmount`, `referenceUnit`, `measurementBasis`, and `nutritionPerReference`. Legacy `referenceWeightGrams` values on existing solid records are compatibility metadata rather than the authoritative reference model. Valid quantities are compatible, numeric, finite, and greater than zero; Version 1 has no arbitrary gram or milliliter ceiling.

## Release Boundary

Version 1 has no backend, production nutrition API, database, authentication, persistent tracking, analytics, or runtime secrets. Production nutrition search and other expanded product capabilities remain Version 2 or later work.

## Validation Status

The release matrix passed in Google Chrome and Microsoft Edge. Firefox, Safari, and dedicated screen-reader and platform accessibility combinations remain unverified external environments rather than passed or failed environments.

## Consequence

Version 1 is complete and frozen for its validated demo scope. Changes beyond release documentation or clearly justified maintenance require a new approved scope and must not silently expand Version 1.

## Version 2 release boundary

Version 2 COMPLETE / FROZEN on 2026-12-16 is recorded in [V2-ADR-038](V2_DECISIONS.md#v2-adr-038---freeze-the-verified-version-2-scope) and [V2_P14_FREEZE.md](../releases/V2_P14_FREEZE.md). Version 1 decisions above remain historical and unchanged. No next implementation phase or automatic later version is assigned.
