begin;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('job-location-photos','job-location-photos',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

create table public.job_attachments (
  id bigint generated always as identity primary key,
  job_id uuid not null references public.jobs(id) on delete cascade,
  uploader_id uuid not null references public.profiles(id),
  purpose text not null check (purpose in ('pickup','dropoff','job')),
  object_path text not null unique,
  created_at timestamptz not null default now()
);
alter table public.job_attachments enable row level security;
revoke all on public.job_attachments from anon,authenticated;
grant select,insert on public.job_attachments to authenticated;
create policy job_participants_read_attachments on public.job_attachments for select to authenticated using (
  exists(select 1 from public.jobs j where j.id=job_id and (j.client_id=auth.uid() or j.runner_id=auth.uid()))
);
create policy clients_add_job_attachments on public.job_attachments for insert to authenticated with check (
  uploader_id=auth.uid() and exists(select 1 from public.jobs j where j.id=job_id and j.client_id=auth.uid())
);

drop policy if exists tuma_job_photo_upload on storage.objects;
create policy tuma_job_photo_upload on storage.objects for insert to authenticated with check (
  bucket_id='job-location-photos'
  and (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  and (storage.foldername(name))[2]=auth.uid()::text
  and (storage.foldername(name))[3] in ('pickup','dropoff','job')
  and exists(select 1 from public.jobs j where j.id::text=(storage.foldername(name))[1] and j.client_id=auth.uid())
);
drop policy if exists tuma_job_photo_read on storage.objects;
create policy tuma_job_photo_read on storage.objects for select to authenticated using (
  bucket_id='job-location-photos'
  and exists(
    select 1 from public.job_attachments a join public.jobs j on j.id=a.job_id
    where a.object_path=name and (j.client_id=auth.uid() or j.runner_id=auth.uid())
  )
);

commit;
