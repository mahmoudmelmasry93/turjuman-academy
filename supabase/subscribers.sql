-- Lets the admin mark a subscriber as paid. Run once before the new app.js goes live.
alter table public.subscription_requests add column if not exists paid_at timestamptz;
drop policy if exists sub_admin_update on public.subscription_requests;
create policy sub_admin_update on public.subscription_requests for update to authenticated using (public.is_admin()) with check (public.is_admin());
-- the admin needs column rights too, or confirming a payment is refused
grant update (paid_at, plan) on public.subscription_requests to authenticated;
