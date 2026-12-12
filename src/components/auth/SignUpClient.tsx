"use client";

import React, { useState } from "react";
import Link from "next/link";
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
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { signUp } from "@/lib/auth-client";

type AccountRole = "customer" | "owner";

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
  <span className="inline-flex shrink-0 items-center whitespace-nowrap font-serif text-[22px] font-bold tracking-tight text-white">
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
  <span className="inline-flex shrink-0 items-center whitespace-nowrap font-serif text-[20px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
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
        password: password,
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

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-teal-900/5 via-white to-green-600/5 px-4 py-12 sm:px-6 lg:px-8 dark:from-[#0B0F17] dark:via-[#0E1420] dark:to-[#0B0F17]">
        {/* Subtle Ambient Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-900/15 to-green-600/15 blur-3xl dark:from-teal-500/10 dark:to-emerald-500/10"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-2xl border border-teal-900/15 bg-white shadow-[0_20px_50px_rgba(19,78,74,0.10)] lg:grid-cols-12 dark:border-white/10 dark:bg-[#111827] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        >
          {/* Left Brand & Value Panel (Desktop) */}
          <div className="relative hidden flex-col justify-between bg-gradient-to-br from-teal-900 to-green-600 p-10 text-white lg:col-span-5 lg:flex dark:border-r dark:border-white/10 dark:from-[#0e241b] dark:via-[#0b1b14] dark:to-[#07110d]">
            <div className="space-y-6">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-green-300 backdrop-blur-xs">
                  <Cog className="h-5 w-5 animate-spin [animation-duration:10s]" />
                </div>
                <RentWordmark />
              </Link>

              <div className="space-y-3 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-green-100 ring-1 ring-green-300/30">
                  <ShieldCheck className="h-3.5 w-3.5 text-green-300" />
                  Trusted Equipment Network
                </span>
                <h1 className="text-2xl font-bold leading-snug tracking-tight text-white xl:text-3xl">
                  Build faster with on-demand pro gear.
                </h1>
                <p className="text-sm leading-relaxed text-teal-50/85">
                  Access reliable tools, heavy machinery, and field equipment with
                  clear pricing and seamless scheduling.
                </p>
              </div>
            </div>

            <ul className="space-y-3.5 border-t border-white/15 pt-6 text-sm text-teal-50/90">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-300" />
                <span>Inspected, job-ready equipment</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-300" />
                <span>Upfront daily &amp; weekly rates</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-300" />
                <span>Simple booking &amp; return tracking</span>
              </li>
            </ul>
          </div>

          {/* Right Registration Form */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <div className="mx-auto w-full max-w-md space-y-6">
              {/* Mobile Brand Header */}
              <div className="flex items-center gap-2.5 lg:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white">
                  <Cog className="h-5 w-5" />
                </div>
                <MobileRentWordmark />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  Create your account
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Start renting or managing equipment in just a few steps
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Name
                  </Label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="h-10 rounded-lg border-slate-200 bg-slate-50/50 pl-10 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-10 rounded-lg border-slate-200 bg-slate-50/50 pl-10 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                    />
                  </div>
                </div>

                {/* Role Selection (customer / owner) */}
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    Select Role
                  </Label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRole("customer")}
                      className={cn(
                        "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-all sm:text-sm",
                        role === "customer"
                          ? "border-green-600 bg-emerald-50 text-teal-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-50/50 text-slate-600 hover:border-green-600/40 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-400 dark:hover:border-white/20"
                      )}
                    >
                      <Wrench className="h-4 w-4 shrink-0" />
                      <span>Customer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole("owner")}
                      className={cn(
                        "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-all sm:text-sm",
                        role === "owner"
                          ? "border-green-600 bg-emerald-50 text-teal-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-50/50 text-slate-600 hover:border-green-600/40 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-400 dark:hover:border-white/20"
                      )}
                    >
                      <Briefcase className="h-4 w-4 shrink-0" />
                      <span>Owner</span>
                    </button>
                  </div>
                </div>

                {/* Photo */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label
                      htmlFor="photo"
                      className="text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Photo (Direct URL or ImgBB)
                    </Label>
                    <label
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-teal-800 hover:text-green-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300",
                        isUploadingPhoto && "pointer-events-none opacity-60"
                      )}
                    >
                      {isUploadingPhoto ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="h-3.5 w-3.5" />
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

                  <div className="flex items-center gap-2.5">
                    <div className="relative flex-1">
                      <ImageIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400" />
                      <Input
                        id="photo"
                        name="photo"
                        type="url"
                        value={photo}
                        onChange={(e) => setPhoto(e.target.value)}
                        placeholder="https://i.ibb.co/your-photo.jpg"
                        className="h-10 rounded-lg border-slate-200 bg-slate-50/50 pl-10 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                      />
                    </div>

                    {photo.trim() && (
                      <img
                        src={photo}
                        alt="Preview"
                        className="h-10 w-10 shrink-0 rounded-lg border border-green-600/30 object-cover dark:border-white/10"
                      />
                    )}
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      className="h-10 rounded-lg border-slate-200 bg-slate-50/50 pr-10 pl-10 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Primary Gradient Register Button */}
                <button
                  type="submit"
                  disabled={isLoading || isUploadingPhoto}
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 transition-all hover:opacity-95 disabled:pointer-events-none disabled:opacity-50"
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

              {/* Redirect Link to Login Page */}
              <p className="text-center text-sm text-slate-600 dark:text-slate-400">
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