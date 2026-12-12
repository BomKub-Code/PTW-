-- Editable content of the site's pages, with a draft and a published copy.
--   draft     = what editors are working on; only staff can read it
--   published = what the site shows; anyone can read it
-- Both hold JSON shaped by src/lib/page-content.ts. Anything missing falls
-- back to the defaults in that file, so an empty draft means "the defaults".
--
-- Editors and admins save drafts; only admins publish (see the roles in
-- 20261212000000_profiles_and_roles.sql). All writes go through the functions
-- below, so the table itself grants no write access.
--
-- Run in Supabase: SQL Editor > New query > paste > Run (or `supabase db push`).

create table public.page_content (
  page text primary key,
  draft jsonb not null default '{}'::jsonb,
  published jsonb,
  draft_updated_at timestamptz,
  draft_updated_by uuid references public.profiles (id) on delete set null,
  published_at timestamptz,
  published_by uuid references public.profiles (id) on delete set null
);

insert into public.page_content (page) values ('home');

alter table public.page_content enable row level security;

-- Anyone may read the published copy, never the draft. Start from no access,
-- because some projects grant new tables to anon and authenticated by default.
revoke all on public.page_content from anon, authenticated;
grant select (page, published, published_at) on public.page_content to anon, authenticated;

create policy "Anyone reads published content"
  on public.page_content for select
  to anon, authenticated
  using (true);

-- Draft and published copies, with who changed them, for the admin editor.
create function public.page_editor_state(p_page text)
returns table (
  draft jsonb,
  published jsonb,
  draft_updated_at timestamptz,
  draft_updated_by_name text,
  published_at timestamptz,
  published_by_name text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_staff() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return query
    select c.draft, c.published, c.draft_updated_at,
           coalesce(nullif(d.full_name, ''), d.email),
           c.published_at,
           coalesce(nullif(p.full_name, ''), p.email)
    from public.page_content c
    left join public.profiles d on d.id = c.draft_updated_by
    left join public.profiles p on p.id = c.published_by
    where c.page = p_page;
end;
$$;

-- Replaces one top-level key of the draft (a section, or "layout").
-- The app checks the value's shape before calling this.
create function public.save_page_draft(p_page text, p_key text, p_value jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_staff() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_key !~ '^[a-z]{1,30}$' then
    raise exception 'bad key' using errcode = '22023';
  end if;
  update public.page_content
     set draft = jsonb_set(draft, array[p_key], p_value, true),
         draft_updated_at = now(),
         draft_updated_by = auth.uid()
   where page = p_page;
  if not found then
    raise exception 'no such page' using errcode = 'P0002';
  end if;
end;
$$;

-- Puts one key of the draft back to the published copy (or removes it,
-- which means the default, when nothing was published yet).
create function public.discard_page_draft(p_page text, p_key text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_staff() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  update public.page_content
     set draft = case
           when published ? p_key then jsonb_set(draft, array[p_key], published -> p_key, true)
           else draft - p_key
         end,
         draft_updated_at = now(),
         draft_updated_by = auth.uid()
   where page = p_page;
end;
$$;

-- Makes the draft live.
create function public.publish_page(p_page text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  update public.page_content
     set published = draft,
         published_at = now(),
         published_by = auth.uid()
   where page = p_page;
  if not found then
    raise exception 'no such page' using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function public.page_editor_state(text) from public, anon;
revoke execute on function public.save_page_draft(text, text, jsonb) from public, anon;
revoke execute on function public.discard_page_draft(text, text) from public, anon;
revoke execute on function public.publish_page(text) from public, anon;
grant execute on function public.page_editor_state(text) to authenticated;
grant execute on function public.save_page_draft(text, text, jsonb) to authenticated;
grant execute on function public.discard_page_draft(text, text) to authenticated;
grant execute on function public.publish_page(text) to authenticated;
