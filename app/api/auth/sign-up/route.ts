import { NextResponse } from "next/server";
import { createAuthApiClient, createServiceRoleClient } from "@/utils/supabase/server";
import { findAuthUserIdByEmail } from "@/utils/supabase/auth-admin";
import { completeServantSignup } from "@/utils/supabase/profile";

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
      ministryId,
    } = body;

    if (
      !firstName ||
      !lastName ||
      !mobileNumber ||
      !birthdate ||
      !email ||
      !password ||
      !ministryId
    ) {
      return NextResponse.json(
        { error: "All required fields must be filled, including ministry." },
        { status: 400 },
      );
    }

    const admin = createServiceRoleClient();
    const { data: ministry, error: ministryError } = await admin
      .from("ministries")
      .select("id")
      .eq("id", ministryId)
      .maybeSingle();

    if (ministryError || !ministry) {
      return NextResponse.json({ error: "Selected ministry is not valid." }, { status: 400 });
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
          ministry_id: ministryId,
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
          "Your application could not be submitted because the confirmation email failed to send. " +
          "Please check email settings or try again later.";
      } else if (
        message.includes("already registered") ||
        message.includes("already been registered")
      ) {
        userMessage = "An account with this email already exists. Try logging in instead.";
      }

      return NextResponse.json({ error: userMessage }, { status: 400 });
    }

    let userId: string | undefined = data.user?.id ?? data.session?.user?.id;

    if (!userId) {
      const foundId = await findAuthUserIdByEmail(admin, email);
      userId = foundId ?? undefined;
    }

    if (!userId) {
      return NextResponse.json(
        {
          message:
            "Application received. Confirm your email, then log in to view your application status.",
        },
        { status: 202 },
      );
    }

    const { error: signupError } = await completeServantSignup(admin, {
      userId,
      firstName,
      middleName,
      lastName,
      mobileNumber,
      email,
      birthdate,
      ministryId,
    });

    if (signupError) {
      console.error("[api/auth/sign-up] completeServantSignup:", signupError);
      return NextResponse.json({ error: signupError.message }, { status: 500 });
    }

    const needsConfirmation = !data.session;

    return NextResponse.json({
      message: needsConfirmation
        ? "Application submitted. Please check your email to confirm your address, then log in."
        : "Application submitted. You can log in now to track your status.",
    });
  } catch (err: unknown) {
    console.error("[api/auth/sign-up] unexpected error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
