"use client";

import { motion } from "framer-motion";
import { events } from "@/data/events";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { EventCard } from "@/components/ui/custom/EventCard";

export function EventsSection() {
  return (
    <section id="events" className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Events"
          title="Join upcoming Feast gatherings, launch nights, and family celebrations."
          description="Choose the event that fits your season, bring a friend, and experience the life of our community."
        />

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-14 grid gap-6 xl:grid-cols-3"
        >
          {events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
