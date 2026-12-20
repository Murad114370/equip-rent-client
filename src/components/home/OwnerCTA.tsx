"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { fadeUp, viewportOnce } from "@/lib/motion";

const OwnerCTA = () => {
  const { data: session } = authClient.useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  const cta = !session?.user
    ? { label: "Create Free Account", href: "/signup" }
    : role === "owner"
      ? { label: "Add Your Equipment", href: "/dashboard/owner/add-equipment" }
      : { label: "Browse Equipment", href: "/equipment" };

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white py-16 sm:py-20 dark:bg-[#0B0F17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-green-700 px-6 py-12 text-center text-white shadow-lg sm:px-12 sm:py-16 dark:from-[#0E241B] dark:via-[#0B1B14] dark:to-[#07110D]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            />
            <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
              Have equipment sitting idle? Turn it into income.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-teal-50/90 sm:text-base">
              List your equipment on EquipRent, reach customers who need it, and
              get paid securely for every rental.
            </p>
            <Link
              href={cta.href}
              className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-teal-900 shadow-sm transition-colors hover:bg-teal-50"
            >
              {cta.label}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default OwnerCTA;