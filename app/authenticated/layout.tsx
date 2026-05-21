import { AuthenticatedShell } from "@/components/authenticated/authenticated-shell";
import { requireAuthUser } from "@/utils/supabase/auth";
import { createServiceRoleClient } from "@/utils/supabase/server";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authUser = await requireAuthUser();

  const admin = createServiceRoleClient();
  const { data: profile } = await admin
    .from("users")
    .select("id, first_name, last_name, email_address")
    .eq("id", authUser.id)
    .maybeSingle();

  const shellUser = {
    id: authUser.id,
    email: authUser.email,
    first_name: profile?.first_name,
    last_name: profile?.last_name,
  };

  return <AuthenticatedShell user={shellUser}>{children}</AuthenticatedShell>;
}
