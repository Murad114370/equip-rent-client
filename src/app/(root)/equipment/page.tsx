import type { Metadata } from "next";
import SectionHeading from "@/components/home/SectionHeading";
import EquipmentExplorer from "@/components/equipment/EquipmentExplorer";

export const metadata: Metadata = {
  title: "All Equipment | EquipRent",
  description:
    "Browse all approved equipment for rent. Search, filter and sort to find the right gear.",
};

const AllEquipmentPage = () => {
  return (
    <section className="bg-white py-10 sm:py-14 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse"
          title="All Equipment"
          description="Search, filter and sort admin-approved equipment from verified owners."
        />
        <EquipmentExplorer />
      </div>
    </section>
  );
};

export default AllEquipmentPage;