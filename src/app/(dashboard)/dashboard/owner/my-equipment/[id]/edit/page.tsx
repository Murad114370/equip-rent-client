import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import EditEquipment from "@/components/dashboard/owner/EditEquipment";

export const metadata: Metadata = {
  title: "Update Equipment | EquipRent",
};

const EditEquipmentPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  await requireRole(["owner"]);
  const { id } = await params;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Update Equipment</h1>
        <p className="text-sm text-muted-foreground">
          Edit the details of your listing and save your changes.
        </p>
      </div>

      <EditEquipment id={id} />
    </div>
  );
};

export default EditEquipmentPage;