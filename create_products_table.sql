-- Chingu Asian Market products table
-- Run this in the Supabase SQL editor for project xjytwfmdtespxinibnfk.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  brand text not null,
  category text not null,
  price numeric(12, 2) not null check (price >= 0),
  description text not null default '',
  images text[] not null default '{}',
  specs jsonb not null default '{}'::jsonb,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  rating numeric(2, 1) not null default 0 check (rating >= 0 and rating <= 5),
  review_count integer not null default 0 check (review_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_active_created_at_idx
  on public.products (is_active, created_at desc);

create index if not exists products_category_idx
  on public.products (category);

create index if not exists products_brand_idx
  on public.products (brand);

create index if not exists products_name_search_idx
  on public.products using gin (to_tsvector('english', name || ' ' || brand || ' ' || category || ' ' || description));

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
on public.products
for select
to anon, authenticated
using (is_active = true);

-- No browser-side insert/update/delete policies are defined yet.
-- Product writes should be added later through an admin backend using the service role.
