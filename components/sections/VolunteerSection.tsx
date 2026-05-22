"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function VolunteerSection({
  isAuthenticated = false,
  dashboardHref = "/authenticated/my-application",
}: {
  isAuthenticated?: boolean;
  dashboardHref?: string;
}) {
  return (
    <section id="serve" className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 rounded-[2.5rem] bg-gradient-to-br from-amber-100 via-orange-200 to-orange-300 p-10 text-zinc-950 shadow-2xl shadow-amber-300/40 sm:p-14 lg:flex-row"
      >
        <div className="max-w-3xl space-y-6">
          <p className="uppercase tracking-[0.28em] text-sm font-semibold text-amber-700">Become a Servant</p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Serve with heart, hope, and joyful intention.</h2>
          <p className="max-w-2xl text-base leading-8 text-zinc-800/85">
            [Insert Servant CTA Text Here] Join a team that cares for guests, leads worship, creates beauty, and builds community with compassion.
          </p>
        </div>

        {isAuthenticated ? (
          <Button size="lg" asChild>
            <Link href={dashboardHref}>View my application</Link>
          </Button>
        ) : (
          <Button size="lg" asChild>
            <Link href="/auth/sign-up">Apply to serve</Link>
          </Button>
        )}
      </motion.div>
    </section>
  );
}
