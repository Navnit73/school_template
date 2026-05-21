import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { schoolData } from "@/lib/school";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CTASection() {
  const { ctaSection } = schoolData;

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]">
      <div className="max-w-7xl mx-auto px-4">
        <ScrollReveal animation="scale-in">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mb-4">
              {ctaSection.title}
            </h2>
            <p className="text-lg text-white/90 mb-8">
              {ctaSection.description}
            </p>
            <Link
              href={ctaSection.buttonLink}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white text-[var(--primary)] font-semibold hover:bg-zinc-100 transition-colors"
            >
              {ctaSection.buttonText} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}