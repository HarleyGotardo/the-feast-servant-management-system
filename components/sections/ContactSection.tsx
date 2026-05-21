"use client";

import { Camera, Globe, Link, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section id="contact" className="overflow-hidden px-6 py-24 sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Contact"
          title="Reach out, connect, and find your place at The Feast."
          description="Send a message, visit our gathering location, or follow the Light of Jesus Family on social media." 
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-14 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6 rounded-[2rem] bg-white p-10 shadow-sm">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-zinc-950">Let’s connect.</h3>
              <p className="text-sm leading-7 text-zinc-700">[Insert Contact Text Here] We are here to answer questions and welcome new guests, volunteers, and friends into our family.</p>
            </div>
            <div className="space-y-4 text-sm text-zinc-700">
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-zinc-50 p-5">
                <MapPin className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="font-semibold text-zinc-950">Address</p>
                  <p>123 Lightway Avenue, City Center</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-zinc-50 p-5">
                <Mail className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="font-semibold text-zinc-950">Email</p>
                  <p>info@thefeastfamily.org</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-zinc-50 p-5">
                <Phone className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="font-semibold text-zinc-950">Phone</p>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <Card className="overflow-hidden border-transparent bg-gradient-to-br from-amber-50 via-orange-100 to-orange-200 p-8 shadow-xl shadow-amber-200/40">
              <div className="space-y-5">
                <div className="flex items-center gap-3 rounded-3xl bg-white p-4">
                  <Link className="h-5 w-5 text-sky-500" />
                  <span className="text-sm font-semibold text-zinc-950">Connect</span>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-white p-4">
                  <Camera className="h-5 w-5 text-pink-500" />
                  <span className="text-sm font-semibold text-zinc-950">Instagram</span>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-white p-4">
                  <Share2 className="h-5 w-5 text-amber-500" />
                  <span className="text-sm font-semibold text-zinc-950">Share</span>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-white p-4">
                  <Globe className="h-5 w-5 text-sky-500" />
                  <span className="text-sm font-semibold text-zinc-950">Website</span>
                </div>
              </div>
            </Card>
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-100 shadow-inner">
              <div className="flex h-full items-center justify-center text-center text-sm font-semibold uppercase text-zinc-600">
                Map placeholder
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
