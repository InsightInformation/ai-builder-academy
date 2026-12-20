-- Reviews without an account: keyed by email instead of user.
alter table public.reviews alter column user_id drop not null;
alter table public.reviews add column if not exists email text;
create unique index if not exists reviews_email_key on public.reviews (lower(email)) where email is not null;
