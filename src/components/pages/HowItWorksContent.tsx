"use client";

import { motion, MotionConfig } from "framer-motion";
import {
  CalendarCheck,
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  PackageCheck,
  PackagePlus,
  Search,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type Step = { icon: LucideIcon; title: string; text: string };

const CUSTOMER_STEPS: Step[] = [
  { icon: Search, title: "Find equipment", text: "Search and filter approved equipment by category, price and availability." },
  { icon: CalendarCheck, title: "Pick your dates", text: "Choose your rental period and quantity. We check availability instantly." },
  { icon: CreditCard, title: "Pay securely", text: "Complete payment through Stripe and receive an instant confirmation." },
  { icon: PackageCheck, title: "Receive and return", text: "The owner delivers your booking. Return it on the end date." },
];

const OWNER_STEPS: Step[] = [
  { icon: UserPlus, title: "Create an owner account", text: "Register and choose the Owner role to get your own dashboard." },
  { icon: PackagePlus, title: "List your equipment", text: "Add photos, price, rental type, quantity and your rental terms." },
  { icon: ClipboardCheck, title: "Get approved", text: "An admin reviews your listing. Once approved, customers can book it." },
  { icon: Wallet, title: "Earn from rentals", text: "Track bookings and earnings from your dashboard analytics." },
];

const FAQS = [
  { q: "How is the rental price calculated?", a: "The total is the listed price multiplied by the number of rental periods (days, weeks or months) and the quantity you book. The exact amount is confirmed before you pay." },
  { q: "How do I pay?", a: "Payments are made online through Stripe checkout. Your card details are handled by Stripe and are never stored on our servers." },
  { q: "Why can't I see my new listing yet?", a: "New listings stay pending until an admin approves them. You can follow the status in My Equipment." },
  { q: "Can I cancel a booking?", a: "Please contact us through the Contact page. An admin can cancel a booking that has not started yet and refund a paid booking." },
  { q: "Who can list equipment?", a: "Anyone who registers with the Owner role. Customers can rent equipment but cannot list it." },
];

const Steps = ({ steps }: { steps: Step[] }) => (
  <motion.ol
    variants={staggerContainer}
    initial="hidden"
    whileInView="show"
    viewport={viewportOnce}
    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
  >
    {steps.map(({ icon: Icon, title, text }, index) => (
      <motion.li
        key={title}
        variants={fadeUp}
        className="relative h-full rounded-2xl border border-teal-900/10 bg-card p-6 pt-8 shadow-sm dark:border-white/10"
      >
        <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-900 to-green-600 text-sm font-bold text-white shadow-sm dark:from-teal-700 dark:to-emerald-500">
          {index + 1}
        </span>
        <Icon className="h-7 w-7 text-green-700 dark:text-emerald-400" />
        <h3 className="mt-3 text-base font-semibold">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </motion.li>
    ))}
  </motion.ol>
);

const HowItWorksContent = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-white py-14 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="For customers" title="Renting equipment" description="From search to return in four simple steps." />
        <Steps steps={CUSTOMER_STEPS} />
      </div>
    </section>

    <section className="bg-slate-50/70 py-14 sm:py-16 dark:bg-[#0E1420]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="For owners" title="Listing your equipment" description="Turn idle equipment into steady income." />
        <Steps steps={OWNER_STEPS} />
      </div>
    </section>

    <section className="bg-white py-14 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-xl border border-teal-900/10 bg-card px-5 py-4 dark:border-white/10 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                {q}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </MotionConfig>
);

export default HowItWorksContent;