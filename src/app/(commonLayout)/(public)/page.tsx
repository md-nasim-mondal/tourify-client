import HeroSection from "@/components/modules/home/HeroSection";
import PopularDestinations from "@/components/modules/home/PopularDestinations";
import FeaturedTours from "@/components/modules/home/FeaturedTours";
import TopRatedGuides from "@/components/modules/home/TopRatedGuides";
import Categories from "@/components/modules/home/Categories";
import HowItWorks from "@/components/modules/home/HowItWorks";
import Testimonials from "@/components/modules/home/Testimonials";
import CTASection from "@/components/modules/home/CTASection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularDestinations />
      <FeaturedTours />
      <TopRatedGuides />
      <Categories />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  );
}
