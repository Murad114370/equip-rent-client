import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import OwnerRentalsTable from "@/components/dashboard/owner/OwnerRentalsTable";

export const metadata: Metadata = {
  title: "My Equipment Rental | EquipRent",
};

const MyEquipmentRentalPage = async () => {
  await requireRole(["owner"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          My Equipment Rental
        </h1>
        <p className="text-sm text-muted-foreground">
          Bookings customers have made on your equipment.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <OwnerRentalsTable />
      </div>
    </div>
  );
};

export default MyEquipmentRentalPage;