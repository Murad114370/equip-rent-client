"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Cog, Loader2, LogOut } from "lucide-react";
import { toast } from "react-toastify";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import type { Role } from "@/lib/roles";
import { MENU_BY_ROLE, ROLE_META } from "./dashboard-menu";

export type DashboardUser = {
  name: string;
  email: string;
  image?: string | null;
  role: Role;
};

export function DashboardSidebar({ user }: { user: DashboardUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menu = MENU_BY_ROLE[user.role];
  const meta = ROLE_META[user.role];
  const RoleIcon = meta.icon;

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setOpenMobile(false);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Failed to log out.");
        return;
      }

      toast.success("Logged out successfully!");
      router.push("/signin");
      router.refresh();
    } catch {
      toast.error("Failed to log out. Please try again.");
    } finally {
      // সফল বা ব্যর্থ, দুই ক্ষেত্রেই বাটন আবার স্বাভাবিক হবে
      setIsLoggingOut(false);
    }
  };

  return (
    <Sidebar>
      {/* Header: Logo first, then role card */}
      <SidebarHeader className="gap-4 border-b border-teal-900/10 p-4 dark:border-white/10">
        <Link
          href="/"
          aria-label="EquipRent home"
          className="flex w-fit items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/40"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 dark:from-teal-700 dark:to-emerald-500">
            <Cog className="h-4.5 w-4.5 stroke-[2.2]" />
          </div>
          <span className="font-serif text-[20px] font-bold tracking-tight text-slate-900 dark:text-white">
            Equip
            <span className="ml-0.5 bg-gradient-to-r from-teal-900 to-green-600 bg-clip-text text-transparent dark:from-teal-300 dark:to-emerald-400">
              Rent
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 rounded-xl border border-teal-900/10 bg-slate-50/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/20 text-green-700 dark:text-emerald-400">
            <RoleIcon className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-slate-900 dark:text-slate-100">
              {meta.title}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {meta.subtitle}
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/* Role-based menu */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menu.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-gradient-to-r from-teal-900/10 to-green-600/15 font-semibold text-teal-900 ring-1 ring-teal-800/15 dark:from-teal-500/15 dark:to-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/20"
                          : "text-slate-700 hover:bg-teal-900/5 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-slate-100"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active
                            ? "text-green-700 dark:text-emerald-400"
                            : "text-slate-500"
                        )}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer: user identity + role + logout */}
      <SidebarFooter className="gap-2.5 border-t border-teal-900/10 p-3 dark:border-white/10">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
          <Avatar className="h-9 w-9 shrink-0 border border-green-600/40 dark:border-emerald-400/30">
            <AvatarImage src={user.image ?? undefined} alt={user.name} />
            <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-xs font-semibold text-white">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-1">
            <p className="truncate text-sm font-medium leading-none">
              {user.name}
            </p>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                meta.badgeClass
              )}
            >
              <RoleIcon className="h-2.5 w-2.5" />
              {meta.label}
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="h-9 w-full justify-start gap-2 rounded-lg border-red-500/25 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 disabled:opacity-60 dark:border-red-400/25 dark:text-red-400 dark:hover:bg-red-950/30 dark:hover:text-red-300"
        >
          {isLoggingOut ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Logging out...
            </>
          ) : (
            <>
              <LogOut className="h-4 w-4" />
              Logout
            </>
          )}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

export default DashboardSidebar;