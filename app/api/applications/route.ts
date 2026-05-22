import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";
import { SHEPHERD_APPLICATION_STATUSES } from "@/types/database";

export async function GET() {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { data, error } = await auth.admin
    .from("applications")
    .select(
      "*, ministries(id, name), users(id, first_name, last_name, email_address)",
    )
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const body = await request.json();
  const { user_id, ministry_id, status, notes } = body;

  if (!user_id || !ministry_id || !status) {
    return NextResponse.json(
      { error: "user_id, ministry_id, and status are required." },
      { status: 400 },
    );
  }

  if (!SHEPHERD_APPLICATION_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid application status." }, { status: 400 });
  }

  const { data, error } = await auth.admin
    .from("applications")
    .insert({ user_id, ministry_id, status, notes: notes || null })
    .select(
      "*, ministries(id, name), users(id, first_name, last_name, email_address)",
    )
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
