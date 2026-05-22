import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";
import { SHEPHERD_APPLICATION_STATUSES } from "@/types/database";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  const body = await request.json();
  const { user_id, ministry_id, status, notes } = body;

  const updates: Record<string, unknown> = {};
  if (user_id !== undefined) updates.user_id = user_id;
  if (ministry_id !== undefined) updates.ministry_id = ministry_id;
  if (status !== undefined) {
    if (!SHEPHERD_APPLICATION_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid application status." }, { status: 400 });
    }
    updates.status = status;
  }
  if (notes !== undefined) updates.notes = notes;

  const { data, error } = await auth.admin
    .from("applications")
    .update(updates)
    .eq("id", id)
    .select(
      "*, ministries(id, name), users(id, first_name, last_name, email_address)",
    )
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  const { error } = await auth.admin.from("applications").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ message: "Deleted." });
}
