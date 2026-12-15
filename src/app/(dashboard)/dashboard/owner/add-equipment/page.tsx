import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import AddEquipmentForm from "@/components/dashboard/owner/AddEquipmentForm";

export const metadata: Metadata = {
  title: "Add Equipment | EquipRent",
};

const AddEquipmentPage = async () => {
  await requireRole(["owner"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Add Equipment</h1>
        <p className="text-sm text-muted-foreground">
          List your equipment for rent. New listings are reviewed by an admin
          before they go public.
        </p>
      </div>

      <AddEquipmentForm />
    </div>
  );
};

export default AddEquipmentPage;