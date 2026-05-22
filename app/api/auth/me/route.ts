import { NextResponse } from "next/server";
import { isAuthError, requireApiAuth } from "@/utils/api/require-auth";
import { homePathForRole, isShepherd } from "@/lib/auth/roles";

export async function GET() {
  const auth = await requireApiAuth();
  if (isAuthError(auth)) return auth;

  return NextResponse.json({
    user: {
      id: auth.user.id,
      email: auth.user.email,
      ...auth.profile,
      isShepherd: isShepherd(auth.profile?.role),
      homePath: homePathForRole(auth.profile?.role),
    },
  });
}
