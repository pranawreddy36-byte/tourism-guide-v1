import Image from "next/image";
import { MotionSection } from "@/components/shared/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { wikimediaFile } from "@/lib/wikimedia";

// CO5: Routing, Forms, Accessibility & Performance Engineering - responsive image metadata supports optimized gallery rendering.
const gallery = [
  {
    src: wikimediaFile("RK Beach Visakhapatnam.jpg"),
    alt: "RK Beach shoreline in Visakhapatnam",
    caption: "Coastal light in Visakhapatnam",
  },
  {
    src: wikimediaFile("A sunset view of Gandikota canyon River Pennar Andhra Pradesh India.jpg"),
    alt: "Sunset over Gandikota canyon and the Pennar River",
    caption: "Golden hour across Gandikota",
  },
  {
    src: wikimediaFile("Charminar by night.jpg"),
    alt: "Charminar lit up at night in Hyderabad",
    caption: "Old-city glow around Charminar",
  },
  {
    src: wikimediaFile("Vizag Araku Valley.jpg"),
    alt: "Green ridges and valley scenery in Araku",
    caption: "Mist and movement in Araku Valley",
  },
];

// CO3: React Component Model - gallery composes repeated image tiles from declarative data.
export function InspirationGallery() {
  return (
    <MotionSection className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Travel Inspiration"
        title="A visual mood board for sacred mornings, heritage afternoons, and cinematic sunsets."
        description="The platform’s photography-first design helps travelers imagine the experience before committing to a route."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="relative min-h-[420px] overflow-hidden rounded-[34px]">
          <Image src={gallery[0].src} alt={gallery[0].alt} fill className="object-cover" sizes="(max-width: 1280px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/15 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="text-xs uppercase tracking-[0.32em] text-amber-300">Signature Scene</p>
            <h3 className="mt-3 font-serif text-3xl text-white">{gallery[0].caption}</h3>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {gallery.slice(1).map((item) => (
            <div key={item.caption} className="relative min-h-[200px] overflow-hidden rounded-[30px]">
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width: 1280px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-serif text-2xl">{item.caption}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
