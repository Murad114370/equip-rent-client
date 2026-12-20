"use client";

import { motion, MotionConfig } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { TrustedOwner } from "@/lib/data/home";

const TrustedOwnersGrid = ({ owners }: { owners: TrustedOwner[] }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {owners.map((owner) => (
        <motion.div
          key={owner.name}
          variants={fadeUp}
          whileHover={{ y: -4 }}
          className="flex h-full flex-col items-center rounded-2xl border border-teal-900/10 bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
        >
          <Avatar className="h-16 w-16 border-2 border-green-600/40 dark:border-emerald-400/30">
            <AvatarImage src={owner.image ?? undefined} alt={owner.name} />
            <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-xl font-semibold text-white">
              {owner.name?.charAt(0).toUpperCase() || "O"}
            </AvatarFallback>
          </Avatar>
          <h3 className="mt-3 max-w-full truncate text-base font-semibold">
            {owner.name}
          </h3>
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <BadgeCheck className="h-3.5 w-3.5" />
            Admin-approved listings
          </span>
          <p className="mt-3 text-sm text-muted-foreground">
            {owner.listings} {owner.listings === 1 ? "listing" : "listings"} ·{" "}
            {owner.categoryCount}{" "}
            {owner.categoryCount === 1 ? "category" : "categories"}
          </p>
        </motion.div>
      ))}
    </motion.div>
  </MotionConfig>
);

export default TrustedOwnersGrid;