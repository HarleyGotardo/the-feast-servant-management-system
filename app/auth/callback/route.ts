import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { homePathForRole } from "@/lib/auth/roles";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/utils/supabase/server";
import { completeServantSignup } from "@/utils/supabase/profile";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next");

  if (!code) {
    return NextResponse.redirect(`${origin}/auth/login?error=missing_code`);
  }

  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("[auth/callback] exchangeCodeForSession:", error);
    return NextResponse.redirect(`${origin}/auth/login?error=auth_callback`);
  }

  const user = data.user;
  const meta = user?.user_metadata;

  if (
    user?.id &&
    meta?.first_name &&
    meta?.last_name &&
    meta?.mobile_number &&
    meta?.birthdate &&
    meta?.ministry_id
  ) {
    const admin = createServiceRoleClient();
    const { error: signupError } = await completeServantSignup(admin, {
      userId: user.id,
      firstName: meta.first_name,
      middleName: meta.middle_name ?? null,
      lastName: meta.last_name,
      mobileNumber: meta.mobile_number,
      email: meta.email_address ?? user.email ?? "",
      birthdate: meta.birthdate,
      ministryId: meta.ministry_id,
    });

    if (signupError) {
      console.error("[auth/callback] completeServantSignup:", signupError);
    }
  }

  let redirectPath = next ?? "/authenticated";
  if (!next) {
    const admin = createServiceRoleClient();
    const { data: profile } = await admin
      .from("users")
      .select("role")
      .eq("id", user?.id ?? "")
      .maybeSingle();
    redirectPath = homePathForRole(profile?.role);
  }

  return NextResponse.redirect(`${origin}${redirectPath}?confirmed=1`);
}
