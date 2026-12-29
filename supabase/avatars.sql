-- Profile photos (bucket "avatars", one file per user: <user id>/photo.jpg). Run once in Supabase SQL Editor.
-- Who can see a photo: its owner and the admin always; a teacher's photo, any signed-in user;
-- a student's photo, also that student's teacher. Only the owner can upload or change it.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 1048576, array['image/jpeg'])
on conflict (id) do nothing;

create or replace function public.can_see_avatar(owner_id text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles v where v.id = auth.uid() and v.active and (
      owner_id = v.id::text
      or v.role = 'admin'
      or exists (select 1 from public.profiles o where o.id::text = owner_id and o.role = 'teacher')
      or exists (select 1 from public.students s where s.profile_id::text = owner_id and s.teacher_id = v.id)
    )
  )
$$;

drop policy if exists avatars_own on storage.objects;
drop policy if exists avatars_read on storage.objects;
drop policy if exists avatars_write on storage.objects;
create policy avatars_read on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and public.can_see_avatar((storage.foldername(name))[1]));
create policy avatars_write on storage.objects for all to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'avatars' and name = auth.uid()::text || '/photo.jpg');
