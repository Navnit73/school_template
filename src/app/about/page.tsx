import type { Metadata } from "next";
import Image from "next/image";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { PrincipalMessage } from "@/components/sections/PrincipalMessage";

export const metadata: Metadata = {
  title: `About - ${schoolData.schoolName}`,
  description: schoolData.about.description,
};

export default function AboutPage() {
  const { about } = schoolData;
  const historyEvents = [
    { year: "1998", event: "School founded with 50 students and 5 teachers" },
    { year: "2005", event: "CBSE affiliation received" },
    { year: "2010", event: "New campus building inaugurated" },
    { year: "2015", event: "5000th student enrolled" },
    { year: "2020", event: "Digital classrooms and smart learning infrastructure" },
    { year: "2025", event: "Celebrated 25 years of educational excellence" },
  ];

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "About Us" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            About Our School
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="fade-in-right">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src={about.image} alt={about.title} fill className="object-cover" />
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-in-left">
              <SectionHeading title="Our Story" align="left" />
              <p className="mt-6 text-lg leading-relaxed opacity-80">{about.description}</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Our Mission & Vision" />
          <ScrollReveal animation="fade-in-up" className="mt-12 grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-t-4 border-[var(--primary)]">
              <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-4">Mission</h3>
              <p className="leading-relaxed opacity-80">{about.mission}</p>
            </Card>
            <Card className="p-8 border-t-4 border-[var(--secondary)]">
              <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-4">Vision</h3>
              <p className="leading-relaxed opacity-80">{about.vision}</p>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Our History" subtitle="A journey of growth and excellence" />
          <ScrollReveal animation="fade-in-up">
            <div className="mt-12 relative">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--card-border)]" />
              <div className="space-y-8">
                {historyEvents.map((item, index) => (
                  <div key={item.year} className={`flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <Card className="inline-block p-4">
                        <span className="text-[var(--primary)] font-bold">{item.year}</span>
                        <p className="mt-1">{item.event}</p>
                      </Card>
                    </div>
                    <div className="hidden md:block w-4 h-4 rounded-full bg-[var(--primary)] border-4 border-white shadow" />
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <PrincipalMessage />
    </>
  );
}