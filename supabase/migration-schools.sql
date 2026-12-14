-- Schools: class codes, school inquiries and a global AI usage cap. Run once in Supabase:
-- SQL Editor > New query > paste > Run. Safe to run more than once.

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

-- Fast site-wide count for the tutor's daily spending cap.
create index if not exists tutor_log_time on public.tutor_log (created_at);
