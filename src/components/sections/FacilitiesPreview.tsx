import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function FacilitiesPreview() {
  const facilities = schoolData.facilities;

  return (
    <section className="py-16 md:py-24 bg-[var(--card-bg)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Our Facilities"
          subtitle="World-class infrastructure for holistic development"
        />
        <ScrollReveal animation="fade-in-up">
          <div className="mt-12 flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {facilities.slice(0, 6).map((facility) => {
              const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[facility.icon] || LucideIcons.Building;
              return (
                <Card key={facility.title} className="flex-shrink-0 w-72 hover-lift">
                  <div className="aspect-[4/3] relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] flex items-center justify-center">
                      <Icon className="w-16 h-16 text-white/30" />
                    </div>
                  </div>
                  <div className="p-4">
                    <Badge variant="primary" className="mb-2">
                      <Icon className="w-3 h-3 mr-1" />
                      {facility.title}
                    </Badge>
                    <p className="text-sm text-[var(--card-muted)] line-clamp-2">{facility.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </ScrollReveal>
        <div className="mt-8 text-center">
          <a
            href="/facilities"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:underline"
          >
            View All Facilities
          </a>
        </div>
      </div>
    </section>
  );
}