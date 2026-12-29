-- Provision exactly one environment per project, separately, after approval.
create schema release_control;
revoke all on schema release_control from public, anon, authenticated, service_role;
create table release_control.scope (
  singleton boolean primary key default true check (singleton),
  environment text not null unique check (environment in ('staging','production'))
);
create table public.app_releases (
  environment text primary key references release_control.scope(environment),
  build_id uuid not null,
  revision uuid not null default gen_random_uuid(),
  enabled boolean not null,
  announced_at timestamptz not null default now()
);
alter table public.app_releases enable row level security;
revoke all on public.app_releases from public, anon, authenticated, service_role;
grant select on public.app_releases to authenticated;
create policy signed_in_project_read on public.app_releases
  for select to authenticated using ((select auth.uid()) is not null);
alter publication supabase_realtime add table public.app_releases;

-- No credentials or login capability until an operator provisions the project.
create function release_control.publish(target text, expected uuid, enable_notice boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select from release_control.scope where environment = target) then
    raise exception 'Unconfigured release scope';
  end if;
  if enable_notice is false then
    update public.app_releases set enabled = false, revision = gen_random_uuid(), announced_at = now()
    where environment = target and enabled and build_id = expected;
    if exists (select from public.app_releases where environment = target and enabled) then
      raise exception 'Different active build';
    end if;
    return;
  end if;
  insert into public.app_releases as r (environment, build_id, enabled)
  values (target, expected, enable_notice)
  on conflict (environment) do update
    set build_id = excluded.build_id, enabled = true, revision = gen_random_uuid(), announced_at = now()
    where not r.enabled or r.build_id <> excluded.build_id;
end;
$$;
revoke all on function release_control.publish(text,uuid,boolean) from public, anon, authenticated, service_role;
-- Grant schema usage and function execution to a dedicated login at provisioning.
