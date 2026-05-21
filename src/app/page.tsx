import { HeroSlider } from "@/components/sections/HeroSlider";
import { SchoolIntro } from "@/components/sections/SchoolIntro";
import { PrincipalMessage } from "@/components/sections/PrincipalMessage";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FacilitiesPreview } from "@/components/sections/FacilitiesPreview";
import { LatestNews } from "@/components/sections/LatestNews";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/sections/CTASection";
import { ContactPreview } from "@/components/sections/ContactPreview";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <SchoolIntro />
      <WhyChooseUs />
      <StatsCounter />
      <FacilitiesPreview />
      <LatestNews />
      <GalleryPreview />
      <PrincipalMessage />
      <Testimonials />
      <CTASection />
      <ContactPreview />
    </>
  );
}