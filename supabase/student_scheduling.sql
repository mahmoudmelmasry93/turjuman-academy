-- Student-picked lesson times, time zones and lessons per month. Run once before publishing.
alter table public.profiles add column if not exists timezone text;
alter table public.students add column if not exists lessons_per_month int check (lessons_per_month between 1 and 31);
grant update (lessons_per_month) on public.students to authenticated;

-- each account may set only its own time zone
create or replace function public.set_my_timezone(tz text) returns void
language sql security definer set search_path = public as
$$ update public.profiles set timezone = left(tz, 60) where id = auth.uid() $$;
revoke all on function public.set_my_timezone(text) from public, anon;
grant execute on function public.set_my_timezone(text) to authenticated;

create table if not exists public.schedule_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  times timestamptz[] not null check (cardinality(times) between 1 and 31),
  duration_minutes int not null default 30 check (duration_minutes between 10 and 240),
  status text not null default 'pending' check (status in ('pending','accepted','changed')),
  answered_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index if not exists one_pending_request on public.schedule_requests(student_id) where status = 'pending';
alter table public.schedule_requests enable row level security;
drop policy if exists req_select on public.schedule_requests;
create policy req_select on public.schedule_requests for select using (public.can_see_student(student_id));
drop policy if exists req_insert on public.schedule_requests;
create policy req_insert on public.schedule_requests for insert with check (status = 'pending' and exists (
  select 1 from public.students s where s.id = student_id and (s.profile_id = auth.uid() or s.parent_id = auth.uid())));
drop policy if exists req_answer on public.schedule_requests;
create policy req_answer on public.schedule_requests for update
  using (public.can_edit_student(student_id)) with check (public.can_edit_student(student_id));
drop policy if exists req_delete on public.schedule_requests;
create policy req_delete on public.schedule_requests for delete using (public.can_edit_student(student_id)
  or (status = 'pending' and exists (select 1 from public.students s where s.id = student_id and (s.profile_id = auth.uid() or s.parent_id = auth.uid()))));
grant select, insert, update, delete on public.schedule_requests to authenticated;
