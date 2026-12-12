-- Profiles and roles for PTW.
-- Every auth user gets a profile row. The role decides admin panel access:
--   user   = normal site user, no admin panel
--   editor = edits drafts and works demo requests, cannot publish or manage users
--   admin  = everything
-- Run in Supabase: SQL Editor > New query > paste > Run (or `supabase db push`).

create type public.user_role as enum ('user', 'editor', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role public.user_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- The project does not grant Data API access to new tables automatically,
-- so grant it here. RLS policies below still decide which rows each user sees.
grant select on public.profiles to authenticated;

-- Role of the signed-in user. security definer so policies can call it
-- without recursing into the profiles policies.
create function public.my_role()
returns public.user_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where id = auth.uid()
$$;

create function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.my_role() in ('editor', 'admin'), false)
$$;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.my_role() = 'admin', false)
$$;

-- Users read their own profile; admins read everyone's.
create policy "Read own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

create policy "Admins read all profiles"
  on public.profiles for select
  to authenticated
  using ((select public.is_admin()));

-- No insert/update/delete policies: profiles are created by the trigger below,
-- and roles change only through admin functions (added with user management),
-- so nobody can raise their own role.

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- First admin: after signing up on the site, run once with your email:
--   update public.profiles set role = 'admin' where email = 'you@company.com';
