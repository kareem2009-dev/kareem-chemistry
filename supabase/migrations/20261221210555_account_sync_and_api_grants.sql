-- Apply after schema.sql, security_hardening.sql, and suggestions_migration.sql.
-- Safe to re-run. It aligns the deployed database with the current Pages API.
begin;

grant usage on schema public to authenticated, service_role;
grant all on public.student_profiles, public.student_data, public.admin_questions,
  public.question_attempts, public.question_attempt_answers,
  public.api_rate_limits, public.site_suggestions to service_role;

-- Students may delete only their own saved progress when they remove cloud sync.
drop policy if exists "Students delete own data" on public.student_data;
create policy "Students delete own data" on public.student_data
  for delete to authenticated
  using (auth.uid() = user_id);
grant select, insert, update, delete on public.student_data to authenticated;

-- The periodic cleanup in consume_rate_limit can find expired buckets efficiently.
create index if not exists api_rate_limits_window_started_at_idx
  on public.api_rate_limits(window_started_at);

-- Keep SECURITY DEFINER name resolution away from attacker-controlled schemas.
create or replace function public.consume_rate_limit(
  p_key text,
  p_limit integer,
  p_window_seconds integer
) returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_count integer;
begin
  if p_limit < 1 or p_window_seconds < 1 or length(p_key) <> 64 then
    return false;
  end if;
  insert into public.api_rate_limits(rate_key, window_started_at, hit_count)
  values (p_key, now(), 1)
  on conflict (rate_key) do update
    set window_started_at = case
          when public.api_rate_limits.window_started_at + make_interval(secs => p_window_seconds) <= now()
          then now() else public.api_rate_limits.window_started_at end,
        hit_count = case
          when public.api_rate_limits.window_started_at + make_interval(secs => p_window_seconds) <= now()
          then 1 else public.api_rate_limits.hit_count + 1 end
  returning hit_count into v_count;
  if random() < 0.01 then
    delete from public.api_rate_limits
    where window_started_at < now() - interval '2 days';
  end if;
  return v_count <= p_limit;
end;
$$;
revoke all on function public.consume_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_rate_limit(text, integer, integer)
  to service_role;

commit;
