create index if not exists job_offers_runner_expiry_idx
  on public.job_offers (runner_id, expires_at)
  where status='pending';
