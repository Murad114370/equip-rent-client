import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import EditEquipment from "@/components/dashboard/owner/EditEquipment";

export const metadata: Metadata = {
  title: "Update Equipment | EquipRent",
};

const AdminEditEquipmentPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  await requireRole(["admin"]);
  const { id } = await params;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Update Equipment</h1>
        <p className="text-sm text-muted-foreground">
          Edit the listing details. Use Approve or Reject on the list to change
          its status.
        </p>
      </div>

      <EditEquipment id={id} variant="admin" />
    </div>
  );
};

export default AdminEditEquipmentPage;