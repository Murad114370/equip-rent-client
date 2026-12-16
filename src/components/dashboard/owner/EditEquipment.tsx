"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ApiError, apiFetch } from "@/lib/api";
import EquipmentForm from "./EquipmentForm";
import type { EquipmentDetails } from "@/types/equipment";

type Props = { id: string; variant?: "owner" | "admin" };

const EditEquipment = ({ id, variant = "owner" }: Props) => {
  const isAdmin = variant === "admin";
  // Owner শুধু নিজেরটা পাবে; Admin যেকোনোটা
  const endpoint = isAdmin ? `/api/equipment/${id}` : `/api/equipment/my/${id}`;
  const backHref = isAdmin
    ? "/dashboard/admin/all-equipment"
    : "/dashboard/owner/my-equipment";

  const [equipment, setEquipment] = useState<EquipmentDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    apiFetch<{ data: EquipmentDetails }>(endpoint)
      .then((res) => {
        if (active) setEquipment(res.data);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof ApiError && err.status === 404
            ? "Equipment not found, or you don't have access to it."
            : "Failed to load equipment. Please try again."
        );
      });

    return () => {
      active = false;
    };
  }, [endpoint]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-teal-900/10 bg-card px-4 py-14 text-center dark:border-white/10">
        <p className="text-sm font-medium">{error}</p>
        <Link
          href={backHref}
          className="text-sm font-semibold text-teal-800 hover:underline dark:text-emerald-400"
        >
          {isAdmin ? "Back to All Equipment" : "Back to My Equipment"}
        </Link>
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="space-y-4 rounded-xl border border-teal-900/10 bg-card p-6 dark:border-white/10">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-10 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  }

  return (
    <EquipmentForm key={equipment.id} equipment={equipment} variant={variant} />
  );
};

export default EditEquipment;