-- Subscription payment receipts (private bucket). Anyone can add a file, only the admin can open or remove it. Run once.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', false, 5242880, array['image/jpeg','image/png','image/webp','image/heic','application/pdf'])
on conflict (id) do nothing;
drop policy if exists receipts_add on storage.objects;
drop policy if exists receipts_admin on storage.objects;
create policy receipts_add on storage.objects for insert to anon, authenticated with check (bucket_id = 'receipts');
create policy receipts_admin on storage.objects for all to authenticated using (bucket_id = 'receipts' and public.is_admin()) with check (bucket_id = 'receipts' and public.is_admin());
