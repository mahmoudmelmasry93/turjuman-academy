-- Teacher pay rates: the admin sets them; each teacher can only read his own.
drop policy if exists teacher_pay_settings_all on public.teacher_pay_settings;
create policy teacher_pay_settings_admin on public.teacher_pay_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy teacher_pay_settings_own on public.teacher_pay_settings for select to authenticated using (teacher_id = auth.uid());
-- Lesson timer: minutes taught and break time. Run this before the new app.js goes live.
alter table public.lessons add column if not exists taught_minutes int check (taught_minutes between 1 and 240);
alter table public.lessons add column if not exists paused_at timestamptz;
alter table public.lessons add column if not exists paused_seconds int not null default 0;
