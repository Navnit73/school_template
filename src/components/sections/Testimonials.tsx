"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonials = schoolData.testimonials;

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 bg-[var(--primary)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="What People Say"
          subtitle="Hear from our parents, students, and alumni"
          className="text-white [&_h2]:text-white [&_p]:text-white/80 [&>div]:bg-white"
        />
        <ScrollReveal animation="scale-in">
          <div className="mt-12 max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 text-center">
              <Quote className="w-12 h-12 mx-auto text-[var(--primary)] opacity-30 mb-4" />
              <div className="min-h-[200px] flex items-center justify-center">
                <div key={current} className="animate-fade-in-up">
                  <p className="text-lg md:text-xl italic text-[var(--foreground)] leading-relaxed mb-6">
                    &ldquo;{testimonials[current].message}&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[var(--primary)]">
                      <Image
                        src={testimonials[current].avatar}
                        alt={testimonials[current].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <h5 className="font-semibold text-[var(--foreground)]">{testimonials[current].name}</h5>
                      <p className="text-sm text-[var(--card-muted)]">{testimonials[current].role}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={prev}
                  className="p-2 rounded-full bg-[var(--card-bg)] hover:bg-[var(--card-border)] transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-[var(--foreground)]" />
                </button>
                <span className="text-sm text-[var(--card-muted)]">
                  {current + 1} / {testimonials.length}
                </span>
                <button
                  onClick={next}
                  className="p-2 rounded-full bg-[var(--card-bg)] hover:bg-[var(--card-border)] transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-[var(--foreground)]" />
                </button>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}