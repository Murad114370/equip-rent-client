import { CATEGORIES } from "@/constants/equipment";
import { getCategoryCounts } from "@/lib/data/home";
import SectionHeading from "./SectionHeading";
import CategoryGrid from "./CategoryGrid";

const CategoriesSection = async () => {
  const counts = await getCategoryCounts();
  const countByName = new Map(counts.map((c) => [c.name, c.count]));

  // API বন্ধ থাকলেও ৬টা কার্ডই দেখাবে, শুধু সংখ্যা ছাড়া
  const items = CATEGORIES.map((name) => ({
    name,
    count: countByName.get(name) ?? (counts.length > 0 ? 0 : null),
  }));

  return (
    <section className="bg-slate-50/70 py-16 sm:py-20 dark:bg-[#0E1420]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categories"
          title="Popular Equipment Categories"
          description="Find exactly what your project needs, from site machinery to event gear."
        />
        <CategoryGrid items={items} />
      </div>
    </section>
  );
};

export default CategoriesSection;