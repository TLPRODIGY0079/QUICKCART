alter table public.jobs drop constraint if exists jobs_service_id_check;
alter table public.jobs
  add constraint jobs_service_id_check
  check (service_id = any (array['ride','shopping','parcel','school','airport','car-service','errand']::text[]));

create or replace function private.create_job_request_impl(
  p_service_id text,
  p_pickup_label text,
  p_pickup_landmark text,
  p_pickup_lat double precision,
  p_pickup_lng double precision,
  p_dropoff_label text,
  p_dropoff_landmark text,
  p_dropoff_lat double precision,
  p_dropoff_lng double precision,
  p_notes text,
  p_price_zmw integer,
  p_scheduled_for timestamp with time zone default null
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
  new_job public.jobs%rowtype;
  candidate record;
  offer_count integer := 0;
  eligible_vehicles text[];
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if not exists(select 1 from public.profiles p where p.id=uid and p.role='client') then
    raise exception 'A client profile is required';
  end if;
  if p_pickup_lat not between -90 and 90 or p_dropoff_lat not between -90 and 90
     or p_pickup_lng not between -180 and 180 or p_dropoff_lng not between -180 and 180 then
    raise exception 'Invalid coordinates';
  end if;
  if length(trim(coalesce(p_notes,''))) > 3000 then raise exception 'Request details are too long'; end if;

  eligible_vehicles := case p_service_id
    when 'ride' then array['car']
    when 'shopping' then array['motorbike','car','bicycle','on-foot']
    when 'parcel' then array['motorbike','bicycle','car','van']
    when 'school' then array['car']
    when 'airport' then array['car','van']
    when 'car-service' then array['on-foot','motorbike']
    when 'errand' then array['motorbike','car','bicycle','on-foot']
    else null
  end;
  if eligible_vehicles is null then raise exception 'Unsupported service'; end if;

  insert into public.jobs(client_id,service_id,pickup_label,pickup_landmark,pickup_location,dropoff_label,dropoff_landmark,dropoff_location,notes,price_zmw,scheduled_for)
  values(
    uid,p_service_id,left(trim(p_pickup_label),250),left(coalesce(p_pickup_landmark,''),500),
    extensions.st_setsrid(extensions.st_makepoint(p_pickup_lng,p_pickup_lat),4326)::extensions.geography,
    left(trim(p_dropoff_label),250),left(coalesce(p_dropoff_landmark,''),500),
    extensions.st_setsrid(extensions.st_makepoint(p_dropoff_lng,p_dropoff_lat),4326)::extensions.geography,
    coalesce(p_notes,''),p_price_zmw,p_scheduled_for
  ) returning * into new_job;

  insert into public.job_events(job_id,kind,actor_id) values(new_job.id,'requested',uid);

  for candidate in
    select rp.user_id
    from public.runner_profiles rp
    join public.profiles p on p.id=rp.user_id
    where rp.is_online and rp.is_verified and p.role='runner' and p.runner_status='active'
      and rp.vehicle=any(eligible_vehicles)
      and rp.last_location is not null
      and extensions.st_dwithin(
        rp.last_location,
        extensions.st_setsrid(extensions.st_makepoint(p_pickup_lng,p_pickup_lat),4326)::extensions.geography,
        60000
      )
      and not exists(select 1 from public.jobs active where active.runner_id=rp.user_id and active.status in ('assigned','at_pickup','in_progress'))
    order by extensions.st_distance(
      rp.last_location,
      extensions.st_setsrid(extensions.st_makepoint(p_pickup_lng,p_pickup_lat),4326)::extensions.geography
    ) - (case when p_service_id=any(rp.specialties) then 1500 else 0 end)
    limit 3
    for update of rp skip locked
  loop
    insert into public.job_offers(job_id,runner_id) values(new_job.id,candidate.user_id);
    insert into public.notifications(user_id,job_id,kind,payload)
    values(candidate.user_id,new_job.id,'job_offer',jsonb_build_object('service_id',p_service_id,'offer_id',(select id from public.job_offers where job_id=new_job.id and runner_id=candidate.user_id)));
    offer_count := offer_count+1;
  end loop;

  if offer_count>0 then
    update public.jobs set status='offer_pending' where id=new_job.id;
    insert into public.job_events(job_id,kind,actor_id,detail) values(new_job.id,'offer_pending',uid,jsonb_build_object('runner_count',offer_count));
  else
    insert into public.notifications(user_id,job_id,kind,payload) values(uid,new_job.id,'no_runner_available','{}');
  end if;

  return jsonb_build_object('job_id',new_job.id,'status',case when offer_count>0 then 'offer_pending' else 'requested' end,'runner_offers',offer_count);
end;
$function$;
