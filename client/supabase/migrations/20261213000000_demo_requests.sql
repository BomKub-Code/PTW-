-- Demo requests from the landing page form, and the team's notes on them.
-- Run after 20261212000000_profiles_and_roles.sql.
--
-- Who can do what:
--   anyone (signed out too) = submit a request (contact fields only)
--   editor, admin           = read requests, change status/assignee/demo date, add notes
--   admin                   = delete a request and its notes (PDPA erasure)

create type public.demo_request_status as enum (
  'new',
  'contacted',
  'demo_scheduled',
  'not_interested'
);

create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  company text not null check (char_length(company) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  phone text not null check (char_length(phone) between 9 and 20),
  company_size text not null default '' check (char_length(company_size) <= 50),
  message text not null default '' check (char_length(message) <= 2000),
  status public.demo_request_status not null default 'new',
  assigned_to uuid references public.profiles (id) on delete set null,
  demo_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index demo_requests_created_at_idx on public.demo_requests (created_at desc);
create index demo_requests_status_idx on public.demo_requests (status);

create table public.demo_request_notes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.demo_requests (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  -- 'note' is typed by the team; 'event' records a change (status, assignee...)
  kind text not null default 'note' check (kind in ('note', 'event')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index demo_request_notes_request_idx on public.demo_request_notes (request_id, created_at desc);

alter table public.demo_requests enable row level security;
alter table public.demo_request_notes enable row level security;

-- Data API access. Column lists keep the public form from setting status,
-- assignee or timestamps; RLS below decides the rows.
grant insert (name, company, email, phone, company_size, message)
  on public.demo_requests to anon, authenticated;
grant select, delete on public.demo_requests to authenticated;
grant update (status, assigned_to, demo_at, updated_at)
  on public.demo_requests to authenticated;
grant select, insert on public.demo_request_notes to authenticated;

create policy "Anyone submits a demo request"
  on public.demo_requests for insert
  to anon, authenticated
  with check (status = 'new' and assigned_to is null and demo_at is null);

create policy "Staff read demo requests"
  on public.demo_requests for select
  to authenticated
  using ((select public.is_staff()));

create policy "Staff update demo requests"
  on public.demo_requests for update
  to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

create policy "Admins delete demo requests"
  on public.demo_requests for delete
  to authenticated
  using ((select public.is_admin()));

create policy "Staff read notes"
  on public.demo_request_notes for select
  to authenticated
  using ((select public.is_staff()));

create policy "Staff add their own notes"
  on public.demo_request_notes for insert
  to authenticated
  with check ((select public.is_staff()) and author_id = (select auth.uid()));

-- Staff pick an assignee from the other staff accounts.
create policy "Staff read staff profiles"
  on public.profiles for select
  to authenticated
  using ((select public.is_staff()) and role in ('editor', 'admin'));
