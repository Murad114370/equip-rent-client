import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import AllRentalsTable from "@/components/dashboard/admin/AllRentalsTable";

export const metadata: Metadata = {
  title: "All Rentals | EquipRent",
};

const AllRentalsPage = async () => {
  await requireRole(["admin"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">All Rentals</h1>
        <p className="text-sm text-muted-foreground">
          Monitor and manage every rental on the platform.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <AllRentalsTable />
      </div>
    </div>
  );
};

export default AllRentalsPage;