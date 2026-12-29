-- Teacher application attachments. Run once in Supabase SQL Editor.
-- Private bucket: applicants can only add files; only the admin can open them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('teacher-files', 'teacher-files', false, 10485760, array['image/*','audio/*','video/mp4','application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

drop policy if exists teacher_files_upload on storage.objects;
drop policy if exists teacher_files_read on storage.objects;
create policy teacher_files_upload on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'teacher-files');
create policy teacher_files_read on storage.objects for select to authenticated
  using (bucket_id = 'teacher-files' and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin' and p.active));
