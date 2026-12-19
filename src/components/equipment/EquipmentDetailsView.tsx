"use client";

import BookEquipment from "./BookEquipment";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    BadgeCheck,
    Boxes,
    CalendarClock,
    FileText,
    Info,
    MapPin,
    PackageSearch,
    Tag,
    Wrench,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ApiError, apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EquipmentStatusBadge } from "@/components/dashboard/shared/EquipmentStatusBadge";
import type { EquipmentDetails, RentalType } from "@/types/equipment";
import { authClient } from "@/lib/auth-client";
import FavoriteButton from "./FavoriteButton";

const PRICE_UNIT: Record<RentalType, string> = {
    Daily: "day",
    Weekly: "week",
    Monthly: "month",
};

const cardClass =
    "rounded-2xl border border-teal-900/10 bg-card p-5 shadow-sm sm:p-6 dark:border-white/10";

const DetailsSkeleton = () => (
    <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
            <div className="aspect-[16/10] animate-pulse rounded-2xl bg-slate-100 dark:bg-white/[0.06]" />
            <div className="h-8 w-2/3 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]" />
            <div className="h-32 animate-pulse rounded-2xl bg-slate-100 dark:bg-white/[0.06]" />
        </div>
        <div className="space-y-6">
            <div className="h-56 animate-pulse rounded-2xl bg-slate-100 dark:bg-white/[0.06]" />
            <div className="h-36 animate-pulse rounded-2xl bg-slate-100 dark:bg-white/[0.06]" />
        </div>
    </div>
);

const EquipmentDetailsView = ({ id }: { id: string }) => {
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const isCustomer =
        (session?.user as { role?: string } | undefined)?.role === "customer";
    const [equipment, setEquipment] = useState<EquipmentDetails | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        apiFetch<{ data: EquipmentDetails }>(`/api/equipment/${id}`)
            .then((res) => {
                if (active) setEquipment(res.data);
            })
            .catch((err) => {
                if (!active) return;
                setError(
                    err instanceof ApiError && err.status === 404
                        ? "This equipment could not be found, or it is not available right now."
                        : "Failed to load equipment details. Please try again."
                );
            });

        return () => {
            active = false;
        };
    }, [id]);

    const handleBack = () => {
        if (window.history.length > 1) router.back();
        else router.push("/");
    };

    const backButton = (
        <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-teal-900 dark:text-slate-400 dark:hover:text-emerald-300"
        >
            <ArrowLeft className="h-4 w-4" />
            Back
        </button>
    );

    if (error) {
        return (
            <div className="space-y-6">
                {backButton}
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-teal-900/10 bg-card px-4 py-20 text-center dark:border-white/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                        <PackageSearch className="h-6 w-6" />
                    </div>
                    <p className="max-w-md text-sm font-medium">{error}</p>
                </div>
            </div>
        );
    }

    if (!equipment) {
        return (
            <div className="space-y-6">
                {backButton}
                <DetailsSkeleton />
            </div>
        );
    }

    const available = equipment.availableQuantity > 0;
    const stock = equipment.availability?.stock ?? equipment.availableQuantity;
    const freeUnits =
        equipment.availability?.available ?? equipment.availableQuantity;
    const reservedUnits = equipment.availability?.reserved ?? 0;

    const specs = [
        { icon: MapPin, label: "Location", value: equipment.location },
        { icon: CalendarClock, label: "Rental Type", value: equipment.rentalType },
        {
            icon: Boxes,
            label: "Available Quantity",
            value: String(freeUnits),
        },
        { icon: Tag, label: "Brand", value: equipment.brand || "—" },
        { icon: Wrench, label: "Model", value: equipment.model || "—" },
        { icon: BadgeCheck, label: "Condition", value: equipment.condition },
    ];

    return (
        <div className="space-y-6">
            {backButton}

            {/* মালিক/Admin pending বা rejected listing দেখলে সতর্কবার্তা */}
            {equipment.status !== "approved" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>
                        This listing is <strong>{equipment.status}</strong> and is not
                        visible to customers. Only you and admins can see this page.
                    </p>
                </div>
            )}

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Left: main content */}
                <div className="space-y-6 lg:col-span-2">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-teal-900/10 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
                        {equipment.image ? (
                            <Image
                                src={equipment.image}
                                alt={equipment.name}
                                fill
                                priority
                                sizes="(min-width: 1024px) 66vw, 100vw"
                                className="object-cover object-center"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                                <PackageSearch className="h-14 w-14" />
                            </div>
                        )}
                    </div>

                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-green-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-teal-900 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                                {equipment.category}
                            </span>
                            {equipment.status !== "approved" && (
                                <EquipmentStatusBadge status={equipment.status} />
                            )}
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                            {equipment.name}
                        </h1>
                    </div>

                    {/* Specs */}
                    <div className={cardClass}>
                        <h2 className="mb-4 text-base font-semibold">Equipment Details</h2>
                        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {specs.map(({ icon: Icon, label, value }) => (
                                <div key={label} className="flex items-start gap-3">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                                        <Icon className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0">
                                        <dt className="text-xs text-muted-foreground">{label}</dt>
                                        <dd className="truncate text-sm font-medium">{value}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Description */}
                    <div className={cardClass}>
                        <h2 className="mb-3 text-base font-semibold">Description</h2>
                        <p className="text-sm leading-relaxed whitespace-pre-line text-slate-600 dark:text-slate-400">
                            {equipment.description}
                        </p>
                    </div>

                    {/* Terms */}
                    <div className={cardClass}>
                        <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
                            <FileText className="h-4 w-4 text-green-700 dark:text-emerald-400" />
                            Rental Terms and Conditions
                        </h2>
                        <p className="text-sm leading-relaxed whitespace-pre-line text-slate-600 dark:text-slate-400">
                            {equipment.terms}
                        </p>
                    </div>
                </div>

                {/* Right: summary + owner */}
                <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                    <div className={cardClass}>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                            Rental price
                        </p>
                        <p className="mt-1 text-3xl font-bold tabular-nums text-teal-900 dark:text-emerald-300">
                            {formatCurrency(equipment.rentalPrice)}
                            <span className="text-sm font-medium text-muted-foreground">
                                {" "}
                                / {PRICE_UNIT[equipment.rentalType]}
                            </span>
                        </p>

                        <div className="mt-4 flex items-center justify-between rounded-lg border border-teal-900/10 bg-slate-50/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-white/[0.03]">
                            <span className="text-muted-foreground">Availability</span>
                            <span
                                className={cn(
                                    "inline-flex items-center gap-1.5 font-semibold",
                                    !available
                                        ? "text-slate-500 dark:text-slate-400"
                                        : freeUnits > 0
                                            ? "text-emerald-700 dark:text-emerald-400"
                                            : "text-amber-700 dark:text-amber-400"
                                )}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {!available
                                    ? "Unavailable"
                                    : freeUnits > 0
                                        ? `${freeUnits} of ${stock} available`
                                        : "All units reserved"}
                            </span>
                        </div>
                        {available && reservedUnits > 0 && (
                            <p className="mt-2 text-xs text-muted-foreground">
                                {reservedUnits} unit(s) reserved for upcoming dates. Pick your
                                dates when booking to see exact availability.
                            </p>
                        )}

                        {/* Add to Favorites ও Book Now পরের ধাপে এখানে বসবে */}
                        {isCustomer && equipment.status === "approved" && (
                            <div className="mt-4">
                                <FavoriteButton equipmentId={equipment.id} />
                            </div>
                        )}
                        {/* Book Now পরের ধাপে এখানে বসবে */}
                        {isCustomer && equipment.status === "approved" && (
                            <div className="mt-3">
                                <BookEquipment equipment={equipment} />
                            </div>
                        )}
                    </div>

                    <div className={cardClass}>
                        <h2 className="mb-4 text-base font-semibold">Equipment Owner</h2>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-11 w-11 shrink-0 border border-green-600/40 dark:border-emerald-400/30">
                                <AvatarImage
                                    src={equipment.owner.image ?? undefined}
                                    alt={equipment.owner.name}
                                />
                                <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-sm font-semibold text-white">
                                    {equipment.owner.name?.charAt(0).toUpperCase() || "O"}
                                </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    {equipment.owner.name}
                                </p>
                                <p className="truncate text-xs text-muted-foreground">
                                    {equipment.owner.email}
                                </p>
                            </div>
                        </div>
                        <p className="mt-4 border-t border-teal-900/10 pt-3 text-xs text-muted-foreground dark:border-white/10">
                            Listed on {formatDate(equipment.createdAt)}
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default EquipmentDetailsView;