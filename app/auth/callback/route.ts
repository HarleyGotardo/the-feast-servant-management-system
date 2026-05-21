import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/utils/supabase/server";
import { upsertServantProfile } from "@/utils/supabase/profile";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/auth/login";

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

  if (user?.id && meta?.first_name && meta?.last_name && meta?.mobile_number && meta?.birthdate) {
    const admin = createServiceRoleClient();
    const { error: profileError } = await upsertServantProfile(admin, {
      userId: user.id,
      firstName: meta.first_name,
      middleName: meta.middle_name ?? null,
      lastName: meta.last_name,
      mobileNumber: meta.mobile_number,
      email: meta.email_address ?? user.email ?? "",
      birthdate: meta.birthdate,
    });

    if (profileError) {
      console.error("[auth/callback] profile upsert:", profileError);
    }
  }

  return NextResponse.redirect(`${origin}${next}?confirmed=1`);
}
