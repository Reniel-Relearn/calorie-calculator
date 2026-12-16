-- Security audit: PostgreSQL numeric NaN compares greater than finite values,
-- so the existing positive/nonnegative checks alone do not reject it.
-- Preserve existing lower bounds, NULL nutrients and target precision.
alter table public.profiles
  add constraint profiles_finite_birth_date_check check (isfinite(date_of_birth)),
  add constraint profiles_finite_measurements_check check (
    height_cm < 'Infinity'::numeric and weight_kg < 'Infinity'::numeric
  );

alter table public.calorie_targets
  add constraint calorie_targets_finite_energy_check check (
    maintenance_kcal < 'Infinity'::numeric
    and (target_kcal is null or target_kcal < 'Infinity'::numeric)
  ),
  add constraint calorie_targets_metadata_size_check check (
    octet_length(input_snapshot::text)
      + octet_length(assumptions::text)
      + octet_length(warnings::text) <= 65536
  );

alter table public.food_logs
  add constraint food_logs_finite_consumption_time_check check (
    isfinite(consumed_at) and isfinite(local_date)
  ),
  add constraint food_logs_finite_nutrition_check check (
    entered_quantity < 'Infinity'::numeric
    and normalized_amount < 'Infinity'::numeric
    and calories_kcal < 'Infinity'::numeric
    and (protein_g is null or protein_g < 'Infinity'::numeric)
    and (carbohydrates_g is null or carbohydrates_g < 'Infinity'::numeric)
    and (fat_g is null or fat_g < 'Infinity'::numeric)
    and (fiber_g is null or fiber_g < 'Infinity'::numeric)
    and (sugar_g is null or sugar_g < 'Infinity'::numeric)
    and (sodium_mg is null or sodium_mg < 'Infinity'::numeric)
  );

-- These validated constraints reject a deployment if existing rows violate
-- them. Inspect only violation counts before remote application; do not delete,
-- rewrite or silently clamp historical data to make a migration pass.
-- No grants, RLS, RPC signatures, scientific equations or nutrient values change.
