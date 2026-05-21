"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { schoolData } from "@/lib/school";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";

const categories = ["All", ...new Set(schoolData.gallery.map((img) => img.category))];

export default function GalleryPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const images = schoolData.gallery;

  const filteredImages = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <>
      <div className="bg-[var(--primary)] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumb items={[{ label: "Gallery" }]} />
          <h1 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white mt-4">
            Photo Gallery
          </h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Capturing Moments" subtitle="A glimpse into the vibrant life at our school" />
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
          <ScrollReveal animation="fade-in-up" className="mt-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredImages.map((img) => (
                <button
                  key={img.image}
                  onClick={() => setSelected(img.image)}
                  className="relative aspect-square rounded-xl overflow-hidden group"
                >
                  <Image src={img.image} alt={img.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium">{img.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="relative aspect-video">
            <Image src={selected} alt="Gallery image" fill className="object-contain" />
          </div>
        )}
      </Modal>
    </>
  );
}