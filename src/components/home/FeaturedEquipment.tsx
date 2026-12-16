import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedEquipment } from "@/lib/data/equipment";
import SectionHeading from "./SectionHeading";
import FeaturedGrid from "./FeaturedGrid";

const FeaturedEquipment = async () => {
  const items = await getFeaturedEquipment();

  return (
    <section className="bg-white py-16 sm:py-20 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured"
          title="Featured Equipment"
          description="Hand-picked, admin-approved equipment ready to rent. Book for the days you need."
        />

        {items.length > 0 ? (
          <FeaturedGrid items={items} />
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No equipment is available right now. Please check back soon.
          </p>
        )}

        <div className="flex justify-center">
          <Link
            href="/equipment"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-teal-900/20 px-5 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]"
          >
            View All Equipment
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEquipment;