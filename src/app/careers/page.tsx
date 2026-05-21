"use client";

import { useState } from "react";
import { Briefcase, Clock, MapPin, Send, CheckCircle } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";

export default function CareersPage() {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Careers" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Careers
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Join Our Team"
            subtitle="Be part of our dedicated team of educators shaping future generations"
          />
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {schoolData.careers.map((career, index) => (
              <ScrollReveal key={career.title} animation="fade-in-up" delay={index * 100}>
                <Card className="p-6 hover-lift h-full flex flex-col">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)] flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="primary">{career.department}</Badge>
                        <Badge variant="secondary">{career.type}</Badge>
                      </div>
                      <h4 className="font-[family-name:var(--font-outfit)] text-xl font-bold">{career.title}</h4>
                      <p className="mt-2 text-sm opacity-70">{career.description}</p>
                      <div className="mt-4 space-y-2">
                        <h5 className="text-sm font-semibold">Qualifications:</h5>
                        <ul className="text-sm opacity-70 space-y-1">
                          {career.qualifications.map((q) => (
                            <li key={q} className="flex items-start gap-2">
                              <span className="text-[var(--primary)]">•</span>
                              {q}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 flex items-center gap-4 text-sm opacity-70">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Deadline: {new Date(career.deadline).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCareer(career.title)}
                    className="mt-4 w-full px-4 py-2 rounded-lg bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-colors"
                  >
                    Apply Now
                  </button>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {selectedCareer && (
        <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto px-4">
            <Card className="max-w-2xl mx-auto p-8">
              <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold mb-6 text-center">
                Apply for {selectedCareer}
              </h3>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="font-semibold text-xl mb-2">Application Submitted!</h4>
                  <p className="opacity-70">Our HR team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormInput name="name" label="Full Name" required />
                    <FormInput name="email" type="email" label="Email Address" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormInput name="phone" type="tel" label="Phone Number" required />
                    <FormInput name="experience" type="number" label="Years of Experience" required />
                  </div>
                  <FormInput name="qualification" label="Highest Qualification" required />
                  <FormTextarea name="message" label="Cover Letter / Message" rows={4} required />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
                  >
                    <Send className="w-4 h-4" /> Submit Application
                  </button>
                </form>
              )}
            </Card>
          </div>
        </section>
      )}
    </>
  );
}