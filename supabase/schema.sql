-- Run in Supabase SQL Editor. Review before production.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null default '',
  tier text not null check (tier in ('FREE','PREMIUM')),
  price_cents integer not null default 0 check (price_cents >= 0),
  stripe_price_id text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id),
  stripe_session_id text unique,
  amount_cents integer not null,
  currency text not null default 'czk',
  status text not null check (status in ('pending','paid','refunded','cancelled')),
  created_at timestamptz not null default now()
);
create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id),
  license_hash text unique not null,
  status text not null default 'active' check (status in ('active','revoked')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.purchases enable row level security;
alter table public.licenses enable row level security;
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Anyone can read active products" on public.products for select using (active = true);
create policy "Users read own purchases" on public.purchases for select using (auth.uid() = user_id);
create policy "Users read own licenses" on public.licenses for select using (auth.uid() = user_id);
-- No client insert/update policies for purchases or licenses: server-side webhook/admin only.
insert into public.products(slug,name,description,tier,price_cents) values
('frost-tweaks-free','Frost Tweaks Free','Free starter tools.','FREE',0),
('frost-tweaks-pro','Frost Tweaks Pro','Premium tools. Final feature list and price to be announced.','PREMIUM',1499)
on conflict(slug) do nothing;
