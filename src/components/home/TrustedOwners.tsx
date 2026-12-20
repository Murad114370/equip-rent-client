import { getTrustedOwners } from "@/lib/data/home";
import SectionHeading from "./SectionHeading";
import TrustedOwnersGrid from "./TrustedOwnersGrid";

const TrustedOwners = async () => {
  const owners = await getTrustedOwners();

  // কোনো Owner না থাকলে সেকশনটা দেখাই না
  if (owners.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-20 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our community"
          title="Trusted Equipment Owners"
          description="Owners with the most admin-approved listings on the platform."
        />
        <TrustedOwnersGrid owners={owners} />
      </div>
    </section>
  );
};

export default TrustedOwners;