begin;

create extension if not exists postgis with schema extensions;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.runner_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  vehicle text not null default 'motorbike' check (vehicle in ('motorbike','car','van','bicycle','on-foot')),
  specialties text[] not null default '{}',
  is_online boolean not null default false,
  is_verified boolean not null default false,
  last_location extensions.geography(point,4326),
  updated_at timestamptz not null default now()
);
create index runner_profiles_location_gix on public.runner_profiles using gist (last_location);
create index runner_profiles_available_idx on public.runner_profiles (is_online, is_verified) where is_online and is_verified;

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id),
  runner_id uuid references public.profiles(id),
  service_id text not null check (service_id in ('shopping','parcel','school','airport','car-service','errand')),
  pickup_label text not null check (length(trim(pickup_label)) between 2 and 250),
  pickup_landmark text not null default '' check (length(pickup_landmark) <= 500),
  pickup_location extensions.geography(point,4326) not null,
  dropoff_label text not null check (length(trim(dropoff_label)) between 2 and 250),
  dropoff_landmark text not null default '' check (length(dropoff_landmark) <= 500),
  dropoff_location extensions.geography(point,4326) not null,
  notes text not null default '' check (length(notes) <= 3000),
  price_zmw integer not null check (price_zmw between 0 and 1000000),
  scheduled_for timestamptz,
  status text not null default 'requested' check (status in ('requested','offer_pending','assigned','at_pickup','in_progress','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index jobs_client_created_idx on public.jobs (client_id, created_at desc);
create index jobs_runner_active_idx on public.jobs (runner_id, status) where status in ('assigned','at_pickup','in_progress');

create table public.job_offers (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  runner_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','expired','unavailable')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '90 seconds',
  unique (job_id, runner_id)
);
create index job_offers_runner_pending_idx on public.job_offers (runner_id, created_at desc) where status='pending';

create table public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  job_id uuid references public.jobs(id) on delete cascade,
  kind text not null check (kind in ('job_offer','job_assigned','job_status','new_message','no_runner_available')),
  payload jsonb not null default '{}',
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index notifications_user_created_idx on public.notifications (user_id, created_at desc);

create table public.job_messages (
  id bigint generated always as identity primary key,
  job_id uuid not null references public.jobs(id) on delete cascade,
  sender_id uuid not null references public.profiles(id),
  body text not null check (length(trim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index job_messages_job_created_idx on public.job_messages (job_id, created_at desc);

create table public.job_events (
  id bigint generated always as identity primary key,
  job_id uuid not null references public.jobs(id) on delete cascade,
  kind text not null check (kind in ('requested','offer_pending','assigned','at_pickup','in_progress','completed','cancelled')),
  actor_id uuid references public.profiles(id),
  detail jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index job_events_job_created_idx on public.job_events (job_id, created_at);

create table public.job_tracking (
  job_id uuid primary key references public.jobs(id) on delete cascade,
  runner_id uuid not null references public.profiles(id),
  location extensions.geography(point,4326) not null,
  bearing real check (bearing is null or (bearing >= 0 and bearing < 360)),
  accuracy_m real check (accuracy_m is null or accuracy_m >= 0),
  updated_at timestamptz not null default now()
);

create table public.job_security_tokens (
  job_id uuid not null references public.jobs(id) on delete cascade,
  runner_id uuid not null references public.profiles(id),
  token_hash text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  primary key (job_id, runner_id)
);

alter table public.runner_profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.job_offers enable row level security;
alter table public.notifications enable row level security;
alter table public.job_messages enable row level security;
alter table public.job_events enable row level security;
alter table public.job_tracking enable row level security;
alter table public.job_security_tokens enable row level security;

revoke all on public.runner_profiles, public.jobs, public.job_offers, public.notifications, public.job_messages, public.job_events, public.job_tracking, public.job_security_tokens from anon, authenticated;
grant select on public.runner_profiles, public.jobs, public.job_offers, public.notifications, public.job_messages, public.job_events, public.job_tracking to authenticated;
grant update (vehicle, specialties, is_online) on public.runner_profiles to authenticated;
grant insert (job_id, sender_id, body) on public.job_messages to authenticated;
grant update (read_at) on public.notifications to authenticated;

create policy runner_can_read_own_profile on public.runner_profiles for select to authenticated using (user_id=(select auth.uid()));
create policy runner_can_update_own_preferences on public.runner_profiles for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy participants_read_jobs on public.jobs for select to authenticated using (
  client_id=(select auth.uid()) or runner_id=(select auth.uid()) or exists (
    select 1 from public.job_offers o where o.job_id=id and o.runner_id=(select auth.uid())
  )
);
create policy runner_reads_own_offers on public.job_offers for select to authenticated using (runner_id=(select auth.uid()));
create policy users_read_own_notifications on public.notifications for select to authenticated using (user_id=(select auth.uid()));
create policy users_mark_own_notifications_read on public.notifications for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy job_participants_read_messages on public.job_messages for select to authenticated using (
  exists (select 1 from public.jobs j where j.id=job_id and (j.client_id=(select auth.uid()) or j.runner_id=(select auth.uid())))
);
create policy participants_send_job_messages on public.job_messages for insert to authenticated with check (
  sender_id=(select auth.uid()) and exists (
    select 1 from public.jobs j where j.id=job_id and j.status in ('assigned','at_pickup','in_progress')
      and (j.client_id=(select auth.uid()) or j.runner_id=(select auth.uid()))
  )
);
create policy participants_read_job_events on public.job_events for select to authenticated using (
  exists (select 1 from public.jobs j where j.id=job_id and (j.client_id=(select auth.uid()) or j.runner_id=(select auth.uid())))
);
create policy participants_read_job_tracking on public.job_tracking for select to authenticated using (
  exists (select 1 from public.jobs j where j.id=job_id and (j.client_id=(select auth.uid()) or j.runner_id=(select auth.uid())))
);

create or replace function private.ensure_runner_profile()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if new.role='runner' then
    insert into public.runner_profiles(user_id) values(new.id) on conflict(user_id) do nothing;
  end if;
  return new;
end;
$$;
revoke all on function private.ensure_runner_profile() from public, anon, authenticated;
create trigger on_tuma_runner_profile_created after insert on public.profiles
for each row execute function private.ensure_runner_profile();
insert into public.runner_profiles(user_id)
select id from public.profiles where role='runner' on conflict(user_id) do nothing;

create or replace function private.broadcast_user_notification()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  perform realtime.send(
    jsonb_build_object('id',new.id,'kind',new.kind,'job_id',new.job_id,'payload',new.payload,'created_at',new.created_at),
    'notification',
    'user:'||new.user_id::text||':notifications',
    true
  );
  return null;
end;
$$;
revoke all on function private.broadcast_user_notification() from public, anon, authenticated;
create trigger notifications_broadcast after insert on public.notifications
for each row execute function private.broadcast_user_notification();

create or replace function private.broadcast_job_message()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  perform realtime.send(
    jsonb_build_object('id',new.id,'job_id',new.job_id,'sender_id',new.sender_id,'body',new.body,'created_at',new.created_at),
    'message',
    'job:'||new.job_id::text||':chat',
    true
  );
  return null;
end;
$$;
revoke all on function private.broadcast_job_message() from public, anon, authenticated;
create trigger job_messages_broadcast after insert on public.job_messages
for each row execute function private.broadcast_job_message();

create or replace function private.broadcast_job_event()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  perform realtime.send(
    jsonb_build_object('id',new.id,'job_id',new.job_id,'kind',new.kind,'detail',new.detail,'created_at',new.created_at),
    'job_event',
    'job:'||new.job_id::text||':updates',
    true
  );
  return null;
end;
$$;
revoke all on function private.broadcast_job_event() from public, anon, authenticated;
create trigger job_events_broadcast after insert on public.job_events
for each row execute function private.broadcast_job_event();

create or replace function private.broadcast_job_tracking()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  perform realtime.send(
    jsonb_build_object(
      'job_id',new.job_id,
      'lat',extensions.st_y(new.location::extensions.geometry),
      'lng',extensions.st_x(new.location::extensions.geometry),
      'bearing',new.bearing,
      'accuracy_m',new.accuracy_m,
      'updated_at',new.updated_at
    ),
    'runner_location',
    'job:'||new.job_id::text||':updates',
    true
  );
  return null;
end;
$$;
revoke all on function private.broadcast_job_tracking() from public, anon, authenticated;
create trigger job_tracking_broadcast after insert or update on public.job_tracking
for each row execute function private.broadcast_job_tracking();

create or replace function private.create_job_request_impl(
  p_service_id text,p_pickup_label text,p_pickup_landmark text,p_pickup_lat double precision,p_pickup_lng double precision,
  p_dropoff_label text,p_dropoff_landmark text,p_dropoff_lat double precision,p_dropoff_lng double precision,
  p_notes text,p_price_zmw integer,p_scheduled_for timestamptz default null
) returns jsonb language plpgsql security definer set search_path=''
as $$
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
      and (p_service_id not in ('school','airport','car-service') or rp.is_verified)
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
$$;

create or replace function private.accept_job_offer_impl(p_offer_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare
  uid uuid := auth.uid();
  offer public.job_offers%rowtype;
  job public.jobs%rowtype;
  raw_token text;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  select * into offer from public.job_offers where id=p_offer_id and runner_id=uid for update;
  if not found or offer.status<>'pending' or offer.expires_at<now() then raise exception 'Offer is no longer available'; end if;
  select * into job from public.jobs where id=offer.job_id for update;
  if job.status<>'offer_pending' or job.runner_id is not null then raise exception 'Another runner has taken this job'; end if;
  if exists(select 1 from public.jobs where runner_id=uid and status in ('assigned','at_pickup','in_progress')) then raise exception 'Finish your current job first'; end if;

  update public.job_offers set status='accepted' where id=offer.id;
  update public.job_offers set status='unavailable' where job_id=job.id and id<>offer.id and status='pending';
  update public.jobs set runner_id=uid,status='assigned',updated_at=now() where id=job.id;
  insert into public.job_events(job_id,kind,actor_id) values(job.id,'assigned',uid);

  raw_token := encode(extensions.gen_random_bytes(32),'hex');
  insert into public.job_security_tokens(job_id,runner_id,token_hash,expires_at)
  values(job.id,uid,encode(extensions.digest(raw_token,'sha256'),'hex'),now()+interval '6 hours')
  on conflict(job_id,runner_id) do update set token_hash=excluded.token_hash,expires_at=excluded.expires_at,created_at=now();

  insert into public.notifications(user_id,job_id,kind,payload) values(job.client_id,job.id,'job_assigned',jsonb_build_object('runner_id',uid));
  return jsonb_build_object('job_id',job.id,'status','assigned','runner_qr_token',raw_token);
end;
$$;

create or replace function private.runner_update_location_impl(p_lat double precision,p_lng double precision,p_bearing real default null,p_accuracy_m real default null)
returns void language plpgsql security definer set search_path=''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'Invalid coordinates'; end if;
  if not exists(select 1 from public.profiles where id=uid and role='runner' and runner_status='active') then raise exception 'Verified runner account required'; end if;
  if not exists(select 1 from public.jobs where runner_id=uid and status in ('assigned','at_pickup','in_progress')) then raise exception 'No active job'; end if;
  if exists(select 1 from public.job_tracking where runner_id=uid and updated_at>now()-interval '3 seconds') then return; end if;
  insert into public.job_tracking(job_id,runner_id,location,bearing,accuracy_m,updated_at)
  select j.id,uid,extensions.st_setsrid(extensions.st_makepoint(p_lng,p_lat),4326)::extensions.geography,p_bearing,p_accuracy_m,now()
  from public.jobs j where j.runner_id=uid and j.status in ('assigned','at_pickup','in_progress')
  order by j.updated_at desc limit 1
  on conflict(job_id) do update set location=excluded.location,bearing=excluded.bearing,accuracy_m=excluded.accuracy_m,updated_at=now();
  update public.runner_profiles set last_location=extensions.st_setsrid(extensions.st_makepoint(p_lng,p_lat),4326)::extensions.geography,updated_at=now() where user_id=uid;
end;
$$;

create or replace function private.runner_set_online_impl(p_is_online boolean)
returns void language plpgsql security definer set search_path=''
as $$
declare uid uuid:=auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if not exists(select 1 from public.profiles where id=uid and role='runner' and runner_status='active') then raise exception 'Verified runner account required'; end if;
  update public.runner_profiles set is_online=p_is_online,updated_at=now() where user_id=uid;
end;
$$;

revoke all on function private.create_job_request_impl(text,text,text,double precision,double precision,text,text,double precision,double precision,text,integer,timestamptz) from public,anon,authenticated;
revoke all on function private.accept_job_offer_impl(uuid) from public,anon,authenticated;
revoke all on function private.runner_update_location_impl(double precision,double precision,real,real) from public,anon,authenticated;
revoke all on function private.runner_set_online_impl(boolean) from public,anon,authenticated;
grant usage on schema private to authenticated;
grant execute on function private.create_job_request_impl(text,text,text,double precision,double precision,text,text,double precision,double precision,text,integer,timestamptz) to authenticated;
grant execute on function private.accept_job_offer_impl(uuid) to authenticated;
grant execute on function private.runner_update_location_impl(double precision,double precision,real,real) to authenticated;
grant execute on function private.runner_set_online_impl(boolean) to authenticated;

create or replace function public.create_job_request(
  p_service_id text,p_pickup_label text,p_pickup_landmark text,p_pickup_lat double precision,p_pickup_lng double precision,
  p_dropoff_label text,p_dropoff_landmark text,p_dropoff_lat double precision,p_dropoff_lng double precision,
  p_notes text,p_price_zmw integer,p_scheduled_for timestamptz default null
) returns jsonb language sql set search_path='' as $$
  select private.create_job_request_impl(p_service_id,p_pickup_label,p_pickup_landmark,p_pickup_lat,p_pickup_lng,p_dropoff_label,p_dropoff_landmark,p_dropoff_lat,p_dropoff_lng,p_notes,p_price_zmw,p_scheduled_for)
$$;
create or replace function public.accept_job_offer(p_offer_id uuid)
returns jsonb language sql set search_path='' as $$ select private.accept_job_offer_impl(p_offer_id) $$;
create or replace function public.runner_update_location(p_lat double precision,p_lng double precision,p_bearing real default null,p_accuracy_m real default null)
returns void language sql set search_path='' as $$ select private.runner_update_location_impl(p_lat,p_lng,p_bearing,p_accuracy_m) $$;
create or replace function public.runner_set_online(p_is_online boolean)
returns void language sql set search_path='' as $$ select private.runner_set_online_impl(p_is_online) $$;
revoke all on function public.create_job_request(text,text,text,double precision,double precision,text,text,double precision,double precision,text,integer,timestamptz) from public,anon;
revoke all on function public.accept_job_offer(uuid) from public,anon;
revoke all on function public.runner_update_location(double precision,double precision,real,real) from public,anon;
revoke all on function public.runner_set_online(boolean) from public,anon;
grant execute on function public.create_job_request(text,text,text,double precision,double precision,text,text,double precision,double precision,text,integer,timestamptz) to authenticated;
grant execute on function public.accept_job_offer(uuid) to authenticated;
grant execute on function public.runner_update_location(double precision,double precision,real,real) to authenticated;
grant execute on function public.runner_set_online(boolean) to authenticated;

create or replace function private.is_authorized_realtime_topic(p_topic text,p_uid uuid)
returns boolean language sql stable security definer set search_path=''
as $$
  select exists (
    select 1 from public.notifications n
    where n.user_id=p_uid and p_topic='user:'||p_uid::text||':notifications'
  ) or exists (
    select 1 from public.jobs j
    where (p_topic='job:'||j.id::text||':chat' or p_topic='job:'||j.id::text||':updates')
      and (j.client_id=p_uid or j.runner_id=p_uid or exists(select 1 from public.job_offers o where o.job_id=j.id and o.runner_id=p_uid))
  )
$$;
revoke all on function private.is_authorized_realtime_topic(text,uuid) from public,anon;
grant execute on function private.is_authorized_realtime_topic(text,uuid) to authenticated;
drop policy if exists tuma_private_job_broadcast_read on realtime.messages;
create policy tuma_private_job_broadcast_read on realtime.messages for select to authenticated
using (extension='broadcast' and private.is_authorized_realtime_topic((select realtime.topic()),(select auth.uid())));

commit;
