import { requireShepherdProfile } from "@/utils/auth/profile";

export default async function ShepherdUsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireShepherdProfile();
  return children;
}
