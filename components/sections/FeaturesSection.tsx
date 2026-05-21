"use client";

import { motion } from "framer-motion";
import { features } from "@/data/features";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FeatureCard } from "@/components/ui/custom/FeatureCard";

export function FeaturesSection() {
  return (
    <section className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Join Us"
          title="Experience spiritual growth, purpose, and meaningful service."
          description="The Feast is designed to help you discover belonging, grow in faith, and serve alongside a family of believers."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-14 grid gap-6 xl:grid-cols-2"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
