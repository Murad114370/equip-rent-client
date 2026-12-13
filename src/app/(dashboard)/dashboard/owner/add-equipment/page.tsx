import { requireRole } from "@/lib/session";

export default async function AddEquipmentPage() {
  await requireRole(["owner"]);
  return <div>Add Equipment form owner</div>;
}