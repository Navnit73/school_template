import type { Metadata } from "next";
import { CheckCircle, FileText, User, CreditCard } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = {
  title: `Admissions - ${schoolData.schoolName}`,
  description: schoolData.admissions.description,
};

const stepIcons = [CheckCircle, FileText, User, CreditCard];

export default function AdmissionsPage() {
  const { admissions } = schoolData;

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Admissions" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Admissions
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Join Our Community" subtitle={admissions.description} />
          <ScrollReveal animation="fade-in-up" className="mt-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {admissions.steps.map((step, index) => {
                const Icon = stepIcons[index] || CheckCircle;
                return (
                  <Card key={step.step} className="p-6 text-center hover-lift">
                    <div className="w-12 h-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="mb-2">Step {step.step}</Badge>
                    <h4 className="font-semibold mb-2">{step.title}</h4>
                    <p className="text-sm opacity-70">{step.description}</p>
                  </Card>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollReveal animation="fade-in-left">
              <Card className="p-8">
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6">Required Documents</h3>
                <ul className="space-y-3">
                  {admissions.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </ScrollReveal>
            <ScrollReveal animation="fade-in-right">
              <Card className="p-8">
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6">Age Policy</h3>
                <p className="leading-relaxed opacity-80 mb-6">{admissions.agePolicy}</p>
                <a
                  href={admissions.brochureLink}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
                >
                  Download Brochure
                </a>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <EnquiryForm />
    </>
  );
}