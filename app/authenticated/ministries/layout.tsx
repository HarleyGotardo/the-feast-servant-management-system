import { requireShepherdProfile } from "@/utils/auth/profile";

export default async function ShepherdMinistriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireShepherdProfile();
  return children;
}
