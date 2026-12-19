"use client";

import { useState } from "react";
import { CalendarCheck, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApiError, apiFetch } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import { calculateRental, getTodayInDhaka } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { EquipmentDetails, RentalType } from "@/types/equipment";
import { useEffect } from "react";

const UNIT_LABEL: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

const PHONE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;

const inputClass =
  "h-9.5 rounded-lg border-slate-200 bg-slate-50/50 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const textareaClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

type FormState = {
  startDate: string;
  endDate: string;
  quantity: string;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
};

const INITIAL_FORM: FormState = {
  startDate: "",
  endDate: "",
  quantity: "1",
  contactNumber: "",
  deliveryAddress: "",
  notes: "",
};

type Availability = { stock: number; reserved: number; available: number };

const BookEquipment = ({ equipment }: { equipment: EquipmentDetails }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [availability, setAvailability] = useState<Availability | null>(null);
  const [checking, setChecking] = useState(false);

  const rangeReady =
    Boolean(form.startDate) &&
    Boolean(form.endDate) &&
    form.endDate >= form.startDate;

  useEffect(() => {
    if (!open || !rangeReady) return;

    let active = true;
    const timer = setTimeout(() => {
      setChecking(true);
      apiFetch<{ data: Availability }>(
        `/api/equipment/${equipment.id}/availability?startDate=${form.startDate}&endDate=${form.endDate}`
      )
        .then((res) => {
          if (active) setAvailability(res.data);
        })
        .catch(() => {
          if (active) setAvailability(null);
        })
        .finally(() => {
          if (active) setChecking(false);
        });
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, rangeReady, form.startDate, form.endDate, equipment.id]);

  const rangeAvailability = rangeReady ? availability : null;
  const maxQty = rangeAvailability
    ? rangeAvailability.available
    : equipment.availableQuantity;

  const today = getTodayInDhaka();
  const available = equipment.availableQuantity > 0;

  const quantity = Number(form.quantity);
  const estimate = calculateRental({
    startDate: form.startDate,
    endDate: form.endDate,
    rentalType: equipment.rentalType,
    rentalPrice: equipment.rentalPrice,
    quantity,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      // শুরুর তারিখ বদলে শেষের তারিখের আগে গেলে শেষের তারিখ মিলিয়ে দিই
      if (name === "startDate" && next.endDate && next.endDate < value) {
        next.endDate = value;
      }
      return next;
    });
  };

  const validate = (): string | null => {
    if (!form.startDate) return "Please select a rental start date.";
    if (!form.endDate) return "Please select a rental end date.";
    if (form.startDate < today) return "Start date cannot be in the past.";
    if (form.endDate < form.startDate) {
      return "End date cannot be before the start date.";
    }
    if (rangeAvailability && rangeAvailability.available < 1) {
      return "No units are available for the selected dates. Please choose different dates.";
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxQty) {
      return `Quantity must be between 1 and ${maxQty}.`;
    }
    if (!PHONE_REGEX.test(form.contactNumber.replace(/[\s-]/g, ""))) {
      return "Enter a valid Bangladeshi mobile number (e.g. 01712345678).";
    }
    if (form.deliveryAddress.trim().length < 5) {
      return "Please enter your delivery address.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const problem = validate();
    if (problem) {
      toast.error(problem);
      return;
    }

    setIsSubmitting(true);
    let redirecting = false;

    try {
      // ১. booking তৈরি (pending)
      const booking = await apiFetch<{ data: { id: string } }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          equipmentId: equipment.id,
          startDate: form.startDate,
          endDate: form.endDate,
          quantity,
          contactNumber: form.contactNumber,
          deliveryAddress: form.deliveryAddress,
          notes: form.notes,
        }),
      });

      // ২. Stripe Checkout session তৈরি করে সেখানে পাঠানো
      const checkout = await apiFetch<{ url: string }>(
        "/api/payments/checkout-session",
        {
          method: "POST",
          body: JSON.stringify({ bookingId: booking.data.id }),
        }
      );

      redirecting = true;
      toast.info("Redirecting to secure payment...");
      window.location.assign(checkout.url);
    } catch (err) {
      if (err instanceof ApiError && err.errors?.length) {
        toast.error(err.errors[0]);
      } else {
        toast.error(
          err instanceof Error ? err.message : "Failed to start the booking."
        );
      }
    } finally {
      // redirect চলাকালীন বাটন "loading" থাকুক
      if (!redirecting) setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={!available}
        className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 dark:from-teal-700 dark:to-emerald-600"
      >
        <CalendarCheck className="h-4 w-4" />
        {available ? "Book Now" : "Currently Unavailable"}
      </button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!isSubmitting) setOpen(next);
        }}
      >
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book {equipment.name}</DialogTitle>
            <DialogDescription>
              Choose your rental period and delivery details. Availability is
              checked when you confirm.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="startDate" className="text-xs sm:text-sm">
                  Rental Start Date
                </Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  min={today}
                  value={form.startDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="endDate" className="text-xs sm:text-sm">
                  Rental End Date
                </Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type="date"
                  min={form.startDate || today}
                  value={form.endDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              {rangeReady && (
                <p
                  className={cn(
                    "text-xs font-medium",
                    checking || !rangeAvailability
                      ? "text-muted-foreground"
                      : rangeAvailability.available > 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                  )}
                >
                  {checking
                    ? "Checking availability..."
                    : rangeAvailability
                      ? `${rangeAvailability.available} of ${rangeAvailability.stock} unit(s) available for these dates`
                      : ""}
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="quantity" className="text-xs sm:text-sm">
                  Required Quantity (max {maxQty})
                </Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={Math.max(1, maxQty)}
                  step={1}
                  value={form.quantity}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contactNumber" className="text-xs sm:text-sm">
                  Contact Number
                </Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="01712345678"
                  value={form.contactNumber}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="deliveryAddress" className="text-xs sm:text-sm">
                Delivery Address
              </Label>
              <textarea
                id="deliveryAddress"
                name="deliveryAddress"
                rows={2}
                value={form.deliveryAddress}
                onChange={handleChange}
                placeholder="House, road, area, city"
                className={textareaClass}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes" className="text-xs sm:text-sm">
                Additional Notes (optional)
              </Label>
              <textarea
                id="notes"
                name="notes"
                rows={2}
                value={form.notes}
                onChange={handleChange}
                placeholder="Preferred delivery time, special requests..."
                className={textareaClass}
              />
            </div>

            {/* আনুমানিক দাম */}
            <div
              className={cn(
                "rounded-lg border px-4 py-3 text-sm",
                estimate
                  ? "border-green-600/25 bg-emerald-500/5 dark:border-emerald-400/20"
                  : "border-slate-200 bg-slate-50/70 text-muted-foreground dark:border-white/10 dark:bg-white/[0.03]"
              )}
            >
              {estimate ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>
                      {formatCurrency(equipment.rentalPrice)} × {estimate.units}{" "}
                      {UNIT_LABEL[equipment.rentalType]}
                      {estimate.units > 1 ? "s" : ""} × {quantity}
                    </span>
                    <span>{estimate.days} day(s)</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-teal-900/10 pt-1.5 dark:border-white/10">
                    <span className="font-medium">Estimated total</span>
                    <span className="text-lg font-bold tabular-nums text-teal-900 dark:text-emerald-300">
                      {formatCurrency(estimate.total)}
                    </span>
                  </div>
                </div>
              ) : (
                <p>Select dates and quantity to see the estimated total.</p>
              )}
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 dark:from-teal-700 dark:to-emerald-600"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm & Pay"
                )}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BookEquipment;