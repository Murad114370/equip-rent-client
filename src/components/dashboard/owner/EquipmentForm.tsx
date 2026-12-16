"use client";


import { useRouter } from "next/navigation";
import { Loader2, PlusCircle, Save, Upload, X } from "lucide-react";
import { EquipmentStatusBadge } from "@/components/dashboard/shared/EquipmentStatusBadge";
import type { EquipmentDetails } from "@/types/equipment";
import { useState } from "react";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { ApiError, apiFetch } from "@/lib/api";
import { uploadToImgbb } from "@/lib/imgbb";
import { cn } from "@/lib/utils";
import {
  CATEGORIES,
  CONDITIONS,
  RENTAL_TYPES,
} from "@/constants/equipment";

type FormState = {
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: string;
  rentalType: string;
  availableQuantity: string;
  condition: string;
  brand: string;
  model: string;
  image: string;
  terms: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  description: "",
  category: "",
  location: "",
  rentalPrice: "",
  rentalType: "Daily",
  availableQuantity: "1",
  condition: "Good",
  brand: "",
  model: "",
  image: "",
  terms: "",
};


const toFormState = (e: EquipmentDetails): FormState => ({
  name: e.name,
  description: e.description,
  category: e.category,
  location: e.location,
  rentalPrice: String(e.rentalPrice),
  rentalType: e.rentalType,
  availableQuantity: String(e.availableQuantity),
  condition: e.condition,
  brand: e.brand,
  model: e.model,
  image: e.image ?? "",
  terms: e.terms,
});

const inputClass =
  "h-9.5 rounded-lg border-slate-200 bg-slate-50/50 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const nativeFieldClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const validate = (f: FormState): string | null => {
  if (f.name.trim().length < 3) return "Equipment name must be at least 3 characters.";
  if (!f.category) return "Please select a category.";
  if (f.location.trim().length < 2) return "Please enter the location.";
  const price = Number(f.rentalPrice);
  if (!Number.isFinite(price) || price <= 0) return "Rental price must be greater than 0.";
  const qty = Number(f.availableQuantity);
  if (!Number.isInteger(qty) || qty < 1) return "Quantity must be a whole number of at least 1.";
  if (!f.brand.trim()) return "Please enter the brand.";
  if (!f.model.trim()) return "Please enter the model.";
  if (f.description.trim().length < 20) return "Description must be at least 20 characters.";
  if (f.terms.trim().length < 10) return "Rental terms must be at least 10 characters.";
  if (!f.image) return "Please upload an equipment image.";
  return null;
};

const Field = ({
  label,
  htmlFor,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <div className={cn("space-y-1.5", className)}>
    <Label
      htmlFor={htmlFor}
      className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
    >
      {label}
    </Label>
    {children}
  </div>
);

const EquipmentForm = ({
  equipment,
  variant = "owner",
}: {
  equipment?: EquipmentDetails;
  variant?: "owner" | "admin";
}) => {
  const router = useRouter();
  const isAdmin = variant === "admin";
  const isEdit = Boolean(equipment);

  const { data: session } = authClient.useSession();
  const [form, setForm] = useState<FormState>(
    equipment ? toFormState(equipment) : INITIAL_FORM
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadToImgbb(file);
      setForm((prev) => ({ ...prev, image: url }));
      toast.success("Image uploaded to ImgBB!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const problem = validate(form);
    if (problem) {
      toast.error(problem);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = JSON.stringify({
        ...form,
        rentalPrice: Number(form.rentalPrice),
        availableQuantity: Number(form.availableQuantity),
      });

      if (isEdit && equipment) {
        await apiFetch(
          isAdmin
            ? `/api/admin/equipment/${equipment.id}`
            : `/api/equipment/${equipment.id}`,
          { method: "PUT", body: payload }
        );
        toast.success("Equipment updated successfully!");
        router.push(
          isAdmin
            ? "/dashboard/admin/all-equipment"
            : "/dashboard/owner/my-equipment"
        );
        router.refresh();
      } else {
        await apiFetch("/api/equipment", { method: "POST", body: payload });
        toast.success(
          "Equipment submitted! It will be listed after admin approval."
        );
        setForm(INITIAL_FORM);
      }
    } catch (error) {
      if (error instanceof ApiError && error.errors?.length) {
        toast.error(error.errors[0]);
      } else {
        toast.error(
          error instanceof Error ? error.message : "Failed to add equipment."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

   const ownerName = equipment?.owner.name ?? session?.user?.name ?? "...";
  const ownerEmail = equipment?.owner.email ?? session?.user?.email ?? "...";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-xl border border-teal-900/10 bg-card p-4 sm:p-6 dark:border-white/10"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Equipment Name" htmlFor="name">
          <Input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Sony A7 III Camera Kit"
            className={inputClass}
          />
        </Field>

        <Field label="Category" htmlFor="category">
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={cn(nativeFieldClass, "h-9.5")}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Location" htmlFor="location">
          <Input
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Agrabad, Chattogram"
            className={inputClass}
          />
        </Field>

        <Field label="Rental Price (৳)" htmlFor="rentalPrice">
          <Input
            id="rentalPrice"
            name="rentalPrice"
            type="number"
            min="1"
            value={form.rentalPrice}
            onChange={handleChange}
            placeholder="4500"
            className={inputClass}
          />
        </Field>

        <Field label="Rental Type" htmlFor="rentalType">
          <select
            id="rentalType"
            name="rentalType"
            value={form.rentalType}
            onChange={handleChange}
            className={cn(nativeFieldClass, "h-9.5")}
          >
            {RENTAL_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Available Quantity" htmlFor="availableQuantity">
          <Input
            id="availableQuantity"
            name="availableQuantity"
            type="number"
            min="1"
            step="1"
            value={form.availableQuantity}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <Field label="Equipment Condition" htmlFor="condition">
          <select
            id="condition"
            name="condition"
            value={form.condition}
            onChange={handleChange}
            className={cn(nativeFieldClass, "h-9.5")}
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Brand" htmlFor="brand">
          <Input
            id="brand"
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="e.g. Sony"
            className={inputClass}
          />
        </Field>

        <Field label="Model" htmlFor="model">
          <Input
            id="model"
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="e.g. ILCE-7M3"
            className={inputClass}
          />
        </Field>

        {/* Image upload */}
        <Field label="Equipment Image (ImgBB)" htmlFor="image-upload">
          {form.image ? (
            <div className="relative h-32 w-full overflow-hidden rounded-lg border border-green-600/30 dark:border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.image}
                alt="Equipment preview"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, image: "" }))}
                aria-label="Remove image"
                className="absolute top-2 right-2 rounded-full bg-slate-900/70 p-1 text-white transition-colors hover:bg-slate-900"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="image-upload"
              className={cn(
                "flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 text-sm text-slate-500 transition-colors hover:border-green-600/50 hover:text-teal-900 dark:border-white/15 dark:bg-[#1E293B]/40 dark:text-slate-400 dark:hover:text-emerald-300",
                isUploading && "pointer-events-none opacity-60"
              )}
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  Click to upload (max 5MB)
                </>
              )}
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
            </label>
          )}
        </Field>

        <Field label="Description" htmlFor="description" className="md:col-span-2">
          <textarea
            id="description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the equipment, what is included, and ideal use cases."
            className={cn(nativeFieldClass, "py-2")}
          />
        </Field>

        <Field
          label="Rental Terms and Conditions"
          htmlFor="terms"
          className="md:col-span-2"
        >
          <textarea
            id="terms"
            name="terms"
            rows={4}
            value={form.terms}
            onChange={handleChange}
            placeholder="e.g. NID copy required, late return charges, security deposit."
            className={cn(nativeFieldClass, "py-2")}
          />
        </Field>
      </div>

      {/* Read-only owner info and status */}
      <div className="grid gap-3 rounded-lg border border-teal-900/10 bg-slate-50/70 p-3 text-sm sm:grid-cols-3 dark:border-white/10 dark:bg-white/[0.03]">
        <div>
          <p className="text-xs text-muted-foreground">Owner</p>
          <p className="truncate font-medium">{ownerName}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Owner Email</p>
          <p className="truncate font-medium">{ownerEmail}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Status</p>
          <EquipmentStatusBadge status={equipment?.status ?? "pending"} />
        </div>

        {equipment?.status === "rejected" && !isAdmin && (
          <p className="text-sm text-amber-700 dark:text-amber-300">
            This listing was rejected. Saving your changes will resubmit it for admin
            approval.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || isUploading}
        className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 transition-all hover:opacity-95 disabled:pointer-events-none disabled:opacity-50 sm:w-auto dark:from-teal-700 dark:to-emerald-600"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {isEdit ? "Saving..." : "Submitting..."}
          </>
        ) : (
          <>
            {isEdit ? (
              <Save className="mr-2 h-4 w-4" />
            ) : (
              <PlusCircle className="mr-2 h-4 w-4" />
            )}
            {isEdit ? "Save Changes" : "Add Equipment"}
          </>
        )}
      </button>
    </form>
  );
};

export default EquipmentForm;