import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ children, className = "", hover = true, glass = false }: CardProps) {
  return (
    <div
      className={`
        rounded-xl bg-[var(--card-bg)] text-[var(--card-text)] border border-[var(--card-border)]
        ${hover ? "card-hover" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}