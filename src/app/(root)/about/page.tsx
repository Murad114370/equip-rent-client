import type { Metadata } from "next";
import PageHero from "@/components/pages/PageHero";
import AboutContent from "@/components/pages/AboutContent";

export const metadata: Metadata = { title: "About Us | EquipRent" };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="About EquipRent" description="A transparent marketplace connecting equipment owners with the people who need them." />
      <AboutContent />
    </>
  );
}