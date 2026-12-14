-- AI Builder Academy database. Run once in Supabase: SQL Editor > New query > paste > Run.

-- Who has paid. Written only by the server (Stripe webhook) using the service role key.
create table if not exists public.enrollments (
  user_id uuid primary key references auth.users (id) on delete cascade,
  paid boolean not null default false,
  stripe_session_id text,
  created_at timestamptz not null default now()
);
alter table public.enrollments enable row level security;
create policy "Read own enrollment" on public.enrollments for select using (auth.uid() = user_id);
-- No insert/update policies: students cannot mark themselves as paid.

-- Lesson progress (pages read, knowledge-check answers). Students write their own.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade default auth.uid(),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "Read own progress" on public.progress for select using (auth.uid() = user_id);
create policy "Insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "Update own progress" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Unit test results. Graded and written only by the server.
create table if not exists public.test_results (
  user_id uuid not null references auth.users (id) on delete cascade,
  module int not null,
  best int not null default 0,
  passed boolean not null default false,
  attempts int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, module)
);
alter table public.test_results enable row level security;
create policy "Read own results" on public.test_results for select using (auth.uid() = user_id);

-- Certificates. Issued only by the server once every unit test is passed.
create table if not exists public.certificates (
  id text primary key,
  user_id uuid not null unique references auth.users (id) on delete cascade,
  name text not null,
  issued_on date not null default current_date
);
alter table public.certificates enable row level security;
create policy "Read own certificate" on public.certificates for select using (auth.uid() = user_id);
-- Public verification goes through the server (/verify/[id]), not direct table access.

-- Starter tier ($20, Modules 1–2). Added Dec 2026. Safe to run more than once.
alter table public.enrollments add column if not exists tier text check (tier in ('starter', 'full'));
update public.enrollments set tier = 'full' where paid and tier is null;

-- Support inbox log (one row per inbound email). Written only by the server. Added Dec 2026.
create table if not exists public.support_emails (
  id text primary key,
  sender text,
  subject text,
  status text not null,
  created_at timestamptz not null default now()
);
alter table public.support_emails enable row level security;
-- No policies: only the service role (server) can read or write.

-- AI tutor usage log (daily question limits). Written only by the server. Added Dec 2026.
create table if not exists public.tutor_log (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson text,
  created_at timestamptz not null default now()
);
create index if not exists tutor_log_user_time on public.tutor_log (user_id, created_at);
alter table public.tutor_log enable row level security;

-- Referral and affiliate program. Added Dec 2026.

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

-- Schools (class codes, inquiries). Added Dec 2026.
-- One code unlocks the full course for up to `seats` students (a class pilot or a school purchase).
create table if not exists public.class_codes (
  code text primary key,
  school text not null,
  seats int not null check (seats between 1 and 5000),
  used int not null default 0,
  active boolean not null default true,
  note text,
  expires_on date,
  created_at timestamptz not null default now()
);
alter table public.class_codes enable row level security;

-- Who redeemed which code. One redemption per student.
create table if not exists public.class_redemptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  code text not null references public.class_codes (code),
  created_at timestamptz not null default now()
);
create index if not exists class_redemptions_code on public.class_redemptions (code);
alter table public.class_redemptions enable row level security;

-- Redeems a code atomically, so two students can never take the last seat at once.
-- Returns 'ok', 'already', 'invalid', 'inactive', 'expired' or 'full'.
create or replace function public.redeem_class_code(p_code text, p_user uuid)
returns text language plpgsql security definer set search_path = public as $$
declare c public.class_codes%rowtype;
begin
  if exists (select 1 from public.class_redemptions where user_id = p_user) then return 'already'; end if;
  select * into c from public.class_codes where code = p_code for update;
  if not found then return 'invalid'; end if;
  if not c.active then return 'inactive'; end if;
  if c.expires_on is not null and c.expires_on < current_date then return 'expired'; end if;
  if c.used >= c.seats then return 'full'; end if;
  update public.class_codes set used = used + 1 where code = p_code;
  insert into public.class_redemptions (user_id, code) values (p_user, p_code);
  insert into public.enrollments (user_id, paid, tier, stripe_session_id)
    values (p_user, true, 'full', 'class:' || p_code)
    on conflict (user_id) do update set paid = true, tier = 'full', stripe_session_id = coalesce(public.enrollments.stripe_session_id, excluded.stripe_session_id);
  return 'ok';
end $$;
revoke all on function public.redeem_class_code(text, uuid) from public, anon, authenticated;
grant execute on function public.redeem_class_code(text, uuid) to service_role;

-- Quote requests from the /schools page.
create table if not exists public.school_inquiries (
  id bigserial primary key,
  name text not null,
  email text not null,
  school text not null,
  role text,
  students int,
  message text,
  created_at timestamptz not null default now()
);
alter table public.school_inquiries enable row level security;

-- No policies on these tables: only the server (service role) reads and writes them.

create index if not exists tutor_log_time on public.tutor_log (created_at);

-- The teacher who can see a class's progress at /teacher (they log in with this email).
alter table public.class_codes add column if not exists teacher_email text;
create index if not exists class_codes_teacher on public.class_codes (lower(teacher_email));

-- Tutor replies where a safety rule applied (personal info, mature topic, crisis). Reviewed in /admin.
create table if not exists public.tutor_flags (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson text,
  kind text not null check (kind in ('personal', 'mature', 'crisis')),
  teen boolean not null default false,
  question text,
  reviewed boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists tutor_flags_time on public.tutor_flags (created_at desc);
alter table public.tutor_flags enable row level security;

-- School invoices sent through Stripe. When one is paid, the webhook creates its class code.
create table if not exists public.school_invoices (
  id text primary key,            -- Stripe invoice id
  school text not null,
  billing_email text not null,
  teacher_email text,
  seats int not null,
  amount_cents int not null,
  status text not null default 'sent',
  code text references public.class_codes (code),
  url text,
  created_at timestamptz not null default now()
);
alter table public.school_invoices enable row level security;

-- No policies on these tables: only the server (service role) reads and writes them.
