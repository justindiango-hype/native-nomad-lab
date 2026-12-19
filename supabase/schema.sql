-- Native Nomad Lab: form submissions (early-access list and enquiries)
-- Run once in the Supabase SQL editor of Mouza's project.

create table if not exists public.submissions (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  kind        text not null check (kind in ('join', 'enquiry')),
  name        text not null,
  email       text not null,
  phone       text,
  topic       text,
  message     text,
  interests   text[] not null default '{}',
  lang        text not null default 'en' check (lang in ('en', 'ar')),
  page_lang   text not null default 'en' check (page_lang in ('en', 'ar')),
  user_agent  text
);

create index if not exists submissions_created_at_idx on public.submissions (created_at desc);
create index if not exists submissions_email_idx on public.submissions (lower(email));

-- Lock the table down. The website writes through a server-side function that uses the
-- service-role key (which bypasses RLS). With RLS on and no policies, the public
-- (anon) key can neither read nor write anything.
alter table public.submissions enable row level security;
