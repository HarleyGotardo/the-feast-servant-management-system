"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { TestimonialCard } from "@/components/ui/custom/TestimonialCard";

export function TestimonialsSection() {
  return (
    <section className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Testimonials"
          title="Real stories from people whose lives have been touched by this community."
          description="Hear how The Feast has created belonging, encouragement, and spiritual momentum in everyday life."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
