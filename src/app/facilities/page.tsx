import type { Metadata } from "next";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: `Facilities - ${schoolData.schoolName}`,
  description: "World-class facilities for holistic development",
};

export default function FacilitiesPage() {
  const facilities = schoolData.facilities;

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Facilities" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Our Facilities
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Infrastructure & Resources" subtitle="State-of-the-art facilities for comprehensive education" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[facility.icon] || LucideIcons.Building;
              return (
                <ScrollReveal key={facility.title} animation="fade-in-up" delay={index * 100}>
                  <Card className="overflow-hidden hover-lift h-full flex flex-col">
                    <div className="aspect-video relative bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="w-20 h-20 text-white/30" />
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h4 className="font-[family-name:var(--font-outfit)] text-xl font-bold mb-2">{facility.title}</h4>
                      <p className="text-sm opacity-70 flex-1">{facility.description}</p>
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}