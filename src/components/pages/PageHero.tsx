import SectionHeading from "@/components/home/SectionHeading";

type Props = { eyebrow: string; title: string; description: string };

const PageHero = (props: Props) => (
  <section className="bg-gradient-to-b from-teal-900/5 via-white to-white py-12 sm:py-16 dark:from-[#0E1420] dark:via-[#0B0F17] dark:to-[#0B0F17]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading {...props} />
    </div>
  </section>
);

export default PageHero;