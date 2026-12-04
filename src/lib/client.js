import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl =
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_URL) ||
    import.meta.env?.NEXT_PUBLIC_SUPABASE_URL ||
    import.meta.env?.VITE_SUPABASE_URL ||
    'https://hlyekmfegjwcdxpocxpp.supabase.co';

  const supabaseKey =
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
    import.meta.env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    import.meta.env?.VITE_SUPABASE_ANON_KEY ||
    'sb_publishable_g31yZGJoK5FEO5gfR2eQOA_uFB0IRXQ';

  return createBrowserClient(supabaseUrl, supabaseKey);
}

export default createClient;
