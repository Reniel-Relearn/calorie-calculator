begin;
create extension if not exists pgtap with schema extensions;

create function pg_temp.onboard(energy numeric default 2200,
  height numeric default 165, weight numeric default 63,
  snapshot_padding text default '', assumptions_padding text default '',
  warnings_padding text default '', birth_date date default '1990-01-01') returns jsonb language sql as $$
  select public.complete_profile_onboarding(
    'Audit', birth_date, 'female', height, weight, 'low_active', 'maintain',
    'Asia/Manila', energy, energy, 'nasem-dri-energy-2023-eer', '1.0.0',
    jsonb_build_object('ageYears',36,'sexForEnergyEquation','female',
      'heightCm',height,'weightKg',weight,'activityCategory','low_active',
      'goalType','maintain','padding',snapshot_padding),
    jsonb_build_array(assumptions_padding), jsonb_build_array(warnings_padding));
$$;
do $$ begin
  execute format('grant execute on all functions in schema %I to authenticated',
    (select nspname from pg_namespace where oid=pg_my_temp_schema()));
end $$;

select plan(23);
insert into auth.users(id,email) values
  ('d1500000-0000-0000-0000-000000000001','finite-a@example.test');
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"d1500000-0000-0000-0000-000000000001","role":"authenticated"}',true);
select throws_ok($$select pg_temp.onboard('NaN')$$, '23514', null,
  'owner RPC rejects NaN energy');
select throws_ok($$select pg_temp.onboard('Infinity')$$, '23514', null,
  'owner RPC rejects infinite energy');
select throws_ok($$select pg_temp.onboard(2200,'NaN')$$, '23514', null,
  'owner RPC rejects NaN height');
select throws_ok($$select pg_temp.onboard(2200,165,'NaN')$$, '23514', null,
  'owner RPC rejects NaN weight');
select throws_ok($$select pg_temp.onboard(2200,165,63,repeat('x',65536))$$,
  '23514',null,'owner RPC rejects oversized input snapshot');
select throws_ok($$select pg_temp.onboard(2200,165,63,'',repeat('x',65536))$$,
  '23514',null,'owner RPC rejects oversized assumptions');
select throws_ok($$select pg_temp.onboard(2200,165,63,'','',repeat('x',65536))$$,
  '23514',null,'owner RPC rejects oversized warnings');
select throws_ok($$select pg_temp.onboard(2200,165,63,'','','','-infinity')$$,
  '23514',null,'owner RPC rejects non-finite birth date');
select is((select count(*)::integer from public.profiles),0,
  'rejected onboarding rolls back profile as well as target');
select lives_ok($$select pg_temp.onboard()$$,'ordinary finite onboarding succeeds');

reset role;
-- Exercise every food scalar at the table boundary. Browser writes use RPCs;
-- table checks also protect trusted writers and both create/update RPC paths.
insert into public.food_logs(id,user_id,consumed_at,timezone_at_entry,local_date,
  food_id,food_name_snapshot,entered_quantity,entered_unit,normalized_amount,
  normalized_unit,calories_kcal,nutrition_dataset_version,source_reference,
  calculation_snapshot)
values('d1500000-0000-0000-0000-000000000002',
  'd1500000-0000-0000-0000-000000000001',now(),'UTC',(now() at time zone 'UTC')::date,
  'banana','Banana',100,'grams',100,'g',89,'audit','audit','{}');

select throws_ok(format('update public.food_logs set %I = ''NaN''::numeric where id = %L',
  field,'d1500000-0000-0000-0000-000000000002'), '23514',null,
  'stored ' || field || ' rejects NaN')
from unnest(array['entered_quantity','normalized_amount','calories_kcal',
  'protein_g','carbohydrates_g','fat_g','fiber_g','sugar_g','sodium_mg']) as field;
select lives_ok($$update public.food_logs set protein_g=null,carbohydrates_g=0,
  fat_g=0,fiber_g=null,sugar_g=null,sodium_mg=0
  where id='d1500000-0000-0000-0000-000000000002'$$,
  'missing nutrients stay nullable and known zero remains allowed');
select lives_ok($$update public.calorie_targets set target_kcal=null
  where user_id='d1500000-0000-0000-0000-000000000001'$$,
  'existing nullable unavailable-target contract is preserved');
select throws_ok($$update public.food_logs set consumed_at='infinity',local_date='infinity'
  where id='d1500000-0000-0000-0000-000000000002'$$,
  '23514',null,'matching infinite timestamp and date cannot bypass timezone validation');
select throws_ok($$update public.food_logs set consumed_at='-infinity',local_date='-infinity'
  where id='d1500000-0000-0000-0000-000000000002'$$,
  '23514',null,'negative infinite log times are rejected');
select * from finish();
rollback;
