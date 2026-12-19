"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, MapPin, PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import type { Equipment, RentalType } from "@/types/equipment";

const PRICE_UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const STATUS_BADGE = {
  available: {
    label: "Available",
    className: "bg-emerald-500/90 text-white",
  },
  reserved: {
    label: "Fully reserved",
    className: "bg-amber-500/90 text-white",
  },
  unavailable: {
    label: "Unavailable",
    className: "bg-slate-800/85 text-slate-100",
  },
} as const;

type Props = {
  equipment: Equipment;
  detailsHref: string;
};

const EquipmentCard = ({ equipment, detailsHref }: Props) => {
  const stock = equipment.availability?.stock ?? equipment.availableQuantity;
  const freeUnits =
    equipment.availability?.available ?? equipment.availableQuantity;
  const badge =
    STATUS_BADGE[
    stock <= 0 ? "unavailable" : freeUnits > 0 ? "available" : "reserved"
    ];

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-card shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
    >
      {/* Image: fixed ratio keeps every card the same size */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {equipment.image ? (
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
            <PackageSearch className="h-10 w-10" />
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-teal-900 shadow-sm backdrop-blur-sm dark:bg-[#111827]/90 dark:text-emerald-300">
          {equipment.category}
        </span>

        <span
          className={cn(
            "absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-sm",
            badge.className
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {badge.label}
        </span>

      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-1 text-base font-semibold text-slate-900 dark:text-slate-100">
          {equipment.name}
        </h3>

        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-green-700 dark:text-emerald-400" />
          <span className="truncate">{equipment.location}</span>
        </p>

        {/* mt-auto pushes the footer down so all buttons align */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-teal-900/10 pt-4 dark:border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Rental price
            </p>
            <p className="text-lg font-bold leading-tight tabular-nums text-teal-900 dark:text-emerald-300">
              {formatCurrency(equipment.rentalPrice)}
              <span className="text-xs font-medium text-muted-foreground">
                {" "}
                / {PRICE_UNIT[equipment.rentalType]}
              </span>
            </p>
          </div>

          <Link
            href={detailsHref}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-3.5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
          >
            View Details
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default EquipmentCard;