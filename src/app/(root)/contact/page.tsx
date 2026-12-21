import type { Metadata } from "next";
import PageHero from "@/components/pages/PageHero";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = { title: "Contact Us | EquipRent" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" description="Questions about a booking or listing? Send us a message and we'll help." />
      <ContactContent />
    </>
  );
}