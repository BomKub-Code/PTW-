-- User management for admins: list who can open the admin panel and change
-- a user's role (user / editor / admin) without running SQL by hand.
--
-- Roles still change only through set_user_role below, which checks that the
-- caller is an admin and is not changing their own role, so nobody can raise
-- their own role and the last admin cannot lock everyone out.
--
-- Run in Supabase: SQL Editor > New query > paste > Run (or `supabase db push`).

-- Editors and admins, with sign-in details from auth.users, for the users page.
create function public.admin_list_staff()
returns table (
  id uuid,
  email text,
  full_name text,
  role public.user_role,
  last_sign_in_at timestamptz,
  email_confirmed_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return query
    select p.id, p.email, p.full_name, p.role, u.last_sign_in_at, u.email_confirmed_at
    from public.profiles p
    join auth.users u on u.id = p.id
    where p.role in ('editor', 'admin')
    order by p.role desc, p.full_name, p.email;
end;
$$;

-- Changes one user's role. Returns the user's email, or raises when the user
-- does not exist.
create function public.set_user_role(p_user_id uuid, p_role public.user_role)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text;
begin
  if not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'cannot change own role' using errcode = '42501';
  end if;
  update public.profiles
     set role = p_role,
         updated_at = now()
   where id = p_user_id
  returning email into v_email;
  if v_email is null then
    raise exception 'no such user' using errcode = 'P0002';
  end if;
  return v_email;
end;
$$;

revoke execute on function public.admin_list_staff() from public, anon;
revoke execute on function public.set_user_role(uuid, public.user_role) from public, anon;
grant execute on function public.admin_list_staff() to authenticated;
grant execute on function public.set_user_role(uuid, public.user_role) to authenticated;
