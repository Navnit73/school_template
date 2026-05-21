import { schoolData } from "@/lib/school";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const statLabels: Record<string, string> = {
  students: "Students",
  teachers: "Teachers",
  classrooms: "Classrooms",
  years: "Years of Excellence",
};

export function StatsCounter() {
  const { stats } = schoolData;

  return (
    <section className="py-16 bg-[var(--primary)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-white">
            Our Achievements
          </h2>
          <div className="mt-3 h-1 w-20 bg-white rounded-full" />
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            Building a legacy of educational excellence
          </p>
        </div>
        <ScrollReveal animation="fade-in-up" className="mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-white/10 rounded-2xl overflow-hidden">
            <Counter value={stats.students} label={statLabels.students} />
            <Counter value={stats.teachers} label={statLabels.teachers} />
            <Counter value={stats.classrooms} label={statLabels.classrooms} />
            <Counter value={stats.years} label={statLabels.years} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}