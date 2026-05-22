import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { homePathForRole, isShepherd } from "@/lib/auth/roles";
import type { UserProfile } from "@/types/database";
import { createServerSupabaseClient, createServiceRoleClient } from "@/utils/supabase/server";

export type SessionProfile = UserProfile & {
  email: string | null;
};

export async function getSessionProfile(): Promise<{
  authUser: User | null;
  profile: SessionProfile | null;
}> {
  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    return { authUser: null, profile: null };
  }

  const admin = createServiceRoleClient();
  const { data: profile } = await admin
    .from("users")
    .select(
      "id, created_at, first_name, last_name, middle_name, mobile_number, email_address, birthdate, role",
    )
    .eq("id", authUser.id)
    .maybeSingle();

  if (!profile) {
    return { authUser, profile: null };
  }

  return {
    authUser,
    profile: {
      ...profile,
      email: authUser.email ?? profile.email_address,
    },
  };
}

export async function requireSessionProfile(redirectTo = "/auth/login") {
  const { authUser, profile } = await getSessionProfile();
  if (!authUser) {
    redirect(`${redirectTo}?next=/authenticated`);
  }
  return { authUser, profile };
}

export async function requireShepherdProfile() {
  const { authUser, profile } = await requireSessionProfile();
  if (!profile || !isShepherd(profile.role)) {
    redirect(homePathForRole(profile?.role));
  }
  return { authUser, profile };
}
