"use client";

import { motion } from "framer-motion";
import { organizationOverview } from "@/data/organization";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function LightFamilySection() {
  return (
    <section className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The Light of Jesus Family"
          title="A supportive spiritual movement rooted in grace, care, and shared purpose."
          description="Learn how our mission, vision, and values foster an environment that empowers people to thrive as part of a loving faith community."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-6"
          >
            <Card className="border-transparent bg-white/95 shadow-sm">
              <CardHeader className="p-6">
                <CardTitle>Our mission</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 text-sm text-zinc-700">{organizationOverview.mission}</CardContent>
            </Card>
            <Card className="border-transparent bg-white/95 shadow-sm">
              <CardHeader className="p-6">
                <CardTitle>Our vision</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 text-sm text-zinc-700">{organizationOverview.vision}</CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            className="space-y-6"
          >
            <div className="rounded-[2rem] bg-gradient-to-br from-amber-100 via-orange-100 to-orange-200 p-8 shadow-xl shadow-amber-200/30">
              <h3 className="text-xl font-semibold text-zinc-950">Community values</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-zinc-700">
                {organizationOverview.values.map((value) => (
                  <li key={value} className="rounded-3xl bg-white/85 p-4 shadow-sm text-zinc-700">{value}</li>
                ))}
              </ul>
            </div>
            <Card className="border-transparent bg-white/95 shadow-sm">
              <CardHeader className="p-6">
                <CardTitle>Our story</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 text-sm text-zinc-700">{organizationOverview.story}</CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
