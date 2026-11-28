begin;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'client'
    check (role in ('client', 'runner', 'store')),
  runner_status text not null default 'not_applicable'
    check (runner_status in ('not_applicable', 'pending_verification', 'active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_runner_status_consistent check (
    (role = 'runner' and runner_status in ('pending_verification', 'active', 'suspended'))
    or (role <> 'runner' and runner_status = 'not_applicable')
  )
);

alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (full_name, phone) on table public.profiles to authenticated;

drop policy if exists "Users can view own Tuma profile" on public.profiles;
create policy "Users can view own Tuma profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update own Tuma contact details" on public.profiles;
create policy "Users can update own Tuma contact details"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.handle_new_tuma_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_role text;
begin
  requested_role := lower(btrim(coalesce(new.raw_user_meta_data ->> 'requested_role', 'client')));
  if requested_role not in ('client', 'runner', 'store') then
    requested_role := 'client';
  end if;

  insert into public.profiles (id, full_name, phone, role, runner_status)
  values (
    new.id,
    nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(btrim(new.raw_user_meta_data ->> 'phone'), ''),
    requested_role,
    case when requested_role = 'runner' then 'pending_verification' else 'not_applicable' end
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function private.handle_new_tuma_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_tuma_profile on auth.users;
create trigger on_auth_user_created_tuma_profile
  after insert on auth.users
  for each row execute function private.handle_new_tuma_user();

insert into public.profiles (id, full_name, phone, role, runner_status)
select
  u.id,
  nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
  nullif(btrim(u.raw_user_meta_data ->> 'phone'), ''),
  case
    when lower(btrim(coalesce(u.raw_user_meta_data ->> 'requested_role', 'client'))) in ('client', 'runner', 'store')
      then lower(btrim(coalesce(u.raw_user_meta_data ->> 'requested_role', 'client')))
    else 'client'
  end,
  case
    when lower(btrim(coalesce(u.raw_user_meta_data ->> 'requested_role', 'client'))) = 'runner'
      then 'pending_verification'
    else 'not_applicable'
  end
from auth.users u
on conflict (id) do nothing;

commit;
