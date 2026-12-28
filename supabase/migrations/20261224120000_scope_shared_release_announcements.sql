-- Follow the original local-only schema without changing its applied history.
-- Run before provisioning either publisher. Stop if a legacy grant exists.
do $$
begin
  if exists (
    select from pg_proc p, lateral aclexplode(p.proacl) acl
    where p.oid = 'release_control.publish(text,uuid,boolean)'::regprocedure
      and acl.grantee <> p.proowner and acl.privilege_type = 'EXECUTE'
  ) then
    raise exception 'Review and remove old generic publish grants first';
  end if;
end $$;

-- environment already has a UNIQUE constraint and the staging/production check.
alter table release_control.scope drop column singleton;

-- The assignment belongs to the database administrator, never the client.
create table release_control.staging_testers (
  user_id uuid primary key references auth.users(id) on delete cascade
);
revoke all on release_control.staging_testers, release_control.scope
  from public, anon, authenticated, service_role;

create function release_control.viewer_environment()
returns text language sql stable security definer set search_path = '' as $$
  select case
    when auth.uid() is null then null
    when exists (select from release_control.staging_testers where user_id = auth.uid())
      then 'staging'
    else 'production'
  end;
$$;
revoke all on function release_control.viewer_environment() from public, anon, service_role;
grant execute on function release_control.viewer_environment() to authenticated;

drop policy signed_in_project_read on public.app_releases;
create policy release_audience on public.app_releases
  for select to authenticated using (environment = (select release_control.viewer_environment()));

-- Do not grant either login the generic function. Only grant one wrapper,
-- whose constant target cannot be changed through a client-supplied parameter.
create function release_control.publish_staging(expected uuid, enable_notice boolean)
returns void language sql security definer set search_path = '' as $$
  select release_control.publish('staging', expected, enable_notice);
$$;

create function release_control.publish_production(expected uuid, enable_notice boolean)
returns void language sql security definer set search_path = '' as $$
  select release_control.publish('production', expected, enable_notice);
$$;

revoke all on function release_control.publish_staging(uuid,boolean),
  release_control.publish_production(uuid,boolean)
  from public, anon, authenticated, service_role;
-- No scope rows, passwords, login grants or announcements are created here.
