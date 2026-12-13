"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { toast } from "react-toastify";
import {
  Cog,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  Wrench,
  Briefcase,
  Check,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { authClient, signUp } from "@/lib/auth-client";

type AccountRole = "customer" | "owner";

const HERO_EQUIPMENT_IMAGE = "/images/warehouse-equipment.webp";

const validatePassword = (password: string): string | null => {
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  return null;
};

const RentWordmark = () => (
  <span className="inline-flex shrink-0 items-center whitespace-nowrap font-serif text-[21px] font-bold tracking-tight text-white">
    <span>Equip</span>
    <motion.span
      animate={{
        scale: [1, 1.05, 1],
        y: [0, -1, 0],
        filter: [
          "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
          "drop-shadow(0 0 10px rgba(16, 185, 129, 0.55)) brightness(1.18)",
          "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
        ],
      }}
      transition={{
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="ml-0.5 inline-block origin-center bg-gradient-to-r from-teal-200 to-emerald-300 bg-clip-text font-bold text-transparent"
    >
      Rent
    </motion.span>
  </span>
);

const MobileRentWordmark = () => (
  <span className="inline-flex shrink-0 items-center whitespace-nowrap font-serif text-[19px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
    <span>Equip</span>
    <motion.span
      animate={{
        scale: [1, 1.05, 1],
        y: [0, -1, 0],
        filter: [
          "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
          "drop-shadow(0 0 10px rgba(16, 185, 129, 0.55)) brightness(1.18)",
          "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
        ],
      }}
      transition={{
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="ml-0.5 inline-block origin-center bg-gradient-to-r from-teal-900 to-green-600 bg-clip-text font-bold text-transparent dark:from-teal-300 dark:to-emerald-400"
    >
      Rent
    </motion.span>
  </span>
);

const SignUpClient = () => {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AccountRole>("customer");
  const [photo, setPhoto] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;

  const passwordRules = [
    { label: "Uppercase (A-Z)", met: hasUppercase },
    { label: "Lowercase (a-z)", met: hasLowercase },
    { label: "6+ characters", met: hasMinLength },
  ];

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be under 5MB.");
      e.target.value = "";
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!apiKey) {
      toast.error(
        "ImgBB API key is missing. Paste a direct image URL or set NEXT_PUBLIC_IMGBB_API_KEY."
      );
      e.target.value = "";
      return;
    }

    setIsUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      const uploadedUrl = data?.data?.display_url || data?.data?.url;

      if (response.ok && data?.success && uploadedUrl) {
        setPhoto(uploadedUrl);
        toast.success("Photo uploaded to ImgBB!");
      } else {
        toast.error(data?.error?.message || "Failed to upload image to ImgBB.");
      }
    } catch {
      toast.error("Image upload error. Please try again or paste a direct URL.");
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill in your name, email, and password.");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      toast.error(passwordError);
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photo.trim() || undefined,
        role,
      } as Parameters<typeof signUp.email>[0] & { role: AccountRole });

      if (error) {
        const isAlreadyExists =
          error.code === "USER_ALREADY_EXISTS" ||
          error.message?.toLowerCase().includes("already exists") ||
          error.status === 422;

        toast.error(
          isAlreadyExists
            ? "An account with this email already exists. Please log in."
            : error.message || "Registration failed. Please try again."
        );
        return;
      }

      if (data) {
        toast.success(
          <div>
            <p className="font-semibold">
              Hello {data.user?.name || name}, Account created.
            </p>
            <p className="text-xs">Registration successful!</p>
          </div>
        );
        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 600);
      }
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google sign-up failed. Please try again.");
        setIsGoogleLoading(false);
      }
    } catch {
      toast.error("Google sign-up failed to start. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-teal-900/5 via-white to-green-600/5 px-4 py-7 sm:px-6 lg:px-8 dark:from-[#0B0F17] dark:via-[#0E1420] dark:to-[#0B0F17]">
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-900/15 to-green-600/15 blur-3xl dark:from-teal-500/10 dark:to-emerald-500/10"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-2xl border border-teal-900/15 bg-white shadow-[0_20px_50px_rgba(19,78,74,0.10)] lg:grid-cols-12 dark:border-white/10 dark:bg-[#111827] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        >
          {/* Left Showcase & Visual Panel */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-green-700 p-7 text-white lg:col-span-5 lg:flex dark:border-r dark:border-white/10 dark:from-[#0E241B] dark:via-[#0B1B14] dark:to-[#07110D]">
            {/* Top Brand + Value Copy */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-green-300 backdrop-blur-xs">
                  <Cog className="h-5 w-5 animate-spin [animation-duration:10s]" />
                </div>
                <RentWordmark />
              </Link>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-green-100 ring-1 ring-green-300/30">
                  <ShieldCheck className="h-3 w-3 text-green-300" />
                  Trusted Equipment Network
                </span>
                <h1 className="text-xl font-bold leading-snug tracking-tight text-white xl:text-2xl">
                  Power every project—rent verified gear or monetize your fleet.
                </h1>
                <p className="text-xs leading-relaxed text-teal-50/85">
                  Book job-ready machinery at transparent daily rates, or turn
                  idle equipment into steady rental income.
                </p>
              </div>
            </div>

            {/* Middle Equipment Showcase */}
            <div className="my-4 overflow-hidden rounded-xl border border-white/15 bg-slate-950/30 shadow-lg">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={HERO_EQUIPMENT_IMAGE}
                  alt="Warehouse with rental equipment ready for pickup and delivery"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 0px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Owner earning chip */}
                <div className="absolute top-3 right-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-slate-900 shadow-md backdrop-blur-xs">
                  <p className="text-[10px] font-medium text-slate-500">
                    Owner earning this month
                  </p>
                  <p className="text-xs font-bold text-teal-900">৳48,500</p>
                </div>

                <div className="absolute right-3 bottom-2.5 left-3 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-semibold leading-tight">
                      Heavy Machinery &amp; Pro Tools
                    </p>
                    <p className="text-[11px] text-teal-100/80">
                      Excavators • Generators • Power Gear
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-emerald-500/25 px-2 py-0.5 text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-300/30 backdrop-blur-xs">
                    24/7 Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Aligned Trust Points */}
            <ul className="space-y-2 border-t border-white/15 pt-4 text-xs text-teal-50/90">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-300" />
                <span>Inspected, job-ready equipment from verified owners</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-300" />
                <span>Transparent daily &amp; weekly rental pricing</span>
              </li>
            </ul>
          </div>

          {/* Right Compact Registration Form */}
          <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7">
            <div className="mx-auto w-full max-w-lg space-y-3.5">
              {/* Mobile Brand Header */}
              <div className="flex items-center gap-2 lg:hidden">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900 to-green-600 text-white">
                  <Cog className="h-4 w-4" />
                </div>
                <MobileRentWordmark />
              </div>

              <div className="space-y-0.5">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                  Create your account
                </h2>
                <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                  Start renting or managing equipment in just a few steps
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <Label
                      htmlFor="name"
                      className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
                    >
                      Name
                    </Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label
                      htmlFor="email"
                      className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
                    >
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Role Selection */}
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                    Select Role
                  </Label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRole("customer")}
                      className={cn(
                        "flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-all sm:text-sm",
                        role === "customer"
                          ? "border-green-600 bg-emerald-50 text-teal-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-50/50 text-slate-600 hover:border-green-600/40 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-400 dark:hover:border-white/20"
                      )}
                    >
                      <Wrench className="h-3.5 w-3.5 shrink-0" />
                      <span>Customer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole("owner")}
                      className={cn(
                        "flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-all sm:text-sm",
                        role === "owner"
                          ? "border-green-600 bg-emerald-50 text-teal-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-50/50 text-slate-600 hover:border-green-600/40 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-400 dark:hover:border-white/20"
                      )}
                    >
                      <Briefcase className="h-3.5 w-3.5 shrink-0" />
                      <span>Owner</span>
                    </button>
                  </div>
                </div>

                {/* Photo (URL or ImgBB) */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Label
                      htmlFor="photo"
                      className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
                    >
                      Photo (URL or ImgBB)
                    </Label>
                    <label
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-teal-800 hover:text-green-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300",
                        isUploadingPhoto && "pointer-events-none opacity-60"
                      )}
                    >
                      {isUploadingPhoto ? (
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
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <ImageIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="photo"
                        name="photo"
                        type="url"
                        value={photo}
                        onChange={(e) => setPhoto(e.target.value)}
                        placeholder="https://i.ibb.co/your-photo.jpg"
                        className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                      />
                    </div>

                    {photo.trim() && (
                      <img
                        src={photo}
                        alt="Preview"
                        className="h-9 w-9 shrink-0 rounded-lg border border-green-600/30 object-cover dark:border-white/10"
                      />
                    )}
                  </div>
                </div>

                {/* Password + Compact Requirements */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pr-9 pl-9 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {passwordRules.map((rule) => (
                      <span
                        key={rule.label}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] transition-colors",
                          rule.met
                            ? "border-emerald-500/40 bg-emerald-500/10 font-medium text-teal-900 dark:text-emerald-300"
                            : "border-slate-200 bg-slate-50/70 text-slate-500 dark:border-white/10 dark:bg-[#1E293B]/40 dark:text-slate-400"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-3 w-3",
                            rule.met ? "opacity-100" : "opacity-35"
                          )}
                        />
                        {rule.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || isUploadingPhoto || isGoogleLoading}
                  className="mt-1 inline-flex h-9.5 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 transition-all hover:opacity-95 disabled:pointer-events-none disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      <span>Register</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-slate-200 dark:border-white/10" />
                <span className="bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 dark:bg-[#111827]">
                  Or continue with
                </span>
                <div className="w-full border-t border-slate-200 dark:border-white/10" />
              </div>

              {/* Google Social Sign-Up Button (Defaults to Customer role) */}
              <button
                type="button"
                disabled={isGoogleLoading || isLoading || isUploadingPhoto}
                onClick={handleGoogleSignUp}
                className="inline-flex h-9.5 w-full cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50 px-4 text-sm font-medium text-slate-700 transition-all hover:border-green-600/40 hover:bg-gradient-to-r hover:from-teal-900/5 hover:to-green-600/10 hover:text-teal-900 disabled:pointer-events-none disabled:opacity-50 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-200 dark:hover:bg-[#1E293B] dark:hover:text-white"
              >
                {isGoogleLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600 dark:text-emerald-400" />
                    Connecting to Google...
                  </>
                ) : (
                  <>
                    <svg
                      className="mr-2 h-4 w-4"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.77 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.91 6.16-4.91Z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.86 3c2.26-2.09 3.56-5.17 3.56-8.82Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L2.18 7.07C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-1.08.72-2.45 1.16-3.42 1.16-2.86 0-5.29-1.93-6.16-4.53l-3.66 2.84C3.99 20.53 7.7 23 12 23Z"
                      />
                    </svg>
                    Continue with Google
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="font-semibold text-teal-800 hover:text-green-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default SignUpClient;