"use client";

import { motion } from "framer-motion";
import { aboutHighlights } from "@/data/aboutHighlights";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AboutSection() {
  return (
    <section id="about" className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About The Feast"
          title="A welcoming spiritual celebration built for community, worship, and growth."
          description="The Feast offers intentional gatherings where people connect with Jesus, receive encouragement, and participate in meaningful service."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <p className="text-lg leading-8 text-zinc-700">[Insert About Text Here] The Feast is a sacred space for worship, meaningful teaching, and genuine connection. Each gathering is crafted to help guests feel seen, celebrated, and equipped.</p>
              <p className="text-lg leading-8 text-zinc-700">[Insert Spiritual Gathering Text Here] Expect warm music, family-centered hospitality, and moments of prayer designed to strengthen your faith in a loving community.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {aboutHighlights.map((highlight) => (
                <Card key={highlight.title} className="border-transparent bg-white/95 shadow-sm">
                  <div className="flex items-start gap-4 p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-amber-100 text-amber-700">
                      <highlight.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-950">{highlight.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-zinc-700">{highlight.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="grid gap-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-amber-100 via-amber-200 to-orange-200 shadow-inner" />
              <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-slate-100 via-slate-200 to-zinc-300 shadow-inner" />
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-amber-100 to-orange-200 p-8 shadow-xl shadow-amber-200/30">
              <h3 className="text-xl font-semibold text-zinc-950">The Feast atmosphere</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-700">[Insert Community Atmosphere Text Here] Our gatherings are intentionally curated to help every person feel welcomed, heard, and encouraged.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
