import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import MyRentalsTable from "@/components/dashboard/customer/MyRentalsTable";

export const metadata: Metadata = {
  title: "My Rentals | EquipRent",
};

const MyRentals = async () => {
  await requireRole(["customer"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">My Rentals</h1>
        <p className="text-sm text-muted-foreground">
          Track your equipment bookings, payments and rental status.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <MyRentalsTable />
      </div>
    </div>
  );
};

export default MyRentals;