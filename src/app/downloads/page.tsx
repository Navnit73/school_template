"use client";

import { useState } from "react";
import { Download, FileText, Search } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const categories = ["All", ...new Set(schoolData.downloads.map((d) => d.category))];

export default function DownloadsPage() {
  const [filter, setFilter] = useState("All");
  const downloads = schoolData.downloads;

  const filteredDownloads = filter === "All" ? downloads : downloads.filter((d) => d.category === filter);

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Downloads" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Downloads
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Resource Downloads" subtitle="Important documents and forms for download" />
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
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDownloads.map((item, index) => (
              <ScrollReveal key={item.title} animation="fade-in-up" delay={index * 100}>
                <Card className="p-6 hover-lift h-full flex flex-col">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-lg bg-[var(--primary-light)] flex-shrink-0">
                      <FileText className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-2">{item.category}</Badge>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm opacity-70 mt-1">{item.size}</p>
                    </div>
                  </div>
                  <a
                    href={item.file}
                    download
                    className="mt-4 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:bg-[var(--primary-dark)] transition-colors"
                  >
                    <Download className="w-4 h-4" /> Download
                  </a>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}