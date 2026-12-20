import type { Metadata } from "next";
import { getSessionOrRedirect } from "@/lib/session";
import EquipmentDetailsView from "@/components/equipment/EquipmentDetailsView";

export const metadata: Metadata = {
  title: "Equipment Details | EquipRent",
};

const EquipmentDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  // Private route: লগইন না থাকলে /signin-এ পাঠায়
  await getSessionOrRedirect();
  const { id } = await params;

  return (
    <section className="bg-white py-8 sm:py-10 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EquipmentDetailsView id={id} />
      </div>
    </section>
  );
};

export default EquipmentDetailsPage;