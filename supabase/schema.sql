-- Lead Outreach Phase 1 schema (for when Supabase is wired)
-- Local v1 uses data/leads.json; keep this in sync with src/lib/types.ts

create extension if not exists "pgcrypto";

create type lead_status as enum ('new', 'contacted', 'replied', 'won', 'pass');

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  city text not null default '',
  niche text not null default '',
  contact_name text not null default '',
  email text not null default '',
  phone text not null default '',
  website text not null default '',
  status lead_status not null default 'new',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_status_idx on leads (status);
create index if not exists leads_created_at_idx on leads (created_at desc);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists leads_set_updated_at on leads;
create trigger leads_set_updated_at
  before update on leads
  for each row execute function set_updated_at();
