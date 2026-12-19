import { Briefcase, ShieldCheck, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/roles";

const STYLES: Record<Role, string> = {
  customer:
    "border-emerald-600/35 bg-emerald-500/10 text-teal-900 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
  owner:
    "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
  admin:
    "border-purple-500/35 bg-purple-500/10 text-purple-800 dark:border-purple-400/30 dark:bg-purple-400/15 dark:text-purple-300",
};

const ICONS = { customer: Wrench, owner: Briefcase, admin: ShieldCheck };
const LABELS: Record<Role, string> = {
  customer: "Customer",
  owner: "Owner",
  admin: "Admin",
};

const RoleBadge = ({ role }: { role: Role }) => {
  const Icon = ICONS[role];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        STYLES[role]
      )}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {LABELS[role]}
    </span>
  );
};

export default RoleBadge;