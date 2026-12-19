-- Kareem Chemistry: private visitor suggestions
-- Apply once in the Supabase SQL Editor before deploying this feature.
create table if not exists public.site_suggestions (
 id uuid primary key default gen_random_uuid(),
 category text not null check (category in ('suggestion','bug','content','other')),
 title text not null check (char_length(title) between 3 and 120),
 message text not null check (char_length(message) between 10 and 2000),
 status text not null default 'new' check (status in ('new','reviewing','done','declined')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists site_suggestions_created_at_idx on public.site_suggestions(created_at desc);
alter table public.site_suggestions enable row level security;
revoke all on public.site_suggestions from public, anon, authenticated;
grant all on public.site_suggestions to service_role;
