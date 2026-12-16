"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import type { Equipment } from "@/types/equipment";
import EquipmentCard from "./EquipmentCard";

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const FeaturedGrid = ({ items }: { items: Equipment[] }) => {
  const { data: session, isPending } = authClient.useSession();
  // session লোড হওয়ার সময় details লিংকই দেখাই; details পেজ নিজেই guard করবে।
  const loggedIn = isPending || Boolean(session?.user);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item) => (
          <EquipmentCard
            key={item.id}
            equipment={item}
            detailsHref={loggedIn ? `/equipment/${item.id}` : "/signin"}
          />
        ))}
      </motion.div>
    </MotionConfig>
  );
};

export default FeaturedGrid;