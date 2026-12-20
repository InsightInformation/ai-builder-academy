-- Student reviews. One per student; shown on the site only after an admin approves it.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 1200),
  display_name text not null check (char_length(display_name) between 1 and 40),
  consent boolean not null default false,
  progress_pct int not null default 0,
  purchased boolean not null default false,
  knows_founder boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.reviews enable row level security; -- server (service role) only
create index if not exists reviews_status_idx on public.reviews (status, created_at desc);
