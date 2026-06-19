import { AttractionsStrip } from "@/components/home/attractions-strip";
import { FeaturedDestinations } from "@/components/home/featured-destinations";
import { HeroSection } from "@/components/home/hero-section";
import { InspirationGallery } from "@/components/home/inspiration-gallery";
import { MapSection } from "@/components/home/map-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TravelChart } from "@/components/shared/travel-chart";
import { MotionSection } from "@/components/shared/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

// CO1: Foundations of Front-End Engineering & Framework Design - page composition assembles reusable UI sections declaratively.
export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedDestinations />
      <AttractionsStrip />
      <MapSection />
      <InspirationGallery />
      <MotionSection className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr,1.05fr] lg:items-center">
          <SectionHeading
            eyebrow="Travel Costs"
            title="Quick budget guidance for realistic route planning."
            description="Approximate comfort-tier daily spend helps travelers balance transport, lodging, and pacing before they start booking anything."
          />
          <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-[0_18px_60px_rgba(28,25,23,0.06)]">
            <TravelChart />
          </div>
        </div>
      </MotionSection>
      <TestimonialsSection />
    </>
  );
}
