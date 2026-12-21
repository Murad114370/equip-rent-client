"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig, type Variants } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  LayoutGrid,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { normalizeRole } from "@/lib/roles";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, x: 32 },
  show: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.8, delay: 0.25, ease: EASE },
  },
};

const STATS = [
  { icon: LayoutGrid, label: "6 Categories" },
  { icon: CalendarClock, label: "Daily · Weekly · Monthly" },
  { icon: ShieldCheck, label: "Secure Stripe Payments" },
];

const secondaryButtonClass =
  "inline-flex h-11 items-center justify-center rounded-lg border border-teal-900/20 bg-white/70 px-6 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]";

// লগইন ও role অনুযায়ী দ্বিতীয় বাটন
const SecondaryCta = () => {
  const { data: session, isPending } = authClient.useSession();

  // session জানার আগে একই মাপের placeholder, যাতে লেখা লাফ না দেয়
  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className="h-11 w-full animate-pulse rounded-lg bg-slate-200/70 sm:w-52 dark:bg-white/10"
      />
    );
  }

  const role = normalizeRole(
    (session?.user as { role?: string } | undefined)?.role
  );

  const cta = !session?.user
    ? { label: "List Your Equipment", href: "/signup?role=owner" }
    : role === "owner"
      ? { label: "Add Your Equipment", href: "/dashboard/owner/add-equipment" }
      : role === "admin"
        ? { label: "Go to Dashboard", href: "/dashboard" }
        : { label: "My Rentals", href: "/dashboard/customer/my-rentals" };

  return (
    <Link href={cta.href} className={secondaryButtonClass}>
      {cta.label}
    </Link>
  );
};

const Banner = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-900/5 via-white to-green-600/5 dark:from-[#0B0F17] dark:via-[#0E1420] dark:to-[#0B0F17]">
        {/* Ambient background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-teal-900/10 blur-3xl dark:bg-teal-500/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-green-600/10 blur-3xl dark:bg-emerald-500/10"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
          {/* Left: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 rounded-full border border-green-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-teal-900 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300"
            >
              <BadgeCheck className="h-3.5 w-3.5" />
              Trusted Equipment Rental Marketplace
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white"
            >
              Rent the right equipment,{" "}
              <span className="bg-gradient-to-r from-teal-900 to-green-600 bg-clip-text text-transparent dark:from-teal-300 dark:to-emerald-400">
                exactly when you need it.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
            >
              EquipRent connects equipment owners with customers. Browse
              verified cameras, construction machinery, generators and event
              gear, book for the days you need, and pay securely online.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/equipment"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-6 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
              >
                Browse Equipment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <SecondaryCta />
            </motion.div>

            <motion.ul
              variants={itemVariants}
              className="flex flex-wrap gap-x-6 gap-y-3 border-t border-teal-900/10 pt-5 dark:border-white/10"
            >
              {STATS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right: Image with floating trust cards */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-teal-900/15 shadow-[0_24px_60px_rgba(19,78,74,0.18)] lg:aspect-[5/4] dark:border-white/10 dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/construction equipment rental.avif"
                alt="Construction equipment available for rent on EquipRent"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
            </div>

            {/* Floating card: top-left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 -left-2 flex items-center gap-2.5 rounded-xl border border-white/40 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md sm:-left-4 dark:border-white/10 dark:bg-[#111827]/90"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-green-700 dark:text-emerald-400">
                <BadgeCheck className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Verified Owners
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Approved by admin
                </p>
              </div>
            </motion.div>

            {/* Floating card: bottom-right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="absolute -right-2 bottom-4 flex items-center gap-2.5 rounded-xl border border-white/40 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md sm:-right-4 dark:border-white/10 dark:bg-[#111827]/90"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-green-700 dark:text-emerald-400">
                <Lock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Secure Checkout
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Powered by Stripe
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Banner;