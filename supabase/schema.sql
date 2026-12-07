create extension if not exists pgcrypto;

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Guest' check (char_length(name) <= 80),
  rating integer not null check (rating between 1 and 5),
  review text not null check (char_length(review) between 10 and 1500),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

drop policy if exists "Anyone can read published reviews" on public.reviews;
create policy "Anyone can read published reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can publish a review" on public.reviews;
create policy "Anyone can publish a review"
  on public.reviews
  for insert
  to anon, authenticated
  with check (
    char_length(name) <= 80
    and rating between 1 and 5
    and char_length(review) between 10 and 1500
  );

grant select, insert on public.reviews to anon, authenticated;
