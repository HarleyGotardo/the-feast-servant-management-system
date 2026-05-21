"use client";

import { motion } from "framer-motion";
import { ministries } from "@/data/ministries";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { MinistryCard } from "@/components/ui/custom/MinistryCard";

export function MinistriesSection() {
  return (
    <section id="ministries" className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Ministries"
          title="Serve in places that match your gifts and passion."
          description="Discover practical ministry teams that steward hospitality, worship, creativity, prayer, outreach, and more."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {ministries.map((ministry) => (
            <MinistryCard key={ministry.title} {...ministry} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
