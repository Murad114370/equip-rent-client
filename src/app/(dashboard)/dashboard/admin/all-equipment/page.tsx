import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import AllEquipmentTable from "@/components/dashboard/admin/AllEquipmentTable";

export const metadata: Metadata = {
  title: "All Equipment | EquipRent",
};

const AllEquipmentPage = async () => {
  await requireRole(["admin"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">All Equipment</h1>
        <p className="text-sm text-muted-foreground">
          Review new listings and manage every equipment item on the platform.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <AllEquipmentTable />
      </div>
    </div>
  );
};

export default AllEquipmentPage;