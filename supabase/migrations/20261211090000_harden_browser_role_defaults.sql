-- Future objects must opt into browser access explicitly. Existing owner RPCs
-- and SELECT/food DELETE grants are retained; no data or schema shape changes.
alter default privileges for role postgres in schema public
  revoke all on tables from public, anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on sequences from public, anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on functions from public, anon, authenticated;
-- PostgreSQL's implicit PUBLIC EXECUTE is global; a per-schema revoke alone
-- cannot remove it. Future postgres-created routines require explicit grants.
-- Existing routines and provider-role defaults are unaffected.
alter default privileges for role postgres
  revoke execute on functions from public, anon, authenticated;

revoke create on schema public from public, anon, authenticated;
revoke references, trigger, truncate on all tables in schema public from anon, authenticated;
do $$
begin
  if current_setting('server_version_num')::integer >= 170000 then
    execute 'revoke maintain on all tables in schema public from anon, authenticated';
  end if;
end;
$$;
