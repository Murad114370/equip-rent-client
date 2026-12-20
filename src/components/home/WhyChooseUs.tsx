"use client";

import { motion, MotionConfig } from "framer-motion";
import { CalendarClock, Lock, ShieldCheck, Wallet } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

const BENEFITS = [
  {
    icon: Wallet,
    title: "Affordable Rental Prices",
    text: "Pay only for the days you need instead of buying costly equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Equipment Owners",
    text: "Every listing is reviewed and approved by our admin team before it goes live.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Rental Periods",
    text: "Choose daily, weekly or monthly rentals that match your project timeline.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    text: "Pay online through Stripe checkout. Your card details never touch our servers.",
  },
];

const WhyChooseUs = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-white py-16 sm:py-20 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why EquipRent"
          title="Why Choose Us"
          description="A transparent, secure marketplace that connects equipment owners with the people who need them."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="h-full rounded-2xl border border-teal-900/10 bg-card p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white shadow-sm dark:from-teal-700 dark:to-emerald-500">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);

export default WhyChooseUs;