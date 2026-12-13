-- Run once in Supabase: SQL Editor > New query > paste > Run.
alter table public.enrollments add column if not exists tier text check (tier in ('starter', 'full'));
update public.enrollments set tier = 'full' where paid and tier is null;
