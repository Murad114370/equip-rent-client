"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  MotionConfig,
} from "framer-motion";
import {
  Cog,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  ChevronDown,
  Briefcase,
  Wrench,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipment" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const GLOW_ANIMATION = {
  scale: [1, 1.04, 1],
  filter: [
    "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
    "drop-shadow(0 0 8px rgba(16, 185, 129, 0.5)) brightness(1.15)",
    "drop-shadow(0 0 0px rgba(16, 185, 129, 0)) brightness(1)",
  ],
};

const Logo = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center whitespace-nowrap font-serif font-bold tracking-tight text-slate-900 dark:text-white",
      className
    )}
  >
    <span>Equip</span>
    <motion.span
      animate={GLOW_ANIMATION}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      className="ml-0.5 inline-block origin-center bg-gradient-to-r from-teal-900 to-green-600 bg-clip-text font-bold text-transparent dark:from-teal-300 dark:to-emerald-400"
    >
      Rent
    </motion.span>
  </span>
);

const RoleBadge = ({
  role,
  compact = false,
}: {
  role?: string;
  compact?: boolean;
}) => {
  const normalizedRole = (role || "customer").toLowerCase();
  const size = compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]";

  if (normalizedRole === "owner") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
          size
        )}
      >
        <Briefcase className="h-2.5 w-2.5 shrink-0" />
        Owner
      </span>
    );
  }

  if (normalizedRole === "admin") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1 rounded-full border border-purple-500/35 bg-purple-500/10 font-semibold text-purple-800 dark:border-purple-400/30 dark:bg-purple-400/15 dark:text-purple-300",
          size
        )}
      >
        <ShieldCheck className="h-2.5 w-2.5 shrink-0" />
        Admin
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-600/35 bg-emerald-500/10 font-semibold text-teal-900 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
        size
      )}
    >
      <Wrench className="h-2.5 w-2.5 shrink-0" />
      Customer
    </span>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { scrollY } = useScroll();

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: session, isPending: loading } = authClient.useSession();
  const user = session?.user as
    | (NonNullable<typeof session>["user"] & { role?: string })
    | undefined;
  const userRole = user?.role || "customer";

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  const isDark = (resolvedTheme ?? theme ?? "light") === "dark";

  const handleToggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const handleLogout = async () => {
    setMobileOpen(false);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully!");
          router.push("/signin");
          router.refresh();
        },
        onError: (ctx) => {
          toast.error(ctx.error.message || "Failed to log out.");
        },
      },
    });
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const dashboardActive = pathname.startsWith("/dashboard");

  const ThemeToggle = ({ className }: { className?: string }) => {
    if (!mounted) {
      // Same size placeholder: prevents layout shift after hydration
      return <div aria-hidden="true" className="h-8.5 w-8.5 shrink-0" />;
    }
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Toggle light or dark mode"
        onClick={handleToggleTheme}
        className={cn(
          "h-8.5 w-8.5 shrink-0 rounded-lg border border-transparent text-slate-600 hover:border-teal-900/10 hover:bg-teal-900/5 hover:text-teal-900 dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/[0.06] dark:hover:text-emerald-300",
          className
        )}
      >
        <motion.div
          key={isDark ? "sun" : "moon"}
          initial={{ rotate: -45, scale: 0.75, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-emerald-400" />
          ) : (
            <Moon className="h-4 w-4 text-teal-900" />
          )}
        </motion.div>
      </Button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 z-50 w-full border-b font-sans backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-teal-900/15 bg-white/95 shadow-xs dark:border-white/[0.08] dark:bg-[#0B0F17]/90 dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.75)]"
            : "border-teal-900/10 bg-white/85 dark:border-white/[0.06] dark:bg-[#0B0F17]/75",
          "text-slate-900 dark:text-slate-100"
        )}
      >
        {/* Fixed height: no layout shift while scrolling */}
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-3 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label="EquipRent home"
            className="group flex shrink-0 items-center gap-2 sm:gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/40 rounded-lg"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white shadow-sm shadow-teal-900/25 ring-1 ring-white/15 sm:h-9 sm:w-9 dark:from-teal-700 dark:to-emerald-500"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 6,
                  ease: "linear",
                }}
                className="flex items-center justify-center"
              >
                <Cog className="h-4 w-4 stroke-[2.2] sm:h-4.5 sm:w-4.5" />
              </motion.div>
            </motion.div>

            <Logo className="text-[19px] sm:text-[21px]" />
          </Link>

          {/* Center: Desktop Navigation Links (1024px+) */}
          <nav
            aria-label="Primary navigation"
            className="isolate hidden items-center gap-0.5 rounded-xl border border-teal-900/10 bg-slate-50/70 p-1 lg:flex xl:gap-1 dark:border-white/[0.06] dark:bg-white/[0.03]"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-sm",
                    active
                      ? "font-semibold text-teal-950 dark:text-emerald-300"
                      : "text-slate-600 hover:text-teal-900 dark:text-slate-400 dark:hover:text-slate-100"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white shadow-xs ring-1 ring-teal-900/10 dark:bg-emerald-500/15 dark:ring-emerald-400/25"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Controls (1024px+) */}
          <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-2">
            <ThemeToggle />

            {loading ? (
              <div className="h-8.5 w-24 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
            ) : user ? (
              <div className="flex items-center gap-1.5 xl:gap-2">
                <Link
                  href="/dashboard"
                  aria-current={dashboardActive ? "page" : undefined}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-8.5 whitespace-nowrap rounded-lg border-teal-800/20 px-2.5 text-[13px] font-medium text-teal-900 xl:px-3 xl:text-sm dark:border-white/10 dark:text-slate-200",
                    dashboardActive
                      ? "bg-gradient-to-r from-teal-900/10 to-green-600/15 ring-1 ring-teal-800/15 dark:bg-emerald-500/15 dark:bg-none dark:text-emerald-300 dark:ring-emerald-400/25"
                      : "bg-gradient-to-r from-teal-900/5 to-green-600/10 hover:from-teal-900/10 hover:to-green-600/15 dark:bg-white/[0.04] dark:bg-none dark:hover:border-emerald-500/30 dark:hover:bg-white/[0.08]"
                  )}
                >
                  <LayoutDashboard className="mr-1.5 h-3.5 w-3.5 shrink-0 text-green-700 dark:text-emerald-400" />
                  Dashboard
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Open account menu"
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "flex h-8.5 items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/60 px-2 text-slate-800 hover:bg-teal-900/5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                    )}
                  >
                    <Avatar className="h-6.5 w-6.5 shrink-0 border border-green-600/40 dark:border-emerald-400/30">
                      <AvatarImage src={user.image ?? undefined} alt={user.name} />
                      <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-[11px] font-semibold text-white">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-[100px] truncate text-sm font-medium xl:inline">
                      {user.name}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-60 border-teal-900/15 dark:border-white/10 dark:bg-[#111827]"
                  >
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-medium leading-none dark:text-slate-100">
                              {user.name}
                            </p>
                            <RoleBadge role={userRole} compact />
                          </div>
                          <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator className="dark:bg-white/10" />
                    <DropdownMenuItem
                      onClick={() => router.push("/dashboard/profile")}
                      className="cursor-pointer focus:bg-teal-900/10 dark:focus:bg-white/[0.06]"
                    >
                      <User className="mr-2 h-4 w-4 text-green-700 dark:text-emerald-400" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="dark:bg-white/10" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:bg-white/[0.06]"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/signin"
                  className="inline-flex h-8.5 items-center justify-center whitespace-nowrap rounded-lg border border-teal-900/15 px-3 text-[13px] font-medium text-teal-900 transition-colors hover:bg-teal-900/5 hover:text-teal-950 xl:px-3.5 xl:text-sm dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-8.5 items-center justify-center whitespace-nowrap rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-3.5 text-[13px] font-semibold text-white shadow-sm shadow-teal-950/25 ring-1 ring-white/15 transition-all hover:opacity-95 xl:px-4 xl:text-sm dark:from-teal-700 dark:to-emerald-600"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile & Tablet Controls (< 1024px) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            {!loading && !user && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Link
                  href="/signin"
                  className="inline-flex h-8.5 items-center justify-center whitespace-nowrap rounded-lg border border-teal-900/15 px-3 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-8.5 items-center justify-center whitespace-nowrap rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-3 text-xs font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
                >
                  Register
                </Link>
              </div>
            )}

            {!loading && user && (
              <Link
                href="/dashboard"
                aria-current={dashboardActive ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "hidden h-8.5 whitespace-nowrap rounded-lg border-teal-800/20 px-2.5 text-xs font-medium text-teal-900 sm:inline-flex dark:border-white/10 dark:text-slate-200",
                  dashboardActive
                    ? "bg-teal-900/10 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "bg-teal-900/5 dark:bg-white/[0.04]"
                )}
              >
                <LayoutDashboard className="mr-1.5 h-3.5 w-3.5 text-green-700 dark:text-emerald-400" />
                Dashboard
              </Link>
            )}

            <ThemeToggle />

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "h-8.5 w-8.5 rounded-lg border-teal-900/20 text-teal-900 hover:bg-teal-900/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                )}
              >
                <Menu className="h-4.5 w-4.5" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="flex w-[min(19.5rem,85vw)] flex-col justify-between border-teal-900/15 bg-white font-sans dark:border-white/10 dark:bg-[#0B0F17]"
              >
                <div>
                  <SheetHeader className="border-b border-teal-900/10 pb-3.5 text-left dark:border-white/10">
                    <SheetTitle className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900 to-green-600 text-white dark:from-teal-700 dark:to-emerald-500">
                        <Cog className="h-4 w-4 animate-spin [animation-duration:6s]" />
                      </div>
                      <Logo className="text-[20px]" />
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                      Site navigation and account options
                    </SheetDescription>
                  </SheetHeader>

                  <nav
                    aria-label="Mobile navigation"
                    className="mt-3.5 flex flex-col gap-1 px-1"
                  >
                    {navLinks.map((link) => {
                      const active = isActive(link.href);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                            active
                              ? "bg-gradient-to-r from-teal-900/10 to-green-600/15 font-semibold text-teal-900 ring-1 ring-teal-800/15 dark:from-teal-500/15 dark:to-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/20"
                              : "text-slate-700 hover:bg-teal-900/5 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-slate-100"
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-5 flex flex-col gap-2 border-t border-teal-900/10 px-1 pt-3.5 pb-2 dark:border-white/10">
                  {user ? (
                    <>
                      <div className="mb-1 flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-white/10 dark:bg-[#111827]">
                        <Avatar className="h-9 w-9 shrink-0 border border-green-600/40 dark:border-emerald-400/30">
                          <AvatarImage
                            src={user.image ?? undefined}
                            alt={user.name}
                          />
                          <AvatarFallback className="bg-gradient-to-br from-teal-900 to-green-600 text-xs font-semibold text-white">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                              {user.name}
                            </p>
                            <RoleBadge role={userRole} compact />
                          </div>
                          <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-9 w-full justify-start border-teal-800/20 text-sm font-medium text-teal-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                        )}
                      >
                        <LayoutDashboard className="mr-2 h-4 w-4 text-green-700 dark:text-emerald-400" />
                        Dashboard
                      </Link>

                      <Link
                        href="/dashboard/profile"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-9 w-full justify-start border-teal-800/20 text-sm font-medium text-teal-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                        )}
                      >
                        <User className="mr-2 h-4 w-4 text-green-700 dark:text-emerald-400" />
                        Profile
                      </Link>

                      <Button
                        type="button"
                        variant="destructive"
                        className="h-9 w-full justify-start text-sm font-medium"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href="/signin"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-teal-800/25 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                      >
                        Login
                      </Link>
                      <Link
                        href="/signup"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 text-sm font-semibold text-white ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
                      >
                        Register
                      </Link>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  );
};

export default Navbar;