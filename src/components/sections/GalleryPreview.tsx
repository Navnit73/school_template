import Image from "next/image";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function GalleryPreview() {
  const images = schoolData.gallery.slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-[var(--card-bg)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Our Gallery"
          subtitle="A glimpse into campus life"
        />
        <ScrollReveal animation="fade-in-up">
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, index) => (
              <div
                key={img.image}
                className={`relative rounded-xl overflow-hidden ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                } aspect-square`}
              >
                <Image
                  src={img.image}
                  alt={img.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
        <div className="mt-8 text-center">
          <a
            href="/gallery"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:underline"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}