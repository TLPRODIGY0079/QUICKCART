begin;

create or replace function private.runner_set_online_with_location_impl(
  p_is_online boolean,p_lat double precision,p_lng double precision
) returns void language plpgsql security definer set search_path=''
as $$
declare uid uuid:=auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'Invalid coordinates'; end if;
  if not exists(select 1 from public.profiles where id=uid and role='runner' and runner_status='active') then
    raise exception 'Verified runner account required';
  end if;
  update public.runner_profiles
    set is_online=p_is_online,
        last_location=extensions.st_setsrid(extensions.st_makepoint(p_lng,p_lat),4326)::extensions.geography,
        updated_at=now()
  where user_id=uid;
end;
$$;

create or replace function private.runner_set_job_status_impl(p_job_id uuid,p_status text)
returns void language plpgsql security definer set search_path=''
as $$
declare uid uuid:=auth.uid(); current_status text; client uuid;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  select status,client_id into current_status,client from public.jobs
    where id=p_job_id and runner_id=uid for update;
  if not found then raise exception 'Job not assigned to this runner'; end if;
  if not ((current_status='assigned' and p_status='at_pickup')
       or (current_status='at_pickup' and p_status='in_progress')
       or (current_status='in_progress' and p_status='completed')) then
    raise exception 'Invalid job status transition';
  end if;
  update public.jobs set status=p_status,updated_at=now() where id=p_job_id;
  insert into public.job_events(job_id,kind,actor_id) values(p_job_id,p_status,uid);
  insert into public.notifications(user_id,job_id,kind,payload)
    values(client,p_job_id,'job_status',jsonb_build_object('status',p_status));
  if p_status in ('completed','cancelled') then
    update public.job_security_tokens set expires_at=now() where job_id=p_job_id;
  end if;
end;
$$;

create or replace function private.verify_runner_qr_impl(p_token text)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare result jsonb;
begin
  if length(coalesce(p_token,''))<>64 then return jsonb_build_object('valid',false); end if;
  select jsonb_build_object(
    'valid',true,
    'service_id',j.service_id,
    'job_status',j.status,
    'expires_at',t.expires_at
  ) into result
  from public.job_security_tokens t
  join public.jobs j on j.id=t.job_id and j.runner_id=t.runner_id
  where t.token_hash=encode(extensions.digest(p_token,'sha256'),'hex')
    and t.expires_at>now()
    and j.status in ('assigned','at_pickup','in_progress')
  limit 1;
  return coalesce(result,jsonb_build_object('valid',false));
end;
$$;

revoke all on function private.runner_set_online_with_location_impl(boolean,double precision,double precision) from public,anon,authenticated;
revoke all on function private.runner_set_job_status_impl(uuid,text) from public,anon,authenticated;
revoke all on function private.verify_runner_qr_impl(text) from public,anon,authenticated;
grant execute on function private.runner_set_online_with_location_impl(boolean,double precision,double precision) to authenticated;
grant execute on function private.runner_set_job_status_impl(uuid,text) to authenticated;

create or replace function public.runner_set_online_with_location(p_is_online boolean,p_lat double precision,p_lng double precision)
returns void language sql set search_path='' as $$
  select private.runner_set_online_with_location_impl(p_is_online,p_lat,p_lng)
$$;
create or replace function public.runner_set_job_status(p_job_id uuid,p_status text)
returns void language sql set search_path='' as $$
  select private.runner_set_job_status_impl(p_job_id,p_status)
$$;
create or replace function public.verify_runner_qr(p_token text)
returns jsonb language sql set search_path='' as $$
  select private.verify_runner_qr_impl(p_token)
$$;
revoke all on function public.runner_set_online_with_location(boolean,double precision,double precision) from public,anon;
revoke all on function public.runner_set_job_status(uuid,text) from public,anon;
revoke all on function public.verify_runner_qr(text) from public;
grant execute on function public.runner_set_online_with_location(boolean,double precision,double precision) to authenticated;
grant execute on function public.runner_set_job_status(uuid,text) to authenticated;
grant execute on function public.verify_runner_qr(text) to anon,authenticated;

commit;
