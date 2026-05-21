import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export function WhyChooseUs() {
  const reasons = schoolData.whyChooseUs;

  return (
    <section className="py-16 md:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Discover what makes our school stand out"
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[reason.icon] || LucideIcons.Star;
            return (
              <ScrollReveal key={reason.title} animation="fade-in-up" delay={index * 100}>
                <Card className="p-6 h-full hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-[var(--primary-light)] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[var(--primary)]" />
                  </div>
                  <h4 className="font-[family-name:var(--font-outfit)] text-lg font-semibold text-[var(--foreground)] mb-2">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-[var(--card-muted)]">{reason.description}</p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}