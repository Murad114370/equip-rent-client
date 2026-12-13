import {
  Boxes,
  CalendarClock,
  ClipboardList,
  Heart,
  LayoutDashboard,
  PlusCircle,
  Package,
  Receipt,
  ShieldCheck,
  Briefcase,
  Wrench,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/roles";

export type MenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

const overview: MenuItem = {
  label: "Overview",
  href: "/dashboard",
  icon: LayoutDashboard,
  description: "Your dashboard at a glance",
};

export const MENU_BY_ROLE: Record<Role, MenuItem[]> = {
  customer: [
    overview,
    { label: "My Rentals", href: "/dashboard/customer/my-rentals", icon: ClipboardList, description: "Track your bookings and payments" },
    { label: "Favorites", href: "/dashboard/customer/favorites", icon: Heart, description: "Equipment you saved for later" },
    { label: "Profile", href: "/dashboard/customer/profile", icon: User, description: "Update your personal details" },
  ],
  owner: [
    overview,
    { label: "Add Equipment", href: "/dashboard/owner/add-equipment", icon: PlusCircle, description: "List new equipment for rent" },
    { label: "My Equipment", href: "/dashboard/owner/my-equipment", icon: Package, description: "Manage your listings" },
    { label: "My Equipment Rental", href: "/dashboard/owner/my-equipment-rentals", icon: CalendarClock, description: "Bookings on your equipment" },
    { label: "My Profile", href: "/dashboard/owner/profile", icon: User, description: "Update your personal details" },
  ],
  admin: [
    overview,
    { label: "All Users", href: "/dashboard/admin/all-users", icon: Users, description: "Manage users and roles" },
    { label: "All Equipment", href: "/dashboard/admin/all-equipment", icon: Boxes, description: "Approve or reject listings" },
    { label: "All Rentals", href: "/dashboard/admin/all-rentals", icon: Receipt, description: "Monitor every booking" },
    { label: "My Profile", href: "/dashboard/admin/profile", icon: User, description: "Update your personal details" },
  ],
};

export const ROLE_META: Record<
  Role,
  { title: string; subtitle: string; label: string; icon: LucideIcon; badgeClass: string }
> = {
  customer: {
    title: "Customer Dashboard",
    subtitle: "Rentals & favorites",
    label: "Customer",
    icon: Wrench,
    badgeClass:
      "border-emerald-600/35 bg-emerald-500/10 text-teal-900 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
  owner: {
    title: "Owner Dashboard",
    subtitle: "Listings & earnings",
    label: "Owner",
    icon: Briefcase,
    badgeClass:
      "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
  },
  admin: {
    title: "Admin Dashboard",
    subtitle: "Platform control",
    label: "Admin",
    icon: ShieldCheck,
    badgeClass:
      "border-purple-500/35 bg-purple-500/10 text-purple-800 dark:border-purple-400/30 dark:bg-purple-400/15 dark:text-purple-300",
  },
};