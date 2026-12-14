-- Turjuman Al-Quran Academy — Supabase setup
-- Run once in Supabase Dashboard → SQL Editor → New query → Run.
-- Free tier friendly. No secrets in this file.

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  role text not null check (role in ('admin','teacher','student','parent')),
  full_name text not null,
  phone text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete cascade,
  full_name text not null,
  age int check (age between 3 and 99),
  age_group text check (age_group in ('4-6','7-9','10-12','13-17','18+')),
  country text,
  course text,
  teacher_id uuid references public.profiles(id) on delete set null,
  parent_id uuid references public.profiles(id) on delete set null,
  start_date date default current_date,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.curriculum_items (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  status text not null default 'pending' check (status in ('pending','in_progress','completed')),
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null, score text, exam_date date default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.revision_items (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  status text not null default 'pending' check (status in ('pending','in_progress','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  session_date date not null default current_date,
  present boolean not null default true,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.progress_notes (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  note text not null,
  author_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.trial_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, age int, country text, course text, message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- ---------- helpers ----------
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() and active $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce(public.my_role() = 'admin', false) $$;

create or replace function public.can_see_student(sid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.students s
    where s.id = sid and (
      public.is_admin()
      or s.teacher_id = auth.uid()
      or s.parent_id  = auth.uid()
      or s.profile_id = auth.uid()
    )
  )
$$;

create or replace function public.can_edit_student(sid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.students s
    where s.id = sid and (public.is_admin() or s.teacher_id = auth.uid())
  )
$$;

-- default curriculum per age group, seeded when admin creates a student
create or replace function public.seed_curriculum(sid uuid, grp text) returns void
language plpgsql security definer set search_path = public as $$
declare items text[];
begin
  items := case grp
    when '4-6'   then array['Arabic letters & sounds','Short surahs (Al-Fatiha, Al-Ikhlas)','Daily duas','Listening & repetition']
    when '7-9'   then array['Noorani Qaida: letters','Short vowels','Long vowels','Sukoon & shadda','Juz Amma memorization']
    when '10-12' then array['Fluent reading','Tajweed basics','Memorization plan','Revision routine']
    when '13-17' then array['Recitation with Tajweed','Memorization & revision','Qur''anic Arabic basics','Understanding short surahs']
    else          array['Reading from zero','Tajweed rules','Memorization plan','Qur''anic Arabic']
  end;
  insert into public.curriculum_items(student_id,title,sort)
  select sid, item, ord from unnest(items) with ordinality as u(item,ord);
end $$;

-- ---------- Row Level Security ----------
alter table public.profiles         enable row level security;
alter table public.students         enable row level security;
alter table public.curriculum_items enable row level security;
alter table public.exams            enable row level security;
alter table public.revision_items   enable row level security;
alter table public.attendance       enable row level security;
alter table public.progress_notes   enable row level security;
alter table public.trial_requests   enable row level security;

-- profiles: self, admin sees all; teachers/parents/students can read names
-- of people linked to them (needed to show teacher/parent names).
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select using (
  id = auth.uid() or public.is_admin()
  or exists (select 1 from public.students s
             where (s.teacher_id = profiles.id or s.parent_id = profiles.id or s.profile_id = profiles.id)
               and (s.teacher_id = auth.uid() or s.parent_id = auth.uid() or s.profile_id = auth.uid()))
);
drop policy if exists profiles_admin_write on public.profiles;
create policy profiles_admin_write on public.profiles for all
  using (public.is_admin()) with check (public.is_admin());

-- students
drop policy if exists students_select on public.students;
create policy students_select on public.students for select using (
  public.is_admin() or teacher_id = auth.uid() or parent_id = auth.uid() or profile_id = auth.uid()
);
drop policy if exists students_admin_write on public.students;
create policy students_admin_write on public.students for all
  using (public.is_admin()) with check (public.is_admin());

-- student detail tables: read if linked, write if admin or assigned teacher
do $$
declare tbl text;
begin
  foreach tbl in array array['curriculum_items','exams','revision_items','attendance','progress_notes']
  loop
    execute format('drop policy if exists %I_select on public.%I', tbl, tbl);
    execute format('create policy %I_select on public.%I for select using (public.can_see_student(student_id))', tbl, tbl);
    execute format('drop policy if exists %I_write on public.%I', tbl, tbl);
    execute format('create policy %I_write on public.%I for all using (public.can_edit_student(student_id)) with check (public.can_edit_student(student_id))', tbl, tbl);
  end loop;
end $$;

-- trial requests: anyone may submit from the public site, only admin reads
drop policy if exists trials_insert on public.trial_requests;
create policy trials_insert on public.trial_requests for insert with check (true);
drop policy if exists trials_admin on public.trial_requests;
create policy trials_admin on public.trial_requests for select using (public.is_admin());
drop policy if exists trials_admin_update on public.trial_requests;
create policy trials_admin_update on public.trial_requests for update
  using (public.is_admin()) with check (public.is_admin());

-- ---------- first admin ----------
-- 1) Supabase Dashboard → Authentication → Users → Add user:
--    email: admin@turjuman.local   password: (choose a strong one, keep it private)
--    tick "Auto Confirm User".
-- 2) Then run this (replace the name if needed):
--
-- insert into public.profiles (id, username, role, full_name)
-- select id, 'admin', 'admin', 'Mahmoud Elmasry'
-- from auth.users where email = 'admin@turjuman.local'
-- on conflict (id) do update set role = 'admin', active = true;
--
-- After that, sign in on the site as  admin  and create every other
-- account from the Administration portal. Disable public sign-ups:
-- Authentication → Providers → Email → turn OFF "Allow new users to sign up".


-- ---------- lessons: schedule, Google Meet, reminders ----------
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete set null,
  title text not null default 'Qur''an lesson',
  starts_at timestamptz not null default now(),
  duration_minutes int not null default 45 check (duration_minutes between 10 and 240),
  meet_url text check (meet_url is null or meet_url like 'https://meet.google.com/%'),
  status text not null default 'scheduled' check (status in ('scheduled','live','ended','cancelled')),
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.lessons enable row level security;
drop policy if exists lessons_select on public.lessons;
create policy lessons_select on public.lessons for select using (public.can_see_student(student_id));
drop policy if exists lessons_write on public.lessons;
create policy lessons_write on public.lessons for all
  using (public.can_edit_student(student_id)) with check (public.can_edit_student(student_id));
grant select, insert, update, delete on public.lessons to authenticated;
-- ---------- homework ----------
create table if not exists public.homework (id uuid primary key default gen_random_uuid(), student_id uuid not null references public.students(id) on delete cascade, title text not null, details text, due_date date, status text not null default 'pending' check (status in ('pending','done')), created_at timestamptz not null default now());
alter table public.homework enable row level security;
drop policy if exists homework_select on public.homework;
create policy homework_select on public.homework for select using (public.can_see_student(student_id));
drop policy if exists homework_write on public.homework;
create policy homework_write on public.homework for all using (public.can_edit_student(student_id)) with check (public.can_edit_student(student_id));
drop policy if exists homework_student_done on public.homework;
create policy homework_student_done on public.homework for update using (exists (select 1 from public.students s where s.id=student_id and s.profile_id=auth.uid())) with check (exists (select 1 from public.students s where s.id=student_id and s.profile_id=auth.uid()));
grant select, insert, update, delete on public.homework to authenticated;
select 'homework table ready' as result;
