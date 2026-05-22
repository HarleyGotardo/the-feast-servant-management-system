"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoutButton } from "@/components/auth/logout-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  ClipboardList,
  Building2,
  FileText,
  LayoutDashboard,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#ministries", label: "Ministries" },
  { href: "#events", label: "Events" },
  { href: "#serve", label: "Serve" },
  { href: "#contact", label: "Contact" },
];

export type NavbarUser = {
  id: string;
  email?: string | null;
  first_name?: string;
  last_name?: string;
  role?: string;
  homePath?: string;
  isShepherd?: boolean;
};

export function Navbar({ user = null }: { user?: NavbarUser | null }) {
  const [open, setOpen] = useState(false);
  const homePath = user?.homePath ?? "/authenticated";

  const displayName =
    user?.first_name && user?.last_name
      ? `${user.first_name} ${user.last_name}`
      : user?.email ?? "Servant";

  const authButtonsDesktop = user ? (
    user.isShepherd ? (
      <>
        <Button variant="outline" size="sm" asChild>
          <Link href="/authenticated">
            <LayoutDashboard className="mr-1 h-4 w-4" />
            Dashboard
          </Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/authenticated/applications">
            <ClipboardList className="mr-1 h-4 w-4" />
            Applications
          </Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/authenticated/ministries">
            <Building2 className="mr-1 h-4 w-4" />
            Ministries
          </Link>
        </Button>
        <LogoutButton />
      </>
    ) : (
      <>
        <Button size="sm" asChild>
          <Link href="/authenticated/my-application">
            <FileText className="mr-1 h-4 w-4" />
            My application
          </Link>
        </Button>
        <LogoutButton />
      </>
    )
  ) : (
    <>
      <Button variant="outline" size="sm" asChild>
        <Link href="/auth/login">Login</Link>
      </Button>
      <Button size="sm" asChild>
        <Link href="/auth/sign-up">Apply to serve</Link>
      </Button>
    </>
  );

  const authButtonsMobile = user ? (
    <div className="mt-6 flex flex-col gap-3">
      <p className="text-center text-sm text-zinc-600">
        Signed in as <span className="font-medium text-zinc-950">{displayName}</span>
      </p>
      {user.isShepherd ? (
        <>
          <Button size="sm" className="w-full" asChild>
            <Link href="/authenticated" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
          </Button>
          <Button size="sm" className="w-full" asChild>
            <Link href="/authenticated/applications" onClick={() => setOpen(false)}>
              Servant Applications
            </Link>
          </Button>
          <Button size="sm" className="w-full" asChild>
            <Link href="/authenticated/ministries" onClick={() => setOpen(false)}>
              Ministry Management
            </Link>
          </Button>
        </>
      ) : (
        <Button size="sm" className="w-full" asChild>
          <Link href="/authenticated/my-application" onClick={() => setOpen(false)}>
            My application
          </Link>
        </Button>
      )}
      <LogoutButton className="w-full" />
    </div>
  ) : (
    <div className="mt-6 flex flex-col gap-3">
      <Button size="sm" className="w-full" asChild>
        <Link href="/auth/login" onClick={() => setOpen(false)}>
          Login
        </Link>
      </Button>
      <Button size="sm" className="w-full" asChild>
        <Link href="/auth/sign-up" onClick={() => setOpen(false)}>
          Apply to serve
        </Link>
      </Button>
    </div>
  );

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl transition duration-300"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 sm:px-10">
        <Link
          href={user ? homePath : "#home"}
          className="flex items-center gap-3 text-lg font-semibold text-zinc-950"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 shadow-sm">
            <Sparkles className="h-5 w-5" />
          </span>
          The Feast
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">{authButtonsDesktop}</div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button
              aria-label="Open mobile menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm transition hover:bg-zinc-50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>The Feast</DialogTitle>
              <DialogDescription>Explore the family, ministries, and ways to serve.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-900 transition hover:bg-amber-50"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            {authButtonsMobile}
            <div className="mt-6 flex justify-end">
              <DialogClose asChild>
                <button
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-900 transition hover:bg-zinc-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </motion.header>
  );
}
