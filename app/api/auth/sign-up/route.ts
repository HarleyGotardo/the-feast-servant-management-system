import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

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

    console.log("[api/auth/sign-up] body:", {
      firstName,
      middleName,
      lastName,
      mobileNumber,
      birthdate,
      email,
    });

    if (!firstName || !lastName || !mobileNumber || !birthdate || !email || !password) {
      return NextResponse.json({ error: "Missing required sign-up fields." }, { status: 400 });
    }

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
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

    console.log("[api/auth/sign-up] signUp result:", { data, error });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const userId = data?.user?.id;

    if (userId) {
      // Store birthdate as a date-only string (YYYY-MM-DD)
      const birthdateIso = new Date(birthdate).toISOString().split("T")[0];

      const { data: profileData, error: profileError } = await supabase
        .from("users")
        .upsert([
          {
            id: userId,
            first_name: firstName,
            middle_name: middleName || null,
            last_name: lastName,
            mobile_number: mobileNumber,
            email_address: email,
            birthdate: birthdateIso,
          },
        ])
        .select();

      console.log("[api/auth/sign-up] upsert result:", { profileData, profileError });

      if (profileError) {
        return NextResponse.json({ error: profileError.message }, { status: 500 });
      }
    } else {
      return NextResponse.json(
        { message: "Account created but profile was not saved yet. Complete signup to persist profile." },
        { status: 202 },
      );
    }

    return NextResponse.json({ message: "Account created. Please check your email and log in." });
  } catch (err: any) {
    console.error("[api/auth/sign-up] unexpected error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
