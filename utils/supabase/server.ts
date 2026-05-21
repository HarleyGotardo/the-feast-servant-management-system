import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

function requireSupabaseUrl(): string {
  if (!supabaseUrl) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL in environment.");
  }
  return supabaseUrl;
}

/** Cookie-backed client for login, session refresh, and auth callbacks (anon key). */
export const createServerSupabaseClient = (
  cookieStore: Awaited<ReturnType<typeof cookies>>,
) => {
  const url = requireSupabaseUrl();
  if (!supabaseAnonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in environment.");
  }

  return createServerClient(url, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component without mutable cookies.
        }
      },
    },
  });
};

/** Stateless anon client for sign-up (avoids refreshing stale browser cookies). */
export const createAuthApiClient = () => {
  const url = requireSupabaseUrl();
  if (!supabaseAnonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in environment.");
  }

  return createSupabaseClient(url, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

/** Service role client for trusted server writes (e.g. public.users). No cookies. */
export const createServiceRoleClient = () => {
  const url = requireSupabaseUrl();
  if (!supabaseServiceKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SERVICE_KEY) in environment.",
    );
  }

  return createSupabaseClient(url, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

/** @deprecated Use createServerSupabaseClient or createServiceRoleClient instead. */
export const createClient = createServerSupabaseClient;
