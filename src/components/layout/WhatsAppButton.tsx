"use client";

import { MessageCircle } from "lucide-react";
import { schoolData } from "@/lib/school";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${schoolData.whatsappNumber.replace(/[^0-9]/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-all hover:scale-110"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}