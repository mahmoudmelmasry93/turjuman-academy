-- Deleting a student also deletes their lesson reports (run on the live DB 2026-12-30).
alter table public.lesson_reports
  drop constraint lesson_reports_student_id_fkey,
  add constraint lesson_reports_student_id_fkey foreign key (student_id) references public.students(id) on delete cascade;
