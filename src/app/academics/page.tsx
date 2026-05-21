import type { Metadata } from "next";
import Image from "next/image";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: `Academics - ${schoolData.schoolName}`,
  description: schoolData.academics.description,
};

export default function AcademicsPage() {
  const { academics } = schoolData;

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Academics" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Academics
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed opacity-80">
            {academics.description}
          </p>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Academic Levels" subtitle="Comprehensive education from nursery to senior secondary" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academics.levels.map((level, index) => (
              <ScrollReveal key={level.title} animation="fade-in-up" delay={index * 100}>
                <Card className="overflow-hidden hover-lift h-full flex flex-col">
                  <div className="aspect-[4/3] relative bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/20">{index + 1}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="font-[family-name:var(--font-outfit)] text-xl font-bold">{level.title}</h4>
                    <p className="text-sm text-[var(--primary)] font-medium mt-1">{level.grades}</p>
                    <p className="mt-3 text-sm opacity-70 flex-1">{level.description}</p>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Teaching Methodology" subtitle="Modern approaches for effective learning" />
          <ScrollReveal animation="fade-in-up">
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {academics.methodology.map((method) => (
                <Card key={method} className="p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">
                      {method.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium">{method}</span>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}