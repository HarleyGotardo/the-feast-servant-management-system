import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";

export async function GET() {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { data, error } = await auth.admin
    .from("users")
    .select(
      "*, users_ministries(id, ministry_id, ministries(id, name))",
    )
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const body = await request.json();
  const { id, first_name, last_name, middle_name, mobile_number, email_address, birthdate } =
    body;

  if (!id) {
    return NextResponse.json({ error: "User id is required." }, { status: 400 });
  }

  const { data, error } = await auth.admin
    .from("users")
    .update({
      first_name,
      last_name,
      middle_name: middle_name ?? null,
      mobile_number,
      email_address,
      birthdate,
    })
    .eq("id", id)
    .select(
      "*, users_ministries(id, ministry_id, ministries(id, name))",
    )
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
