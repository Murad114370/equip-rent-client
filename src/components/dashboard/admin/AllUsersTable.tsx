"use client";

import { useEffect, useState } from "react";
import { Loader2, Search, Users } from "lucide-react";
import { toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Role } from "@/lib/roles";
import type { AdminUser } from "@/types/user";
import PaginationBar from "@/components/dashboard/shared/PaginationBar";
import RoleBadge from "@/components/dashboard/shared/RoleBadge";

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: "customer", label: "Customer" },
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
];

const selectClass =
  "h-9 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100";

const AllUsersTable = () => {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | Role>("all");
  const [pending, setPending] = useState<{ user: AdminUser; role: Role } | null>(
    null
  );
  const [isSaving, setIsSaving] = useState(false);

  const basePath =
    roleFilter === "all"
      ? "/api/admin/users"
      : `/api/admin/users?role=${roleFilter}`;

  const { items, pagination, loading, error, goToPage, retry, reload } =
    usePaginatedList<AdminUser>(basePath, 10, search);

  useEffect(() => {
    const timer = setTimeout(() => setSearch(input.trim()), 400);
    return () => clearTimeout(timer);
  }, [input]);

  const confirmRoleChange = async () => {
    if (!pending) return;
    setIsSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(
        `/api/admin/users/${pending.user.id}/role`,
        { method: "PATCH", body: JSON.stringify({ role: pending.role }) }
      );
      toast.success(res.message);
      setPending(null);
      reload();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update the role."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const toolbar = (
    <div className="flex flex-col gap-3 border-b border-teal-900/10 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
      <div className="relative w-full sm:max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search by name or email"
          className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm dark:border-white/10 dark:bg-[#1E293B]/60"
        />
      </div>
      <select
        value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value as "all" | Role)}
        aria-label="Filter by role"
        className={selectClass}
      >
        <option value="all">All roles</option>
        {ROLE_OPTIONS.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </select>
    </div>
  );

  let body: React.ReactNode;

  if (loading) {
    body = (
      <div className="space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-12 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  } else if (error) {
    body = (
      <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
        <p className="text-sm font-medium">{error}</p>
        <Button variant="outline" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  } else if (pagination && pagination.total === 0) {
    body = (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <Users className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold">No users found</p>
        <p className="text-sm text-muted-foreground">
          Try a different search or role filter.
        </p>
      </div>
    );
  } else {
    body = (
      <>
        <div className="overflow-x-auto">
          <Table className="min-w-[860px]">
            <TableHeader>
              <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
                <TableHead className="px-4">Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Registration Date</TableHead>
                <TableHead className="pr-4 text-right">Change Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="px-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 shrink-0 border border-green-600/30 dark:border-emerald-400/30">
                        <AvatarImage
                          src={user.image ?? undefined}
                          alt={user.name}
                        />
                        <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-xs font-semibold text-white">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="max-w-[200px] truncate text-sm font-medium">
                          {user.name}
                        </p>
                        {user.isSelf && (
                          <span className="text-[11px] font-semibold text-teal-800 dark:text-emerald-400">
                            You
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[240px] truncate text-muted-foreground">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <RoleBadge role={user.role} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <select
                      value={user.role}
                      disabled={user.isSelf}
                      onChange={(e) =>
                        setPending({ user, role: e.target.value as Role })
                      }
                      aria-label={`Change role of ${user.name}`}
                      title={
                        user.isSelf
                          ? "You cannot change your own role"
                          : "Change role"
                      }
                      className={selectClass}
                    >
                      {ROLE_OPTIONS.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {pagination && (
          <PaginationBar pagination={pagination} onPageChange={goToPage} />
        )}
      </>
    );
  }

  return (
    <>
      {toolbar}
      {body}

      <Dialog
        open={Boolean(pending)}
        onOpenChange={(open) => {
          if (!open && !isSaving) setPending(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change role?</DialogTitle>
            <DialogDescription>
              {pending?.user.name} ({pending?.user.email}) will change from{" "}
              <strong>{pending?.user.role}</strong> to{" "}
              <strong>{pending?.role}</strong>. Their dashboard access updates
              immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setPending(null)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button onClick={confirmRoleChange} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Confirm"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AllUsersTable;