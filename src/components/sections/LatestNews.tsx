import { Calendar } from "lucide-react";
import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function LatestNews() {
  const events = schoolData.events.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Latest Events & News"
          subtitle="Stay updated with what&apos;s happening at our school"
        />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <ScrollReveal key={event.title} animation="fade-in-up" delay={index * 100}>
              <Card className="overflow-hidden hover-lift h-full flex flex-col">
                <div className="aspect-video relative bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white/20">
                      {new Date(event.date).getDate()}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{event.category}</Badge>
                    <span className="flex items-center gap-1 text-xs text-[var(--card-muted)]">
                      <Calendar className="w-3 h-3" />
                      {new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h4 className="font-semibold text-[var(--foreground)] mb-2 line-clamp-2">{event.title}</h4>
                  <p className="text-sm text-[var(--card-muted)] flex-1 line-clamp-3">{event.description}</p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary)] text-white font-semibold hover:bg-[var(--primary-dark)] transition-colors"
          >
            View All Events
          </a>
        </div>
      </div>
    </section>
  );
}