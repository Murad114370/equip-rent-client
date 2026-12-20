"use client";

import { motion, MotionConfig } from "framer-motion";
import { CalendarCheck, CreditCard, PackageCheck, Search } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    icon: Search,
    title: "Find equipment",
    text: "Search and filter approved equipment by category, price and availability.",
  },
  {
    icon: CalendarCheck,
    title: "Pick your dates",
    text: "Choose your rental period and quantity. We check availability instantly.",
  },
  {
    icon: CreditCard,
    title: "Pay securely",
    text: "Complete the payment through Stripe and get an instant confirmation.",
  },
  {
    icon: PackageCheck,
    title: "Receive and return",
    text: "The owner delivers your booking. Return it on the end date.",
  },
];

const HowItWorks = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-slate-50/70 py-16 sm:py-20 dark:bg-[#0E1420]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple process"
          title="How It Works"
          description="Rent what you need in four easy steps."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <motion.li
              key={title}
              variants={fadeUp}
              className="relative h-full rounded-2xl border border-teal-900/10 bg-card p-6 pt-8 shadow-sm dark:border-white/10"
            >
              <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-900 to-green-600 text-sm font-bold text-white shadow-sm ring-4 ring-slate-50 dark:from-teal-700 dark:to-emerald-500 dark:ring-[#0E1420]">
                {index + 1}
              </span>
              <Icon className="h-7 w-7 text-green-700 dark:text-emerald-400" />
              <h3 className="mt-3 text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  </MotionConfig>
);

export default HowItWorks;