begin;

alter table public.early_access_signups enable row level security;

drop policy if exists "Anyone can submit early access signup"
  on public.early_access_signups;
drop policy if exists "Visitors can register"
  on public.early_access_signups;

revoke all privileges on table public.early_access_signups
  from anon, authenticated;

grant insert (
  full_name,
  phone,
  location,
  shopping_preference,
  consent,
  referral_source,
  campaign_source,
  campaign_name,
  referral_code
) on table public.early_access_signups to anon;

create policy "Tuma public consented signup insert"
  on public.early_access_signups
  for insert
  to anon
  with check (consent is true);

alter table public.user_roles enable row level security;
revoke all privileges on table public.user_roles
  from anon, authenticated;

commit;
