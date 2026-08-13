import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    "Missing Supabase server env vars. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local."
  );
}

// Enveloppe fetch interdisant la mise en cache : les lectures de stock effectuées
// lors de la création de commande doivent toujours être à jour.
const noStoreFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: 'no-store' })

export const supabaseServer = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    detectSessionInUrl: false,
  },
  global: { fetch: noStoreFetch },
});
