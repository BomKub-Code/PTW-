// Supabase project settings, read from the environment (see .env.example).

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
// The publishable key (sb_publishable_...) or the legacy anon key both work.
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** False until the env vars are set, so the site still runs without Supabase. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
