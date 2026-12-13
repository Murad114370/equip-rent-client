"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { toast } from "react-toastify";
import {
  Cog,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

const COLLAGE_ITEMS = [
  {
    src: "/images/collage-camera.jpg",
    alt: "Professional camera with lens available for photography rental",
    label: "Cameras",
    price: "৳2,500/day",
  },
  {
    src: "/images/industrial-generator.avif",
    alt: "Industrial generator available for event and site power",
    label: "Generators",
    price: "৳8,500/day",
  },
  {
    src: "/images/excavator-construction.webp",
    alt: "Excavator working on a construction site",
    label: "Excavators",
    price: "৳18,000/day",
  },
  {
    src: "/images/sound-system-speakers.webp",
    alt: "Concert sound system speakers set up for a live event",
    label: "Sound Systems",
    price: "৳9,000/day",
  },
];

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

const SignInClient = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleClearEmail = () => {
    setEmail("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      toast.error("Please enter both your email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: cleanEmail,
        password,
        rememberMe: true,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      if (data) {
        toast.success(
          <div>
            <p className="font-semibold">
              Hello {data.user?.name || "back"}, welcome to EquipRent!
            </p>
            <p className="text-xs">Login successful!</p>
          </div>
        );
        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 600);
      }
    } catch {
      toast.error("Unable to sign in right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google login failed. Please try again.");
        setIsGoogleLoading(false);
      }
    } catch {
      toast.error("Google login failed to start. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-teal-900/5 via-white to-green-600/5 px-4 py-7 sm:px-6 lg:px-8 dark:from-[#0B0F17] dark:via-[#0E1420] dark:to-[#0B0F17]">
        {/* Ambient Background Glow */}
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
                  Pick up right where your projects left off.
                </h1>
                <p className="text-xs leading-relaxed text-teal-50/85">
                  Track active rentals, coordinate pickups, and manage your
                  equipment schedule in one workspace.
                </p>
              </div>
            </div>

            {/* Middle Equipment Collage (2x2) */}
            <div className="my-4 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                {COLLAGE_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-slate-950/30 shadow-md"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      priority={index < 2}
                      sizes="(min-width: 1024px) 18vw, 0px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
                    <div className="absolute right-2 bottom-2 left-2 flex items-end justify-between gap-1 text-white">
                      <p className="text-[11px] font-semibold leading-tight">
                        {item.label}
                      </p>
                      <span className="shrink-0 rounded-md bg-emerald-500/25 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-300/30 backdrop-blur-xs">
                        {item.price}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-white ring-1 ring-white/15 backdrop-blur-xs">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                  </span>
                  <span className="text-[11px] font-medium">
                    Pickups • Returns • Fleet Status
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-200">
                  Live Fleet
                </span>
              </div>
            </div>

            {/* Bottom Aligned Trust Points */}
            <ul className="space-y-2 border-t border-white/15 pt-4 text-xs text-teal-50/90">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-300" />
                <span>Real-time booking &amp; return schedules</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-300" />
                <span>One-click sign-in with Google or email</span>
              </li>
            </ul>
          </div>

          {/* Right Compact Sign-In Form */}
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7">
            <div className="mx-auto w-full max-w-md space-y-4.5">
              {/* Mobile Brand Header */}
              <div className="flex items-center gap-2 lg:hidden">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900 to-green-600 text-white">
                  <Cog className="h-4 w-4" />
                </div>
                <MobileRentWordmark />
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                  Welcome back
                </h2>
                <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                  Sign in to access your EquipRent account
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {/* Email */}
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
                      onChange={handleEmailChange}
                      placeholder="you@example.com"
                      className="h-9.5 rounded-lg border-slate-200 bg-slate-50/50 pr-9 pl-9.5 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
                    />
                    {email && (
                      <button
                        type="button"
                        onClick={handleClearEmail}
                        aria-label="Clear email"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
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
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="h-9.5 rounded-lg border-slate-200 bg-slate-50/50 pr-9 pl-9.5 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-emerald-400"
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
                </div>

                {/* Primary Gradient Login Button */}
                <button
                  type="submit"
                  disabled={isLoading || isGoogleLoading}
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm shadow-teal-900/25 transition-all hover:opacity-95 disabled:pointer-events-none disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <span>Login</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-slate-200 dark:border-white/10" />
                <span className="bg-white px-3 text-xs font-medium uppercase tracking-wider text-slate-400 dark:bg-[#111827]">
                  Or continue with
                </span>
                <div className="w-full border-t border-slate-200 dark:border-white/10" />
              </div>

              {/* Google Social Login Button */}
              <button
                type="button"
                disabled={isGoogleLoading || isLoading}
                onClick={handleGoogleLogin}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50 px-4 text-sm font-medium text-slate-700 transition-all hover:border-green-600/40 hover:bg-gradient-to-r hover:from-teal-900/5 hover:to-green-600/10 hover:text-teal-900 disabled:pointer-events-none disabled:opacity-50 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-200 dark:hover:bg-[#1E293B] dark:hover:text-white"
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
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-teal-800 hover:text-green-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  Register
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default SignInClient;