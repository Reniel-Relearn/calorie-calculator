begin;

create extension if not exists pgtap with schema extensions;

select plan(23);

select has_table('private', 'account_delete_attempt_limits', 'server-only deletion throttle table exists');
select ok(
  (select relrowsecurity from pg_catalog.pg_class where oid = 'private.account_delete_attempt_limits'::regclass),
  'deletion throttle table has RLS enabled'
);
select ok(not has_table_privilege('anon', 'private.account_delete_attempt_limits', 'select'), 'anon cannot read deletion throttle state');
select ok(not has_table_privilege('authenticated', 'private.account_delete_attempt_limits', 'select'), 'authenticated cannot read deletion throttle state');
select ok(
  to_regprocedure('public.consume_account_delete_attempt(uuid)') is not null,
  'deletion throttle RPC exists with the reviewed signature'
);
select ok(
  has_function_privilege('service_role', 'public.consume_account_delete_attempt(uuid)', 'execute'),
  'service role can consume a deletion attempt'
);
select ok(
  not has_function_privilege('anon', 'public.consume_account_delete_attempt(uuid)', 'execute'),
  'anon cannot consume or reset deletion attempts'
);
select ok(
  not has_function_privilege('authenticated', 'public.consume_account_delete_attempt(uuid)', 'execute'),
  'authenticated cannot consume or reset deletion attempts directly'
);
select ok(
  (select prosecdef from pg_catalog.pg_proc where oid = 'public.consume_account_delete_attempt(uuid)'::regprocedure),
  'deletion throttle RPC is security definer'
);
select is(
  (select proconfig[1] from pg_catalog.pg_proc where oid = 'public.consume_account_delete_attempt(uuid)'::regprocedure),
  'search_path=""',
  'deletion throttle RPC fixes an empty search path'
);

insert into auth.users (id, email)
values ('90000000-0000-0000-0000-000000000001', 'throttle@example.test');

select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, true, 'attempt one is allowed');
select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, true, 'attempt two is allowed');
select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, true, 'attempt three is allowed');
select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, true, 'attempt four is allowed');
select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, true, 'attempt five is allowed');
select is((public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001')->>'allowed')::boolean, false, 'attempt six is rate limited');
-- BETWEEN may evaluate its input twice. Consume exactly one attempt.
with retry as materialized (
  select public.consume_account_delete_attempt('90000000-0000-0000-0000-000000000001') as response
)
select ok((response->>'retryAfterSeconds')::integer between 1 and 900,
  'rate-limited response gives a bounded retry delay') from retry;
-- Model a request that started before another writer established the window.
-- Both expressions share one statement timestamp, even on a slow runner.
do $$
begin
  update private.account_delete_attempt_limits
    set window_started_at = statement_timestamp() + interval '100 milliseconds'
    where user_id = '90000000-0000-0000-0000-000000000001';
  perform set_config('test.out_of_order', public.consume_account_delete_attempt(
    '90000000-0000-0000-0000-000000000001')::text, true);
end;
$$;
select is(current_setting('test.out_of_order')::jsonb,
  '{"allowed":false,"retryAfterSeconds":900}'::jsonb,
  'out-of-order statements stay denied and never report 901 seconds');
select is((select attempt_count from private.account_delete_attempt_limits
  where user_id = '90000000-0000-0000-0000-000000000001'), 8,
  'the delayed attempt still counts');
do $$
begin
  update private.account_delete_attempt_limits
    set window_started_at = statement_timestamp() - interval '899.9 seconds'
    where user_id = '90000000-0000-0000-0000-000000000001';
  perform set_config('test.before_expiry', public.consume_account_delete_attempt(
    '90000000-0000-0000-0000-000000000001')::text, true);
  update private.account_delete_attempt_limits
    set window_started_at = statement_timestamp() - interval '900 seconds'
    where user_id = '90000000-0000-0000-0000-000000000001';
  perform set_config('test.at_expiry', public.consume_account_delete_attempt(
    '90000000-0000-0000-0000-000000000001')::text, true);
end;
$$;
select is(current_setting('test.before_expiry')::jsonb,
  '{"allowed":false,"retryAfterSeconds":1}'::jsonb, 'fractional seconds round up');
select is(current_setting('test.at_expiry')::jsonb,
  '{"allowed":true,"retryAfterSeconds":900}'::jsonb, 'exact expiry permits a fresh window');
select is(
  (select count(*)::integer from information_schema.columns where table_schema = 'private' and table_name = 'account_delete_attempt_limits'),
  3,
  'throttle state stores only user, window, and count metadata'
);

delete from auth.users where id = '90000000-0000-0000-0000-000000000001';
select is(
  (select count(*)::integer from private.account_delete_attempt_limits where user_id = '90000000-0000-0000-0000-000000000001'),
  0,
  'account deletion cascades to throttle metadata'
);

select * from finish();
rollback;
