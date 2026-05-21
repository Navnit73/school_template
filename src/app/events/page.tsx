"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const categories = ["All", ...new Set(schoolData.events.map((e) => e.category))];

export default function EventsPage() {
  const [filter, setFilter] = useState("All");
  const events = schoolData.events;

  const filteredEvents = filter === "All" ? events : events.filter((e) => e.category === filter);

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Events" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Events & News
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Upcoming Events" subtitle="Stay connected with our school community" />
          <ScrollReveal animation="fade-in-up" className="mt-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === cat
                      ? "bg-[var(--primary)] text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event, index) => (
              <ScrollReveal key={event.title} animation="fade-in-up" delay={index * 100}>
                <Card className="overflow-hidden hover-lift h-full flex flex-col">
                  <div className="aspect-video relative bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/20">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">{event.category}</Badge>
                      <span className="flex items-center gap-1 text-xs opacity-60">
                        <Calendar className="w-3 h-3" />
                        {new Date(event.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <h4 className="font-semibold text-lg mb-2">{event.title}</h4>
                    <p className="text-sm opacity-70 flex-1">{event.description}</p>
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