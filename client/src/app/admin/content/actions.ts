"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin, requireStaff } from "@/lib/auth";
import { checkLayout, checkSection, isSectionKey } from "@/lib/page-content";
import { CONTENT_TAG, HOME_PAGE } from "@/lib/page-content-server";
import { createClient } from "@/lib/supabase/server";

export type ContentActionState = { error?: string; ok?: boolean; at?: number };

const failed = { error: "บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

function parse(json: unknown): unknown {
  try {
    return JSON.parse(String(json));
  } catch {
    return null;
  }
}

/** Saves one section of the draft. The site does not change until someone publishes. */
export async function saveSection(
  key: string,
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireStaff();
  if (!isSectionKey(key)) return { error: "ไม่พบ section นี้" };

  const checked = checkSection(key, parse(formData.get("value")));
  if (checked.error !== undefined) return { error: checked.error };

  const supabase = await createClient();
  const { error } = await supabase.rpc("save_page_draft", {
    p_page: HOME_PAGE,
    p_key: key,
    p_value: checked.value,
  });
  if (error) return failed;

  revalidatePath("/admin/content");
  return { ok: true, at: Date.now() };
}

/** Saves the order and visibility of the sections to the draft. */
export async function saveLayout(layoutJson: string): Promise<ContentActionState> {
  await requireStaff();
  const checked = checkLayout(parse(layoutJson));
  if (checked.error !== undefined) return { error: checked.error };

  const supabase = await createClient();
  const { error } = await supabase.rpc("save_page_draft", {
    p_page: HOME_PAGE,
    p_key: "layout",
    p_value: checked.value,
  });
  if (error) return failed;

  revalidatePath("/admin/content");
  return { ok: true, at: Date.now() };
}

/** Puts one section of the draft back to what is published. */
export async function discardSection(key: string): Promise<ContentActionState> {
  await requireStaff();
  if (!isSectionKey(key) && key !== "layout") return { error: "ไม่พบ section นี้" };

  const supabase = await createClient();
  const { error } = await supabase.rpc("discard_page_draft", { p_page: HOME_PAGE, p_key: key });
  if (error) return { error: "ยกเลิกการแก้ไขไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  revalidatePath("/admin/content");
  return { ok: true, at: Date.now() };
}

/** Makes the draft live. Admins only. */
export async function publishContent(): Promise<ContentActionState> {
  await requireAdmin();

  const supabase = await createClient();
  const { error } = await supabase.rpc("publish_page", { p_page: HOME_PAGE });
  if (error) return { error: "เผยแพร่ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  // The home page and the privacy footer read the published copy through this tag.
  updateTag(CONTENT_TAG);
  revalidatePath("/admin/content");
  return { ok: true, at: Date.now() };
}
