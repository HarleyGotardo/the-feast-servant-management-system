import { redirect } from "next/navigation";
import Link from "next/link";
import { ClipboardList, Building2, Users } from "lucide-react";
import { homePathForRole, isShepherd } from "@/lib/auth/roles";
import { PageHeader } from "@/components/authenticated/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSessionProfile } from "@/utils/auth/profile";
import { createServiceRoleClient } from "@/utils/supabase/server";

export default async function AuthenticatedDashboardPage() {
  const { profile } = await getSessionProfile();

  if (!isShepherd(profile?.role)) {
    redirect(homePathForRole(profile?.role));
  }

  const admin = createServiceRoleClient();

  const [applications, ministries, users] = await Promise.all([
    admin.from("applications").select("id", { count: "exact", head: true }),
    admin.from("ministries").select("id", { count: "exact", head: true }),
    admin.from("users").select("id", { count: "exact", head: true }),
  ]);

  const stats = [
    {
      label: "Applications",
      value: applications.count ?? 0,
      href: "/authenticated/applications",
      icon: ClipboardList,
    },
    {
      label: "Ministries",
      value: ministries.count ?? 0,
      href: "/authenticated/ministries",
      icon: Building2,
    },
    {
      label: "Servants",
      value: users.count ?? 0,
      href: "/authenticated/users",
      icon: Users,
    },
  ];

  return (
    <>
      <PageHeader
        title="Shepherd dashboard"
        description="Manage ministry applications, teams, and servant profiles."
      />

      <div className="grid gap-6 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.href}
              className="rounded-2xl border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-600">{stat.label}</p>
                  <p className="mt-2 text-4xl font-semibold text-zinc-950">{stat.value}</p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <Button variant="outline" size="sm" className="mt-6" asChild>
                <Link href={stat.href}>Open {stat.label.toLowerCase()}</Link>
              </Button>
            </Card>
          );
        })}
      </div>
    </>
  );
}
