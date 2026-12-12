-- Removes the home page CMS added by 20261214000000_page_content.sql (since
-- deleted from this folder). The site's text lives in the code again.
-- Safe to run on a project that never had it.
--
-- Run in Supabase: SQL Editor > New query > paste > Run (or `supabase db push`).

drop function if exists public.page_editor_state(text);
drop function if exists public.save_page_draft(text, text, jsonb);
drop function if exists public.discard_page_draft(text, text);
drop function if exists public.publish_page(text);
drop table if exists public.page_content;
