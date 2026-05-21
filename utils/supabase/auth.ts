import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/utils/supabase/server";

export async function getAuthUser() {
  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function requireAuthUser(redirectTo = "/auth/login") {
  const user = await getAuthUser();
  if (!user) {
    redirect(`${redirectTo}?next=/authenticated`);
  }
  return user;
}
