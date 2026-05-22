import { AuthenticatedShell } from "@/components/authenticated/authenticated-shell";
import { getSessionProfile } from "@/utils/auth/profile";
import { redirect } from "next/navigation";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { authUser, profile } = await getSessionProfile();

  if (!authUser) {
    redirect("/auth/login?next=/authenticated");
  }

  const shellUser = {
    id: authUser.id,
    email: authUser.email,
    first_name: profile?.first_name,
    last_name: profile?.last_name,
    role: profile?.role ?? "Disciple",
  };

  return <AuthenticatedShell user={shellUser}>{children}</AuthenticatedShell>;
}
