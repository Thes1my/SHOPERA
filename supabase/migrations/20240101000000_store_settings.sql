-- Migration: Create the store_settings table
-- Stores global store configuration as a single row (id = 1).
-- This backs the admin Settings page (src/app/admin/settings/page.tsx) which
-- reads / upserts store_name, currency, phone, email and shipping_fees (JSONB).

create table if not exists store_settings (
  id bigint primary key,
  store_name text not null default 'SHOPERA',
  currency text not null default 'DZD',
  phone text default '',
  email text default '',
  shipping_fees jsonb default '{}'::jsonb,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- Seed a default settings row so the page never hits a "no rows" error.
insert into store_settings (id, store_name, currency, phone, email, shipping_fees)
values (1, 'SHOPERA', 'DZD', '0555 000 000', 'sofiougour2007@gmail.com', '{}')
on conflict (id) do nothing;

-- Auto-keep updated_at fresh on every upsert/update.
create or replace function public.handle_store_settings_updated_at()
returns trigger
language 'plpgsql'
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger store_settings_updated_at
  before update on public.store_settings
  for each row
  execute function public.handle_store_settings_updated_at();

-- Security: allow the anonymous role to read and upsert the single settings row.
-- (Adjust RLS / policies as needed for your auth setup.)
alter table public.store_settings enable row level security;

create policy "public can read store settings"
  on public.store_settings
  for select
  using (true);

create policy "public can upsert store settings"
  on public.store_settings
  for all
  to anon
  with check (true);
