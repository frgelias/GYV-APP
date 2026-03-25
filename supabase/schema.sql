create extension if not exists "pgcrypto";

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  city_id uuid not null references public.cities(id),
  category_id uuid not null references public.categories(id),
  short_description text not null,
  long_description text not null,
  address text not null,
  google_maps_url text not null,
  image_url text,
  is_partner boolean not null default false,
  discount_percent integer,
  average_price text,
  tags text[],
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id)
);

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
as $$
  select coalesce((select is_admin from public.profiles where id = uid), false);
$$;

alter table public.cities enable row level security;
alter table public.categories enable row level security;
alter table public.places enable row level security;
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.waitlist enable row level security;

create policy "Cities are viewable by everyone"
on public.cities for select using (true);

create policy "Admins can manage cities"
on public.cities for all
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "Categories are viewable by everyone"
on public.categories for select using (true);

create policy "Admins can manage categories"
on public.categories for all
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "Places are viewable by everyone"
on public.places for select using (true);

create policy "Admins can manage places"
on public.places for all
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "Users can view own profile"
on public.profiles for select using (id = auth.uid());

create policy "Users can update own profile"
on public.profiles for update using (id = auth.uid())
with check (id = auth.uid());

create policy "Admins can view profiles"
on public.profiles for select using (public.is_admin(auth.uid()));

create policy "Users can view own subscriptions"
on public.subscriptions for select
using (user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "Users can insert own subscriptions"
on public.subscriptions for insert
with check (user_id = auth.uid());

create policy "Users can update own subscriptions"
on public.subscriptions for update
using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

create policy "Anyone can join waitlist"
on public.waitlist for insert
with check (true);

create policy "Admins can view waitlist"
on public.waitlist for select
using (public.is_admin(auth.uid()));
