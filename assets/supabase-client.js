// ============================================================
// CodeVolt — Supabase client
// Replace these two values with your project's URL and anon key.
// Find them at: Supabase Dashboard > Project Settings > API
// ============================================================

const SUPABASE_URL     = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

window.sb = null;
if (
  SUPABASE_URL      !== 'YOUR_SUPABASE_URL'      &&
  SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY' &&
  window.supabase
) {
  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
