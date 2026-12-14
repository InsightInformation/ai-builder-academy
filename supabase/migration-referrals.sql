-- Referral and affiliate program. Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run more than once.

-- One code per person. rate = commission percent (students 25; set a higher rate for creator affiliates here).
create table if not exists public.referrers (
  code text primary key,
  user_id uuid not null unique references auth.users (id) on delete cascade,
  rate int not null default 25 check (rate between 0 and 60),
  payout_email text,
  created_at timestamptz not null default now()
);
alter table public.referrers enable row level security;

-- One row per referred purchase. Written only by the server (Stripe webhook).
create table if not exists public.referrals (
  session_id text primary key,
  referrer uuid not null references auth.users (id) on delete cascade,
  buyer_email text,
  plan text,
  amount_cents int not null default 0,
  commission_cents int not null default 0,
  status text not null default 'pending' check (status in ('pending', 'refunded', 'paid')),
  created_at timestamptz not null default now()
);
create index if not exists referrals_referrer on public.referrals (referrer);
alter table public.referrals enable row level security;
-- No policies on either table: only the server reads and writes them.
