create or replace function private.runner_update_location_impl(p_lat double precision,p_lng double precision,p_bearing real default null,p_accuracy_m real default null)
returns void language plpgsql security definer set search_path=''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'Invalid coordinates'; end if;
  if not exists(select 1 from public.profiles where id=uid and role='runner' and runner_status='active') then raise exception 'Verified runner account required'; end if;
  if not exists(select 1 from public.jobs where runner_id=uid and status in ('assigned','at_pickup','in_progress')) then raise exception 'No active job'; end if;
  if exists(select 1 from public.job_tracking where runner_id=uid and updated_at>now()-interval '15 seconds') then return; end if;
  insert into public.job_tracking(job_id,runner_id,location,bearing,accuracy_m,updated_at)
  select j.id,uid,extensions.st_setsrid(extensions.st_makepoint(p_lng,p_lat),4326)::extensions.geography,p_bearing,p_accuracy_m,now()
  from public.jobs j where j.runner_id=uid and j.status in ('assigned','at_pickup','in_progress')
  order by j.updated_at desc limit 1
  on conflict(job_id) do update set location=excluded.location,bearing=excluded.bearing,accuracy_m=excluded.accuracy_m,updated_at=now();
  update public.runner_profiles set last_location=extensions.st_setsrid(extensions.st_makepoint(p_lng,p_lat),4326)::extensions.geography,updated_at=now() where user_id=uid;
end;
$$;
