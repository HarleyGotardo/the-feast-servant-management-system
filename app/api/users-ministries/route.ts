import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";

export async function GET() {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { data, error } = await auth.admin
    .from("users_ministries")
    .select("*, ministries(id, name), users(id, first_name, last_name)")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const body = await request.json();
  const { user_id, ministry_id } = body;

  if (!user_id || !ministry_id) {
    return NextResponse.json(
      { error: "user_id and ministry_id are required." },
      { status: 400 },
    );
  }

  const { data, error } = await auth.admin
    .from("users_ministries")
    .insert({ user_id, ministry_id })
    .select("*, ministries(id, name), users(id, first_name, last_name)")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
