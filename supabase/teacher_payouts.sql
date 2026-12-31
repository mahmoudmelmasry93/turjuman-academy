-- Teacher payroll: manual hour correction, payment record, and which lessons each payment covered.
create table if not exists public.teacher_payouts (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  minutes int not null check (minutes > 0),
  rate numeric not null check (rate > 0),
  amount numeric not null,
  paid_at timestamptz not null default now()
);
alter table public.teacher_payouts enable row level security;
drop policy if exists payouts_admin on public.teacher_payouts;
create policy payouts_admin on public.teacher_payouts for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists payouts_own on public.teacher_payouts;
create policy payouts_own on public.teacher_payouts for select to authenticated using (teacher_id = auth.uid());
grant select, insert, update, delete on public.teacher_payouts to authenticated;
revoke all on public.teacher_payouts from anon;
alter table public.lessons add column if not exists payout_id uuid references public.teacher_payouts(id) on delete set null;
alter table public.teacher_pay_settings add column if not exists adjust_minutes int not null default 0;

create or replace function public.pay_teacher(p_teacher uuid, p_lessons uuid[], p_minutes int, p_rate numeric) returns uuid
language plpgsql security definer set search_path = public as $$
declare pid uuid;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  perform pg_advisory_xact_lock(hashtext(p_teacher::text));
  if exists (select 1 from public.lessons where id = any(p_lessons) and payout_id is not null) then
    raise exception 'already paid';
  end if;
  insert into public.teacher_payouts(teacher_id, minutes, rate, amount)
    values (p_teacher, p_minutes, p_rate, round(p_minutes / 60.0 * p_rate, 2)) returning id into pid;
  update public.lessons set payout_id = pid where id = any(p_lessons);
  update public.teacher_pay_settings set adjust_minutes = 0 where teacher_id = p_teacher;
  return pid;
end $$;
revoke all on function public.pay_teacher(uuid, uuid[], int, numeric) from public, anon;
grant execute on function public.pay_teacher(uuid, uuid[], int, numeric) to authenticated;
