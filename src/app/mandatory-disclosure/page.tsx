import type { Metadata } from "next";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: `Mandatory Disclosure - ${schoolData.schoolName}`,
  description: "Mandatory disclosure information as per CBSE guidelines",
};

export default function MandatoryDisclosurePage() {
  const { mandatoryDisclosure } = schoolData;

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Mandatory Disclosure" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Mandatory Disclosure
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Disclosure Under CBSE Affiliation"
            subtitle="Information as per CBSE affiliation guidelines"
          />
          <div className="mt-12 space-y-8">
            {mandatoryDisclosure.map((category, index) => (
              <ScrollReveal key={category.category} animation="fade-in-up" delay={index * 100}>
                <Card className="p-6 md:p-8">
                  <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold mb-6 pb-4 border-b border-[var(--card-border)]">
                    {category.category}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.items.map((item) => (
                      <div key={item.label} className="flex justify-between py-2 border-b border-dashed border-[var(--card-border)]">
                        <span className="font-medium opacity-70">{item.label}</span>
                        <span className="font-semibold text-right">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}