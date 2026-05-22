import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";

type Params = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  const { error } = await auth.admin.from("users_ministries").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ message: "Removed." });
}
