-- One abandoned-checkout reminder per guest email, ever.
create table if not exists public.guest_cart_nudges (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.guest_cart_nudges enable row level security;
