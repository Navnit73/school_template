import type { Metadata } from "next";
import Image from "next/image";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `Faculty - ${schoolData.schoolName}`,
  description: "Meet our dedicated team of educators",
};

export default function FacultyPage() {
  const faculty = schoolData.faculty;
  const departments = [...new Set(faculty.map((f) => f.department))];

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Faculty" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Our Faculty
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Meet Our Educators" subtitle="Experienced and dedicated teachers committed to student success" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((member, index) => (
              <ScrollReveal key={member.name} animation="fade-in-up" delay={index * 100}>
                <Card className="overflow-hidden hover-lift h-full flex flex-col">
                  <div className="aspect-square relative bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/20">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <Badge variant="outline" className="w-fit mb-2">{member.department}</Badge>
                    <h4 className="font-semibold text-lg">{member.name}</h4>
                    <p className="text-sm text-[var(--primary)]">{member.designation}</p>
                    <p className="text-sm opacity-70 mt-2 flex-1">{member.qualification}</p>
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