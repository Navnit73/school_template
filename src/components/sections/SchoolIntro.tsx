import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export function SchoolIntro() {
  const { about } = schoolData;

  return (
    <section className="py-16 md:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal animation="fade-in-right">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={about.image}
                alt={about.title}
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-in-left">
            <SectionHeading title={about.title} align="left" />
            <p className="mt-6 text-lg text-[var(--muted)] leading-relaxed">
              {about.description}
            </p>
            <div className="mt-8 space-y-4">
              <Card className="p-4 border-l-4 border-[var(--primary)]">
                <h4 className="font-semibold text-[var(--primary)]">Our Mission</h4>
                <p className="mt-1 text-sm text-[var(--card-muted)]">{about.mission}</p>
              </Card>
              <Card className="p-4 border-l-4 border-[var(--secondary)]">
                <h4 className="font-semibold text-[var(--secondary-dark)]">Our Vision</h4>
                <p className="mt-1 text-sm text-[var(--card-muted)]">{about.vision}</p>
              </Card>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}