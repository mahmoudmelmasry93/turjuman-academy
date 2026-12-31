-- Rattil Quran Academy — SQL run once (v246 + v247)
-- 1) يقفل سعر ساعة المعلم: لا يعدّله إلا الأدمن.
-- 2) ينشئ جدول دروس المعلم الجاهزة.

-- v246: قفل سعر ساعة المعلم — لا يعدّله إلا الأدمن
-- 1) احذف كل السياسات القديمة على الجدول (حتى القديمة بأسماء أخرى)
do $$
declare p record;
begin
  for p in select policyname from pg_policies
           where schemaname='public' and tablename='teacher_pay_settings'
  loop
    execute format('drop policy if exists %I on public.teacher_pay_settings', p.policyname);
  end loop;
end $$;

alter table public.teacher_pay_settings enable row level security;
alter table public.teacher_pay_settings force row level security;

-- 2) الأدمن فقط: قراءة وكتابة
create policy teacher_pay_settings_admin on public.teacher_pay_settings
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 3) المعلم يقرأ سطره فقط (بدون كتابة)
create policy teacher_pay_settings_own_read on public.teacher_pay_settings
  for select to authenticated
  using (teacher_id = auth.uid());

-- 4) حزام أمان إضافي: أي كتابة من غير الأدمن تُرفض على مستوى الـ trigger
create or replace function public.teacher_pay_settings_admin_only()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  if not public.is_admin() then
    raise exception 'Only the administration can change teacher pay settings';
  end if;
  return new;
end $$;

drop trigger if exists trg_teacher_pay_settings_admin_only on public.teacher_pay_settings;
create trigger trg_teacher_pay_settings_admin_only
  before insert or update or delete on public.teacher_pay_settings
  for each row execute function public.teacher_pay_settings_admin_only();

-- 5) لا صلاحيات كتابة مباشرة لدور anon
revoke all on public.teacher_pay_settings from anon;


-- v247: دروس المعلم الجاهزة — كل معلم يضيف دروسه ويقرأها هو والأدمن فقط
create table if not exists public.ready_lessons (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  kind text not null default 'pdf',
  url text,
  file_path text,
  body text,
  created_at timestamptz not null default now()
);
alter table public.ready_lessons enable row level security;

drop policy if exists ready_lessons_own on public.ready_lessons;
create policy ready_lessons_own on public.ready_lessons
  for all to authenticated
  using (teacher_id = auth.uid() or public.is_admin())
  with check (teacher_id = auth.uid() or public.is_admin());

create index if not exists ready_lessons_teacher_idx on public.ready_lessons(teacher_id, created_at desc);

-- v247b: الصلاحيات — إنشاء الجدول في SQL Editor لا يمنحها تلقائيًا
grant select, insert, update, delete on public.ready_lessons to authenticated;
grant select on public.ready_lessons to anon;

-- v247c: ملفات دروس المعلم داخل مساحة materials — كل معلم في مجلده own uid فقط
drop policy if exists materials_teacher_ready on storage.objects;
create policy materials_teacher_ready on storage.objects for all to authenticated
  using (bucket_id='materials' and (storage.foldername(name))[1]=auth.uid()::text and name like '%/%-ready-%')
  with check (bucket_id='materials' and (storage.foldername(name))[1]=auth.uid()::text and name like '%/%-ready-%');
