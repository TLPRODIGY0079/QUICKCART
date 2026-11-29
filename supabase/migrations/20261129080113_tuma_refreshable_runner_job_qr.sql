begin;
create or replace function private.runner_issue_job_qr_impl(p_job_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare
  uid uuid:=auth.uid();
  raw_token text;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if not exists(
    select 1 from public.jobs
    where id=p_job_id and runner_id=uid and status in ('assigned','at_pickup','in_progress')
  ) then raise exception 'Active job assigned to this runner required'; end if;
  raw_token := encode(extensions.gen_random_bytes(32),'hex');
  update public.job_security_tokens
    set token_hash=encode(extensions.digest(raw_token,'sha256'),'hex'),
        expires_at=now()+interval '6 hours',
        created_at=now()
    where job_id=p_job_id and runner_id=uid;
  if not found then raise exception 'Job verification token is unavailable'; end if;
  return jsonb_build_object('runner_qr_token',raw_token);
end;
$$;
revoke all on function private.runner_issue_job_qr_impl(uuid) from public,anon,authenticated;
grant execute on function private.runner_issue_job_qr_impl(uuid) to authenticated;
create or replace function public.runner_issue_job_qr(p_job_id uuid)
returns jsonb language sql set search_path='' as $$
  select private.runner_issue_job_qr_impl(p_job_id)
$$;
revoke all on function public.runner_issue_job_qr(uuid) from public,anon;
grant execute on function public.runner_issue_job_qr(uuid) to authenticated;
commit;
