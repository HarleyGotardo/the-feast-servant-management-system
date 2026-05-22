import { requireShepherdProfile } from "@/utils/auth/profile";

export default async function ShepherdApplicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireShepherdProfile();
  return children;
}
