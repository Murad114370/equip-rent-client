import type { Metadata } from "next";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { requireRole } from "@/lib/session";
import MyEquipmentTable from "@/components/dashboard/owner/MyEquipmentTable";

export const metadata: Metadata = {
  title: "My Equipment | EquipRent",
};

const MyEquipmentPage = async () => {
  await requireRole(["owner"]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">My Equipment</h1>
          <p className="text-sm text-muted-foreground">
            Manage the equipment you have listed for rent.
          </p>
        </div>
        <Link
          href="/dashboard/owner/add-equipment"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Equipment
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <MyEquipmentTable />
      </div>
    </div>
  );
};

export default MyEquipmentPage;