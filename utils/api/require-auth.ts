import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isShepherd } from "@/lib/auth/roles";
import type { UserProfile } from "@/types/database";
import { createServerSupabaseClient, createServiceRoleClient } from "@/utils/supabase/server";
import type { User } from "@supabase/supabase-js";

export type ApiAuthContext = {
  user: User;
  profile: UserProfile | null;
  supabase: ReturnType<typeof createServerSupabaseClient>;
  admin: ReturnType<typeof createServiceRoleClient>;
};

async function loadProfile(admin: ReturnType<typeof createServiceRoleClient>, userId: string) {
  const { data } = await admin
    .from("users")
    .select(
      "id, created_at, first_name, last_name, middle_name, mobile_number, email_address, birthdate, role",
    )
    .eq("id", userId)
    .maybeSingle();
  return data;
}

export async function requireApiAuth(): Promise<ApiAuthContext | NextResponse> {
  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  const profile = await loadProfile(admin, user.id);

  return { user, profile, supabase, admin };
}

export async function requireShepherdApi(): Promise<ApiAuthContext | NextResponse> {
  const auth = await requireApiAuth();
  if (isAuthError(auth)) return auth;

  if (!auth.profile || !isShepherd(auth.profile.role)) {
    return NextResponse.json({ error: "Forbidden. Shepherd access required." }, { status: 403 });
  }

  return auth;
}

export function isAuthError(
  result: Awaited<ReturnType<typeof requireApiAuth>>,
): result is NextResponse {
  return result instanceof NextResponse;
}
