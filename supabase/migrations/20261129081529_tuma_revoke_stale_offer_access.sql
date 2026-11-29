begin;
drop policy if exists participants_read_jobs on public.jobs;
create policy participants_read_jobs on public.jobs for select to authenticated using (
  client_id=(select auth.uid())
  or runner_id=(select auth.uid())
  or (
    status='offer_pending'
    and exists (
      select 1 from public.job_offers o
      where o.job_id=id and o.runner_id=(select auth.uid())
        and o.status='pending' and o.expires_at>now()
    )
  )
);
create or replace function private.is_authorized_realtime_topic(p_topic text,p_uid uuid)
returns boolean language sql stable security definer set search_path=''
as $$
  select p_uid is not null and (
    p_topic='user:'||p_uid::text||':notifications'
    or exists (
      select 1 from public.jobs j
      where (p_topic='job:'||j.id::text||':chat' or p_topic='job:'||j.id::text||':updates')
        and (
          j.client_id=p_uid
          or j.runner_id=p_uid
          or (
            j.status='offer_pending'
            and exists (
              select 1 from public.job_offers o
              where o.job_id=j.id and o.runner_id=p_uid
                and o.status='pending' and o.expires_at>now()
            )
          )
        )
    )
  )
$$;
revoke all on function private.is_authorized_realtime_topic(text,uuid) from public,anon;
grant execute on function private.is_authorized_realtime_topic(text,uuid) to authenticated;
commit;
