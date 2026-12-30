-- Receipts up to 25 MB. Run once before the new app.js goes live.
update storage.buckets set file_size_limit=26214400 where id='receipts';
