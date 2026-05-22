"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  LayoutDashboard,
  Sparkles,
  Users,
  Building2,
  FileText,
} from "lucide-react";
import { isShepherd, type UserRole } from "@/lib/auth/roles";
import { LogoutButton } from "@/components/auth/logout-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const shepherdNavItems = [
  { href: "/authenticated", label: "Dashboard", icon: LayoutDashboard, exact: true },
  {
    href: "/authenticated/applications",
    label: "Servant Applications",
    icon: ClipboardList,
  },
  { href: "/authenticated/ministries", label: "Ministry Management", icon: Building2 },
  { href: "/authenticated/users", label: "User Management", icon: Users },
];

const discipleNavItems = [
  {
    href: "/authenticated/my-application",
    label: "My application",
    icon: FileText,
    exact: true,
  },
];

type AuthUser = {
  id: string;
  email?: string | null;
  first_name?: string;
  last_name?: string;
  role: UserRole | string;
};

export function AuthenticatedShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: AuthUser;
}) {
  const pathname = usePathname();
  const navItems = isShepherd(user.role) ? shepherdNavItems : discipleNavItems;
  const homeHref = isShepherd(user.role) ? "/authenticated" : "/authenticated/my-application";

  const displayName =
    user.first_name && user.last_name
      ? `${user.first_name} ${user.last_name}`
      : user.email ?? "Servant";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-zinc-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-10">
          <Link href={homeHref} className="flex items-center gap-3 text-lg font-semibold text-zinc-950">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
              <Sparkles className="h-5 w-5" />
            </span>
            The Feast
          </Link>
          <div className="flex items-center gap-3">
            <p className="hidden text-sm text-zinc-600 sm:block">
              Signed in as <span className="font-medium text-zinc-950">{displayName}</span>
              {!isShepherd(user.role) ? (
                <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                  Disciple
                </span>
              ) : (
                <span className="ml-2 rounded-full bg-zinc-900 px-2 py-0.5 text-xs font-medium text-white">
                  Shepherd
                </span>
              )}
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Public site</Link>
            </Button>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row lg:px-10">
        <aside className="lg:w-64 lg:shrink-0">
          <nav className="flex flex-row gap-2 overflow-x-auto rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm lg:flex-col lg:overflow-visible">
            {navItems.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-amber-100 text-amber-900"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
