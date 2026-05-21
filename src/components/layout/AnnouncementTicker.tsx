"use client";

import { schoolData } from "@/lib/school";
import { AlertCircle, Calendar, Info, type LucideIcon } from "lucide-react";

const typeIcons: Record<string, LucideIcon> = {
  urgent: AlertCircle,
  event: Calendar,
  info: Info,
};

const typeColors: Record<string, string> = {
  urgent: "bg-red-500",
  event: "bg-blue-500",
  info: "bg-green-500",
};

export function AnnouncementTicker() {
  const announcements = schoolData.announcements;
  if (announcements.length === 0) return null;

  return (
    <div className="bg-[var(--primary)] text-white py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...announcements, ...announcements].map((item, index) => {
              const Icon = typeIcons[item.type] || Info;
              return (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-6 text-sm"
                >
                  <span className={`p-1 rounded ${typeColors[item.type]}`}>
                    <Icon className="w-3 h-3" />
                  </span>
                  {item.text}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}