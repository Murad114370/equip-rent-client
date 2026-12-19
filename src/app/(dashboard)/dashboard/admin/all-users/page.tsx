import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import AllUsersTable from "@/components/dashboard/admin/AllUsersTable";

export const metadata: Metadata = {
  title: "All Users | EquipRent",
};

const AllUsersPage = async () => {
  await requireRole(["admin"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">All Users</h1>
        <p className="text-sm text-muted-foreground">
          View registered users and manage their roles.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <AllUsersTable />
      </div>
    </div>
  );
};

export default AllUsersPage;