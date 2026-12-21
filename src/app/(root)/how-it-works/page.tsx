import type { Metadata } from "next";
import PageHero from "@/components/pages/PageHero";
import HowItWorksContent from "@/components/pages/HowItWorksContent";

export const metadata: Metadata = { title: "How It Works | EquipRent" };

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="Guide" title="How It Works" description="Everything you need to know about renting or listing equipment on EquipRent." />
      <HowItWorksContent />
    </>
  );
}