-- LOCAL CANDIDATE ONLY. Hosted application requires separate review/approval.
-- Preserve existing mass/volume snapshots; count references use schema 1.1.0.
set search_path = public, extensions;

create function public.valid_count_food_snapshot(s jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  native text := s #>> '{reference,unit}';
  entered text := s #>> '{serving,enteredUnit}';
  direct_unit text;
  factor numeric;
  amount numeric;
  reference_amount numeric;
  quantity numeric;
  calculated numeric;
  reference_value numeric;
  nutrient text;
  evidence jsonb := s #> '{food,nutritionEvidence}';
  metadata jsonb := s #> '{serving,conversionMetadata}';
  field text;
begin
  if s ->> 'schemaVersion' is distinct from '1.1.0'
    or s #>> '{food,measurementBasis}' is distinct from 'count'
    or s #>> '{food,foodType}' is distinct from 'solid'
    or native is null or native not in ('piece', 'serving')
    or entered is null or entered not in ('pieces', 'servings')
    or s #>> '{serving,normalizedUnit}' is distinct from native
    or s #> '{serving,enteredDescriptor}' is distinct from 'null'::jsonb
    or evidence ->> 'kind' is distinct from 'PUBLISHED_RECIPE_ESTIMATE'
    or evidence ->> 'version' is distinct from '1.0.0'
    or coalesce(evidence ->> 'accessedOn', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or coalesce(btrim(evidence ->> 'citation'), '') = ''
    or coalesce(btrim(evidence ->> 'servingDefinition'), '') = ''
  then return false; end if;
  perform (evidence ->> 'accessedOn')::date;
  foreach field in array array['assumptions', 'limitations'] loop
    if jsonb_typeof(evidence -> field) is distinct from 'array' then return false; end if;
    if jsonb_array_length(evidence -> field) = 0 then return false; end if;
    if exists(select 1 from jsonb_array_elements(evidence -> field) item
      where jsonb_typeof(item) <> 'string' or btrim(item #>> '{}') = '') then return false; end if;
  end loop;
  if jsonb_typeof(s #> '{reference,amount}') is distinct from 'number'
    or jsonb_typeof(s #> '{serving,enteredQuantity}') is distinct from 'number'
    or jsonb_typeof(s #> '{serving,normalizedAmount}') is distinct from 'number'
    or jsonb_typeof(s #> '{calculation,scaleFactor}') is distinct from 'number'
  then return false; end if;
  reference_amount := (s #>> '{reference,amount}')::numeric;
  quantity := (s #>> '{serving,enteredQuantity}')::numeric;
  amount := (s #>> '{serving,normalizedAmount}')::numeric;
  if reference_amount <= 0 or quantity <= 0 or amount <= 0 then return false; end if;
  direct_unit := case native when 'piece' then 'pieces' else 'servings' end;
  if entered = direct_unit then
    if s #>> '{serving,conversionType}' is distinct from 'direct-' || direct_unit
      or metadata is distinct from 'null'::jsonb then return false; end if;
    factor := 1;
  else
    if s #>> '{serving,conversionType}' is distinct from 'count-unit'
      or jsonb_typeof(metadata -> 'countPerUnit') is distinct from 'number'
      or metadata ->> 'nativeUnit' is distinct from native
      or coalesce(btrim(metadata ->> 'sourceReference'), '') = ''
      or metadata ? 'gramsPerUnit'
      or (metadata ? 'approximate' and jsonb_typeof(metadata -> 'approximate') <> 'boolean')
    then return false; end if;
    factor := (metadata ->> 'countPerUnit')::numeric;
    if factor <= 0 then return false; end if;
  end if;
  if abs(amount - quantity * factor) > greatest(0.00000001, abs(amount) * 0.00000000001)
    or abs((s #>> '{calculation,scaleFactor}')::numeric - amount / reference_amount)
      > greatest(0.00000001, abs(amount / reference_amount) * 0.00000000001)
  then return false; end if;
  foreach nutrient in array array['caloriesKcal', 'proteinG', 'carbohydratesG', 'fatG', 'fiberG', 'sugarG', 'sodiumMg'] loop
    if not coalesce((s #> '{reference,nutrition}') ? nutrient, false)
      or not coalesce((s #> '{calculation,nutrition}') ? nutrient, false) then return false; end if;
    if s #> array['reference','nutrition',nutrient] = 'null'::jsonb then
      if nutrient = 'caloriesKcal' or s #> array['calculation','nutrition',nutrient] <> 'null'::jsonb then return false; end if;
    else
      if jsonb_typeof(s #> array['reference','nutrition',nutrient]) <> 'number'
        or jsonb_typeof(s #> array['calculation','nutrition',nutrient]) <> 'number' then return false; end if;
      reference_value := (s #>> array['reference','nutrition',nutrient])::numeric;
      calculated := (s #>> array['calculation','nutrition',nutrient])::numeric;
      if reference_value < 0 or calculated < 0 or abs(calculated - reference_value * amount / reference_amount)
        > greatest(0.00000001, abs(calculated) * 0.00000000001) then return false; end if;
    end if;
  end loop;
  return true;
exception when others then return false;
end;
$$;
revoke all on function public.valid_count_food_snapshot(jsonb) from public, anon, authenticated;
grant execute on function public.valid_count_food_snapshot(jsonb) to service_role;

alter table public.food_logs drop constraint food_logs_entered_unit_check;
alter table public.food_logs add constraint food_logs_entered_unit_check
  check (entered_unit in ('grams', 'cups', 'milliliters', 'pieces', 'servings'));
alter table public.food_logs drop constraint food_logs_normalized_unit_check;
alter table public.food_logs add constraint food_logs_normalized_unit_check
  check (normalized_unit in ('g', 'ml', 'piece', 'serving'));
alter table public.food_logs add constraint food_logs_count_snapshot_check check (
  (normalized_unit in ('g', 'ml') and entered_unit <> 'servings'
    and calculation_snapshot ->> 'schemaVersion' is distinct from '1.1.0')
  or (normalized_unit in ('piece', 'serving') and entered_unit in ('pieces', 'servings')
    and public.valid_count_food_snapshot(calculation_snapshot))
);

create or replace function public.create_food_log(
  p_request_id uuid,
  p_consumed_at timestamptz,
  p_timezone_at_entry text,
  p_local_date date,
  p_food_id text,
  p_food_name_snapshot text,
  p_entered_quantity numeric,
  p_entered_unit text,
  p_entered_descriptor text,
  p_normalized_amount numeric,
  p_normalized_unit text,
  p_calories_kcal numeric,
  p_protein_g numeric,
  p_carbohydrates_g numeric,
  p_fat_g numeric,
  p_fiber_g numeric,
  p_sugar_g numeric,
  p_sodium_mg numeric,
  p_nutrition_dataset_version text,
  p_source_reference text,
  p_calculation_snapshot jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := (select auth.uid());
  v_log public.food_logs%rowtype;
  v_descriptor text := nullif(btrim(p_entered_descriptor), '');
begin
  if v_user_id is null then
    raise exception using
      errcode = '42501',
      message = 'authentication is required to create a food log';
  end if;

  if p_request_id is null then
    raise exception using
      errcode = '23514',
      message = 'a food-log request ID is required';
  end if;

  if jsonb_typeof(p_calculation_snapshot) is distinct from 'object'
    or not (coalesce(p_calculation_snapshot ->> 'schemaVersion' = '1.0.0' and p_normalized_unit in ('g','ml') and p_entered_unit <> 'servings', false)
      or (public.valid_count_food_snapshot(p_calculation_snapshot) and p_normalized_unit in ('piece','serving')))
    or p_calculation_snapshot #>> '{dataset,version}' is distinct from p_nutrition_dataset_version
    or p_calculation_snapshot #>> '{food,id}' is distinct from p_food_id
    or p_calculation_snapshot #>> '{food,name}' is distinct from p_food_name_snapshot
    or p_calculation_snapshot #>> '{food,source,sourceReference}' is distinct from p_source_reference
    or (p_calculation_snapshot #>> '{serving,enteredQuantity}')::numeric
      is distinct from p_entered_quantity
    or p_calculation_snapshot #>> '{serving,enteredUnit}' is distinct from p_entered_unit
    or p_calculation_snapshot #>> '{serving,enteredDescriptor}' is distinct from v_descriptor
    or (p_calculation_snapshot #>> '{serving,normalizedAmount}')::numeric
      is distinct from p_normalized_amount
    or p_calculation_snapshot #>> '{serving,normalizedUnit}' is distinct from p_normalized_unit
    or (p_calculation_snapshot ->> 'schemaVersion' = '1.1.0' and (false
    or (p_calculation_snapshot #>> '{calculation,nutrition,proteinG}')::numeric is distinct from p_protein_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,carbohydratesG}')::numeric is distinct from p_carbohydrates_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,fatG}')::numeric is distinct from p_fat_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,fiberG}')::numeric is distinct from p_fiber_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,sugarG}')::numeric is distinct from p_sugar_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,sodiumMg}')::numeric is distinct from p_sodium_mg
    ))
    or (p_calculation_snapshot #>> '{calculation,nutrition,caloriesKcal}')::numeric
      is distinct from p_calories_kcal
  then
    raise exception using
      errcode = '23514',
      message = 'calculation snapshot does not match the food-log scalars';
  end if;

  insert into public.food_logs (
    id,
    user_id,
    consumed_at,
    timezone_at_entry,
    local_date,
    food_id,
    food_name_snapshot,
    entered_quantity,
    entered_unit,
    entered_descriptor,
    normalized_amount,
    normalized_unit,
    calories_kcal,
    protein_g,
    carbohydrates_g,
    fat_g,
    fiber_g,
    sugar_g,
    sodium_mg,
    nutrition_dataset_version,
    source_reference,
    calculation_snapshot
  ) values (
    p_request_id,
    v_user_id,
    p_consumed_at,
    btrim(p_timezone_at_entry),
    p_local_date,
    btrim(p_food_id),
    btrim(p_food_name_snapshot),
    p_entered_quantity,
    p_entered_unit,
    v_descriptor,
    p_normalized_amount,
    p_normalized_unit,
    p_calories_kcal,
    p_protein_g,
    p_carbohydrates_g,
    p_fat_g,
    p_fiber_g,
    p_sugar_g,
    p_sodium_mg,
    btrim(p_nutrition_dataset_version),
    btrim(p_source_reference),
    p_calculation_snapshot
  )
  on conflict (id) do nothing
  returning * into v_log;

  if v_log.id is not null then
    return jsonb_build_object(
      'log', to_jsonb(v_log),
      'idempotent', false
    );
  end if;

  select logs.*
  into v_log
  from public.food_logs as logs
  where logs.id = p_request_id;

  if v_log.id is null or v_log.user_id is distinct from v_user_id then
    raise exception using
      errcode = '23505',
      message = 'food-log request ID is already in use';
  end if;

  if v_log.consumed_at is distinct from p_consumed_at
    or v_log.timezone_at_entry is distinct from btrim(p_timezone_at_entry)
    or v_log.local_date is distinct from p_local_date
    or v_log.food_id is distinct from btrim(p_food_id)
    or v_log.food_name_snapshot is distinct from btrim(p_food_name_snapshot)
    or v_log.entered_quantity is distinct from round(p_entered_quantity, 6)
    or v_log.entered_unit is distinct from p_entered_unit
    or v_log.entered_descriptor is distinct from v_descriptor
    or v_log.normalized_amount is distinct from round(p_normalized_amount, 6)
    or v_log.normalized_unit is distinct from p_normalized_unit
    or v_log.calories_kcal is distinct from round(p_calories_kcal, 4)
    or v_log.protein_g is distinct from round(p_protein_g, 4)
    or v_log.carbohydrates_g is distinct from round(p_carbohydrates_g, 4)
    or v_log.fat_g is distinct from round(p_fat_g, 4)
    or v_log.fiber_g is distinct from round(p_fiber_g, 4)
    or v_log.sugar_g is distinct from round(p_sugar_g, 4)
    or v_log.sodium_mg is distinct from round(p_sodium_mg, 4)
    or v_log.nutrition_dataset_version is distinct from btrim(p_nutrition_dataset_version)
    or v_log.source_reference is distinct from btrim(p_source_reference)
    or v_log.calculation_snapshot is distinct from p_calculation_snapshot
  then
    raise exception using
      errcode = 'P0001',
      message = 'food-log retry payload does not match the original request';
  end if;

  return jsonb_build_object(
    'log', to_jsonb(v_log),
    'idempotent', true
  );
end;
$$;


create or replace function public.update_food_log(
  p_log_id uuid,
  p_consumed_at timestamptz,
  p_timezone_at_entry text,
  p_local_date date,
  p_entered_quantity numeric,
  p_entered_unit text,
  p_entered_descriptor text,
  p_normalized_amount numeric,
  p_normalized_unit text,
  p_calories_kcal numeric,
  p_protein_g numeric,
  p_carbohydrates_g numeric,
  p_fat_g numeric,
  p_fiber_g numeric,
  p_sugar_g numeric,
  p_sodium_mg numeric,
  p_calculation_snapshot jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := (select auth.uid());
  v_log public.food_logs%rowtype;
  v_updated public.food_logs%rowtype;
  v_descriptor text := nullif(btrim(p_entered_descriptor), '');
begin
  if v_user_id is null then
    raise exception using
      errcode = '42501',
      message = 'authentication is required to update a food log';
  end if;

  select logs.*
  into v_log
  from public.food_logs as logs
  where logs.id = p_log_id
    and logs.user_id = v_user_id
  for update;

  if v_log.id is null then
    raise exception using
      errcode = 'P0002',
      message = 'food log was not found';
  end if;

  if p_calculation_snapshot ->> 'schemaVersion' is distinct from v_log.calculation_snapshot ->> 'schemaVersion'
    or p_entered_unit is distinct from v_log.entered_unit
    or v_descriptor is distinct from v_log.entered_descriptor
    or p_normalized_unit is distinct from v_log.normalized_unit
    or jsonb_typeof(p_calculation_snapshot) is distinct from 'object'
    or not (coalesce(p_calculation_snapshot ->> 'schemaVersion' = '1.0.0' and p_normalized_unit in ('g','ml') and p_entered_unit <> 'servings', false)
      or (public.valid_count_food_snapshot(p_calculation_snapshot) and p_normalized_unit in ('piece','serving')))
    or p_calculation_snapshot -> 'dataset' is distinct from v_log.calculation_snapshot -> 'dataset'
    or p_calculation_snapshot -> 'food' is distinct from v_log.calculation_snapshot -> 'food'
    or p_calculation_snapshot -> 'reference' is distinct from v_log.calculation_snapshot -> 'reference'
    or p_calculation_snapshot #>> '{serving,conversionType}'
      is distinct from v_log.calculation_snapshot #>> '{serving,conversionType}'
    or p_calculation_snapshot #> '{serving,conversionMetadata}'
      is distinct from v_log.calculation_snapshot #> '{serving,conversionMetadata}'
    or (p_calculation_snapshot #>> '{serving,enteredQuantity}')::numeric
      is distinct from p_entered_quantity
    or p_calculation_snapshot #>> '{serving,enteredUnit}' is distinct from p_entered_unit
    or p_calculation_snapshot #>> '{serving,enteredDescriptor}' is distinct from v_descriptor
    or (p_calculation_snapshot #>> '{serving,normalizedAmount}')::numeric
      is distinct from p_normalized_amount
    or p_calculation_snapshot #>> '{serving,normalizedUnit}' is distinct from p_normalized_unit
    or (p_calculation_snapshot #>> '{calculation,nutrition,caloriesKcal}')::numeric
      is distinct from p_calories_kcal
    or (p_calculation_snapshot #>> '{calculation,nutrition,proteinG}')::numeric
      is distinct from p_protein_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,carbohydratesG}')::numeric
      is distinct from p_carbohydrates_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,fatG}')::numeric
      is distinct from p_fat_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,fiberG}')::numeric
      is distinct from p_fiber_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,sugarG}')::numeric
      is distinct from p_sugar_g
    or (p_calculation_snapshot #>> '{calculation,nutrition,sodiumMg}')::numeric
      is distinct from p_sodium_mg
  then
    raise exception using
      errcode = '23514',
      message = 'food-log edit must use its captured calculation snapshot';
  end if;

  update public.food_logs
  set
    consumed_at = p_consumed_at,
    timezone_at_entry = btrim(p_timezone_at_entry),
    local_date = p_local_date,
    entered_quantity = p_entered_quantity,
    entered_unit = p_entered_unit,
    entered_descriptor = v_descriptor,
    normalized_amount = p_normalized_amount,
    normalized_unit = p_normalized_unit,
    calories_kcal = p_calories_kcal,
    protein_g = p_protein_g,
    carbohydrates_g = p_carbohydrates_g,
    fat_g = p_fat_g,
    fiber_g = p_fiber_g,
    sugar_g = p_sugar_g,
    sodium_mg = p_sodium_mg,
    calculation_snapshot = p_calculation_snapshot
  where id = v_log.id
  returning * into v_updated;

  return jsonb_build_object(
    'log', to_jsonb(v_updated),
    'previousLocalDate', v_log.local_date
  );
end;
$$;


