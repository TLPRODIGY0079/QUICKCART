-- Keep the event-trigger helper callable only by database administrators.
-- This helper changes RLS settings on newly-created public tables.
revoke all on function public.rls_auto_enable() from public, anon, authenticated;
