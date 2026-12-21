"use client";

import { motion, MotionConfig } from "framer-motion";
import { Briefcase, CalendarClock, Eye, Lock, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type Item = { icon: LucideIcon; title: string; text: string };

const VALUES: Item[] = [
  { icon: Eye, title: "Transparency", text: "Clear prices, rental periods and terms on every listing." },
  { icon: ShieldCheck, title: "Trust", text: "Every listing is reviewed by an admin before customers can see it." },
  { icon: CalendarClock, title: "Flexibility", text: "Daily, weekly or monthly rentals, so you pay for the time you need." },
  { icon: Lock, title: "Security", text: "Payments run through Stripe and every account has role-based access." },
];

const ROLES: Item[] = [
  { icon: Wrench, title: "Customers", text: "Browse approved equipment, save favorites, book dates and pay securely." },
  { icon: Briefcase, title: "Owners", text: "List equipment, follow bookings and monitor earnings from a dashboard." },
  { icon: ShieldCheck, title: "Admins", text: "Approve listings, manage users and oversee every rental on the platform." },
];

const CardGrid = ({ items, columns }: { items: Item[]; columns: string }) => (
  <motion.div
    variants={staggerContainer}
    initial="hidden"
    whileInView="show"
    viewport={viewportOnce}
    className={`grid gap-6 ${columns}`}
  >
    {items.map(({ icon: Icon, title, text }) => (
      <motion.div
        key={title}
        variants={fadeUp}
        className="h-full rounded-2xl border border-teal-900/10 bg-card p-6 shadow-sm dark:border-white/10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white shadow-sm dark:from-teal-700 dark:to-emerald-500">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-base font-semibold">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </motion.div>
    ))}
  </motion.div>
);

const AboutContent = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-white py-14 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our mission</h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Buying costly machinery or gear for a single project rarely makes sense, while owners often have equipment sitting idle. EquipRent brings the two together in one transparent marketplace.
          </p>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Customers find verified equipment and pay only for the days they need. Owners earn from what they already have, with an admin team reviewing every listing.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-green-700 p-8 text-white shadow-lg dark:from-[#0E241B] dark:via-[#0B1B14] dark:to-[#07110D]"
        >
          <p className="text-lg font-semibold leading-snug sm:text-xl">
            &ldquo;The right equipment, exactly when you need it.&rdquo;
          </p>
          <p className="mt-3 text-sm text-teal-50/85">
            One platform for browsing, booking and paying, built around trust for both sides of every rental.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="bg-slate-50/70 py-14 sm:py-16 dark:bg-[#0E1420]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What we stand for" title="Our values" />
        <CardGrid items={VALUES} columns="sm:grid-cols-2 lg:grid-cols-4" />
      </div>
    </section>

    <section className="bg-white py-14 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Who uses EquipRent" title="Built for three roles" />
        <CardGrid items={ROLES} columns="md:grid-cols-3" />
      </div>
    </section>
  </MotionConfig>
);

export default AboutContent;