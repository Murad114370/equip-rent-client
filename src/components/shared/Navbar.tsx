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
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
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

interface UserData {
  name: string;
  email: string;
  photo?: string;
  role?: "Customer" | "Owner" | "Admin";
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipment" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { scrollY } = useScroll();

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Replace with your AuthContext hook: const { user, loading, logout } = useAuth();
  const [user, setUser] = useState<UserData | null>(null);
  const loading = false;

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
    setUser(null);
    setMobileOpen(false);
    router.push("/login");
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300",
          scrolled
            ? "border-emerald-200/90 bg-white/95 shadow-xs dark:border-white/10 dark:bg-[#090e0c]/95 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            : "border-emerald-200/70 bg-white/90 dark:border-white/10 dark:bg-[#090e0c]/90",
          "text-slate-900 dark:text-zinc-100"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 md:px-8",
            scrolled ? "h-16" : "h-18 sm:h-20"
          )}
        >
          {/* Left: 360° Spinning Gear Badge + EquipRent with Rain-Animated "Rent" */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3 focus:outline-none"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.08,
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-sm sm:h-10 sm:w-10 dark:from-emerald-500 dark:to-emerald-600 dark:text-slate-950"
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
                <Cog className="h-5 w-5 stroke-[2.2]" />
              </motion.div>
            </motion.div>

            <motion.span
              initial={{ x: -6, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="inline-flex shrink-0 items-center whitespace-nowrap font-serif text-[20px] font-bold tracking-tight text-slate-900 dark:text-white"
            >
              <span>Equip</span>
              <span className="inline-flex overflow-hidden leading-none font-bolder text-emerald-700 dark:text-emerald-400">
                {"Rent".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ y: -14, opacity: 0.4 }}
                    animate={{
                      y: [-14, 0, 0, 4],
                      opacity: [0.4, 1, 1, 0.35],
                    }}
                    transition={{
                      duration: 2.4,
                      times: [0, 0.35, 0.75, 1],
                      repeat: Infinity,
                      repeatDelay: 0.8,
                      delay: index * 0.12,
                      ease: "easeInOut",
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </motion.span>
          </Link>

          {/* Center: Desktop Navigation Links (1024px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3.5",
                    active
                      ? "text-emerald-800 dark:text-emerald-300"
                      : "text-slate-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-zinc-100"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-emerald-100/80 dark:bg-emerald-500/12"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Controls (1024px+) */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
            {mounted && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Toggle light or deep green dark mode"
                onClick={handleToggleTheme}
                className="h-9 w-9 shrink-0 rounded-lg text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-emerald-300"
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
                    <Moon className="h-4 w-4 text-slate-700" />
                  )}
                </motion.div>
              </Button>
            )}

            {loading ? (
              <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-200 dark:bg-white/10" />
            ) : user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-9 whitespace-nowrap rounded-lg border-emerald-300/80 bg-emerald-50/50 px-3 text-sm font-medium text-emerald-800 hover:bg-emerald-100/70 xl:px-3.5 dark:border-white/15 dark:bg-white/5 dark:text-emerald-300 dark:hover:bg-white/10"
                  )}
                >
                  <LayoutDashboard className="mr-1.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  Dashboard
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "flex h-9 items-center gap-2 rounded-lg px-2 text-slate-800 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-white/5"
                    )}
                  >
                    <Avatar className="h-7 w-7 shrink-0 border border-emerald-500/30">
                      <AvatarImage src={user.photo} alt={user.name} />
                      <AvatarFallback className="bg-emerald-600 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-slate-950">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="max-w-[90px] truncate text-sm font-medium xl:max-w-[110px]">
                      {user.name}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-52 border-slate-200 dark:border-white/10 dark:bg-[#0e1512]"
                  >
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator className="dark:bg-white/10" />
                    <DropdownMenuItem
                      onClick={() => router.push("/dashboard")}
                      className="cursor-pointer"
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => router.push("/dashboard/profile")}
                      className="cursor-pointer"
                    >
                      <User className="mr-2 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="dark:bg-white/10" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-600 focus:text-red-600 dark:text-red-400"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="h-9 whitespace-nowrap rounded-lg px-2.5 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 xl:px-3 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <LogOut className="mr-1.5 h-4 w-4 shrink-0" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "h-9 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 xl:px-3.5 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
                  )}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "h-9 whitespace-nowrap rounded-lg bg-emerald-600 px-3.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 xl:px-4 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  )}
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile & Tablet Controls (< 1024px) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            {mounted && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Toggle light or deep green dark mode"
                onClick={handleToggleTheme}
                className="h-9 w-9 rounded-lg text-slate-600 hover:bg-emerald-50 dark:text-zinc-300 dark:hover:bg-white/5"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-700" />
                )}
              </Button>
            )}

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "h-9 w-9 rounded-lg border-emerald-200/90 text-slate-700 hover:bg-emerald-50 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200"
                )}
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[min(20rem,85vw)] border-slate-200 bg-white dark:border-white/10 dark:bg-[#090e0c]"
              >
                <SheetHeader className="border-b border-slate-100 pb-4 text-left dark:border-white/10">
                  <SheetTitle className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950">
                      <Cog className="h-4 w-4" />
                    </div>
                    <span className="font-serif text-[20px] font-bold text-slate-900 dark:text-white">
                      Equip
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Rent
                      </span>
                    </span>
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-5 flex flex-col gap-1 px-2">
                  {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/12 dark:text-emerald-300"
                            : "text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-white/5"
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 px-2 pt-5 dark:border-white/10">
                  {user ? (
                    <>
                      <div className="mb-1 flex items-center gap-2.5 px-1">
                        <Avatar className="h-9 w-9 shrink-0 border border-emerald-500/30">
                          <AvatarImage src={user.photo} alt={user.name} />
                          <AvatarFallback className="bg-emerald-600 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-slate-950">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                            {user.name}
                          </p>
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
                          "w-full justify-start text-sm font-medium dark:border-white/15"
                        )}
                      >
                        <LayoutDashboard className="mr-2 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        Dashboard
                      </Link>

                      <Button
                        type="button"
                        variant="destructive"
                        className="w-full justify-start text-sm font-medium"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "w-full text-sm font-medium dark:border-white/15"
                        )}
                      >
                        Login
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          buttonVariants(),
                          "w-full bg-emerald-600 text-sm font-medium text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                        )}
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