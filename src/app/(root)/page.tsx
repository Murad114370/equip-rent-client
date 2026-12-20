import Banner from "@/components/home/Banner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import CategoriesSection from "@/components/home/CategoriesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import TrustedOwners from "@/components/home/TrustedOwners";
import Reviews from "@/components/home/Reviews";
import OwnerCTA from "@/components/home/OwnerCTA";

export default function HomePage() {
  return (
    <>
      <Banner />
      <FeaturedEquipment />
      <CategoriesSection />
      <WhyChooseUs />
      <HowItWorks />
      <TrustedOwners />
      <Reviews />
      <OwnerCTA />
    </>
  );
}