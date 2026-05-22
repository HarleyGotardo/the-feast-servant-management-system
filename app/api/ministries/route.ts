import { NextResponse } from "next/server";
import { isAuthError, requireShepherdApi } from "@/utils/api/require-auth";

export async function GET() {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const { data, error } = await auth.admin
    .from("ministries")
    .select("*")
    .order("name", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const auth = await requireShepherdApi();
  if (isAuthError(auth)) return auth;

  const body = await request.json();
  const { name, description } = body;

  if (!name || !description) {
    return NextResponse.json({ error: "Name and description are required." }, { status: 400 });
  }

  const { data, error } = await auth.admin
    .from("ministries")
    .insert({ name, description })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
