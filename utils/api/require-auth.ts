import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerSupabaseClient, createServiceRoleClient } from "@/utils/supabase/server";
import type { User } from "@supabase/supabase-js";

export async function requireApiAuth(): Promise<
  | { user: User; supabase: ReturnType<typeof createServerSupabaseClient>; admin: ReturnType<typeof createServiceRoleClient> }
  | NextResponse
> {
  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return { user, supabase, admin: createServiceRoleClient() };
}

export function isAuthError(
  result: Awaited<ReturnType<typeof requireApiAuth>>,
): result is NextResponse {
  return result instanceof NextResponse;
}
