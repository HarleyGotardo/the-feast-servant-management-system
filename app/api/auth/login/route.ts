import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    console.log("[api/auth/login] body:", { email });

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log("[api/auth/login] signIn result:", { data, error });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    if (data.session) {
      return NextResponse.json({ message: "Signed in successfully." });
    }

    return NextResponse.json({ message: "Check your email for a confirmation link before logging in." });
  } catch (err: any) {
    console.error("[api/auth/login] unexpected error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
