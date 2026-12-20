import type { Metadata } from "next";
import { CATEGORIES } from "@/constants/equipment";
import SectionHeading from "@/components/home/SectionHeading";
import EquipmentExplorer from "@/components/equipment/EquipmentExplorer";

export const metadata: Metadata = {
  title: "All Equipment | EquipRent",
  description:
    "Browse all approved equipment for rent. Search, filter and sort to find the right gear.",
};

const AllEquipmentPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) => {
  const { category } = await searchParams;

  // শুধু বৈধ ক্যাটাগরি মানি
  const initialCategory = (CATEGORIES as readonly string[]).includes(
    category ?? ""
  )
    ? (category as string)
    : "";

  return (
    <section className="bg-white py-10 sm:py-14 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse"
          title="All Equipment"
          description="Search, filter and sort admin-approved equipment from verified owners."
        />
        {/* key বদলালে (অন্য ক্যাটাগরির লিংকে) ফিল্টার নতুন করে বসে */}
        <EquipmentExplorer key={initialCategory} initialCategory={initialCategory} />
      </div>
    </section>
  );
};

export default AllEquipmentPage;