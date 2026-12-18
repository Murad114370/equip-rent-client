import type { RentalType } from "@/types/equipment";

const DAY_MS = 24 * 60 * 60 * 1000;

// বাংলাদেশের আজকের তারিখ (YYYY-MM-DD)
export const getTodayInDhaka = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

type Input = {
  startDate: string;
  endDate: string;
  rentalType: RentalType;
  rentalPrice: number;
  quantity: number;
};

export function calculateRental({
  startDate,
  endDate,
  rentalType,
  rentalPrice,
  quantity,
}: Input) {
  const start = Date.parse(`${startDate}T00:00:00Z`);
  const end = Date.parse(`${endDate}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null;
  if (!Number.isInteger(quantity) || quantity < 1) return null;

  const days = Math.max(1, Math.round((end - start) / DAY_MS));

  let units = days;
  if (rentalType === "Weekly") units = Math.ceil(days / 7);
  if (rentalType === "Monthly") units = Math.ceil(days / 30);

  return { days, units, total: rentalPrice * units * quantity };
}