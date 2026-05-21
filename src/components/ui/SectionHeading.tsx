import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"} ${className}`}>
      <h2 className="font-[family-name:var(--font-outfit)] text-3xl md:text-4xl font-bold text-[var(--foreground)]">
        {title}
      </h2>
      <div className="mt-3 h-1 w-20 bg-[var(--primary)] rounded-full" />
      {subtitle && (
        <p className="mt-4 text-lg text-[var(--muted)] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}