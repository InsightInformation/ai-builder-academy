-- Run once in Supabase SQL Editor: AI tutor usage log (daily question limits).
create table if not exists public.tutor_log (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson text,
  created_at timestamptz not null default now()
);
create index if not exists tutor_log_user_time on public.tutor_log (user_id, created_at);
alter table public.tutor_log enable row level security;
