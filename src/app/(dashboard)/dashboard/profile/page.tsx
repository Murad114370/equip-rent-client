import type { Metadata } from "next";
import { getSessionOrRedirect } from "@/lib/session";
import ProfileForm from "@/components/dashboard/shared/ProfileForm";

export const metadata: Metadata = {
  title: "Profile | EquipRent",
};

type ExtraFields = {
  phone?: string | null;
  address?: string | null;
  createdAt?: Date | string;
};

const ProfilePage = async () => {
  const { user } = await getSessionOrRedirect();
  const extra = user as typeof user & ExtraFields;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information.
        </p>
      </div>

      <ProfileForm
        user={{
          name: user.name,
          email: user.email,
          image: user.image ?? "",
          phone: extra.phone ?? "",
          address: extra.address ?? "",
          role: user.role,
          createdAt: extra.createdAt ? new Date(extra.createdAt).toISOString() : "",
        }}
      />
    </div>
  );
};

export default ProfilePage;