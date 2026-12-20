"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Camera,
  HardHat,
  Laptop,
  PartyPopper,
  Sprout,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const META: Record<string, { icon: LucideIcon; blurb: string }> = {
  "Construction Equipment": {
    icon: HardHat,
    blurb: "Excavators, mixers, drills and site tools",
  },
  "Photography Equipment": {
    icon: Camera,
    blurb: "Cameras, lenses, drones and lighting",
  },
  "Vehicles & Transportation": {
    icon: Truck,
    blurb: "Vans, pickups and cargo movers",
  },
  "Agriculture Equipment": {
    icon: Sprout,
    blurb: "Tillers, pumps and harvesting machines",
  },
  Electronics: {
    icon: Laptop,
    blurb: "Laptops, projectors and VR gear",
  },
  "Event Equipment": {
    icon: PartyPopper,
    blurb: "Sound systems, stages and generators",
  },
};

type Item = { name: string; count: number | null };

const CategoryGrid = ({ items }: { items: Item[] }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items.map(({ name, count }) => {
        const meta = META[name];
        const Icon = meta?.icon ?? Camera;

        return (
          <motion.div
            key={name}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="h-full"
          >
            <Link
              href={`/equipment?category=${encodeURIComponent(name)}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-teal-900/10 bg-card p-5 shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 transition-colors group-hover:from-teal-900 group-hover:to-green-600 group-hover:text-white dark:text-emerald-400">
                <Icon className="h-7 w-7" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                  {name}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {meta?.blurb}
                </span>
                <span className="mt-1.5 block text-xs font-semibold text-teal-800 dark:text-emerald-400">
                  {count === null
                    ? "Browse"
                    : `${count} ${count === 1 ? "item" : "items"}`}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-800 dark:group-hover:text-emerald-400" />
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  </MotionConfig>
);

export default CategoryGrid;