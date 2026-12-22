import { HeroSection } from "@/components/sections/hero-section";
import { ProjectTimeline } from "@/components/services/project-timeline";
import { HeroTextSection } from "@/components/sections/hero-text-section";
import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { InstagramSection } from "@/components/sections/instagram-section";
import { FooterSection } from "@/components/sections/footer-section";
import { TestimonialMarquee } from "@/components/sections/testimonial-marquee";
import { Offerings } from "@/components/services/offerings";
import { coreServices } from "@/lib/consultation";

export default function Home() {
  return (
    <main className="min-h-screen bg-background home-overview">
      <div className="logo-reveal" aria-hidden="true">
        <img src="/images/sajawat-logo.png" alt="" />
        <span className="logo-reveal-name">Sajawat-Interior</span>
      </div>
      <HeroSection />
      <HeroTextSection />
      <Offerings services={coreServices} />
      <FeaturedProductsSection />
      <TechnologySection />
      <ProjectTimeline />
      <InstagramSection />
      <TestimonialMarquee />
      <FooterSection />
    </main>
  );
}
