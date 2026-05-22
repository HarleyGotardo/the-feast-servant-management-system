import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/utils/supabase/server";

/** Public list of ministries for sign-up (no auth required). */
export async function GET() {
  try {
    const admin = createServiceRoleClient();
    const { data, error } = await admin
      .from("ministries")
      .select("id, name, description")
      .order("name", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
