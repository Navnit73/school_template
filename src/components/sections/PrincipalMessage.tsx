import Image from "next/image";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PrincipalMessage() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Message from Our Principal"
          subtitle="A warm welcome from our leadership"
        />
        <ScrollReveal animation="scale-in">
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-[var(--card-bg)] rounded-2xl p-8 md:p-12 border border-[var(--card-border)]">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="relative w-40 h-40 rounded-full overflow-hidden flex-shrink-0 border-4 border-[var(--primary)]">
                  <Image
                    src={schoolData.principalPhoto}
                    alt={schoolData.principalName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-[var(--foreground)]">
                    {schoolData.principalName}
                  </h4>
                  <p className="text-[var(--primary)] font-medium">Principal</p>
                  <blockquote className="mt-4 text-lg italic text-[var(--card-muted)] leading-relaxed">
                    &ldquo;{schoolData.principalMessage}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}