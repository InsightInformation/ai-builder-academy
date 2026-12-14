-- Teachers, tutor safety log and school invoices. Run once in Supabase:
-- SQL Editor > New query > paste > Run. Safe to run more than once.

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
