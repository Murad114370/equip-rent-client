"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Mail,
  MapPin,
  Phone,
  Save,
  Upload,
  User as UserIcon,
} from "lucide-react";
import { toast } from "react-toastify";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { uploadToImgbb } from "@/lib/imgbb";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/roles";
import RoleBadge from "./RoleBadge";

type ProfileUser = {
  name: string;
  email: string;
  image: string;
  phone: string;
  address: string;
  role: Role;
  createdAt: string;
};

const PHONE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;

const inputClass =
  "h-9.5 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const ProfileForm = ({ user }: { user: ProfileUser }) => {
  const router = useRouter();

  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const isDirty =
    name !== user.name ||
    image !== user.image ||
    phone !== user.phone ||
    address !== user.address;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadToImgbb(file);
      setImage(url);
      toast.success("Photo uploaded! Save changes to apply it.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setIsUploading(false);
    }
  };

  const validate = (): string | null => {
    if (name.trim().length < 2) return "Name must be at least 2 characters.";
    if (image.trim() && !/^https?:\/\//i.test(image.trim())) {
      return "Profile image must be a valid image URL.";
    }
    if (phone.trim() && !PHONE_REGEX.test(phone.replace(/[\s-]/g, ""))) {
      return "Enter a valid Bangladeshi mobile number (e.g. 01712345678).";
    }
    if (address.trim().length > 300) {
      return "Address must be at most 300 characters.";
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

    setIsSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim(),
        phone: phone.replace(/[\s-]/g, ""),
        address: address.trim(),
      } as Parameters<typeof authClient.updateUser>[0]);

      if (error) {
        toast.error(error.message || "Failed to update your profile.");
        return;
      }

      toast.success("Profile updated successfully!");
      router.refresh();
    } catch {
      toast.error("Failed to update your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Summary card */}
      <div className="h-fit rounded-xl border border-teal-900/10 bg-card p-6 text-center dark:border-white/10">
        <Avatar className="mx-auto h-24 w-24 border-2 border-green-600/40 dark:border-emerald-400/30">
          <AvatarImage src={image || undefined} alt={name} />
          <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-3xl font-semibold text-white">
            {name.trim().charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
        <h2 className="mt-4 truncate text-lg font-semibold">
          {name.trim() || "Your name"}
        </h2>
        <p className="truncate text-sm text-muted-foreground">{user.email}</p>
        <div className="mt-3 flex justify-center">
          <RoleBadge role={user.role} />
        </div>
        <p className="mt-4 border-t border-teal-900/10 pt-3 text-xs text-muted-foreground dark:border-white/10">
          Member since {formatDate(user.createdAt)}
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-xl border border-teal-900/10 bg-card p-5 sm:p-6 lg:col-span-2 dark:border-white/10"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs sm:text-sm">
              Name
            </Label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs sm:text-sm">
              Email
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="email"
                value={user.email}
                readOnly
                disabled
                className={cn(inputClass, "cursor-not-allowed opacity-70")}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-xs sm:text-sm">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01712345678"
                autoComplete="tel"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="image" className="text-xs sm:text-sm">
                Profile Image
              </Label>
              <label
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-teal-800 hover:underline dark:text-emerald-400",
                  isUploading && "pointer-events-none opacity-60"
                )}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-3 w-3" />
                    Upload to ImgBB
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
            </div>
            <Input
              id="image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://i.ibb.co/your-photo.jpg"
              className={cn(inputClass, "pl-3")}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address" className="text-xs sm:text-sm">
            Address
          </Label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
            <textarea
              id="address"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House, road, area, city"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-2 pr-3 pl-9 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!isDirty || isSaving || isUploading}
          className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto dark:from-teal-700 dark:to-emerald-600"
        >
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;