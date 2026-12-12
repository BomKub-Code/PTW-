import "server-only";
import { createClient as createPublicClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { defaultContent, normalizeContent, sameContent, type PageContent } from "./page-content";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "./supabase/config";
import { createClient } from "./supabase/server";

export const HOME_PAGE = "home";
/** Cache tag of the published content; publishing expires it. */
export const CONTENT_TAG = "page-content";

/**
 * The published home page content, cached until the next publish so the page
 * stays prerendered. Reads without cookies, as any visitor would.
 */
export async function getPublishedContent(): Promise<PageContent> {
  "use cache";
  cacheTag(CONTENT_TAG);

  if (!isSupabaseConfigured) {
    cacheLife("max");
    return defaultContent;
  }

  const supabase = createPublicClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("page_content")
    .select("published")
    .eq("page", HOME_PAGE)
    .maybeSingle();

  if (error) {
    // For example before the migration has run. Show the defaults, and try
    // again soon instead of keeping them until the next publish.
    console.error("Could not load page content:", error.message);
    cacheLife("minutes");
    return defaultContent;
  }
  cacheLife("max");
  return normalizeContent(data?.published);
}

export type EditorState = {
  draft: PageContent;
  published: PageContent;
  hasChanges: boolean;
  draftUpdatedAt: string | null;
  draftUpdatedBy: string | null;
  publishedAt: string | null;
  publishedBy: string | null;
};

/** Draft and published content for the admin editor. Staff only (checked in the database). */
export async function getEditorState(): Promise<EditorState | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("page_editor_state", { p_page: HOME_PAGE }).maybeSingle<{
    draft: unknown;
    published: unknown;
    draft_updated_at: string | null;
    draft_updated_by_name: string | null;
    published_at: string | null;
    published_by_name: string | null;
  }>();
  if (error || !data) {
    if (error) console.error("Could not load the content editor:", error.message);
    return null;
  }

  const draft = normalizeContent(data.draft);
  const published = normalizeContent(data.published);
  return {
    draft,
    published,
    hasChanges: !sameContent(draft, published),
    draftUpdatedAt: data.draft_updated_at,
    draftUpdatedBy: data.draft_updated_by_name,
    publishedAt: data.published_at,
    publishedBy: data.published_by_name,
  };
}
