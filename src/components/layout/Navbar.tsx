"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { schoolData } from "@/lib/school";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Faculty", href: "/faculty" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--card-bg)] border-b border-[var(--card-border)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--primary)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">CI</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-[family-name:var(--font-outfit)] font-bold text-lg text-[var(--foreground)]">
                {schoolData.schoolName}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--card-text)] hover:text-[var(--primary)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${schoolData.phone}`}
              className="hidden md:flex items-center gap-1 text-sm text-[var(--card-muted)] hover:text-[var(--primary)]"
            >
              <Phone className="w-4 h-4" />
              {schoolData.phone}
            </a>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 hover:bg-[var(--card-border)] rounded-lg transition-colors text-[var(--foreground)]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-[var(--card-border)] animate-slide-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg text-[var(--card-text)] hover:bg-[var(--primary-light)] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-[var(--card-border)] flex flex-col gap-3">
              <a
                href={`tel:${schoolData.phone}`}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--card-muted)]"
              >
                <Phone className="w-4 h-4" />
                {schoolData.phone}
              </a>
              <a
                href={`mailto:${schoolData.email}`}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--card-muted)]"
              >
                <Mail className="w-4 h-4" />
                {schoolData.email}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}