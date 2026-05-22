import { NextResponse } from "next/server";
import { isAuthError, requireApiAuth } from "@/utils/api/require-auth";

/** Disciple (or any logged-in user): read own servant application. */
export async function GET() {
  const auth = await requireApiAuth();
  if (isAuthError(auth)) return auth;

  const { data, error } = await auth.admin
    .from("applications")
    .select("*, ministries(id, name, description)")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
