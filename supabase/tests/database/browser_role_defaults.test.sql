begin;
create extension if not exists pgtap with schema extensions;
select plan(22);
select ok(not has_table_privilege(role_name, 'public.' || table_name, 'TRUNCATE'),
  role_name || ' cannot truncate current ' || table_name)
from unnest(array['anon','authenticated']) as role_name
cross join unnest(array['profiles','calorie_targets','food_logs']) as table_name;

-- No explicit revoke on these objects: the migration's default ACL must protect them.
create table public.p10_future_table (id integer);
create sequence public.p10_future_sequence;
create function public.p10_future_function() returns integer language sql as 'select 1';
select ok(not has_table_privilege(role_name, 'public.p10_future_table', privilege_name),
  role_name || ' has no inherited ' || privilege_name || ' on future tables')
from unnest(array['anon','authenticated']) as role_name
cross join unnest(array['SELECT','INSERT','UPDATE','DELETE','TRUNCATE']) as privilege_name;
select ok(not has_function_privilege(role_name,'public.p10_future_function()','EXECUTE'),
  role_name || ' cannot execute an unapproved future function')
from unnest(array['anon','authenticated']) as role_name;
select ok(not has_sequence_privilege(role_name,'public.p10_future_sequence','USAGE'),
  role_name || ' cannot use an unapproved future sequence')
from unnest(array['anon','authenticated']) as role_name;
select ok(not has_schema_privilege(role_name,'public','CREATE'),
  role_name || ' cannot create public objects')
from unnest(array['anon','authenticated']) as role_name;
select * from finish();
rollback;
