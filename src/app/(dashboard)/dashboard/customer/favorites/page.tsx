import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import FavoritesTable from "@/components/dashboard/customer/FavoritesTable";

export const metadata: Metadata = {
  title: "Favorites | EquipRent",
};

const FavoritesPage = async () => {
  await requireRole(["customer"]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Favorites</h1>
        <p className="text-sm text-muted-foreground">
          Equipment you saved to rent later.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
        <FavoritesTable />
      </div>
    </div>
  );
};

export default FavoritesPage;