import { PackageSearch } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { StaffRental } from "@/types/rental";

export const CustomerCell = ({ rental }: { rental: StaffRental }) => (
  <div className="max-w-[220px] space-y-0.5">
    <p className="truncate text-sm font-medium">{rental.customerName}</p>
    <p className="truncate text-xs text-muted-foreground">
      {rental.customerEmail}
    </p>
    <p className="text-xs text-muted-foreground">{rental.contactNumber}</p>
    <p
      className="line-clamp-1 text-xs text-muted-foreground"
      title={rental.deliveryAddress}
    >
      {rental.deliveryAddress}
    </p>
  </div>
);

export const OwnerCell = ({ rental }: { rental: StaffRental }) => (
  <div className="max-w-[200px] space-y-0.5">
    <p className="truncate text-sm font-medium">{rental.ownerName}</p>
    <p className="truncate text-xs text-muted-foreground">
      {rental.ownerEmail}
    </p>
  </div>
);

export const EquipmentCell = ({ rental }: { rental: StaffRental }) => (
  <div className="flex items-center gap-3">
    {rental.equipmentImage ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={rental.equipmentImage}
        alt=""
        className="h-10 w-10 shrink-0 rounded-lg object-cover"
      />
    ) : (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
        <PackageSearch className="h-5 w-5" />
      </div>
    )}
    <p className="line-clamp-2 max-w-[200px] text-sm font-medium">
      {rental.equipmentName}
    </p>
  </div>
);

export const DurationCell = ({ rental }: { rental: StaffRental }) => (
  <div className="whitespace-nowrap">
    <p className="text-sm">
      {formatDate(rental.startDate)} – {formatDate(rental.endDate)}
    </p>
    <p className="text-xs text-muted-foreground">{rental.days} day(s)</p>
  </div>
);