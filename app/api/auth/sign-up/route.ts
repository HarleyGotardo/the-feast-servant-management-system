import { NextResponse } from "next/server";
import { createAuthApiClient, createServiceRoleClient } from "@/utils/supabase/server";
import { findAuthUserIdByEmail } from "@/utils/supabase/auth-admin";
import { upsertServantProfile } from "@/utils/supabase/profile";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      middleName,
      lastName,
      mobileNumber,
      birthdate,
      email,
      password,
    } = body;

    if (!firstName || !lastName || !mobileNumber || !birthdate || !email || !password) {
      return NextResponse.json({ error: "Missing required sign-up fields." }, { status: 400 });
    }

    const origin = new URL(request.url).origin;
    const authClient = createAuthApiClient();

    const { data, error } = await authClient.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        data: {
          first_name: firstName,
          middle_name: middleName || null,
          last_name: lastName,
          mobile_number: mobileNumber,
          email_address: email,
          birthdate,
        },
      },
    });

    if (error) {
      console.error("[api/auth/sign-up] auth.signUp:", {
        message: error.message,
        code: error.code,
        status: error.status,
      });

      const message = error.message.toLowerCase();
      let userMessage = error.message;

      if (
        message.includes("confirmation") ||
        message.includes("sending") ||
        message.includes("email")
      ) {
        userMessage =
          "Your account could not be created because the confirmation email failed to send. " +
          "Check Supabase SMTP: use smtp.resend.com, port 465, username resend, API key as password, " +
          "and a sender address on a domain you verified in Resend (not a personal @gmail.com address).";
      } else if (message.includes("already registered") || message.includes("already been registered")) {
        userMessage = "An account with this email already exists. Try logging in instead.";
      }

      return NextResponse.json({ error: userMessage }, { status: 400 });
    }

    let userId: string | undefined = data.user?.id ?? data.session?.user?.id;

    if (!userId) {
      const admin = createServiceRoleClient();
      const foundId = await findAuthUserIdByEmail(admin, email);
      userId = foundId ?? undefined;
    }

    if (!userId) {
      return NextResponse.json(
        {
          message:
            "Account request received. Confirm your email, then log in to finish setting up your profile.",
        },
        { status: 202 },
      );
    }

    const admin = createServiceRoleClient();
    const { error: profileError } = await upsertServantProfile(admin, {
      userId,
      firstName,
      middleName,
      lastName,
      mobileNumber,
      email,
      birthdate,
    });

    if (profileError) {
      console.error("[api/auth/sign-up] profile upsert:", profileError);
      return NextResponse.json({ error: profileError.message }, { status: 500 });
    }

    const needsConfirmation = !data.session;

    return NextResponse.json({
      message: needsConfirmation
        ? "Account created. Please check your email to confirm your address, then log in."
        : "Account created. You can log in now.",
    });
  } catch (err: unknown) {
    console.error("[api/auth/sign-up] unexpected error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
