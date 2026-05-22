"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { statistics } from "@/data/statistics";

export function HeroSection({
  isAuthenticated = false,
  dashboardHref = "/authenticated/my-application",
}: {
  isAuthenticated?: boolean;
  dashboardHref?: string;
}) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(254,232,200,0.65),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.18),_transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex rounded-full bg-amber-100/90 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-800 shadow-sm shadow-amber-200/80">
              Welcoming every heart to The Feast
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
                The Feast by the Light of Jesus Family — a warm spiritual home for hearts longing to belong.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-700">
                Journey into inspiring worship, joyful community, and meaningful service in a premium space designed for hope, growth, and connection.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg">Attend The Feast</Button>
              {isAuthenticated ? (
                <Button variant="outline" size="lg" asChild>
                  <Link href={dashboardHref}>View my account</Link>
                </Button>
              ) : (
                <Button variant="outline" size="lg" asChild>
                  <Link href="/auth/sign-up">Apply to serve</Link>
                </Button>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {statistics.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold text-zinc-950">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] bg-white p-8 text-zinc-950 shadow-2xl shadow-zinc-200/80 sm:p-10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_30%),linear-gradient(180deg,_rgba(255,255,255,0.9),_rgba(255,255,255,0.75))]" />
            <div className="relative grid gap-6">
              <div className="space-y-4">
                <span className="inline-flex rounded-full bg-amber-100/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">
                  Spiritual community
                </span>
                <h2 className="text-3xl font-semibold leading-tight tracking-tight">A radiant gathering of worship, scripture, and friendship.</h2>
                <p className="max-w-xl text-sm leading-7 text-zinc-700">
                  Every Feast includes hopeful music, inspiring stories, prayer, and moments that remind you you are deeply loved.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-700">Community</p>
                  <p className="mt-3 text-lg font-semibold">Authentic friendships</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-700">Service</p>
                  <p className="mt-3 text-lg font-semibold">Serve with joy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
